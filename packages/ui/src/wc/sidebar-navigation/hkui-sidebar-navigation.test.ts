import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";

afterEach(() => {
  document.body.replaceChildren();
});

const ICON = `<svg class="hkui-sidebar-navigation-icon" aria-hidden="true" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor"/></svg>`;

const item = (label: string, attributes: string, extra = "") =>
  `<a class="hkui-sidebar-navigation-item" ${attributes}>${ICON}<span class="hkui-sidebar-navigation-label">${label}</span>${extra}</a>`;

const MARKUP = (attributes = "") => `<hkui-sidebar-navigation ${attributes}>
  <div class="hkui-sidebar-navigation-header">작업 공간</div>
  <div class="hkui-sidebar-navigation-body">
    <section class="hkui-sidebar-navigation-group" aria-labelledby="nav-work">
      <h2 id="nav-work" class="hkui-sidebar-navigation-heading">업무</h2>
      <ul class="hkui-sidebar-navigation-list">
        <li>${item("개요", 'href="/overview"', '<span class="hkui-sidebar-navigation-end"><kbd>⌘K</kbd></span>')}</li>
        <li>${item("일정", 'href="/schedule" aria-current="page"', '<span class="hkui-sidebar-navigation-badge">3</span>')}</li>
        <li>${item("보관함", 'role="link" aria-disabled="true"')}</li>
      </ul>
    </section>
    <details class="hkui-sidebar-navigation-group" open>
      <summary class="hkui-sidebar-navigation-heading">프로젝트</summary>
      <ul class="hkui-sidebar-navigation-list">
        <li>
          ${item("디자인 시스템", 'href="/projects/design-system"')}
          <ul class="hkui-sidebar-navigation-list">
            <li>${item("컴포넌트", 'href="/projects/design-system/components"')}</li>
          </ul>
        </li>
      </ul>
    </details>
  </div>
  <div class="hkui-sidebar-navigation-footer">
    <ul class="hkui-sidebar-navigation-list">
      <li>${item("팀 설정", 'href="/settings"')}</li>
    </ul>
  </div>
</hkui-sidebar-navigation>`;

describe("hkui-sidebar-navigation", () => {
  it("nav를 그리고 쓰는 쪽 내용을 그대로 옮기며 속성을 data 속성으로 옮긴다", async () => {
    const [host] = await mount(MARKUP('size="s"'));
    const nav = host.querySelector<HTMLElement>(".hkui-sidebar-navigation")!;
    expect(nav.localName).toBe("nav");
    expect(nav.getAttribute("aria-label")).toBe("주 메뉴");
    expect(nav.dataset.size).toBe("s");
    expect(nav.hasAttribute("data-collapsed")).toBe(false);
    expect([...nav.children].map((child) => child.className)).toEqual([
      "hkui-sidebar-navigation-header",
      "hkui-sidebar-navigation-body",
      "hkui-sidebar-navigation-footer",
    ]);
    expect(nav.querySelectorAll(".hkui-sidebar-navigation-item")).toHaveLength(6);
    expect(getComputedStyle(host).display).toBe("contents");
    expect(getComputedStyle(nav).flexDirection).toBe("column");
  });

  it("현재 위치를 굵게 칠하고 비활성 항목은 누를 수 없게 그리며 접근성 규칙을 지킨다", async () => {
    const [host] = await mount(MARKUP());
    const current = host.querySelector<HTMLElement>('[aria-current="page"]')!;
    const plain = host.querySelector<HTMLElement>('[href="/overview"]')!;
    const disabled = host.querySelector<HTMLElement>('[aria-disabled="true"]')!;
    expect(getComputedStyle(current).fontWeight).toBe("600");
    expect(getComputedStyle(plain).fontWeight).toBe("400");
    expect(getComputedStyle(current).backgroundColor).not.toBe(
      getComputedStyle(plain).backgroundColor,
    );
    expect(getComputedStyle(disabled).cursor).toBe("not-allowed");
    expect(getComputedStyle(disabled).color).not.toBe(getComputedStyle(plain).color);
    const heading = host.querySelector<HTMLElement>("h2")!;
    expect(getComputedStyle(heading).fontWeight).toBe("600");
    expect(await axeViolations()).toEqual([]);
  });

  it("접는 묶음은 제목을 누르면 접히고 끝의 꺾쇠는 CSS로 그린다", async () => {
    const [host] = await mount(MARKUP());
    const details = host.querySelector("details")!;
    const summary = details.querySelector("summary")!;
    expect(getComputedStyle(summary).listStyleType).toBe("none");
    expect(getComputedStyle(summary, "::after").content).toBe('""');
    const openRotate = getComputedStyle(summary, "::after").rotate;
    summary.click();
    expect(details.open).toBe(false);
    // 꺾쇠는 돌아가는 전환이 있어, 끝난 모습을 본다.
    for (const animation of document.getAnimations()) animation.finish();
    expect(getComputedStyle(summary, "::after").rotate).not.toBe(openRotate);
    summary.click();
    expect(details.open).toBe(true);
  });

  it("하위 메뉴는 들여쓰고 가이드선을 긋는다", async () => {
    const [host] = await mount(MARKUP());
    const nested = host.querySelector<HTMLElement>(
      ".hkui-sidebar-navigation-list .hkui-sidebar-navigation-list",
    )!;
    const style = getComputedStyle(nested);
    expect(parseFloat(style.marginInlineStart)).toBeGreaterThan(0);
    expect(parseFloat(style.borderInlineStartWidth)).toBeGreaterThan(0);
  });

  it("접힌 레일은 이름을 화면에서만 숨겨 그대로 읽히고, 속성을 바꾸면 다시 그린다", async () => {
    const [host] = await mount(MARKUP('label="작업 메뉴"'));
    const nav = host.querySelector<HTMLElement>("nav")!;
    expect(nav.getAttribute("aria-label")).toBe("작업 메뉴");
    const label = host.querySelector<HTMLElement>(".hkui-sidebar-navigation-label")!;
    expect(getComputedStyle(label).position).toBe("static");

    host.setAttribute("collapsed", "");
    await (host as HTMLElement & { updateComplete: Promise<boolean> }).updateComplete;
    expect(nav.hasAttribute("data-collapsed")).toBe(true);
    // 내용은 다시 그려도 그대로 남는다.
    expect(nav.querySelectorAll(".hkui-sidebar-navigation-item")).toHaveLength(6);
    expect(getComputedStyle(label).position).toBe("absolute");
    expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    const end = host.querySelector<HTMLElement>(".hkui-sidebar-navigation-end")!;
    expect(getComputedStyle(end).position).toBe("absolute");
    expect(end.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    const badge = host.querySelector<HTMLElement>(".hkui-sidebar-navigation-badge")!;
    expect(getComputedStyle(badge).display).toBe("flex");
    expect(getComputedStyle(badge).alignItems).toBe("center");
    expect(getComputedStyle(label).display).not.toBe("none");
    expect(getComputedStyle(host.querySelector("h2")!).display).toBe("none");
    const nested = host.querySelector(
      ".hkui-sidebar-navigation-list .hkui-sidebar-navigation-list",
    )!;
    expect(getComputedStyle(nested).display).toBe("none");
    const square = host.querySelector<HTMLElement>('[href="/overview"]')!.getBoundingClientRect();
    expect(Math.round(square.width)).toBe(Math.round(square.height));
    const badged = host.querySelector<HTMLElement>('[aria-current="page"]')!;
    expect(getComputedStyle(badged, "::after").content).toBe('""');
    expect(await axeViolations()).toEqual([]);
  });
});
