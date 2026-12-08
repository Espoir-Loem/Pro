import type { PanResponderInstance } from "react-native";
import type { Video } from "../types";

export function rootProps(video: Video, height: number, pan: PanResponderInstance["panHandlers"]) {
  return {
    className: "w-full overflow-hidden bg-[#111318]",
    style: { height, backgroundColor: video.posterDeep },
    ...pan,
  };
}
