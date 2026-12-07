import { StyleSheet, Text, View } from "react-native";
import { colors, radius, space } from "../theme";
import type { Video } from "../types";

export function VideoPoster({ video }: { video: Video }) {
  return (
    <View style={[styles.poster, { backgroundColor: video.poster }]}>
      <View style={[styles.deep, { backgroundColor: video.posterDeep }]} />
      <Play />
      <Text style={styles.tag}>{video.trade}</Text>
      <Text style={styles.time}>{video.duration}</Text>
    </View>
  );
}

function Play() {
  return (
    <View style={styles.center}>
      <View style={styles.play}>
        <View style={styles.triangle} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  poster: {
    height: 216,
    justifyContent: "flex-end",
  },
  deep: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 108,
    opacity: 0.6,
  },
  center: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  play: {
    width: 58,
    height: 58,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(246,244,238,0.16)",
    borderWidth: 1,
    borderColor: "rgba(246,244,238,0.45)",
  },
  triangle: {
    width: 0,
    height: 0,
    marginLeft: 4,
    borderTopWidth: 11,
    borderBottomWidth: 11,
    borderLeftWidth: 18,
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
    borderLeftColor: colors.play,
  },
  tag: {
    position: "absolute",
    top: space.md,
    left: space.md,
    color: colors.play,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  time: {
    position: "absolute",
    right: space.md,
    bottom: space.md,
    color: colors.play,
    fontSize: 12,
    fontWeight: "600",
  },
});
