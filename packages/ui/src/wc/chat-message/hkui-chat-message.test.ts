import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiChatMessage } from "./hkui-chat-message";

afterEach(() => {
  document.body.replaceChildren();
});

describe("hkui-chat-message", () => {
  it("사용자 메시지는 오른쪽 중립 말풍선으로 배치되고 접근성 위반이 없다", async () => {
    const [host] = (await mount(`
      <hkui-chat-message sender="user" size="s" grouped>
        <p>오늘 배포 일정을 알려 줘.</p>
        <div slot="actions"><hkui-button size="xs" variant="plain">복사</hkui-button></div>
      </hkui-chat-message>
    `)) as [HkuiChatMessage];

    const article = host.querySelector<HTMLElement>(".hkui-chat-message")!;
    expect(article.dataset.sender).toBe("user");
    expect(article.dataset.size).toBe("s");
    expect(article.hasAttribute("data-grouped")).toBe(true);
    expect(article.querySelector(".hkui-chat-message-body p")!.textContent).toBe(
      "오늘 배포 일정을 알려 줘.",
    );
    expect(article.querySelector(':scope > [slot="actions"]')).not.toBeNull();
    expect(await axeViolations()).toEqual([]);
  });

  it("어시스턴트 응답의 header·body·footer 슬롯과 bubble 스타일을 반영한다", async () => {
    const [host] = (await mount(`
      <hkui-chat-message sender="assistant" variant="bubble">
        <div slot="header"><span>요약 완료</span></div>
        <p>오후 3시에 배포가 예정되어 있습니다.</p>
        <div slot="footer"><span>14:12</span></div>
      </hkui-chat-message>
    `)) as [HkuiChatMessage];

    const article = host.querySelector<HTMLElement>(".hkui-chat-message")!;
    expect(article.dataset.variant).toBe("bubble");
    expect(article.querySelector('.hkui-chat-message-main > [slot="header"]')).not.toBeNull();
    expect(article.querySelector('.hkui-chat-message-main > [slot="footer"]')).not.toBeNull();
    expect(await axeViolations()).toEqual([]);
  });
});
