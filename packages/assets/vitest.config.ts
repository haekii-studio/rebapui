import { defineConfig } from "vitest/config";

// 자산 목록과 문자열 계산만 확인하므로 브라우저 없이 Node에서 돈다.
export default defineConfig({
  test: {
    environment: "node",
  },
});
