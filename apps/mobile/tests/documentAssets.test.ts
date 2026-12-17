import { expect, it } from "vitest";
import { pdfDocumentOf, pdfTitle } from "../src/shared/utils/documentAssets";

it("garde un PDF importé comme document partagé", testDocument);
it("retire l'extension du nom du fichier", testTitle);

function testDocument() {
  expect(pdfDocumentOf({ uri: "file:///cv.pdf", name: "CV.pdf", size: 2048 })).toEqual({
    id: "file:///cv.pdf",
    title: "CV",
    kind: "",
    pages: 0,
    uri: "file:///cv.pdf",
    size: 2048,
  });
}

function testTitle() {
  expect(pdfTitle("Rapport 2026.PDF")).toBe("Rapport 2026");
  expect(pdfTitle("sans extension")).toBe("sans extension");
}
