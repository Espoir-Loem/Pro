import { expect, it } from "vitest";
import { pdfPageLabel, pdfPages, pdfPreviewPages } from "../src/shared/utils/pdfPages";

it("liste les pages du document dans l'ordre", () => {
  expect(pdfPages(1)).toEqual([1]);
  expect(pdfPages(4)).toEqual([1, 2, 3, 4]);
  expect(pdfPages(0)).toEqual([]);
});

it("montre une page d'attente pour un PDF non ouvert", () => {
  expect(pdfPreviewPages(0)).toEqual([1]);
  expect(pdfPreviewPages(2)).toEqual([1, 2]);
  expect(pdfPageLabel(1, 0)).toBe("Aperçu à venir");
  expect(pdfPageLabel(2, 4)).toBe("Page 2 / 4");
});
