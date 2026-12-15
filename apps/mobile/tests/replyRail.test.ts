import { expect, it } from "vitest";
import {
  branchCurveClass,
  branchLineClass,
  parentRailClass,
  replyRailWidth,
} from "../src/shared/utils/replyRail";

it("aligne la colonne des réponses sur le texte du parent", testRailWidth);
it("prolonge le rail sous chaque branche sauf la dernière", testBranchLine);
it("courbe chaque branche vers le centre de l'avatar", testBranchCurve);
it("descend le rail depuis l'avatar parent seulement s'il a des réponses", testParentRail);

function testRailWidth() {
  expect(replyRailWidth).toBe(48);
}

function testBranchLine() {
  expect(branchLineClass(false)).toContain("bottom-0");
  expect(branchLineClass(true)).toBeNull();
}

function testBranchCurve() {
  const curve = branchCurveClass();
  expect(curve).toContain("border-l");
  expect(curve).toContain("border-b");
  expect(curve).toContain("rounded-bl");
  expect(curve).toContain("-top-2");
}

function testParentRail() {
  expect(parentRailClass(true)).toContain("top-11");
  expect(parentRailClass(false)).toBeNull();
}
