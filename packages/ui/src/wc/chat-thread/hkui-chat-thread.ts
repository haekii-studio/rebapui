import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-chat-thread>` · 채팅 스레드. 대화 흐름과 입력기를 중앙 읽기 폭에 맞춰 배치하는 대화 영역 틀이다.
 * 안쪽 요소에 slot="header"·"empty"·"composer"를 주면 각각 상단 띠·빈 화면·하단 입력기 자리에 놓이고,
 * 나머지는 스크롤되는 대화 목록(.hkui-chat-thread-stream)으로 들어간다.
 *
 * ```html
 * <hkui-chat-thread label="프로젝트 대화">
 *   <hkui-chat-message sender="user"><p>이번 주 핵심 일정을 정리해 줘.</p></hkui-chat-message>
 *   <hkui-chat-message sender="assistant"><p>화요일 설계 검토와 목요일 배포가 예정돼 있습니다.</p></hkui-chat-message>
 *   <div slot="composer"><hkui-chat-composer></hkui-chat-composer></div>
 * </hkui-chat-thread>
 * ```
 *
 * @attr size - 중앙 읽기 열의 최대 폭
 * @attr empty - 빈 대화 상태. empty 자리와 입력기를 세로 가운데에 모은다
 * @attr label - 스레드 영역의 접근성 이름(aria-label)
 */
@customElement("hkui-chat-thread")
export class HkuiChatThread extends HkuiElement {
  @property({ reflect: true }) size?: string;
  @property({ type: Boolean, reflect: true }) empty = false;
  @property({ reflect: true }) label = "대화";

  protected override render() {
    return html`<section
      class="hkui-chat-thread"
      data-size=${this.size ?? nothing}
      ?data-empty=${this.empty}
      aria-label=${this.label || nothing}
    >
      <div class="hkui-chat-thread-viewport">
        <div class="hkui-chat-thread-stream" aria-live="polite"></div>
      </div>
    </section>`;
  }

  protected override firstUpdated() {
    const root = this.querySelector(".hkui-chat-thread")!;
    const viewport = root.querySelector(".hkui-chat-thread-viewport")!;
    const stream = root.querySelector(".hkui-chat-thread-stream")!;
    const composerNodes: Node[] = [];
    const emptyNodes: Node[] = [];
    for (const node of this.content) {
      if (node instanceof Element) {
        const slot = node.getAttribute("slot");
        if (slot === "header") {
          root.insertBefore(node, viewport);
          continue;
        }
        if (slot === "empty") {
          emptyNodes.push(node);
          continue;
        }
        if (slot === "composer") {
          composerNodes.push(node);
          continue;
        }
      }
      stream.append(node);
    }
    for (const node of emptyNodes) root.append(node);
    for (const node of composerNodes) root.append(node);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-chat-thread": HkuiChatThread;
  }
}
