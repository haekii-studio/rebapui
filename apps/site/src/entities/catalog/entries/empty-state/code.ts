// 미리보기에 놓인 빈 상태 예시를 구현마다 옮겨 쓸 코드로 바꾼다.
// 웹 컴포넌트·Angular는 패키지 그림 폴더를 내보낸 경로(EMPTY_STATE_ART_BASE)를 적고,
// React는 번들러가 그림 파일을 가져오는 지정자(@haekii-studio/ui-assets/empty-state/…)로 import 한다.
import contract from "@haekii-studio/ui-styles/contract";
import type { Values } from "../../model/sandbox";
import type { Impl } from "../../model/types";
import {
  EMPTY_STATE_ART_BASE,
  emptyStateArtPath,
  emptyStateText,
  type EmptyStateValues,
} from "./sandbox";

const ICON = '<svg slot="illustration" aria-hidden="true">…</svg>';
const sizeDefault =
  contract.emptyState.size.kind === "enum" ? contract.emptyState.size.default : null;

/** 그림 경로를 import 이름으로 바꾼다. "modern-3d/not-found-02.webp" → modern3dNotFound02 */
const artName = (path: string) =>
  path
    .replace(/\.webp$/, "")
    .split(/[/-]/)
    .map((part, index) => (index === 0 ? part : part[0].toUpperCase() + part.slice(1)))
    .join("");

function sizeAttr(item: EmptyStateValues, spread: string | null) {
  // 기본값은 적지 않는다. 다만 펼쳐 비교하는 축은 줄마다 차이가 보이도록 늘 적는다.
  return spread === "size" || item.size !== sizeDefault ? ` size="${item.size}"` : "";
}

function markup(item: EmptyStateValues, impl: "wc" | "angular", spread: string | null) {
  const text = emptyStateText(item);
  const path = emptyStateArtPath(item);
  const lines: string[] = [];
  if (path)
    lines.push(
      `  <div slot="illustration" data-art="${item.art}"><img src="${EMPTY_STATE_ART_BASE}${path}" alt="" /></div>`,
    );
  else if (item.icon) lines.push(`  ${ICON}`);
  lines.push(`  <h3>${text.title}</h3>`, `  <p>${text.description}</p>`);
  const buttons: string[] = [];
  const button = (attrs: string, label: string) =>
    impl === "wc"
      ? `<hkui-button ${attrs}>${label}</hkui-button>`
      : `<button hkuiButton ${attrs}>${label}</button>`;
  if (!item.withoutAction) buttons.push(button('color="brand"', text.action));
  if (item.secondary) buttons.push(button('variant="outlined"', text.secondary));
  if (buttons.length > 0)
    lines.push(`  <div slot="actions">`, ...buttons.map((line) => `    ${line}`), `  </div>`);
  const open =
    impl === "wc"
      ? `<hkui-empty-state${sizeAttr(item, spread)}>`
      : `<div hkuiEmptyState${sizeAttr(item, spread)}>`;
  const close = impl === "wc" ? "</hkui-empty-state>" : "</div>";
  return [open, ...lines, close].join("\n");
}

function react(item: EmptyStateValues, spread: string | null) {
  const text = emptyStateText(item);
  const path = emptyStateArtPath(item);
  const props: string[] = [];
  const size = sizeAttr(item, spread).trim();
  if (size) props.push(size);
  if (path) {
    props.push(`art="${item.art}"`, `illustration={<img src={${artName(path)}} alt="" />}`);
  } else if (item.icon) {
    props.push(`illustration={<svg aria-hidden="true">…</svg>}`);
  }
  props.push(`title="${text.title}"`, `description="${text.description}"`);
  const buttons: string[] = [];
  if (!item.withoutAction) buttons.push(`<Button color="brand">${text.action}</Button>`);
  if (item.secondary) buttons.push(`<Button variant="outlined">${text.secondary}</Button>`);
  if (buttons.length === 1) props.push(`actions={${buttons[0]}}`);
  if (buttons.length > 1)
    props.push(
      ["actions={", "  <>", ...buttons.map((line) => `    ${line}`), "  </>", "}"].join("\n  "),
    );
  return ["<EmptyState", ...props.map((prop) => `  ${prop}`), "/>"].join("\n");
}

export function emptyStateCode(items: Values[], impl: Impl, spread: string | null) {
  const values = items.map((item) => item as unknown as EmptyStateValues);
  if (impl !== "react") return values.map((item) => markup(item, impl, spread)).join("\n\n");
  // 그림은 파일 단위로 가져온다. 같은 그림은 한 번만 import 한다.
  const paths = [
    ...new Set(values.map(emptyStateArtPath).filter((path): path is string => path !== null)),
  ];
  const imports = paths.map(
    (path) => `import ${artName(path)} from "@haekii-studio/ui-assets/empty-state/${path}";`,
  );
  const body = values.map((item) => react(item, spread)).join("\n\n");
  return imports.length > 0 ? `${imports.join("\n")}\n\n${body}` : body;
}
