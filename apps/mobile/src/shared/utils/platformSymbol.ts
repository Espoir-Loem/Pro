import type { AndroidSymbol, PlatformName, SymbolName } from "../types/utils/platformSymbol";

/** Material Symbols equivalents of the SF Symbols the app uses, so Android draws them too. */
const androidSymbols: Partial<Record<string, AndroidSymbol>> = {
  "chevron.left": "chevron_left",
  "chevron.right": "chevron_right",
  "arrow.up": "arrow_upward",
  "slider.horizontal.3": "tune",
  magnifyingglass: "search",
  "square.and.arrow.up": "share",
  "plus.circle": "add_circle",
  person: "person",
  "person.fill": "person",
  house: "home",
  message: "chat_bubble",
  heart: "favorite",
  "heart.fill": "favorite",
  bookmark: "bookmark",
  "bookmark.fill": "bookmark",
  "hand.thumbsdown": "thumb_down",
  "hand.thumbsdown.fill": "thumb_down",
  calendar: "calendar_today",
  bell: "notifications",
  briefcase: "work",
  video: "videocam",
  "text.alignleft": "notes",
  pencil: "edit",
  mappin: "location_on",
  clock: "schedule",
  "doc.text": "description",
  play: "play_arrow",
  "play.fill": "play_arrow",
  xmark: "close",
  plus: "add",
  photo: "image",
  "chart.bar": "bar_chart",
  "arrow.triangle.2.circlepath": "cameraswitch",
  "camera.filters": "photo_filter",
  "music.note": "music_note",
  "mic.fill": "mic",
  "pause.fill": "pause",
  trash: "delete",
  paperclip: "attach_file",
  camera: "photo_camera",
  checkmark: "done_all",
  "photo.on.rectangle": "photo_library",
  minus: "remove",
  timer: "timer",
  aspectratio: "aspect_ratio",
  grid: "grid_view",
  "flashlight.on.fill": "flashlight_on",
  "arrow.left.and.right": "swap_horiz",
};

/** Name declined per platform: SF Symbol on iOS, Material Symbol on Android. */
export function platformSymbol(name: SymbolName): PlatformName {
  if (typeof name !== "string") return name;
  const android = androidSymbols[name];
  return android === undefined ? { ios: name } : { ios: name, android, web: android };
}
