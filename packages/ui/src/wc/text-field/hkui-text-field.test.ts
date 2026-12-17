import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiTextField } from "./hkui-text-field";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<label for="title">제목</label>
<hkui-text-field size="s">
  <input id="title" name="title" placeholder="문서 제목" value="주간 회의" />
</hkui-text-field>`;

describe("hkui-text-field", () => {
  it("쓰는 쪽이 둔 input을 그대로 두고 모양 클래스와 크기만 입힌다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiTextField];
    const input = host.querySelector("input")!;
    expect(host.children).toHaveLength(1);
    expect(input.className).toBe("hkui-text-field");
    expect(input.name).toBe("title");
    expect(input.dataset.size).toBe("s");
    expect(host.value).toBe("주간 회의");
  });

  it("오류 상태·스타일을 안쪽 input에 옮긴다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiTextField];
    host.invalid = true;
    host.variant = "filled";
    await host.updateComplete;
    const input = host.querySelector("input")!;
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.dataset.variant).toBe("filled");
    host.invalid = false;
    await host.updateComplete;
    expect(input.hasAttribute("aria-invalid")).toBe(false);
  });

  it("디자인 시스템 CSS가 적용되고, 태그는 배치에 끼어들지 않으며, 접근성 규칙을 어기지 않는다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiTextField];
    expect(getComputedStyle(host).display).toBe("contents");
    expect(getComputedStyle(host.querySelector("input")!).borderStyle).toBe("solid");
    expect(await axeViolations()).toEqual([]);
  });

  it("slot=start·end가 있으면 태그 자신이 앞뒤 아이콘을 담는 칸이 된다", async () => {
    const [host] = (await mount(`<hkui-text-field size="l" variant="filled">
      <span slot="start" aria-hidden="true"><svg viewBox="0 0 24 24"></svg></span>
      <input aria-label="검색" value="회의록" />
      <span slot="end"><button type="button" aria-label="지우기">×</button></span>
    </hkui-text-field>`)) as [HkuiTextField];
    const input = host.input!;
    expect(host.classList.contains("hkui-text-field-control")).toBe(true);
    expect(host.dataset.variant).toBe("filled");
    expect(host.dataset.size).toBe("l");
    expect(getComputedStyle(host).display).toBe("flex");
    expect(getComputedStyle(host).borderStyle).toBe("solid");
    expect(input.className).toBe("hkui-text-field");
    expect(getComputedStyle(input).borderStyle).toBe("none");
    expect(host.value).toBe("회의록");
    host.value = "일정";
    expect(input.value).toBe("일정");
    const start = host.querySelector<HTMLElement>('[slot="start"]')!.getBoundingClientRect();
    const box = input.getBoundingClientRect();
    const end = host.querySelector<HTMLElement>('[slot="end"]')!.getBoundingClientRect();
    expect(start.right).toBeLessThanOrEqual(box.left);
    expect(end.left).toBeGreaterThanOrEqual(box.right);
    expect(end.bottom).toBeLessThanOrEqual(host.getBoundingClientRect().bottom);
    expect(await axeViolations()).toEqual([]);
  });

  it("앞뒤 요소를 빼면 다시 입력 칸만 칠한다", async () => {
    const [host] = (await mount(`<hkui-text-field size="s">
      <span slot="start" aria-hidden="true">#</span>
      <input aria-label="태그" />
    </hkui-text-field>`)) as [HkuiTextField];
    expect(host.classList.contains("hkui-text-field-control")).toBe(true);
    host.querySelector('[slot="start"]')!.remove();
    await new Promise((resolve) => setTimeout(resolve, 0));
    await host.updateComplete;
    expect(host.classList.contains("hkui-text-field-control")).toBe(false);
    expect(host.hasAttribute("data-size")).toBe(false);
    expect(getComputedStyle(host).display).toBe("contents");
    expect(host.input!.dataset.size).toBe("s");
  });

  it("감싼 칸이 안쪽 input의 비활성·오류 상태를 따른다", async () => {
    const [host] = (await mount(`<hkui-text-field invalid>
      <span slot="end" aria-hidden="true">원</span>
      <input aria-label="금액" disabled />
    </hkui-text-field>`)) as [HkuiTextField];
    expect(host.input!.getAttribute("aria-invalid")).toBe("true");
    expect(getComputedStyle(host).cursor).toBe("not-allowed");
  });

  it("DOM에 붙는 순간 동기적으로 클래스를 입혀 첫 페인트에 기본 테두리가 비치지 않게 한다", () => {
    const host = document.createElement("hkui-text-field") as HkuiTextField;
    host.setAttribute("size", "s");
    const input = document.createElement("input");
    input.setAttribute("aria-label", "제목");
    host.append(input);
    document.body.append(host);
    expect(input.classList.contains("hkui-text-field")).toBe(true);
    expect(input.dataset.size).toBe("s");
  });
});
