/** 문서 전체에 스타일시트를 한 번만 붙인다. Shadow DOM을 쓰지 않으므로 문서에 붙이면 모든 태그에 닿는다. */
const adopted = new Set<string>();

export function adoptStyles(id: string, css: string) {
  if (adopted.has(id)) return;
  adopted.add(id);
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
}
