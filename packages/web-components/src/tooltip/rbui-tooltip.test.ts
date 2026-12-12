import { afterEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { RbuiTooltip } from "./rbui-tooltip";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<rbui-tooltip content="이름 바꾸기">
  <rbui-button label="이름 바꾸기">✎</rbui-button>
</rbui-tooltip>`;

const find = (hosts: Element[]) =>
  hosts.find((el) => el.localName === "rbui-tooltip") as RbuiTooltip;

const settle = async (host: RbuiTooltip) => {
  for (let i = 0; i < 3; i++) await host.updateComplete;
};

describe("rbui-tooltip", () => {
  it("감싼 버튼에 초점이 가면 tooltip을 띄우고 aria-describedby로 잇는다", async () => {
    const host = find(await mount(MARKUP));
    await settle(host);
    const button = host.querySelector("button")!;
    const tip = host.querySelector<HTMLElement>(".rbui-tooltip")!;
    expect(tip.hidden).toBe(true);
    expect(tip.getAttribute("role")).toBe("tooltip");
    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    await settle(host);
    expect(tip.hidden).toBe(false);
    expect(button.getAttribute("aria-describedby")).toBe(tip.id);
    expect(tip.textContent?.trim()).toBe("이름 바꾸기");
    await userEvent.keyboard("{Escape}");
    await settle(host);
    expect(tip.hidden).toBe(true);
  });

  it("띄운 상태에서 접근성 규칙 위반이 없다", async () => {
    const host = find(await mount(MARKUP));
    await settle(host);
    host.show();
    await settle(host);
    expect(await axeViolations()).toEqual([]);
  });
});
