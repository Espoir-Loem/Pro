import { expect, it } from "vitest";
import {
  availableDocuments,
  documentMeta,
  documentOf,
  photoCountLabel,
  photoLimit,
} from "../src/shared/utils/mediaPost";
import { sharedDocuments } from "../src/shared/data/documents";
import type { SharedDocument } from "../src/shared/types";

const imported: SharedDocument = {
  id: "file:///cv.pdf",
  title: "CV",
  kind: "",
  pages: 0,
  size: 2048,
};

it("compte les photos au singulier et au pluriel", testCount);
it("décrit un document et le retrouve par son identifiant", testDocument);
it("résout un PDF importé et décrit sa taille", testImported);

function testCount() {
  expect(photoCountLabel(1)).toBe("1 photo");
  expect(photoCountLabel(3)).toBe("3 photos");
}

function testDocument() {
  expect(documentMeta({ id: "x", title: "T", kind: "CV", pages: 1 })).toBe("CV · PDF · 1 page");
  expect(documentMeta({ id: "x", title: "T", kind: "CV", pages: 4 })).toBe("CV · PDF · 4 pages");
  expect(documentOf("d2")?.title).toBe(sharedDocuments[1]?.title);
  expect(documentOf("nope")).toBeNull();
}

function testImported() {
  expect(documentOf(imported.id, [imported])).toEqual(imported);
  expect(documentMeta(imported)).toBe("PDF · 2 Ko");
  expect(documentMeta({ ...imported, size: 2.5 * 1024 * 1024 })).toBe("PDF · 2,5 Mo");
  expect(availableDocuments([imported]).at(-1)).toEqual(imported);
}

it("limite une publication à quatre photos", () => {
  expect(photoLimit).toBe(4);
});
