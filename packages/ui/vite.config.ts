import { defineConfig } from "vite";

// CDN용 한 파일. Lit와 디자인 시스템 CSS까지 모두 묶어 쓰는 쪽은 아무것도 설치하지 않는다.
export default defineConfig({
  build: {
    lib: {
      entry: { hkui: "src/wc/cdn.ts" },
      formats: ["es"],
    },
    minify: true,
    // dist를 비우지 않는다. 같은 dist 안에 CSS·코어·에셋·api.json 산출물이 함께 들어 있다.
    emptyOutDir: false,
  },
});
