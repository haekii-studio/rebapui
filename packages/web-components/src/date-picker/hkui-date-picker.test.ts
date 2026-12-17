import { addMonths, formatter, parseIso, toIso, today } from "@haekii-studio/ui-core/date";
import { configureIcons, resetIcons } from "@haekii-studio/ui-core/icons";
import { afterEach, describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiDatePicker } from "./hkui-date-picker";

afterEach(() => {
  document.body.replaceChildren();
});

const parts = (host: HTMLElement) => ({
  trigger: host.querySelector<HTMLButtonElement>(".hkui-date-picker-trigger")!,
  value: host.querySelector<HTMLElement>(".hkui-date-picker-value")!,
  popup: host.querySelector<HTMLElement>(".hkui-date-picker-popup")!,
  title: () => host.querySelector<HTMLElement>(".hkui-date-picker-title")!,
  day: (iso: string) =>
    host.querySelector<HTMLButtonElement>(`.hkui-date-picker-day[data-date="${iso}"]`)!,
  focused: () => document.activeElement as HTMLElement | null,
});

// 보이는 날짜 글자는 브라우저의 Intl 데이터가 정한다. 같은 형식으로 만들어 비교한다.
const shown = (iso: string) => formatter("ko-KR").value(parseIso(iso)!);

const settle = async (host: HkuiDatePicker) => {
  await new Promise((resolve) => setTimeout(resolve, 30));
  await host.updateComplete;
};

describe("hkui-date-picker", () => {
  it("고른 날짜를 로캘 형식으로 보이고, 이름과 팝업 연결을 갖는다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="마감일" value="2026-06-15" size="s" variant="filled"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const { trigger, value, popup } = parts(host);
    const root = host.querySelector<HTMLElement>(".hkui-date-picker")!;
    expect(root.dataset.size).toBe("s");
    expect(root.dataset.variant).toBe("filled");
    expect(value.textContent?.trim()).toBe(shown("2026-06-15"));
    expect(shown("2026-06-15")).toMatch(/^2026년 6월 15일/);
    expect(value.hasAttribute("data-placeholder")).toBe(false);
    expect(trigger.getAttribute("aria-label")).toBe(`마감일, ${shown("2026-06-15")}`);
    expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.getAttribute("aria-controls")).toBe(popup.id);
    expect(popup.hidden).toBe(true);
  });

  it("값이 없으면 플레이스홀더를 흐리게 보인다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="마감일" placeholder="마감일을 고르세요"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const { value } = parts(host);
    expect(value.textContent?.trim()).toBe("마감일을 고르세요");
    expect(value.hasAttribute("data-placeholder")).toBe(true);
  });

  it("누르면 팝업이 열리고 고른 날짜에 초점이 가며, 날짜를 누르면 고르고 닫힌다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="마감일" value="2026-06-15"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const onChange = vi.fn();
    host.addEventListener("change", (event) => onChange((event as CustomEvent).detail.value));
    const { trigger, popup, title, day, focused } = parts(host);
    await userEvent.click(trigger);
    await settle(host);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(popup.hidden).toBe(false);
    expect(title().textContent?.trim()).toBe("2026년 6월");
    expect(focused()).toBe(day("2026-06-15"));
    expect(day("2026-06-15").parentElement!.getAttribute("aria-selected")).toBe("true");
    expect(day("2026-06-15").textContent?.replace(/\s+/g, " ").trim()).toBe(
      "15 2026년 6월 15일 월요일",
    );
    expect(day("2026-05-31").hasAttribute("data-outside")).toBe(true);
    expect(await axeViolations()).toEqual([]);

    await userEvent.click(day("2026-06-20"));
    await settle(host);
    expect(onChange).toHaveBeenCalledWith("2026-06-20");
    expect(host.value).toBe("2026-06-20");
    expect(popup.hidden).toBe(true);
    expect(focused()).toBe(trigger);
    expect(parts(host).value.textContent?.trim()).toBe(shown("2026-06-20"));
  });

  it("팝업을 여는 칸 아래 시작 쪽에 붙이고, show()·hide()·open으로 열고 닫는다", async () => {
    // 화면 끝에서 8px 안쪽으로 밀어 넣는 보정이 끼지 않도록 여백 안에 둔다.
    const [host] = (await mount(
      `<div style="padding: 2rem"><hkui-date-picker label="마감일" value="2026-06-15"></hkui-date-picker></div>`,
    )) as [HkuiDatePicker];
    const { trigger, popup } = parts(host);
    host.show();
    await settle(host);
    expect(host.open).toBe(true);
    expect(popup.hidden).toBe(false);
    const box = popup.getBoundingClientRect();
    const anchor = trigger.getBoundingClientRect();
    expect(Math.round(box.top - anchor.bottom)).toBe(4);
    expect(Math.round(box.left)).toBe(Math.round(anchor.left));
    host.hide();
    await settle(host);
    expect(host.open).toBe(false);
    expect(popup.hidden).toBe(true);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    host.open = true;
    await settle(host);
    expect(popup.hidden).toBe(false);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });

  it("값이 없으면 오늘에 초점이 가고 오늘을 aria-current로 알린다", async () => {
    const [host] = (await mount(`<hkui-date-picker label="마감일"></hkui-date-picker>`)) as [
      HkuiDatePicker,
    ];
    const { trigger, day, focused } = parts(host);
    await userEvent.click(trigger);
    await settle(host);
    const now = toIso(today());
    expect(focused()).toBe(day(now));
    expect(day(now).getAttribute("aria-current")).toBe("date");
  });

  it("방향키·Home·End·PageUp·PageDown으로 초점을 옮기고 Enter로 고른다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="마감일" value="2026-06-15"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const { trigger, title, focused } = parts(host);
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    await settle(host);
    const at = () => focused()?.dataset.date;
    expect(at()).toBe("2026-06-15");
    await userEvent.keyboard("{ArrowRight}");
    await settle(host);
    expect(at()).toBe("2026-06-16");
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    await settle(host);
    expect(at()).toBe("2026-06-14");
    await userEvent.keyboard("{ArrowDown}");
    await settle(host);
    expect(at()).toBe("2026-06-21");
    await userEvent.keyboard("{ArrowUp}");
    await settle(host);
    expect(at()).toBe("2026-06-14");
    // 2026년 6월 14일은 일요일이고, 기본 주 시작은 일요일이다.
    await userEvent.keyboard("{End}");
    await settle(host);
    expect(at()).toBe("2026-06-20");
    await userEvent.keyboard("{Home}");
    await settle(host);
    expect(at()).toBe("2026-06-14");
    await userEvent.keyboard("{PageDown}");
    await settle(host);
    expect(at()).toBe("2026-07-14");
    expect(title().textContent?.trim()).toBe("2026년 7월");
    await userEvent.keyboard("{PageUp}{PageUp}");
    await settle(host);
    expect(at()).toBe("2026-05-14");
    await userEvent.keyboard("{Shift>}{PageDown}{/Shift}");
    await settle(host);
    expect(at()).toBe("2027-05-14");
    await userEvent.keyboard("{Enter}");
    await settle(host);
    expect(host.value).toBe("2027-05-14");
    expect(focused()).toBe(trigger);
  });

  it("Esc는 고르지 않고 닫아 여는 칸으로 초점을 돌린다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="마감일" value="2026-06-15"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const { trigger, popup, focused } = parts(host);
    await userEvent.click(trigger);
    await settle(host);
    await userEvent.keyboard("{ArrowRight}{Escape}");
    await settle(host);
    expect(popup.hidden).toBe(true);
    expect(host.value).toBe("2026-06-15");
    expect(focused()).toBe(trigger);
  });

  it("바깥을 누르면 닫힌다", async () => {
    const [host] = (await mount(
      `<button type="button">바깥</button><hkui-date-picker label="마감일"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const { trigger, popup } = parts(host);
    await userEvent.click(trigger);
    await settle(host);
    expect(popup.hidden).toBe(false);
    await userEvent.click(document.querySelector("main > button")!);
    await settle(host);
    expect(popup.hidden).toBe(true);
  });

  it("min·max 밖의 날짜는 막고, 키보드 초점도 범위 안에 둔다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="회의 날짜" value="2026-06-15" min="2026-06-10" max="2026-06-20"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const { trigger, day, focused } = parts(host);
    await userEvent.click(trigger);
    await settle(host);
    expect(day("2026-06-09").disabled).toBe(true);
    expect(day("2026-06-21").disabled).toBe(true);
    expect(day("2026-06-10").disabled).toBe(false);
    expect(host.querySelector<HTMLButtonElement>('[data-direction="prev"]')!.disabled).toBe(true);
    expect(host.querySelector<HTMLButtonElement>('[data-direction="next"]')!.disabled).toBe(true);
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await settle(host);
    expect(focused()?.dataset.date).toBe("2026-06-20");
    await userEvent.keyboard("{PageUp}");
    await settle(host);
    expect(focused()?.dataset.date).toBe("2026-06-10");
    day("2026-06-21").click();
    await settle(host);
    expect(host.value).toBe("2026-06-15");
  });

  it("주 시작 요일과 로캘을 바꿀 수 있다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="Due" locale="en-US" week-starts-on="1" value="2026-06-15" inline></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const headers = [...host.querySelectorAll("th")].map((th) => th.getAttribute("abbr"));
    expect(headers[0]).toBe("Monday");
    expect(parts(host).title().textContent?.trim()).toBe("June 2026");
  });

  it("인라인 달력은 여는 칸 없이 바로 그리고, 날짜를 누르면 값이 바뀐다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="회의 날짜" inline value="2026-06-15" name="meeting"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const { day } = parts(host);
    const root = host.querySelector<HTMLElement>(".hkui-date-picker")!;
    expect(root.hasAttribute("data-inline")).toBe(true);
    expect(host.querySelector(".hkui-date-picker-trigger")).toBeNull();
    expect(host.querySelector(".hkui-date-picker-popup")).toBeNull();
    expect(host.querySelector(".hkui-date-picker-calendar")!.getAttribute("aria-label")).toBe(
      "회의 날짜",
    );
    expect(day("2026-06-15").tabIndex).toBe(0);
    await userEvent.click(day("2026-06-18"));
    await settle(host);
    expect(host.value).toBe("2026-06-18");
    expect(host.querySelector<HTMLInputElement>('input[type="hidden"]')!.value).toBe("2026-06-18");
    // 다른 달 날짜를 누르면 그 달로 넘어간다.
    await userEvent.click(day("2026-07-01"));
    await settle(host);
    expect(parts(host).title().textContent?.trim()).toBe("2026년 7월");
    expect(await axeViolations()).toEqual([]);
  });

  it("폼으로 고른 값을 제출한다", async () => {
    await mount(
      `<form><hkui-date-picker label="마감일" name="due" value="2026-06-15"></hkui-date-picker></form>`,
    );
    const form = document.querySelector("form")!;
    expect(new FormData(form).get("due")).toBe("2026-06-15");
  });

  it("비활성은 열리지 않고, 오류 상태는 여는 칸에 aria-invalid를 준다", async () => {
    const [disabled, invalid] = (await mount(
      `<hkui-date-picker label="마감일" disabled></hkui-date-picker>
       <hkui-date-picker label="시작일" invalid></hkui-date-picker>`,
    )) as [HkuiDatePicker, HkuiDatePicker];
    expect(parts(disabled).trigger.disabled).toBe(true);
    disabled.show();
    await settle(disabled);
    expect(parts(disabled).popup.hidden).toBe(true);
    expect(parts(invalid).trigger.getAttribute("aria-invalid")).toBe("true");
    expect(await axeViolations()).toEqual([]);
  });

  it("재질을 팝업 면에 옮긴다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="마감일" material="glass"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    expect(parts(host).popup.dataset.material).toBe("glass");
  });

  it("기본 달력·꺾쇠 아이콘을 그리고 전역 아이콘 설정을 따른다", async () => {
    const [host] = (await mount(
      `<hkui-date-picker label="마감일" value="2026-06-15"></hkui-date-picker>`,
    )) as [HkuiDatePicker];
    const icon = host.querySelector<HTMLElement>(".hkui-date-picker-icon")!;
    expect(icon.localName).toBe("span");
    expect(icon.getAttribute("aria-hidden")).toBe("true");
    expect(icon.querySelector("svg")).not.toBeNull();
    expect(icon.getBoundingClientRect().width).toBeGreaterThan(0);

    host.show();
    await settle(host);
    const [previous, next] = host.querySelectorAll<HTMLElement>(".hkui-date-picker-nav");
    expect(previous.querySelector("svg[data-flip-rtl]")).not.toBeNull();
    expect(next.querySelector("svg[data-flip-rtl]")).not.toBeNull();
    // 아이콘이 들어 있으면 CSS로 그린 꺾쇠는 그리지 않는다.
    expect(getComputedStyle(previous, "::before").content).toBe("none");

    configureIcons({ calendar: '<svg viewBox="0 0 24 24" class="custom-calendar"></svg>' });
    await host.updateComplete;
    expect(host.querySelector(".hkui-date-picker-icon svg.custom-calendar")).not.toBeNull();
    resetIcons();
    await host.updateComplete;
    expect(host.querySelector(".custom-calendar")).toBeNull();
  });

  it("slot=icon을 준 요소를 기본 달력 아이콘 대신 쓴다", async () => {
    const [host] = (await mount(`<hkui-date-picker label="마감일">
      <svg slot="icon" class="my-icon" viewBox="0 0 24 24"></svg>
    </hkui-date-picker>`)) as [HkuiDatePicker];
    const icon = host.querySelector<HTMLElement>(".hkui-date-picker-icon")!;
    expect(icon.querySelectorAll("svg")).toHaveLength(1);
    expect(icon.querySelector("svg.my-icon")).not.toBeNull();
    expect(await axeViolations()).toEqual([]);
  });

  it("오른쪽에서 왼쪽으로 쓰는 글에서는 꺾쇠 아이콘을 좌우로 뒤집는다", async () => {
    const [host] = await mount(
      `<div dir="rtl"><hkui-date-picker label="마감일" inline></hkui-date-picker></div>`,
    );
    const svg = host.querySelector<SVGElement>(".hkui-date-picker-nav svg")!;
    expect(getComputedStyle(svg).scale).toBe("-1 1");
  });
});

describe("date 도우미", () => {
  it("없는 날짜를 거르고, 달을 옮길 때 그 달의 마지막 날로 맞춘다", () => {
    expect(parseIso("2026-02-30")).toBeUndefined();
    expect(parseIso("2026-6-1")).toBeUndefined();
    expect(toIso(addMonths(parseIso("2026-01-31")!, 1))).toBe("2026-02-28");
    expect(toIso(addMonths(parseIso("2026-12-15")!, 1))).toBe("2027-01-15");
  });
});
