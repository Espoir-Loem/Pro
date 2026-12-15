import { ImageFormat, Skia } from "@shopify/react-native-skia";
import type { SkImage } from "@shopify/react-native-skia";
import { bakedSize, filterMatrix } from "./filters";
import { asCapturedUri } from "./capture";
import type { CapturedUri, PhotoRef } from "../types";
import type { ColorMatrix, FilterId } from "../types/utils/filters";

/** Writes the filter into the taken or picked photos with Skia; Normal returns them untouched. */
export async function bakePhotos(photos: PhotoRef[], filter: FilterId): Promise<PhotoRef[]> {
  const matrix = filterMatrix(filter);
  if (matrix === null) return photos;
  return Promise.all(photos.map((photo) => bakeOne(photo, (uri) => bakePhoto(uri, matrix))));
}

async function bakePhoto(uri: CapturedUri, matrix: ColorMatrix): Promise<CapturedUri> {
  const image = Skia.Image.MakeImageFromEncoded(await Skia.Data.fromURI(uri));
  if (image === null) return uri;
  const encoded = drawFiltered(image, matrix);
  return encoded === null ? uri : `data:image/jpeg;base64,${encoded}`;
}

function drawFiltered(image: SkImage, matrix: ColorMatrix): string | null {
  const size = bakedSize(image.width(), image.height());
  const surface = Skia.Surface.MakeOffscreen(size.width, size.height);
  if (surface === null) return null;
  const canvas = surface.getCanvas();
  canvas.scale(size.scale, size.scale);
  canvas.drawImage(image, 0, 0, filterPaint(matrix));
  surface.flush();
  return surface.makeImageSnapshot().encodeToBase64(ImageFormat.JPEG, 85);
}

function filterPaint(matrix: ColorMatrix) {
  const paint = Skia.Paint();
  paint.setColorFilter(Skia.ColorFilter.MakeMatrix([...matrix]));
  return paint;
}

/** Sample photos have no file to rewrite and are kept as they are. */
function bakeOne(photo: PhotoRef, bake: (uri: CapturedUri) => Promise<CapturedUri>) {
  const uri = asCapturedUri(photo);
  return uri === null ? Promise.resolve(photo) : bake(uri);
}
