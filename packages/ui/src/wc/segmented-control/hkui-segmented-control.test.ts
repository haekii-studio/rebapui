import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiSegmentedControl } from "./hkui-segmented-control";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<hkui-segmented-control label="보기" size="s">
  <option value="list">목록</option>
  <option value="card" selected>카드</option>
  <option value="table" disabled>표</option>
</hkui-segmented-control>`;

describe("hkui-segmented-control", () => {
  it("option을 진짜 라디오 묶음으로 바꾸고 selected를 고른 값으로 삼는다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiSegmentedControl];
    const group = host.querySelector(".hkui-segmented-control")!;
    const radios = [...host.querySelectorAll<HTMLInputElement>("input[type=radio]")];
    expect(group.getAttribute("role")).toBe("radiogroup");
    expect(group.getAttribute("aria-label")).toBe("보기");
    expect(group.getAttribute("data-size")).toBe("s");
    expect(radios.map((radio) => radio.value)).toEqual(["list", "card", "table"]);
    expect(radios.map((radio) => radio.checked)).toEqual([false, true, false]);
    expect(radios[2].disabled).toBe(true);
    expect(new Set(radios.map((radio) => radio.name)).size).toBe(1);
    expect(host.value).toBe("card");
  });

  it("라디오를 고르면 value가 바뀌고 change가 태그까지 올라온다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiSegmentedControl];
    let changed = "";
    host.addEventListener("change", () => (changed = host.value ?? ""));
    host.querySelector<HTMLInputElement>("input[value=list]")!.click();
    expect(host.value).toBe("list");
    expect(changed).toBe("list");
  });

  it("value를 바꾸면 해당 라디오가 골라진다", async () => {
    const [host] = (await mount(MARKUP)) as [HkuiSegmentedControl];
    host.value = "list";
    await host.updateComplete;
    expect(host.querySelector<HTMLInputElement>("input[value=list]")!.checked).toBe(true);
  });

  it("fit=content를 주면 각 칸을 내용 폭에 맞춘다", async () => {
    const [host] = (await mount(
      `<hkui-segmented-control label="필터" fit="content">
        <option value="all" selected>전체</option>
        <option value="pending">승인 대기 항목</option>
      </hkui-segmented-control>`,
    )) as [HkuiSegmentedControl];
    const group = host.querySelector<HTMLElement>(".hkui-segmented-control")!;
    expect(group.dataset.fit).toBe("content");
    expect(getComputedStyle(group).gridAutoColumns).toBe("max-content");
  });

  it("접근성 규칙 위반이 없다", async () => {
    await mount(MARKUP);
    expect(await axeViolations()).toEqual([]);
  });
});
