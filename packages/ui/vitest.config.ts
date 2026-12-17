import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

// 코어·에셋 단위 테스트는 Node에서, 웹 컴포넌트 테스트는 실제 Chromium 브라우저에서 돌린다.
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "unit",
          include: ["src/core/**/*.test.ts", "src/assets/**/*.test.ts"],
          environment: "node",
        },
      },
      {
        // 테스트 도중 의존성을 새로 묶으면 페이지가 다시 불려 테스트가 흔들린다. 처음에 함께 묶어 둔다.
        optimizeDeps: {
          include: ["lit/directives/unsafe-html.js"],
        },
        test: {
          name: "web-components",
          include: ["src/wc/**/*.test.ts"],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
