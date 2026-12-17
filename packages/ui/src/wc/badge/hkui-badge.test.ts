import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<hkui-badge color="success" variant="outlined" size="s" shape="rounded">
  <svg slot="end" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
  진행 중
</hkui-badge>`;

describe("hkui-badge", () => {
  it("안쪽 표지에 내용을 옮기고 속성을 data 속성으로 옮긴다", async () => {
    const [host] = await mount(MARKUP);
    const badge = host.querySelector<HTMLElement>(".hkui-badge")!;
    expect(badge.localName).toBe("span");
    expect(badge.dataset.color).toBe("success");
    expect(badge.dataset.variant).toBe("outlined");
    expect(badge.dataset.size).toBe("s");
    expect(badge.dataset.shape).toBe("rounded");
    expect(badge.textContent!.trim()).toBe("진행 중");
    expect(getComputedStyle(host).display).toBe("contents");
  });

  it("뒤 아이콘은 글자 뒤에 놓이고 접근성 규칙 위반이 없다", async () => {
    const [host] = await mount(
      `<p>상태 ${MARKUP}</p><p><hkui-badge color="brand" variant="accent">3</hkui-badge></p>`,
    );
    const badge = host.querySelector<HTMLElement>(".hkui-badge")!;
    const icon = badge.querySelector("svg")!.getBoundingClientRect();
    const text = [...badge.childNodes].find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim(),
    )!;
    const range = document.createRange();
    range.selectNode(text);
    expect(icon.left).toBeGreaterThan(range.getBoundingClientRect().left);
    expect(await axeViolations()).toEqual([]);
  });

  it("숫자 하나만 넣으면 폭이 높이보다 좁아지지 않는다", async () => {
    await mount(`<hkui-badge>3</hkui-badge>`);
    const box = document.querySelector(".hkui-badge")!.getBoundingClientRect();
    expect(box.width).toBeGreaterThanOrEqual(box.height);
  });

  it("속성을 바꾸면 다시 그린다", async () => {
    const [host] = await mount(`<hkui-badge>검토</hkui-badge>`);
    host.setAttribute("color", "warning");
    await (host as HTMLElement & { updateComplete: Promise<boolean> }).updateComplete;
    expect(host.querySelector<HTMLElement>(".hkui-badge")!.dataset.color).toBe("warning");
  });
});
