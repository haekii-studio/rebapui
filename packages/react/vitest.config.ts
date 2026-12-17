import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

// 실제 브라우저에서 키보드·초점·ARIA와 접근성 규칙을 확인한다.
export default defineConfig({
  // 테스트 도중 의존성을 새로 묶으면 페이지가 다시 불려 React가 두 벌이 된다. 처음에 함께 묶어 둔다.
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react/jsx-dev-runtime",
      "@zag-js/react",
      "@haekii-studio/ui-core > @zag-js/combobox",
      "@haekii-studio/ui-core > @zag-js/menu",
      "@haekii-studio/ui-core > @zag-js/popover",
      "@haekii-studio/ui-core > @zag-js/tabs",
      "@haekii-studio/ui-core > @zag-js/toast",
      "@haekii-studio/ui-core > @zag-js/tooltip",
      "vitest-browser-react",
      "axe-core",
    ],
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
