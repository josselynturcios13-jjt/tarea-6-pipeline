import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Ignorar carpetas
  {
    ignores: ["node_modules/**", "coverage/**"]
  },

  // Config principal
  {
    files: ["**/*.js"],

    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.node,
        ...globals.jest
      }
    },

    rules: js.configs.recommended.rules
  }
]);