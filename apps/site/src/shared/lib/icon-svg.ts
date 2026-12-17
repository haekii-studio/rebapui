import brands from "@iconify-json/simple-icons/icons.json";
import { getIconData, iconToSVG } from "@iconify/utils";
import { iconBody, type IconName, type IconVariant } from "@haekii-studio/ui/assets/icons";

/**
 * 자체 아이콘(@haekii-studio/ui/assets/icons)의 viewBox와 안쪽 SVG. 빌드 때 펼쳐 견본 문서에 넘긴다.
 * 받는 쪽이 <svg viewBox>만 그리므로 선 속성은 안쪽 <g>에 함께 싣는다.
 */
export function iconSvg(name: IconName, variant?: IconVariant) {
  return {
    viewBox: "0 0 24 24",
    body: `<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${iconBody(name, variant)}</g>`,
  };
}

/** 브랜드 로고(Simple Icons, CC0). 자체 아이콘에는 브랜드 로고가 없어 구현 로고에만 쓴다. */
export function brandSvg(name: string) {
  const data = getIconData(brands, name);
  if (!data) throw new Error(`Simple Icons에 없는 로고입니다: ${name}`);
  const { attributes, body } = iconToSVG(data);
  return { viewBox: attributes.viewBox, body };
}
