import { expect, it } from "vitest";
import {
  documentMeta,
  documentOf,
  photoCountLabel,
  photoLimit,
} from "../src/shared/utils/mediaPost";
import { sharedDocuments } from "../src/shared/data/documents";

it("compte les photos au singulier et au pluriel", testCount);
it("décrit un document et le retrouve par son identifiant", testDocument);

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

it("limite une publication à quatre photos", () => {
  expect(photoLimit).toBe(4);
});
