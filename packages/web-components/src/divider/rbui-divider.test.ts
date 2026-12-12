import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";

afterEach(() => {
  document.body.replaceChildren();
});

type Host = HTMLElement & { updateComplete: Promise<boolean> };

describe("rbui-divider", () => {
  it("글자 없는 가로선은 hr로 그리고 담는 칸 폭을 채운다", async () => {
    const [host] = await mount(`<div style="width: 200px"><rbui-divider></rbui-divider></div>`);
    const line = host.querySelector<HTMLElement>(".rbui-divider")!;
    expect(line.localName).toBe("hr");
    expect(line.hasAttribute("aria-hidden")).toBe(false);
    expect(line.getBoundingClientRect().width).toBe(200);
    expect(line.getBoundingClientRect().height).toBeGreaterThan(0);
    expect(getComputedStyle(host).display).toBe("contents");
  });

  it("꾸밈 선은 스크린 리더가 읽지 않는다", async () => {
    const [horizontal, vertical] = await mount(
      `<rbui-divider decorative></rbui-divider><rbui-divider decorative orientation="vertical"></rbui-divider>`,
    );
    expect(horizontal.querySelector("hr")!.getAttribute("aria-hidden")).toBe("true");
    const div = vertical.querySelector("div.rbui-divider")!;
    expect(div.getAttribute("role")).toBe("none");
    expect(div.hasAttribute("aria-orientation")).toBe(false);
  });

  it("세로선은 separator로 그리고 flex 줄 높이만큼 늘어난다", async () => {
    const [host] = await mount(
      `<div style="display: flex; height: 40px"><span>보기</span><rbui-divider orientation="vertical"></rbui-divider><span>정렬</span></div>`,
    );
    const line = host.querySelector<HTMLElement>(".rbui-divider")!;
    expect(line.localName).toBe("div");
    expect(line.getAttribute("role")).toBe("separator");
    expect(line.getAttribute("aria-orientation")).toBe("vertical");
    expect(line.dataset.orientation).toBe("vertical");
    expect(line.getBoundingClientRect().height).toBe(40);
    expect(line.getBoundingClientRect().width).toBeGreaterThan(0);
  });

  it("글자를 넣으면 가운데 두고 양옆으로 선을 이으며 접근성 규칙 위반이 없다", async () => {
    const [host] = await mount(
      `<div style="width: 300px"><rbui-divider><span>또는</span></rbui-divider></div>`,
    );
    const line = host.querySelector<HTMLElement>(".rbui-divider")!;
    expect(line.localName).toBe("div");
    expect(line.getAttribute("role")).toBe("separator");
    expect(line.querySelector("span")!.textContent).toBe("또는");
    expect(getComputedStyle(line).display).toBe("flex");
    expect(getComputedStyle(line, "::before").flexGrow).toBe("1");
    expect(await axeViolations()).toEqual([]);
  });

  it("글자를 넣은 가로선은 flex 줄·가운데 맞춤 격자 안에서도 칸 폭을 채운다", async () => {
    const [flexRow, grid] = await mount(
      `<div style="display: flex; justify-content: center; width: 300px"><rbui-divider><span>또는</span></rbui-divider></div>` +
        `<div style="display: grid; place-items: center; width: 300px"><rbui-divider><span>또는</span></rbui-divider></div>`,
    );
    for (const host of [flexRow, grid]) {
      const line = host.querySelector<HTMLElement>(".rbui-divider")!;
      expect(line.getBoundingClientRect().width).toBe(300);
      expect(parseFloat(getComputedStyle(line, "::before").width)).toBeGreaterThan(0);
      expect(parseFloat(getComputedStyle(line, "::after").width)).toBeGreaterThan(0);
    }
  });

  it("선 모양을 data-variant로 넘기고, 실선 밖의 모양은 mask로 오려 낸다", async () => {
    const [solid, dashed, dotted, wavy] = await mount(
      `<rbui-divider></rbui-divider><rbui-divider variant="dashed"></rbui-divider>` +
        `<rbui-divider variant="dotted"></rbui-divider><rbui-divider variant="wavy"></rbui-divider>`,
    );
    const line = (host: HTMLElement) => host.querySelector<HTMLElement>(".rbui-divider")!;
    expect(line(solid).hasAttribute("data-variant")).toBe(false);
    expect(getComputedStyle(line(solid)).maskImage).toBe("none");
    expect(line(dashed).localName).toBe("hr");
    expect(line(dashed).dataset.variant).toBe("dashed");
    expect(getComputedStyle(line(dashed)).maskImage).toContain("repeating-linear-gradient");
    expect(line(dotted).dataset.variant).toBe("dotted");
    expect(getComputedStyle(line(dotted)).maskImage).toContain("radial-gradient");
    expect(line(dotted).getBoundingClientRect().height).toBeGreaterThanOrEqual(2);
    expect(line(wavy).dataset.variant).toBe("wavy");
    expect(getComputedStyle(line(wavy)).maskImage).toContain("data:image/svg+xml");
    expect(line(wavy).getBoundingClientRect().height).toBe(6);
  });

  it("글자를 넣은 가로선과 세로선도 선 모양을 따른다", async () => {
    const [labeled, vertical] = await mount(
      `<div style="width: 300px"><rbui-divider variant="dashed"><span>또는</span></rbui-divider></div>` +
        `<div style="display: flex; height: 40px"><span>보기</span><rbui-divider orientation="vertical" variant="wavy"></rbui-divider><span>정렬</span></div>`,
    );
    const line = labeled.querySelector<HTMLElement>(".rbui-divider")!;
    expect(line.dataset.variant).toBe("dashed");
    expect(line.querySelector("span")!.textContent).toBe("또는");
    expect(getComputedStyle(line, "::before").maskImage).toContain("repeating-linear-gradient");
    const upright = vertical.querySelector<HTMLElement>(".rbui-divider")!;
    expect(upright.dataset.orientation).toBe("vertical");
    expect(upright.dataset.variant).toBe("wavy");
    expect(upright.getBoundingClientRect().width).toBe(6);
    expect(upright.getBoundingClientRect().height).toBe(40);
    expect(getComputedStyle(upright).maskImage).toContain("data:image/svg+xml");
  });

  it("방향을 바꿔도 다시 그리고 이름표를 잃지 않는다", async () => {
    const [host] = (await mount(`<rbui-divider><span>또는</span></rbui-divider>`)) as Host[];
    host.setAttribute("orientation", "vertical");
    await host.updateComplete;
    expect(host.querySelector<HTMLElement>(".rbui-divider")!.dataset.orientation).toBe("vertical");
    host.removeAttribute("orientation");
    await host.updateComplete;
    expect(host.querySelector(".rbui-divider span")!.textContent).toBe("또는");
  });
});
