import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiCheckbox } from "./hkui-checkbox";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<label>
  <hkui-checkbox size="s"><input type="checkbox" name="notify" checked /></hkui-checkbox>
  알림 받기
</label>`;

describe("hkui-checkbox", () => {
  it("쓰는 쪽이 둔 체크박스를 그대로 두고 모양 클래스와 크기만 입힌다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiCheckbox];
    const input = host.querySelector("input")!;
    expect(host.children).toHaveLength(1);
    expect(input.className).toBe("hkui-checkbox");
    expect(input.dataset.size).toBe("s");
    expect(host.checked).toBe(true);
  });

  it("일부만 켬과 잘못된 값을 안쪽 input에 옮기고, 글자를 눌러도 켜고 끈다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiCheckbox];
    host.indeterminate = true;
    host.invalid = true;
    await host.updateComplete;
    const input = host.querySelector("input")!;
    expect(input.indeterminate).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    document.querySelector("label")!.click();
    expect(input.checked).toBe(false);
  });

  it("디자인 시스템 CSS가 적용되고, 태그는 배치에 끼어들지 않으며, 접근성 규칙을 어기지 않는다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiCheckbox];
    expect(getComputedStyle(host).display).toBe("contents");
    expect(getComputedStyle(host.querySelector("input")!).appearance).toBe("none");
    expect(await axeViolations()).toEqual([]);
  });
});
