import { afterEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { RbuiTabs } from "./rbui-tabs";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<rbui-tabs value="overview" label="문서 보기" size="s">
  <button slot="tab" value="overview">개요</button>
  <button slot="tab" value="activity">활동</button>
  <button slot="tab" value="files" disabled>파일</button>
  <button slot="tab" value="settings">설정</button>
  <div data-panel="overview">프로젝트 목표와 일정을 확인합니다.</div>
  <div data-panel="activity">최근 변경 기록을 시간순으로 봅니다.</div>
  <div data-panel="files">첨부한 파일을 모아 봅니다.</div>
  <div data-panel="settings">알림과 공개 범위를 정합니다.</div>
</rbui-tabs>`;

const parts = (host: RbuiTabs) => ({
  root: host.querySelector<HTMLElement>(".rbui-tabs")!,
  list: host.querySelector<HTMLElement>(".rbui-tabs-list")!,
  tabs: [...host.querySelectorAll<HTMLButtonElement>(".rbui-tabs-tab")],
  panels: [...host.querySelectorAll<HTMLElement>(".rbui-tabs-panel")],
});

describe("rbui-tabs", () => {
  it("탭과 패널을 탭 목록 마크업으로 옮기고 서로 잇는다", async () => {
    const [host] = (await mount(MARKUP)) as [RbuiTabs];
    const { root, list, tabs, panels } = parts(host);
    expect(root.dataset.size).toBe("s");
    expect(list.getAttribute("role")).toBe("tablist");
    expect(list.getAttribute("aria-label")).toBe("문서 보기");
    expect(list.hasAttribute("aria-orientation")).toBe(false);
    expect(tabs.map((tab) => tab.getAttribute("role"))).toEqual(["tab", "tab", "tab", "tab"]);
    expect(tabs.map((tab) => tab.type)).toEqual(["button", "button", "button", "button"]);
    expect(tabs.map((tab) => tab.getAttribute("aria-selected"))).toEqual([
      "true",
      "false",
      "false",
      "false",
    ]);
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([0, -1, -1, -1]);
    tabs.forEach((tab, index) => {
      expect(tab.getAttribute("aria-controls")).toBe(panels[index].id);
      expect(panels[index].getAttribute("aria-labelledby")).toBe(tab.id);
      expect(panels[index].getAttribute("role")).toBe("tabpanel");
    });
    expect(panels.map((panel) => panel.hidden)).toEqual([false, true, true, true]);
  });

  it("탭을 누르면 패널이 바뀌고 change가 값과 함께 올라온다", async () => {
    const [host] = (await mount(MARKUP)) as [RbuiTabs];
    const values: string[] = [];
    host.addEventListener("change", (event) =>
      values.push((event as CustomEvent<{ value: string }>).detail.value),
    );
    await userEvent.click(parts(host).tabs[1]);
    await host.updateComplete;
    const { tabs, panels } = parts(host);
    expect(host.value).toBe("activity");
    expect(host.getAttribute("value")).toBe("activity");
    expect(values).toEqual(["activity"]);
    expect(tabs[1].getAttribute("aria-selected")).toBe("true");
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([-1, 0, -1, -1]);
    expect(panels.map((panel) => panel.hidden)).toEqual([true, false, true, true]);
  });

  it("방향키·Home·End로 옮기며 고르고 비활성 탭은 건너뛴다", async () => {
    const [host] = (await mount(MARKUP)) as [RbuiTabs];
    const { tabs } = parts(host);
    tabs[0].focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(host.value).toBe("activity");
    expect(document.activeElement).toBe(tabs[1]);
    await userEvent.keyboard("{ArrowRight}");
    expect(host.value).toBe("settings");
    expect(document.activeElement).toBe(tabs[3]);
    await userEvent.keyboard("{ArrowRight}");
    expect(host.value).toBe("overview");
    await userEvent.keyboard("{ArrowLeft}");
    expect(host.value).toBe("settings");
    await userEvent.keyboard("{Home}");
    expect(host.value).toBe("overview");
    await userEvent.keyboard("{End}");
    expect(host.value).toBe("settings");
    // 가로 목록에서 위아래 방향키는 탭을 옮기지 않는다.
    await userEvent.keyboard("{ArrowUp}");
    expect(host.value).toBe("settings");
  });

  it("세로 목록은 위아래 방향키로 옮긴다", async () => {
    const [host] = (await mount(MARKUP.replace('size="s"', 'orientation="vertical"'))) as [
      RbuiTabs,
    ];
    const { root, list, tabs } = parts(host);
    expect(root.dataset.orientation).toBe("vertical");
    expect(list.getAttribute("aria-orientation")).toBe("vertical");
    tabs[0].focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(host.value).toBe("activity");
    await userEvent.keyboard("{ArrowUp}");
    expect(host.value).toBe("overview");
    await userEvent.keyboard("{ArrowRight}");
    expect(host.value).toBe("overview");
  });

  it("오른쪽에서 왼쪽으로 쓰는 문서에서는 좌우 방향키가 뒤바뀐다", async () => {
    document.documentElement.dir = "rtl";
    try {
      const [host] = (await mount(MARKUP)) as [RbuiTabs];
      const { tabs } = parts(host);
      tabs[0].focus();
      await userEvent.keyboard("{ArrowLeft}");
      expect(host.value).toBe("activity");
      expect(document.activeElement).toBe(tabs[1]);
      await userEvent.keyboard("{ArrowRight}");
      expect(host.value).toBe("overview");
    } finally {
      document.documentElement.removeAttribute("dir");
    }
  });

  it("value를 바꾸면 고른 탭과 패널이 따라 바뀐다", async () => {
    const [host] = (await mount(MARKUP)) as [RbuiTabs];
    host.value = "settings";
    await host.updateComplete;
    const { tabs, panels } = parts(host);
    expect(tabs[3].getAttribute("aria-selected")).toBe("true");
    expect(panels[3].hidden).toBe(false);
    expect(panels[0].hidden).toBe(true);
  });

  it("패널 없이 탭 목록만 그리고 value가 없으면 처음 쓸 수 있는 탭을 고른다", async () => {
    const [host] = (await mount(`<rbui-tabs label="기간" variant="filled">
      <button slot="tab" value="day" disabled>일간</button>
      <button slot="tab" value="week">주간</button>
      <button slot="tab" value="month">월간</button>
    </rbui-tabs>`)) as [RbuiTabs];
    await host.updateComplete;
    const { root, tabs, panels } = parts(host);
    expect(root.dataset.variant).toBe("filled");
    expect(panels).toEqual([]);
    expect(host.value).toBe("week");
    expect(tabs.some((tab) => tab.hasAttribute("aria-controls"))).toBe(false);
    expect(tabs[1].getAttribute("aria-selected")).toBe("true");
    expect(await axeViolations()).toEqual([]);
  });

  it("접근성 규칙 위반이 없다", async () => {
    await mount(MARKUP);
    expect(await axeViolations()).toEqual([]);
  });
});
