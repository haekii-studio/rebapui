import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiChatThread } from "./hkui-chat-thread";

afterEach(() => {
  document.body.replaceChildren();
});

describe("hkui-chat-thread", () => {
  it("대화 흐름과 header·composer 자리를 옮기고 접근성 위반이 없다", async () => {
    const [host] = (await mount(`
      <hkui-chat-thread label="팀 대화" size="l">
        <div slot="header">상단 안내</div>
        <hkui-chat-message sender="user"><p>질문입니다.</p></hkui-chat-message>
        <hkui-chat-message sender="assistant"><p>답변입니다.</p></hkui-chat-message>
        <div slot="composer"><hkui-chat-composer></hkui-chat-composer></div>
      </hkui-chat-thread>
    `)) as [HkuiChatThread];

    const root = host.querySelector<HTMLElement>(".hkui-chat-thread")!;
    expect(getComputedStyle(host).display).toBe("contents");
    expect(root.dataset.size).toBe("l");
    expect(root.getAttribute("aria-label")).toBe("팀 대화");
    expect(root.querySelector(":scope > [slot='header']")!.textContent).toBe("상단 안내");
    expect(root.querySelectorAll(".hkui-chat-thread-stream hkui-chat-message")).toHaveLength(2);
    expect(root.querySelector(":scope > [slot='composer']")).not.toBeNull();
    const viewport = root.querySelector<HTMLElement>(".hkui-chat-thread-viewport")!;
    expect(getComputedStyle(viewport).getPropertyValue("--_thread-fade-top").trim()).toBe("0px");
    expect(await axeViolations()).toEqual([]);
  });

  it("empty 속성을 켜면 빈 상태 자리가 보이고 접근성 위반이 없다", async () => {
    const [host] = (await mount(`
      <hkui-chat-thread empty label="새 대화">
        <div slot="empty"><h2>무엇을 도와드릴까요?</h2></div>
        <div slot="composer"><hkui-chat-composer></hkui-chat-composer></div>
      </hkui-chat-thread>
    `)) as [HkuiChatThread];

    const root = host.querySelector<HTMLElement>(".hkui-chat-thread")!;
    expect(root.hasAttribute("data-empty")).toBe(true);
    const emptySlot = root.querySelector<HTMLElement>(':scope > [slot="empty"]')!;
    expect(getComputedStyle(emptySlot).display).toBe("flex");
    expect(await axeViolations()).toEqual([]);
  });
});
