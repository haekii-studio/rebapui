import js from "@eslint/js";
import eslintPluginAstro from "eslint-plugin-astro";
import eslintConfigPrettier from "eslint-config-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import lit from "eslint-plugin-lit";
import wc from "eslint-plugin-wc";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/node_modules/**",
      "**/.astro/**",
      "tmp/**",
      "**/.angular/**",
      "apps/site/public/preview/**",
      ".agents/**",
      ".claude/skills/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
    },
  },
  {
    // 빌드·검사 스크립트는 Node에서 돈다.
    files: ["**/*.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    // 웹 컴포넌트: Lit 템플릿 실수(중복 속성, 잘못된 바인딩 등)와 커스텀 엘리먼트 관례를 검사한다.
    files: ["packages/ui/src/wc/**/*.ts"],
    ...lit.configs["flat/recommended"],
  },
  {
    files: ["packages/ui/src/wc/**/*.ts"],
    ...wc.configs["flat/best-practice"],
  },
  {
    files: ["packages/ui/src/wc/**/*.ts"],
    rules: {
      // 바탕 클래스가 LitElement라 생명주기 콜백이 늘 있다. HTMLElement를 바로 상속할 때만 필요한 규칙이다.
      "wc/guard-super-call": "off",
    },
    // HTMLElement 대신 이 클래스들을 상속해도 커스텀 엘리먼트로 알아보고 규칙을 적용한다.
    settings: { wc: { elementBaseClasses: ["LitElement", "HkuiElement"] } },
  },
  {
    // 어댑터 컴포넌트 파일은 컴포넌트와 그 Props 타입을 함께 내보낸다.
    files: ["packages/react/src/**/*.{ts,tsx}"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
  eslintConfigPrettier,
);
