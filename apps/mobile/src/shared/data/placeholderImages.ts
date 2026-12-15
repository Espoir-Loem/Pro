import camera from "../../../assets/images/placeholders/camera.jpg";
import cityStreet from "../../../assets/images/placeholders/city-street.jpg";
import coffee from "../../../assets/images/placeholders/coffee.jpg";
import darkDesk from "../../../assets/images/placeholders/dark-desk.jpg";
import designDesk from "../../../assets/images/placeholders/design-desk.jpg";
import laptopCafe from "../../../assets/images/placeholders/laptop-cafe.jpg";
import laptopWork from "../../../assets/images/placeholders/laptop-work.jpg";
import notebook from "../../../assets/images/placeholders/notebook.jpg";
import typewriter from "../../../assets/images/placeholders/typewriter.jpg";
import workspaceWood from "../../../assets/images/placeholders/workspace-wood.jpg";
import type { PlaceholderKey } from "../types";

/** Bundled placeholder photos (Unsplash License) until real event and portfolio photos exist. */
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
};
