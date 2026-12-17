import { expect, it } from "vitest";
import {
  clampParams,
  customFilterCss,
  customFilterMatrix,
  customSwatch,
  defaultCustomParams,
  formatParamValue,
  filterParamSteps,
  parseCustomFilters,
  specFromParams,
} from "../src/shared/utils/customFilters";
import type { CustomFilter } from "../src/shared/types/utils/customFilters";

it("laisse l'image intacte sans réglage", testNeutral);
it("borne chaque réglage dans sa plage", testClamp);
it("lit les presets enregistrés et écarte les entrées invalides", testParseStored);
it("ignore un stockage vide ou illisible", testParseInvalid);
it("rapproche la teinte de l'anneau du chaud et du froid", testSwatch);
it("formate la valeur d'un curseur", testFormat);

function testNeutral() {
  const identity = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
  expect(customFilterMatrix(defaultCustomParams)).toEqual(identity);
  expect(customFilterCss(defaultCustomParams)).toBe("none");
  expect(specFromParams(defaultCustomParams)).toEqual({ matrix: identity, css: "none" });
}

function testClamp() {
  const extreme = { warmth: 500, contrast: -500, saturation: 42, brightness: 0, mono: 120 };
  expect(clampParams(extreme)).toEqual({
    warmth: 100,
    contrast: -100,
    saturation: 42,
    brightness: 0,
    mono: 100,
  });
}

function testParseInvalid() {
  expect(parseCustomFilters(null)).toEqual([]);
  expect(parseCustomFilters("pas du json")).toEqual([]);
}

function testParseStored() {
  const preset: CustomFilter = {
    id: "a",
    label: "Studio",
    params: { ...defaultCustomParams, warmth: 300 },
  };
  expect(parseCustomFilters(JSON.stringify([preset, { id: "b" }]))).toEqual([
    { ...preset, params: { ...preset.params, warmth: 100 } },
  ]);
}

function testSwatch() {
  const neutral = customSwatch(defaultCustomParams);
  const warm = customSwatch({ ...defaultCustomParams, warmth: 100 });
  const cool = customSwatch({ ...defaultCustomParams, warmth: -100 });
  expect(neutral).toBe("#D9D6CE");
  expect(warm).toBe("#E0A46B");
  expect(cool).toBe("#7FA6C9");
}

function testFormat() {
  const contrast = filterParamSteps[1];
  expect(contrast && formatParamValue(contrast, 20)).toBe("+20%");
  expect(contrast && formatParamValue(contrast, -20)).toBe("-20%");
  expect(contrast && formatParamValue(contrast, 0)).toBe("0%");
}
