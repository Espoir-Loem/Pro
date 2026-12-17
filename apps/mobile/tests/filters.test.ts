import { expect, it } from "vitest";
import {
  cameraFilters,
  filterCss,
  filterLabel,
  filterMatrix,
  filterSwatch,
  isFiltered,
  sweptFilter,
  bakedSize,
  videoFrameRect,
  filteredSource,
} from "../src/shared/utils/filters";

it("propose Normal en premier puis des filtres de 20 coefficients", testCatalog);
it("ne filtre rien pour Normal ou une valeur absente", testNone);
it("donne la matrice et l'équivalent web d'un filtre", testLookup);
it("passe au filtre voisin d'un glissement", testSwipe);
it("réduit une photo trop grande avant d'y appliquer le filtre", testBakedSize);

function testCatalog() {
  expect(cameraFilters[0]?.id).toBe("none");
  expect(cameraFilters.length).toBeGreaterThanOrEqual(8);
  expect(cameraFilters.every((filter) => filter.matrix.length === 20)).toBe(true);
  expect(new Set(cameraFilters.map((filter) => filter.label)).size).toBe(cameraFilters.length);
}

function testNone() {
  expect(isFiltered("none")).toBe(false);
  expect(isFiltered(undefined)).toBe(false);
  expect(filterMatrix("none")).toBeNull();
  expect(filterCss(undefined)).toBe("none");
}

function testLookup() {
  expect(isFiltered("mono")).toBe(true);
  expect(filterMatrix("mono")?.slice(0, 3)).toEqual([0.2126, 0.7152, 0.0722]);
  expect(filterCss("mono")).toBe("grayscale(1)");
  expect(filterLabel("warm")).toBe("Chaud");
  expect(filterSwatch("warm")).toBe(cameraFilters[1]?.swatch);
}

function testSwipe() {
  expect(sweptFilter("none", 1)).toBe("warm");
  expect(sweptFilter("none", -1)).toBe("none");
  expect(sweptFilter("contrast", 1)).toBe("contrast");
}

function testBakedSize() {
  expect(bakedSize(1200, 800)).toEqual({ width: 1200, height: 800, scale: 1 });
  expect(bakedSize(4096, 3072)).toEqual({ width: 2048, height: 1536, scale: 0.5 });
}

it("redresse une vidéo filmée de côté", () => {
  expect(videoFrameRect(300, 600, 0)).toEqual({ x: 0, y: 0, width: 300, height: 600, degrees: 0 });
  const turned = { x: -150, y: 150, width: 600, height: 300, degrees: 90 };
  expect(videoFrameRect(300, 600, 90)).toEqual(turned);
  expect(videoFrameRect(300, 600, -90).degrees).toBe(270);
});

it("ne passe par le filtre qu'une vidéo filmée et filtrée", () => {
  expect(filteredSource("file:///v.mp4", "mono")).toBe("file:///v.mp4");
  expect(filteredSource("file:///v.mp4", "none")).toBeNull();
  expect(filteredSource("file:///v.mp4")).toBeNull();
  expect(filteredSource(12, "mono")).toBeNull();
});
