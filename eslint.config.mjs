import js from "@eslint/js";
import nx from "@nx/eslint-plugin";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import globals from "globals";
import * as jsoncEslintParser from "jsonc-eslint-parser";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/*.js.map",
      "**/*.d.ts",
      "packages/**/*.js",
    ],
  },
  js.configs.recommended,
  ...nx.configs["flat/base"],
  {
    files: ["**/*.json"],
    languageOptions: {
      parser: jsoncEslintParser,
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
    rules: {
      "@nx/enforce-module-boundaries": [
        "error",
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [
            {
              sourceTag: "*",
              onlyDependOnLibsWithTags: ["*"],
            },
          ],
        },
      ],
    },
  },
  ...nx.configs["flat/typescript"],
  ...tseslint.configs.recommended.map(config => ({
    ...config,
    files: ["**/*.ts", "**/*.tsx"],
  })),
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.base.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-expect-error": "allow-with-description",
        },
      ],
      "no-return-await": "off",
      "@typescript-eslint/return-await": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
        },
      ],
      "@nx/enforce-module-boundaries": [
        "error",
        {
          allow: ["@aligent/cdk-esbuild"],
        },
      ],
    },
  },
  ...nx.configs["flat/javascript"],
  {
    files: ["**/*.spec.ts", "**/*.spec.tsx", "**/*.spec.js", "**/*.spec.jsx"],
    languageOptions: {
      globals: globals.jest,
    },
  },
  {
    rules: {
      // Newly enabled by the ESLint v10 recommended set (re-applied by the Nx
      // presets above); was not enforced before the upgrade.
      "no-useless-assignment": "off",
    },
  },
  prettierRecommended,
];
