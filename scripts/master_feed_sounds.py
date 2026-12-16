"""Master the bundled feed sounds to one loud and clean target.

The Mixkit beds in apps/mobile/assets/sounds arrive at very different
levels (measured between -18.9 and -8.3 LUFS). This script sizes a bass
shelf and a presence shelf from each spectrum, glues the signal with bus
compression, raises the loudness to TARGET_LUFS and stops the true peak
at CEILING_DBTP with a lookahead limiter, then writes the file back at
256 kbit/s CBR through GStreamer. Files already at target are skipped,
so a second run changes nothing.

Isolated environment (nothing is installed system-wide):

    uv venv .tmp/audio-master/venv
    uv pip install --python .tmp/audio-master/venv/bin/python \
        numpy scipy soundfile pyloudnorm pedalboard
    .tmp/audio-master/venv/bin/python scripts/master_feed_sounds.py
    .tmp/audio-master/venv/bin/python scripts/master_feed_sounds.py --check
"""

import subprocess
import sys
from pathlib import Path

import numpy as np
import pedalboard as pb
import pyloudnorm as pyln
import soundfile as sf
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from scipy.signal import resample_poly

REPO = Path(__file__).resolve().parent.parent
SOUNDS_DIR = REPO / "apps/mobile/assets/sounds"
WORK_DIR = REPO / ".tmp/audio-master/work"
TARGET_LUFS = -11.0
CEILING_DBTP = -1.0
BITRATE_KBPS = 256
HP_HZ = 30.0
BASS_HZ = 110.0
PRESENCE_HZ = 5500.0
COMP_THRESHOLD_DB = -18.0
COMP_RATIO = 6.0
DRIVE_RMS_DB = -14.0
METERS: dict[int, pyln.Meter] = {}


def meter(sr: int) -> pyln.Meter:
    if sr not in METERS:
        METERS[sr] = pyln.Meter(sr)
    return METERS[sr]


def db_to_lin(db: float) -> float:
    return float(10 ** (db / 20.0))


def lin_to_db(value: float) -> float:
    return float(20.0 * np.log10(max(value, 1e-12)))


def true_peak_db(data: np.ndarray, sr: int) -> float:
    oversampled = resample_poly(data, 4, 1, axis=0)
    return lin_to_db(float(np.max(np.abs(oversampled))))


def spectral_shares(data: np.ndarray, sr: int) -> tuple[float, float]:
    mono = data.mean(axis=1) * np.hanning(len(data))
    power = np.abs(np.fft.rfft(mono)) ** 2
    freqs = np.fft.rfftfreq(len(data), 1.0 / sr)
    total = float(power.sum()) or 1.0
    bass = float(power[(freqs >= 20) & (freqs < 250)].sum()) / total
    presence = float(power[(freqs >= 2000) & (freqs < 8000)].sum()) / total
    return bass, presence


def rms_db(data: np.ndarray) -> float:
    return lin_to_db(float(np.sqrt(np.mean(data**2))))


def measure(data: np.ndarray, sr: int) -> dict[str, float]:
    bass, presence = spectral_shares(data, sr)
    rms_db_value = rms_db(data)
    peak_db = lin_to_db(float(np.max(np.abs(data))))
    return {
        "lufs": float(meter(sr).integrated_loudness(data)),
        "true_peak": true_peak_db(data, sr),
        "bass": bass,
        "presence": presence,
        "crest": peak_db - rms_db_value,
    }


def bass_gain_db(share: float) -> float:
    if share >= 0.80:
        return 1.5
    return 3.0 if share >= 0.40 else 4.5


def presence_gain_db(share: float) -> float:
    return 1.5 if share >= 0.15 else 2.5


def apply_eq(data: np.ndarray, sr: int, low_db: float, high_db: float) -> np.ndarray:
    board = pb.Pedalboard(
        [
            pb.HighpassFilter(HP_HZ),
            pb.HighpassFilter(HP_HZ),
            pb.LowShelfFilter(cutoff_frequency_hz=BASS_HZ, gain_db=low_db, q=0.7071),
            pb.HighShelfFilter(cutoff_frequency_hz=PRESENCE_HZ, gain_db=high_db, q=0.7071),
        ]
    )
    return board(data.T.astype(np.float32), sample_rate=sr).T.astype(np.float64)


def apply_compression(data: np.ndarray, sr: int) -> np.ndarray:
    board = pb.Pedalboard(
        [
            pb.Compressor(
                threshold_db=COMP_THRESHOLD_DB,
                ratio=COMP_RATIO,
                attack_ms=5.0,
                release_ms=120.0,
            ),
            pb.Compressor(threshold_db=-16.0, ratio=3.0, attack_ms=20.0, release_ms=220.0),
        ]
    )
    return board(data.T.astype(np.float32), sample_rate=sr).T.astype(np.float64)


def limit(data: np.ndarray, sr: int) -> np.ndarray:
    oversampled = resample_poly(data, 4, 1, axis=0)
    osr = sr * 4
    ceiling = db_to_lin(CEILING_DBTP - 1.0)
    detector = np.max(np.abs(oversampled), axis=1)
    required = np.minimum(1.0, ceiling / np.maximum(detector, 1e-12))
    lookahead = int(0.005 * osr) + 1
    ahead = minimum_filter1d(required[::-1], size=lookahead, mode="nearest")[::-1]
    gain = uniform_filter1d(ahead, size=max(1, int(0.001 * osr)), mode="nearest")
    limited = resample_poly(oversampled * gain[:, None], 1, 4, axis=0)
    if len(limited) < len(data):
        limited = np.pad(limited, ((0, len(data) - len(limited)), (0, 0)))
    return limited[: len(data)]


def microfade(data: np.ndarray, sr: int) -> np.ndarray:
    fade = max(1, int(0.002 * sr))
    ramp = np.linspace(0.0, 1.0, fade)
    data[:fade] *= ramp[:, None]
    data[-fade:] *= ramp[::-1][:, None]
    return data


def master(data: np.ndarray, sr: int) -> tuple[np.ndarray, dict[str, float], dict[str, float]]:
    before = measure(data, sr)
    out = apply_eq(data, sr, bass_gain_db(before["bass"]), presence_gain_db(before["presence"]))
    drive_db = float(np.clip(DRIVE_RMS_DB - rms_db(out), 0.0, 24.0))
    out = apply_compression(out * db_to_lin(drive_db), sr)
    for _ in range(6):
        need = TARGET_LUFS - measure(out, sr)["lufs"]
        if abs(need) < 0.15:
            break
        out = limit(out * db_to_lin(float(np.clip(need, -12.0, 12.0))), sr)
    out = microfade(out, sr)
    for _ in range(2):
        peak = true_peak_db(out, sr)
        if peak <= CEILING_DBTP:
            break
        out *= db_to_lin(CEILING_DBTP - peak)
        need = TARGET_LUFS - measure(out, sr)["lufs"]
        if abs(need) >= 0.15:
            out = limit(out * db_to_lin(float(np.clip(need, -12.0, 12.0))), sr)
    peak = true_peak_db(out, sr)
    if peak > CEILING_DBTP:
        out *= db_to_lin(CEILING_DBTP - peak)
    return out, before, measure(out, sr)


def already_mastered(stats: dict[str, float]) -> bool:
    return (
        abs(stats["lufs"] - TARGET_LUFS) <= 0.5
        and stats["true_peak"] <= CEILING_DBTP + 0.6
        and stats["crest"] <= 14.5
    )


def encode_mp3(data: np.ndarray, sr: int, dest: Path) -> None:
    WORK_DIR.mkdir(parents=True, exist_ok=True)
    wav = WORK_DIR / (dest.stem + ".wav")
    try:
        sf.write(wav, data, sr, subtype="FLOAT")
        subprocess.run(
            [
                "gst-launch-1.0",
                "-q",
                "filesrc",
                f"location={wav}",
                "!",
                "wavparse",
                "!",
                "audioconvert",
                "!",
                "lamemp3enc",
                "target=bitrate",
                f"bitrate={BITRATE_KBPS}",
                "cbr=true",
                "!",
                "filesink",
                f"location={dest}",
            ],
            check=True,
            timeout=120,
        )
    finally:
        wav.unlink(missing_ok=True)


def report(name: str, stats: dict[str, float]) -> None:
    print(
        f"{name}: {stats['lufs']:.1f} LUFS, pic reel {stats['true_peak']:.1f} dBTP, "
        f"crest {stats['crest']:.1f} dB, basses {stats['bass'] * 100:.0f} %, "
        f"presence {stats['presence'] * 100:.0f} %"
    )


def process(path: Path, check_only: bool) -> None:
    data, sr = sf.read(path, always_2d=True)
    data = data.astype(np.float64)
    if check_only:
        report(path.name, measure(data, sr))
        return
    before = measure(data, sr)
    if already_mastered(before):
        print(f"{path.name}: deja a la cible, rien change")
        return
    out, _, after = master(data, sr)
    encode_mp3(out, sr, path)
    print(f"{path.name}: avant -> apres")
    report("  avant", before)
    report("  apres", after)


def main(argv: list[str]) -> int:
    files = sorted(SOUNDS_DIR.glob("*.mp3"))
    if not files:
        print(f"Aucun son dans {SOUNDS_DIR}")
        return 1
    for path in files:
        process(path, "--check" in argv[1:])
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
