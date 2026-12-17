import { describe, expect, it } from "vitest";
import {
  getIcon,
  ICON_CATEGORIES,
  ICON_CATEGORY_LABELS,
  ICON_MAP,
  ICON_NAMES,
  ICON_VARIANTS,
  ICONS,
  iconBody,
  iconDataUri,
  iconsForCore,
  listIcons,
  renderIconSvg,
} from "./icons";

describe("자체 Soft Squircle 아이콘", () => {
  it("80종이 7개 분류에 빠짐없이 들어가고 이름이 겹치지 않는다", () => {
    expect(ICONS).toHaveLength(80);
    expect(ICON_NAMES).toHaveLength(80);
    expect(new Set(ICON_NAMES).size).toBe(80);
    expect(ICON_VARIANTS).toEqual(["linear", "duotone", "solid"]);
    expect(ICON_CATEGORIES).toHaveLength(7);

    let sum = 0;
    for (const category of ICON_CATEGORIES) {
      expect(ICON_CATEGORY_LABELS[category]).toBeTruthy();
      const group = listIcons(category);
      expect(group.length).toBeGreaterThan(0);
      sum += group.length;
    }
    expect(sum).toBe(80);
    expect(listIcons()).toHaveLength(80);
  });

  it("모든 아이콘이 세 표현 모두 안전한 SVG를 만들고 내부 id나 고정 색을 쓰지 않는다", () => {
    for (const name of ICON_NAMES) {
      expect(getIcon(name)).toBe(ICON_MAP[name]);
      for (const variant of ICON_VARIANTS) {
        const body = iconBody(name, variant);
        expect(body.length).toBeGreaterThan(10);
        const svg = renderIconSvg(name, { variant });
        expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"')).toBe(
          true,
        );
        expect(svg).toContain('aria-hidden="true"');
        expect(svg).toContain('focusable="false"');
        expect(svg).not.toMatch(/\sid="/);
        expect(svg).not.toMatch(/#[0-9a-f]{3,6}/i);
      }
    }
  });

  it("크기·굵기·클래스·접근성 이름·RTL 속성과 data URI를 바르게 낸다", () => {
    const labelled = renderIconSvg("search", {
      size: 20,
      strokeWidth: 1.75,
      className: "my-icon",
      label: "검색",
    });
    expect(labelled).toContain('width="20" height="20"');
    expect(labelled).toContain('stroke-width="1.75"');
    expect(labelled).toContain('class="my-icon"');
    expect(labelled).toContain('role="img" aria-label="검색"');
    expect(labelled).not.toContain('aria-hidden="true"');

    expect(renderIconSvg("chevron-right")).toContain('data-flip-rtl=""');
    expect(renderIconSvg("calendar")).not.toContain("data-flip-rtl");

    const uri = iconDataUri("calendar", { variant: "duotone" });
    expect(uri.startsWith("data:image/svg+xml;charset=utf-8,")).toBe(true);
    expect(decodeURIComponent(uri.slice(uri.indexOf(",") + 1))).toBe(
      renderIconSvg("calendar", { variant: "duotone" }),
    );
  });

  it("iconsForCore는 코어 내장 10종 자리를 모두 채운다", () => {
    const bundle = iconsForCore("solid");
    expect(Object.keys(bundle).sort()).toEqual([
      "calendar",
      "check",
      "chevron-down",
      "chevron-left",
      "chevron-right",
      "close",
      "danger",
      "info",
      "success",
      "warning",
    ]);
    for (const svg of Object.values(bundle)) {
      expect(svg.startsWith("<svg ")).toBe(true);
    }
  });
});
