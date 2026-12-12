import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

// 실제 브라우저에서 키보드·초점·ARIA와 접근성 규칙을 확인한다.
export default defineConfig({
  // 테스트 도중 의존성을 새로 묶으면 페이지가 다시 불려 테스트가 흔들린다. 처음에 함께 묶어 둔다.
  optimizeDeps: {
    include: ["lit/directives/unsafe-html.js"],
  },
  test: {
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: "chromium" }],
    },
  },
});
