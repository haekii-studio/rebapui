import { defineConfig } from "vitest/config";

// 순수 도우미와 상태 기계 프리셋·토스트 저장소만 확인하므로 브라우저 없이 Node에서 돈다.
// DOM을 다루는 sheet-gestures·icon-only는 각 어댑터의 브라우저 테스트가 확인한다.
export default defineConfig({
  test: {
    environment: "node",
  },
});
