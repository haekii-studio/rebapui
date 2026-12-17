import { configureIcons, resetIcons } from "../../core/utils/icons";
import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiCallout } from "./hkui-callout";

afterEach(() => {
  document.body.replaceChildren();
  resetIcons();
});

const defaultIcon = (host: Element) => host.querySelector("[data-hkui-default-icon]");

const MARKUP = `<hkui-callout color="warning" variant="outlined" size="s">
  <svg slot="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
  <strong>저장 공간이 거의 찼습니다</strong>
  <p>남은 공간이 5% 아래입니다.</p>
</hkui-callout>`;

describe("hkui-callout", () => {
  it("안쪽 상자에 내용을 옮기고 속성을 data 속성으로 옮긴다", async () => {
    const [host] = await mount(MARKUP);
    const box = host.querySelector<HTMLElement>(".hkui-callout")!;
    expect(box.dataset.color).toBe("warning");
    expect(box.dataset.variant).toBe("outlined");
    expect(box.dataset.size).toBe("s");
    expect(box.querySelector("strong")!.textContent).toBe("저장 공간이 거의 찼습니다");
    expect(box.querySelector('[slot="icon"]')).not.toBeNull();
  });

  it("아이콘은 첫 열, 내용은 그 옆 열에 놓이고 접근성 규칙 위반이 없다", async () => {
    const [host] = await mount(MARKUP);
    const box = host.querySelector<HTMLElement>(".hkui-callout")!;
    expect(getComputedStyle(host).display).toBe("contents");
    expect(getComputedStyle(box).display).toBe("grid");
    const icon = box.querySelector("svg")!.getBoundingClientRect();
    const title = box.querySelector("strong")!.getBoundingClientRect();
    const text = box.querySelector("p")!.getBoundingClientRect();
    expect(title.left).toBeGreaterThan(icon.right);
    expect(text.left).toBe(title.left);
    expect(await axeViolations()).toEqual([]);
  });

  it("아이콘이 없으면 내용이 한 열을 다 쓴다", async () => {
    const [host] = await mount(`<hkui-callout color="neutral"><p>참고하세요.</p></hkui-callout>`);
    const box = host.querySelector<HTMLElement>(".hkui-callout")!;
    expect(box.querySelector('[slot="icon"]')).toBeNull();
    expect(getComputedStyle(box).gridTemplateColumns.split(" ")).toHaveLength(1);
  });

  it("색에 맞는 기본 아이콘을 첫 열에 그리고, 색을 바꾸면 아이콘도 바뀐다", async () => {
    const [host] = (await mount(`<hkui-callout><p>참고하세요.</p></hkui-callout>`)) as [
      HkuiCallout,
    ];
    const box = host.querySelector<HTMLElement>(".hkui-callout")!;
    const icon = defaultIcon(host)!;
    expect(icon.getAttribute("slot")).toBe("icon");
    expect(icon.getAttribute("aria-hidden")).toBe("true");
    expect(icon.parentElement).toBe(box);
    expect(icon.querySelector("svg")).not.toBeNull();
    expect(getComputedStyle(box).gridTemplateColumns.split(" ")).toHaveLength(2);
    const info = icon.innerHTML;

    host.color = "danger";
    await host.updateComplete;
    expect(defaultIcon(host)!.innerHTML).not.toBe(info);

    host.color = "neutral";
    await host.updateComplete;
    expect(defaultIcon(host)).toBeNull();
    expect(box.querySelector("p")!.textContent).toBe("참고하세요.");
    expect(await axeViolations()).toEqual([]);
  });

  it("hide-icon이면 기본 아이콘을 그리지 않는다", async () => {
    const [host] = (await mount(
      `<hkui-callout color="success" hide-icon><p>보냈습니다.</p></hkui-callout>`,
    )) as [HkuiCallout];
    expect(host.hideIcon).toBe(true);
    expect(defaultIcon(host)).toBeNull();
    host.hideIcon = false;
    await host.updateComplete;
    expect(defaultIcon(host)).not.toBeNull();
  });

  it("직접 넣은 slot=icon이 있으면 기본 아이콘 대신 그것을 쓴다", async () => {
    const [host] = await mount(MARKUP);
    expect(defaultIcon(host)).toBeNull();
    expect(host.querySelectorAll('[slot="icon"]')).toHaveLength(1);
  });

  it("전역 아이콘 설정을 바꾸면 붙어 있는 콜아웃의 기본 아이콘이 바뀐다", async () => {
    const [host] = (await mount(`<hkui-callout color="warning"><p>주의</p></hkui-callout>`)) as [
      HkuiCallout,
    ];
    configureIcons({ warning: '<svg viewBox="0 0 24 24" class="custom-warning"></svg>' });
    await host.updateComplete;
    expect(defaultIcon(host)!.querySelector("svg.custom-warning")).not.toBeNull();
  });

  it("본문을 .hkui-callout-body로 감싸 텍스트와 인라인 요소가 2열로 깨지지 않는다", async () => {
    const [host] = await mount(
      `<hkui-callout color="brand"><strong>연동</strong> — <code>/mcp</code>와 <a href="#setup">설정</a>을 확인하세요.</hkui-callout>`,
    );
    const box = host.querySelector<HTMLElement>(".hkui-callout")!;
    const icon = box.querySelector<HTMLElement>('[slot="icon"]')!.getBoundingClientRect();
    const body = box.querySelector<HTMLElement>(".hkui-callout-body")!;
    expect(body.parentElement).toBe(box);
    expect(body.getBoundingClientRect().left).toBeGreaterThan(icon.right);
    expect(body.querySelector("code")!.getBoundingClientRect().left).toBeGreaterThan(icon.right);
    expect(body.textContent).toContain("/mcp");
    expect(await axeViolations()).toEqual([]);
  });
});
