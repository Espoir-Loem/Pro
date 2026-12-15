import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: [".tmp/**", "docs/**", "reports/**", "memoires/**", "research_notes/**", "**/*.md"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts"],
    rules: {
      "max-lines-per-function": ["error", { max: 10, skipBlankLines: true, skipComments: true }],
      "no-inline-comments": "error",
    },
  },
  {
    files: ["**/*.tsx"],
    rules: {
      "max-lines-per-function": ["error", { max: 30, skipBlankLines: true, skipComments: true }],
      "no-inline-comments": "error",
    },
  },
  {
    files: [
      "apps/mobile/src/shared/hooks/useCameraCapture.ts",
      "apps/mobile/src/shared/components/CameraLens.tsx",
    ],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  {
    files: ["apps/mobile/metro.config.js"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
      "no-undef": "off",
    },
  },
);
