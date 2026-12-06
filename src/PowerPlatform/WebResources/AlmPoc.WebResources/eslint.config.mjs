import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["PCFs/**"]),
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "script",
      globals: { Xrm: "readonly" },
    },
    rules: {
      "no-restricted-globals": ["error", "require", "exports", "module"],
    },
  },
  {
    files: ["**/*.mjs", "**/*.test.js"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
    },
    rules: {
      "no-restricted-globals": "off",
    },
  },
]);
