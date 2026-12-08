import Svg, { Circle, Ellipse, Path, Polygon } from "react-native-svg";
import type { ComponentType } from "react";
import type { AnimalKind } from "../types";
import type { MascotProps } from "../types/components/Mascot";

const faces: Record<AnimalKind, ComponentType> = {
  chat: Cat,
  renard: Fox,
  hibou: Owl,
  panda: Panda,
  grenouille: Frog,
  pieuvre: Octopus,
};

export function Mascot({ animal, background, size }: MascotProps) {
  const Face = faces[animal];
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Circle cx="50" cy="50" r="50" fill={background} />
      <Face />
    </Svg>
  );
}

function Cat() {
  return (
    <>
      <Polygon points="28,38 34,16 48,32" fill="#6B4A2B" />
      <Polygon points="72,38 66,16 52,32" fill="#6B4A2B" />
      <Circle cx="50" cy="56" r="28" fill="#F2B45C" />
      <Circle cx="40" cy="52" r="3" fill="#171A1F" />
      <Circle cx="60" cy="52" r="3" fill="#171A1F" />
      <Polygon points="46,62 54,62 50,68" fill="#B4552D" />
      <Path
        d="M50 68 q-6 6 -12 2 M50 68 q6 6 12 2"
        stroke="#6B4A2B"
        strokeWidth="1.5"
        fill="none"
      />
    </>
  );
}

function Fox() {
  return (
    <>
      <Polygon points="26,40 30,14 48,30" fill="#C96A2B" />
      <Polygon points="74,40 70,14 52,30" fill="#C96A2B" />
      <Circle cx="50" cy="56" r="28" fill="#E07B39" />
      <Ellipse cx="50" cy="66" rx="16" ry="11" fill="#FFF4EC" />
      <Circle cx="40" cy="50" r="3" fill="#171A1F" />
      <Circle cx="60" cy="50" r="3" fill="#171A1F" />
      <Circle cx="50" cy="63" r="3.5" fill="#171A1F" />
    </>
  );
}

function Owl() {
  return (
    <>
      <Circle cx="50" cy="54" r="30" fill="#7A5A3A" />
      <Ellipse cx="24" cy="58" rx="8" ry="16" fill="#5E442B" />
      <Ellipse cx="76" cy="58" rx="8" ry="16" fill="#5E442B" />
      <Circle cx="39" cy="46" r="12" fill="#FFF8EE" />
      <Circle cx="61" cy="46" r="12" fill="#FFF8EE" />
      <Circle cx="39" cy="46" r="5" fill="#171A1F" />
      <Circle cx="61" cy="46" r="5" fill="#171A1F" />
      <Polygon points="46,56 54,56 50,64" fill="#F2B45C" />
    </>
  );
}

function Panda() {
  return (
    <>
      <Circle cx="30" cy="30" r="12" fill="#171A1F" />
      <Circle cx="70" cy="30" r="12" fill="#171A1F" />
      <Circle cx="50" cy="56" r="29" fill="#FFFFFF" />
      <Ellipse cx="39" cy="52" rx="8" ry="10" fill="#171A1F" />
      <Ellipse cx="61" cy="52" rx="8" ry="10" fill="#171A1F" />
      <Circle cx="39" cy="52" r="3" fill="#FFFFFF" />
      <Circle cx="61" cy="52" r="3" fill="#FFFFFF" />
      <Ellipse cx="50" cy="66" rx="5" ry="3.5" fill="#171A1F" />
    </>
  );
}

function Frog() {
  return (
    <>
      <Circle cx="50" cy="58" r="27" fill="#77B65A" />
      <Circle cx="37" cy="34" r="11" fill="#77B65A" />
      <Circle cx="63" cy="34" r="11" fill="#77B65A" />
      <Circle cx="37" cy="34" r="6" fill="#FFFFFF" />
      <Circle cx="63" cy="34" r="6" fill="#FFFFFF" />
      <Circle cx="37" cy="34" r="3" fill="#171A1F" />
      <Circle cx="63" cy="34" r="3" fill="#171A1F" />
      <Path d="M36 64 q14 12 28 0" stroke="#3F6B2E" strokeWidth="2.5" fill="none" />
    </>
  );
}

function Octopus() {
  return (
    <>
      <Circle cx="50" cy="48" r="26" fill="#9A7BC8" />
      <Path
        d="M28 62 q-6 14 2 22 M40 66 q-4 12 2 20 M52 68 q0 12 4 18 M64 66 q6 10 2 20 M74 60 q8 12 4 24"
        stroke="#9A7BC8"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <Circle cx="41" cy="46" r="7" fill="#FFFFFF" />
      <Circle cx="59" cy="46" r="7" fill="#FFFFFF" />
      <Circle cx="41" cy="46" r="3" fill="#171A1F" />
      <Circle cx="59" cy="46" r="3" fill="#171A1F" />
    </>
  );
}
