import { defineConfig } from "vite";

// CDN용 한 파일. Lit와 디자인 시스템 CSS까지 모두 묶어 쓰는 쪽은 아무것도 설치하지 않는다.
export default defineConfig({
  build: {
    lib: {
      entry: { hkui: "src/cdn.ts" },
      formats: ["es"],
    },
    minify: true,
    // dist를 비우지 않는다. 비우는 동안 개발 서버가 api.json(사이트 속성 표 데이터)을 못 읽어 오류를 붙잡아 둔다.
    // 산출물 이름이 고정이라 덮어쓰기만으로 충분하다.
    emptyOutDir: false,
  },
});
