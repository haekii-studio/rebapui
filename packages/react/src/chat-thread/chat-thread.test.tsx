import "@haekii-studio/ui/styles.css";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { ChatComposer } from "../chat-composer/chat-composer";
import { ChatMessage } from "../chat-message/chat-message";
import { ChatThread } from "./chat-thread";

describe("ChatThread", () => {
  it("대화 흐름과 입력기를 배치하고 접근성 규칙 위반이 없다", async () => {
    const { container } = await render(
      <main>
        <ChatThread
          label="프로젝트 대화"
          size="l"
          header={<div>상단 안내</div>}
          composer={<ChatComposer />}
        >
          <ChatMessage sender="user">
            <p>질문입니다.</p>
          </ChatMessage>
          <ChatMessage sender="assistant">
            <p>답변입니다.</p>
          </ChatMessage>
        </ChatThread>
      </main>,
    );
    const root = container.querySelector<HTMLElement>(".hkui-chat-thread")!;
    expect(root.dataset.size).toBe("l");
    expect(root.querySelectorAll(".hkui-chat-message")).toHaveLength(2);
    expect((await axe.run(container)).violations).toEqual([]);
  });

  it("empty 상태에서는 빈 상태 자리를 보여 주고 접근성 위반이 없다", async () => {
    const { container } = await render(
      <main>
        <ChatThread
          empty
          label="새 대화"
          emptyContent={<h2>무엇을 도와드릴까요?</h2>}
          composer={<ChatComposer />}
        />
      </main>,
    );
    const root = container.querySelector<HTMLElement>(".hkui-chat-thread")!;
    expect(root.hasAttribute("data-empty")).toBe(true);
    expect(getComputedStyle(root.querySelector('[slot="empty"]')!).display).toBe("flex");
    expect((await axe.run(container)).violations).toEqual([]);
  });
});
