// AI가 hkui 태그를 바로 쓰도록 dist/llms.txt를 만든다. 목록은 손으로 적지 않고 원천에서 읽는다.
//   - 태그·속성·이벤트: 소스에서 뽑은 요소 명세(dist/custom-elements.json)
//   - 속성 값 목록: 디자인 시스템 컴포넌트 CSS 머리말의 "속성" 묶음(data-<속성> 줄)
//   - 테마 이름: 디자인 시스템 themes/*.css 파일 이름
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cssRoot = join(root, "src/styles");
const { name, version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const manifest = JSON.parse(readFileSync(join(root, "dist/custom-elements.json"), "utf8"));

/** CSS 머리말 "속성" 묶음에서 data-<이름> 줄의 값 설명을 읽는다. 없으면 빈 Map. */
function attributeValues(slug) {
  let css;
  try {
    css = readFileSync(join(cssRoot, "components", `${slug}.css`), "utf8").replace(/\r\n/g, "\n");
  } catch {
    return new Map();
  }
  const block = css.match(/\* 속성\n([\s\S]*?)\n \*\n/)?.[1] ?? "";
  const values = new Map();
  for (const line of block.split("\n")) {
    const match = line.match(/^\s*\*\s+data-([\w-]+)\s+(.*)$/);
    if (match) values.set(match[1], match[2].replace(/\s{2,}/g, " — ").trim());
  }
  return values;
}

const themes = readdirSync(join(cssRoot, "themes"))
  .filter((file) => file.endsWith(".css"))
  .map((file) => file.replace(/\.css$/, ""))
  .sort((a, b) => Number(b === "modern") - Number(a === "modern") || a.localeCompare(b));

const tags = manifest.modules
  .flatMap((module) => module.declarations ?? [])
  .filter((declaration) => declaration.tagName)
  .sort((a, b) => a.tagName.localeCompare(b.tagName));

/** CSS 머리말 줄("fill(기본) · soft — 뜻")을 값 목록과 뜻으로 나눈다. 값 모양이 아니면 전부 뜻이다. */
const VALUE_LIST = /^[\w-]+(\(기본\))?( · [\w-]+(\(기본\))?)*$/;
function splitValues(text) {
  if (!text) return { values: null, meaning: null };
  const [head, ...rest] = text.split(" — ");
  return VALUE_LIST.test(head)
    ? { values: head, meaning: rest.join(" — ") || null }
    : { values: null, meaning: text };
}

// 사이트의 속성 표가 읽는 데이터. llms.txt와 같은 원천을 쓴다.
const api = tags.map((tag) => {
  const values = attributeValues(tag.tagName.replace(/^hkui-/, ""));
  return {
    tag: tag.tagName,
    attributes: (tag.attributes ?? []).map((attribute) => {
      // 값 목록은 CSS 머리말이 원천이고, CSS에 없는 속성(예: type)은 태그 소스 설명에서 나눈다.
      const fromCss = splitValues(values.get(attribute.name));
      const fromSource = splitValues(attribute.description);
      return {
        name: attribute.name,
        // 값 목록이 없는 속성(boolean·string 등)도 표가 형식을 보이도록 요소 명세의 형식을 함께 싣는다.
        type: attribute.type?.text?.replace(/\s*\|\s*undefined/g, "").trim() || null,
        values: fromCss.values ?? fromSource.values,
        description: fromCss.meaning ?? fromSource.meaning,
      };
    }),
    events: (tag.events ?? []).map((event) => ({
      name: event.name,
      description: event.description ?? null,
    })),
  };
});
writeFileSync(join(root, "dist/api.json"), `${JSON.stringify(api, null, 2)}\n`);

const lines = [
  "# hkui 웹 컴포넌트",
  "",
  "hkui.js 하나를 불러오면 디자인 시스템 CSS가 문서에 적용되고 <hkui-*> 태그가 등록된다.",
  "Shadow DOM을 쓰지 않으므로 태그 안의 진짜 요소(button·input·dialog 등)에 일반 CSS가 닿고, 폼·id 연결이 그대로 동작한다.",
  "",
  `  <script type="module" src="https://cdn.jsdelivr.net/npm/${name}@${version}/dist/hkui.js"></script>`,
  "",
  `외부 스타일시트를 불러올 수 있으면 <head>에 ${name}의 dist/hkui.css를 링크하고 <html class="hkui-cloak">를 붙인다.`,
  "그러면 컴포넌트가 모두 등록될 때까지 화면을 가렸다가 완성된 모습으로 보여 준다(1.5초가 지나면 그대로 보임).",
  "",
  "## 페이지 설정 (html 또는 아무 요소에 두면 그 안쪽만 바뀐다)",
  "",
  `- data-hkui-theme: ${themes.join(" · ")} 또는 직접 만든 테마 이름(없으면 기본 테마)`,
  "- data-hkui-color-scheme: light · dark (없으면 운영체제 설정)",
  "- data-hkui-scale: 컴포넌트 크기 배율(예: 90, 110). 없으면 100",
  "- data-hkui-pointer: fine · coarse (마우스·터치 크기로 고정. 없으면 기기의 입력 방식을 따름)",
  "",
];

for (const tag of tags) {
  const slug = tag.tagName.replace(/^hkui-/, "");
  const values = attributeValues(slug);
  lines.push(`## <${tag.tagName}>`, "", (tag.description ?? "").trim(), "");
  if (tag.attributes?.length) {
    lines.push("속성:");
    for (const attribute of tag.attributes) {
      const value = values.get(attribute.name);
      // CSS 머리말 줄이 값과 뜻을 함께 담으므로 있으면 그것을, 없으면 태그 소스의 설명을 쓴다.
      const summary = value ?? attribute.description;
      lines.push(`- ${attribute.name}${summary ? `: ${summary}` : ""}`);
    }
    lines.push("");
  }
  if (tag.events?.length) {
    lines.push("이벤트:");
    for (const event of tag.events)
      lines.push(`- ${event.name}: ${event.description ?? ""}`.trimEnd());
    lines.push("");
  }
}

writeFileSync(join(root, "dist/llms.txt"), `${lines.join("\n").trimEnd()}\n`);
console.log(`dist/llms.txt: 태그 ${tags.length}개`);
