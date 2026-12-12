import { afterEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { RbuiRadioGroup } from "./rbui-radio-group";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<rbui-radio-group label="공개 범위" name="visibility" size="s" orientation="horizontal">
  <option value="private">나만</option>
  <option value="team" selected>팀</option>
  <option value="all" disabled>전체</option>
</rbui-radio-group>`;

describe("rbui-radio-group", () => {
  it("option을 진짜 라디오 묶음으로 바꾸고 고른 값을 따른다", async () => {
    const [host] = (await mount(MARKUP)) as [RbuiRadioGroup];
    const group = host.querySelector<HTMLElement>(".rbui-radio-group")!;
    expect(group.getAttribute("role")).toBe("radiogroup");
    expect(group.getAttribute("aria-label")).toBe("공개 범위");
    expect(group.dataset.size).toBe("s");
    expect(group.dataset.orientation).toBe("horizontal");
    const radios = [...host.querySelectorAll<HTMLInputElement>("input")];
    expect(radios.map((radio) => radio.checked)).toEqual([false, true, false]);
    expect(radios[2].disabled).toBe(true);
    expect(host.value).toBe("team");
  });

  it("방향키로 옮기면 값이 바뀌고 change가 올라온다", async () => {
    const [host] = (await mount(MARKUP)) as [RbuiRadioGroup];
    let changed = 0;
    host.addEventListener("change", () => changed++);
    host.querySelectorAll<HTMLInputElement>("input")[1].focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(host.value).toBe("private");
    expect(changed).toBe(1);
  });

  it("접근성 규칙을 어기지 않는다", async () => {
    await mount(MARKUP);
    expect(await axeViolations()).toEqual([]);
  });
});
