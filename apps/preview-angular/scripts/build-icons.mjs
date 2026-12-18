// 사이트가 쓰는 Solar 아이콘만 @iconify-json/solar에서 미리 뽑아 dist/solar-icons.js로 만든다.
// 클라이언트 번들에 전체 Solar JSON(수 MB)이 실리지 않도록 빌드 때 필요한 조각만 추린다(ADR 0029 · 0057).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import solar from "@iconify-json/solar/icons.json" with { type: "json" };
import { getIconData, iconToSVG } from "@iconify/utils";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siteIconsPath = join(root, "../site/src/shared/config/site-icons.ts");

const siteIconsSource = readFileSync(siteIconsPath, "utf8");
const block = siteIconsSource.match(/export const SITE_ICONS = \{([\s\S]*?)\} as const;/)?.[1];
if (!block) throw new Error("site-icons.ts에서 SITE_ICONS를 찾지 못했습니다.");

const entries = {};
for (const match of block.matchAll(/(?:"([^"]+)"|([a-zA-Z0-9_-]+))\s*:\s*"([^"]+)"/g)) {
  const key = match[1] ?? match[2];
  const solarName = `${match[3]}-linear`;
  const data = getIconData(solar, solarName);
  if (!data) throw new Error(`Solar 아이콘에 없는 이름입니다: ${solarName}`);
  const { attributes, body } = iconToSVG(data);
  entries[key] = { viewBox: attributes.viewBox, body };
}

mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(
  join(root, "dist/solar-icons.js"),
  `export const SOLAR_ICONS = ${JSON.stringify(entries)};\n`,
);
writeFileSync(
  join(root, "dist/solar-icons.d.ts"),
  `import type { IconName } from "../../site/src/shared/config/site-icons";\nexport declare const SOLAR_ICONS: Readonly<Record<IconName, { readonly viewBox: string; readonly body: string }>>;\n`,
);
console.log(`dist/solar-icons.js: Solar 아이콘 ${Object.keys(entries).length}종`);
