import { bakedSize, filterCss, isFiltered } from "./filters";
import { asCapturedUri } from "./capture";
import type { CapturedUri, PhotoRef } from "../types";
import type { FilterId } from "../types/utils/filters";

/** Writes the filter into the taken or picked photos with a canvas; Normal returns them untouched. */
export async function bakePhotos(photos: PhotoRef[], filter: FilterId): Promise<PhotoRef[]> {
  if (!isFiltered(filter)) return photos;
  const css = filterCss(filter);
  return Promise.all(
    photos.map((photo) => bakeOne(photo, async (uri) => drawFiltered(await loadImage(uri), css))),
  );
}

function loadImage(uri: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("image_load_failed"));
    image.src = uri;
  });
}

function drawFiltered(image: HTMLImageElement, css: string): CapturedUri {
  const { width, height } = bakedSize(image.naturalWidth, image.naturalHeight);
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  const context = canvas.getContext("2d");
  if (context === null) return image.src as CapturedUri;
  context.filter = css;
  context.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.85) as CapturedUri;
}

/** Sample photos have no file to rewrite and are kept as they are. */
function bakeOne(photo: PhotoRef, bake: (uri: CapturedUri) => Promise<CapturedUri>) {
  const uri = asCapturedUri(photo);
  return uri === null ? Promise.resolve(photo) : bake(uri);
}
