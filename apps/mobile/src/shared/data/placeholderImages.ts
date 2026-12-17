import camera from "../../../assets/images/placeholders/camera.jpg";
import cityStreet from "../../../assets/images/placeholders/city-street.jpg";
import coffee from "../../../assets/images/placeholders/coffee.jpg";
import darkDesk from "../../../assets/images/placeholders/dark-desk.jpg";
import designDesk from "../../../assets/images/placeholders/design-desk.jpg";
import eventCover1 from "../../../assets/images/placeholders/event-cover-1.jpg";
import eventCover2 from "../../../assets/images/placeholders/event-cover-2.jpg";
import eventCover3 from "../../../assets/images/placeholders/event-cover-3.jpg";
import laptopCafe from "../../../assets/images/placeholders/laptop-cafe.jpg";
import laptopWork from "../../../assets/images/placeholders/laptop-work.jpg";
import notebook from "../../../assets/images/placeholders/notebook.jpg";
import typewriter from "../../../assets/images/placeholders/typewriter.jpg";
import workspaceWood from "../../../assets/images/placeholders/workspace-wood.jpg";
import type { PlaceholderKey } from "../types";

/**
 * Bundled placeholder photos until real event and portfolio photos exist.
 * The event covers come from the links given by the holder: i.pinimg.com/736x/dd/b0/9e/ddb09ee1ff4a8a90318b0fac770acba0.jpg,
 * i.pinimg.com/1200x/6b/89/9c/6b899c9e9e6c05df4a4bfe8ae57ea801.jpg and
 * i.pinimg.com/736x/4e/1d/de/4e1dde08e5c2504069341b3e01d278ce.jpg.
 */
export const placeholderImages: Record<PlaceholderKey, number> = {
  "workspace-wood": workspaceWood,
  "laptop-work": laptopWork,
  "design-desk": designDesk,
  "city-street": cityStreet,
  "dark-desk": darkDesk,
  typewriter,
  camera,
  "laptop-cafe": laptopCafe,
  coffee,
  notebook,
  "event-cover-1": eventCover1,
  "event-cover-2": eventCover2,
  "event-cover-3": eventCover3,
};
