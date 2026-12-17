import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

const DEFAULT_LABEL: Record<string, string> = {
  user: "사용자 메시지",
  assistant: "어시스턴트 응답",
  system: "시스템 안내",
};

/**
 * `<hkui-chat-message>` · 채팅 메시지. 대화 스레드에서 한 차례의 발화를 보여 준다.
 * 기본(plain)은 사용자를 부드러운 중립 말풍선으로 오른쪽에 두고, 어시스턴트 응답은 테두리 없는 본문으로 놓는다.
 * 안쪽 요소에 slot="avatar"·"header"·"footer"·"actions"를 주면 각 자리에 놓이고, 나머지는 본문이다.
 *
 * ```html
 * <hkui-chat-message sender="user">
 *   <p>지난 회의 결정 사항을 요약해 줘.</p>
 * </hkui-chat-message>
 * <hkui-chat-message sender="assistant">
 *   <p>주요 결정 3가지를 정리했습니다.</p>
 * </hkui-chat-message>
 * ```
 *
 * @attr sender - 발화 주체와 배치 방향
 * @attr variant - 스타일
 * @attr size - 글자와 여백 단계
 * @attr grouped - 같은 주체의 연속 메시지
 * @attr label - 메시지 접근성 이름(생략하면 발화 주체에 맞는 기본 이름 사용)
 */
@customElement("hkui-chat-message")
export class HkuiChatMessage extends HkuiElement {
  @property({ reflect: true }) sender?: string;
  @property({ reflect: true }) variant?: string;
  @property({ reflect: true }) size?: string;
  @property({ type: Boolean, reflect: true }) grouped = false;
  @property({ reflect: true }) label?: string;

  protected override render() {
    const senderKey = this.sender ?? "assistant";
    const ariaLabel = this.label ?? DEFAULT_LABEL[senderKey] ?? DEFAULT_LABEL.assistant;
    return html`<article
      class="hkui-chat-message"
      data-sender=${this.sender ?? nothing}
      data-variant=${this.variant ?? nothing}
      data-size=${this.size ?? nothing}
      ?data-grouped=${this.grouped}
      aria-label=${ariaLabel}
    >
      <div class="hkui-chat-message-main">
        <div class="hkui-chat-message-body"></div>
      </div>
    </article>`;
  }

  protected override firstUpdated() {
    const root = this.querySelector(".hkui-chat-message")!;
    const main = root.querySelector(".hkui-chat-message-main")!;
    const body = main.querySelector(".hkui-chat-message-body")!;
    const actions: Node[] = [];
    const footers: Node[] = [];
    for (const node of this.content) {
      if (node instanceof Element) {
        const slot = node.getAttribute("slot");
        if (slot === "avatar") {
          root.insertBefore(node, main);
          continue;
        }
        if (slot === "actions") {
          actions.push(node);
          continue;
        }
        if (slot === "header") {
          main.insertBefore(node, body);
          continue;
        }
        if (slot === "footer") {
          footers.push(node);
          continue;
        }
      }
      body.append(node);
    }
    for (const node of footers) main.append(node);
    for (const node of actions) root.append(node);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-chat-message": HkuiChatMessage;
  }
}
