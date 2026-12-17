import { configureIcons, resetIcons } from "@haekii-studio/ui-core/icons";
import { afterEach, describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import { toast, type HkuiToaster } from "./hkui-toaster";

afterEach(() => {
  document.body.replaceChildren();
});

const setup = async () => (await mount(`<hkui-toaster></hkui-toaster>`))[0] as HkuiToaster;

/** 알림판 기계가 저장소의 새 토스트를 읽어 그리고, 나타나는 움직임이 끝날 때까지 기다린다. */
const settle = async (host: HkuiToaster) => {
  await new Promise((resolve) => setTimeout(resolve, 30));
  await host.updateComplete;
  await Promise.all(document.getAnimations().map((animation) => animation.finished));
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const items = () => [...document.querySelectorAll<HTMLElement>(".hkui-toaster > .hkui-toast")];

describe("hkui-toaster", () => {
  it("알림판을 처음부터 띄워 두고 토스트를 쌓는다", async () => {
    const host = await setup();
    const region = document.querySelector<HTMLElement>(".hkui-toaster")!;
    expect(region.matches(":popover-open")).toBe(true);
    expect(region.getAttribute("aria-live")).toBe("polite");
    expect(region.getAttribute("aria-label")).toBe("알림");
    toast({ title: "문서를 저장했습니다", description: "방금 고친 내용이 반영되었습니다." });
    await settle(host);
    const item = region.querySelector<HTMLElement>(".hkui-toast")!;
    expect(item.querySelector(".hkui-toast-title")!.textContent).toBe("문서를 저장했습니다");
    expect(item.querySelector(".hkui-toast-description")!.textContent).toBe(
      "방금 고친 내용이 반영되었습니다.",
    );
    // 알림판이 aria-live로 읽으므로 토스트에는 역할을 주지 않는다.
    expect(item.hasAttribute("role")).toBe(false);
    expect(item.dataset.state).toBe("open");
  });

  it("재질을 토스트의 data 속성으로 옮긴다", async () => {
    const host = await setup();
    toast({ title: "문서를 저장했습니다", material: "glass" });
    await settle(host);
    expect(document.querySelector<HTMLElement>(".hkui-toast")!.dataset.material).toBe("glass");
  });

  it("실패 토스트는 위험 색과 alert 역할을 준다", async () => {
    const host = await setup();
    toast({ title: "저장하지 못했습니다", color: "danger" });
    await settle(host);
    const item = document.querySelector<HTMLElement>(".hkui-toast")!;
    expect(item.dataset.color).toBe("danger");
    expect(item.getAttribute("role")).toBe("alert");
    expect(await axeViolations()).toEqual([]);
  });

  it("여러 토스트는 새것이 아래에 오도록 겹치지 않고 세로로 쌓인다", async () => {
    const host = await setup();
    toast({ title: "첫째" });
    toast({ title: "둘째", description: "설명이 있는 토스트입니다." });
    toast({ title: "셋째" });
    await settle(host);
    const list = items();
    expect(list.map((item) => item.querySelector(".hkui-toast-title")!.textContent)).toEqual([
      "첫째",
      "둘째",
      "셋째",
    ]);
    const boxes = list.map((item) => item.getBoundingClientRect());
    for (let index = 1; index < boxes.length; index++)
      expect(boxes[index].top).toBeGreaterThanOrEqual(boxes[index - 1].bottom);
    expect(list.every((item) => getComputedStyle(item).position === "static")).toBe(true);
    expect(await axeViolations()).toEqual([]);
  });

  it(
    "정한 시간이 지나면 닫히고, 알림판에 올려 두거나 초점이 들어가 있는 동안은 기다린다",
    { timeout: 10_000 },
    async () => {
      const host = await setup();
      toast({ title: "문서를 저장했습니다", duration: 800 });
      await settle(host);
      const item = items()[0];
      // 알림판 단위로 멈춘다. 올려 두면 알림판의 모든 토스트가 기다린다.
      await userEvent.hover(item);
      await vi.waitFor(() => expect(item.hasAttribute("data-paused")).toBe(true));
      await wait(1000);
      expect(item.isConnected).toBe(true);
      // 초점이 들어가 있으면 마우스를 치워도 계속 기다린다.
      item.querySelector<HTMLButtonElement>(".hkui-toast-close")!.focus();
      await userEvent.unhover(item);
      await wait(1000);
      expect(item.isConnected).toBe(true);
      expect(item.hasAttribute("data-paused")).toBe(true);
      // 초점이 나가면 남은 시간이 다시 흐르고, 닫힌 뒤 나가는 움직임(200ms)이 끝나면 지워진다.
      item.querySelector<HTMLButtonElement>(".hkui-toast-close")!.blur();
      await vi.waitFor(() => expect(item.hasAttribute("data-paused")).toBe(false));
      await vi.waitFor(() => expect(item.isConnected).toBe(false), { timeout: 3000 });
    },
  );

  it("닫으면 나가는 움직임 동안 닫힌 상태로 두었다가 지운다", async () => {
    const host = await setup();
    const id = host.show({ title: "문서를 저장했습니다", duration: 0 });
    await settle(host);
    const item = items()[0];
    host.dismiss(id);
    await settle(host);
    expect(item.isConnected).toBe(true);
    expect(item.dataset.state).toBe("closed");
    await vi.waitFor(() => expect(item.isConnected).toBe(false), { timeout: 1000 });
  });

  it("동작 버튼을 누르면 할 일을 하고 닫힌다", async () => {
    const host = await setup();
    const undo = vi.fn();
    toast({ title: "문서를 삭제했습니다", action: { label: "되돌리기", onClick: undo } });
    await settle(host);
    document.querySelector<HTMLButtonElement>(".hkui-toast-action")!.click();
    expect(undo).toHaveBeenCalledOnce();
    await vi.waitFor(() => expect(document.querySelector(".hkui-toast")).toBeNull(), {
      timeout: 1000,
    });
  });

  it("닫기 버튼으로 닫고, 접근성 규칙 위반이 없다", async () => {
    const host = await setup();
    toast({ title: "문서를 저장했습니다", action: { label: "되돌리기", onClick: () => {} } });
    await settle(host);
    const close = document.querySelector<HTMLButtonElement>(".hkui-toast-close")!;
    expect(close.getAttribute("aria-label")).toBe("알림 닫기");
    expect(await axeViolations()).toEqual([]);
    close.click();
    await vi.waitFor(() => expect(document.querySelector(".hkui-toast")).toBeNull(), {
      timeout: 1000,
    });
  });

  it("색이 있으면 제목 앞에 기본 아이콘을, 중립이면 아이콘 없이 띄운다", async () => {
    const host = await setup();
    host.show({ title: "보냈습니다", color: "success", duration: 0 });
    host.show({ title: "참고", duration: 0 });
    await settle(host);
    const [success, neutral] = items();
    const icon = success.querySelector<HTMLElement>(":scope > .hkui-toast-icon")!;
    expect(icon.getAttribute("aria-hidden")).toBe("true");
    expect(icon.querySelector("svg")).not.toBeNull();
    expect(icon.nextElementSibling!.className).toBe("hkui-toast-title");
    expect(getComputedStyle(success).gridTemplateColumns.split(" ")).toHaveLength(3);
    expect(neutral.querySelector(".hkui-toast-icon")).toBeNull();
    // 아이콘·글·닫기가 한 줄에 놓인다.
    const title = success.querySelector(".hkui-toast-title")!.getBoundingClientRect();
    const close = success.querySelector(".hkui-toast-close")!.getBoundingClientRect();
    expect(icon.getBoundingClientRect().right).toBeLessThanOrEqual(title.left);
    expect(close.left).toBeGreaterThanOrEqual(title.right);
    expect(await axeViolations()).toEqual([]);
  });

  it("icon에 SVG 문자열을 주면 그것을, false면 아이콘 없이 띄운다", async () => {
    const host = await setup();
    host.show({
      title: "올렸습니다",
      icon: '<svg class="my-icon" viewBox="0 0 24 24"></svg>',
      duration: 0,
    });
    host.show({ title: "실패", color: "danger", icon: false, duration: 0 });
    await settle(host);
    const [custom, hidden] = items();
    expect(custom.querySelector(".hkui-toast-icon svg.my-icon")).not.toBeNull();
    expect(hidden.querySelector(".hkui-toast-icon")).toBeNull();
  });

  it("닫기 버튼에 기본 닫기 아이콘을 그리고 전역 아이콘 설정을 따른다", async () => {
    const host = await setup();
    host.show({ title: "저장했습니다", duration: 0 });
    await settle(host);
    const close = items()[0].querySelector<HTMLElement>(".hkui-toast-close")!;
    expect(close.querySelector("svg")).not.toBeNull();
    expect(getComputedStyle(close, "::before").content).toBe("none");
    configureIcons({ close: '<svg class="custom-close" viewBox="0 0 24 24"></svg>' });
    await host.updateComplete;
    expect(close.querySelector("svg.custom-close")).not.toBeNull();
    resetIcons();
  });
});
