import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-chat-composer>` · 채팅 입력기. 자동 높이 여러 줄 입력 칸과 도구 모음, 원형 전송·중지 버튼을 한 면에 묶는다.
 * 안쪽 요소에 slot="popup"·"header"·"start"·"end"·"footer"를 주면 각각 상단 팝업·상단 칩·도구 모음·하단 보조 바 자리에 놓인다.
 *
 * ```html
 * <hkui-chat-composer placeholder="무엇이든 물어보세요"></hkui-chat-composer>
 * ```
 *
 * @attr size - 안쪽 여백과 글자 크기 단계
 * @attr material - 입력 면의 재질
 * @attr value - 입력된 글자
 * @attr placeholder - 입력 안내 문구
 * @attr label - 입력 칸 접근성 이름(aria-label)
 * @attr submit-label - 전송 버튼 접근성 이름
 * @attr stop-label - 중지 버튼 접근성 이름
 * @attr streaming - 응답 생성 중 상태(전송 버튼이 중지 버튼으로 전환)
 * @attr disabled - 비활성 상태
 * @fires hkui-input - 입력 값이 바뀔 때 `{ value }`를 담아 발생한다
 * @fires hkui-submit - Enter 또는 전송 버튼으로 전송할 때 `{ value }`를 담아 발생한다
 * @fires hkui-stop - 응답 생성 중 중지 버튼을 눌렀을 때 발생한다
 */
@customElement("hkui-chat-composer")
export class HkuiChatComposer extends HkuiElement {
  @property({ reflect: true }) size?: string;
  @property({ reflect: true }) material?: string;
  @property() value = "";
  @property({ reflect: true }) placeholder = "메시지를 입력하세요";
  @property({ reflect: true }) label = "메시지 입력";
  @property({ reflect: true, attribute: "submit-label" }) submitLabel = "전송";
  @property({ reflect: true, attribute: "stop-label" }) stopLabel = "생성 중지";
  @property({ type: Boolean, reflect: true }) streaming = false;
  @property({ type: Boolean, reflect: true }) disabled = false;

  private onInput(event: Event) {
    const target = event.currentTarget as HTMLTextAreaElement;
    this.value = target.value;
    this.dispatchEvent(
      new CustomEvent("hkui-input", {
        bubbles: true,
        composed: true,
        detail: { value: this.value },
      }),
    );
  }

  private onKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      this.submit();
    }
  }

  private onActionClick() {
    if (this.streaming) {
      this.dispatchEvent(new CustomEvent("hkui-stop", { bubbles: true, composed: true }));
      return;
    }
    this.submit();
  }

  private submit() {
    const trimmed = this.value.trim();
    if (this.disabled || this.streaming || !trimmed) return;
    this.dispatchEvent(
      new CustomEvent("hkui-submit", {
        bubbles: true,
        composed: true,
        detail: { value: trimmed },
      }),
    );
  }

  protected override render() {
    const canSubmit = !this.disabled && Boolean(this.value.trim());
    const buttonDisabled = this.streaming ? this.disabled : !canSubmit;
    return html`<div class="hkui-chat-composer-wrap">
      <div
        class="hkui-chat-composer"
        data-size=${this.size ?? nothing}
        data-material=${this.material ?? nothing}
        ?data-streaming=${this.streaming}
        ?data-disabled=${this.disabled}
      >
        <textarea
          class="hkui-chat-composer-input"
          rows="1"
          aria-label=${this.label}
          placeholder=${this.placeholder}
          .value=${this.value}
          ?disabled=${this.disabled}
          @input=${this.onInput}
          @keydown=${this.onKeyDown}
        ></textarea>
        <div class="hkui-chat-composer-toolbar">
          <div class="hkui-chat-composer-start"></div>
          <div class="hkui-chat-composer-end">
            <button
              type="button"
              class="hkui-chat-composer-submit"
              aria-label=${this.streaming ? this.stopLabel : this.submitLabel}
              ?disabled=${buttonDisabled}
              @click=${this.onActionClick}
            >
              ${
                this.streaming
                  ? html`<svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <rect x="6.5" y="6.5" width="11" height="11" rx="2.5"></rect>
                    </svg>`
                  : html`<svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M12 19.25V5M6.75 10l3.9-3.9a1.9 1.9 0 0 1 2.7 0l3.9 3.9"></path>
                    </svg>`
              }
            </button>
          </div>
        </div>
      </div>
    </div>`;
  }

  protected override firstUpdated() {
    const wrap = this.querySelector(".hkui-chat-composer-wrap")!;
    const surface = wrap.querySelector(".hkui-chat-composer")!;
    const input = surface.querySelector(".hkui-chat-composer-input")!;
    const start = surface.querySelector(".hkui-chat-composer-start")!;
    const end = surface.querySelector(".hkui-chat-composer-end")!;
    const submit = end.querySelector(".hkui-chat-composer-submit")!;

    for (const node of this.content) {
      if (!(node instanceof Element)) continue;
      const slot = node.getAttribute("slot");
      if (slot === "popup") {
        wrap.insertBefore(node, surface);
      } else if (slot === "footer") {
        wrap.append(node);
      } else if (slot === "header") {
        surface.insertBefore(node, input);
      } else if (slot === "start") {
        start.append(node);
      } else if (slot === "end") {
        end.insertBefore(node, submit);
      }
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-chat-composer": HkuiChatComposer;
  }
}
