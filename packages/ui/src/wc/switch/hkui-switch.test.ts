import { afterEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiSwitch } from "./hkui-switch";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<label>
  <hkui-switch size="s"><input type="checkbox" name="alerts" /></hkui-switch>
  알림
</label>`;

describe("hkui-switch", () => {
  it("안쪽 체크박스를 스위치 역할과 모양으로 바꾼다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiSwitch];
    const input = host.querySelector("input")!;
    expect(input.className).toBe("hkui-switch");
    expect(input.getAttribute("role")).toBe("switch");
    expect(input.dataset.size).toBe("s");
  });

  it("Space로 켜고 끈다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiSwitch];
    const input = host.querySelector("input")!;
    input.focus();
    await userEvent.keyboard(" ");
    expect(host.checked).toBe(true);
    await userEvent.keyboard(" ");
    expect(host.checked).toBe(false);
  });

  it("접근성 규칙을 어기지 않는다", async () => {
    await mount(MARKUP);
    expect(await axeViolations()).toEqual([]);
  });
});
