import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// 빌드한 HTML에서 웹 컴포넌트를 등록하는 스크립트(base-layout)를 <head>로 옮기고 blocking="render"를 붙인다.
// 본문 끝 모듈 스크립트가 첫 화면 뒤에 돌면 Chrome이 사이트 안 이동의 View Transition을 "opt-in disabled"로
// 취소하는 일이 잦았다. 실제 Chrome 158에서 잰 결과 문서 페이지 이동 16번 중 15번, 컴포넌트 페이지 8번 중 2번이 취소됐고,
// 렌더 차단으로 옮긴 뒤에는 24번 모두 전환됐다. 등록이 끝난 뒤 첫 화면을 그리므로 전환 화면에 미등록 태그도 없다.
// Playwright는 Chrome의 PaintHolding을 꺼서 문서 사이 전환이 제대로 재지지 않는다. 잴 때는 Chrome을 직접 띄워 CDP로 붙는다.
// Astro는 속성을 더한 <script>를 묶지 않으므로, 묶은 결과를 빌드 뒤에 고친다. 개발 서버에는 적용되지 않는다.
const SCRIPT =
  /<script type="module" src="(\/_astro\/base-layout\.astro_astro_type_script[^"]*\.js)"><\/script>/;

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(file);
    else if (entry.name.endsWith(".html")) yield file;
  }
}

export default function renderBlockingWebComponents() {
  return {
    name: "render-blocking-web-components",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        let count = 0;
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          const html = await readFile(file, "utf8");
          // 리다이렉트 페이지처럼 이 스크립트가 없는 문서는 건너뛴다.
          const match = html.match(SCRIPT);
          if (!match) continue;
          const moved = html
            .replace(SCRIPT, "")
            .replace(
              "</head>",
              `<script type="module" blocking="render" src="${match[1]}"></script></head>`,
            );
          await writeFile(file, moved);
          count++;
        }
        if (count === 0)
          throw new Error("웹 컴포넌트 등록 스크립트를 한 문서에서도 찾지 못했습니다");
        logger.info(`웹 컴포넌트 스크립트를 렌더 차단으로 옮긴 문서 ${count}개`);
      },
    },
  };
}
