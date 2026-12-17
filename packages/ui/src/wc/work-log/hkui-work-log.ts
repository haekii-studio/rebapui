import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { icon, watchIcons } from "../shared/icons";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-work-log>` · 작업 로그. 도구 호출이나 처리 단계를 한 줄 요약으로 접어 두고 누르면 단계 목록을 펼친다.
 * 안에 `<li class="hkui-work-log-item">` 항목을 넣으면 왼쪽 세로선 목록에 차례로 놓인다.
 *
 * ```html
 * <hkui-work-log summary="도구 2건 실행 · 1.2초">
 *   <li class="hkui-work-log-item" data-status="done">
 *     <span class="hkui-work-log-item-label">search_docs("policy")</span>
 *   </li>
 * </hkui-work-log>
 * ```
 *
 * @attr summary - 접힌 상태에 보여 줄 한 줄 요약 문구
 * @attr status - 전체 작업 상태
 * @attr size - 글자와 간격 크기
 * @attr open - 단계 목록을 펼쳐 둔다
 */
@customElement("hkui-work-log")
export class HkuiWorkLog extends HkuiElement {
  @property({ reflect: true }) summary = "";
  @property({ reflect: true }) status?: string;
  @property({ reflect: true }) size?: string;
  @property({ type: Boolean, reflect: true }) open = false;

  constructor() {
    super();
    watchIcons(this);
  }

  private onToggle(event: Event) {
    const details = event.currentTarget as HTMLDetailsElement;
    this.open = details.open;
  }

  private renderIndicator() {
    if (this.status === "running") {
      return html`<span class="hkui-work-log-indicator" aria-hidden="true"
        ><span class="hkui-work-log-spinner"></span
      ></span>`;
    }
    if (this.status === "warning") {
      return html`<span class="hkui-work-log-indicator" aria-hidden="true"
        >${icon("warning")}</span
      >`;
    }
    if (this.status === "danger") {
      return html`<span class="hkui-work-log-indicator" aria-hidden="true"
        >${icon("danger")}</span
      >`;
    }
    return nothing;
  }

  protected override render() {
    return html`<details
      class="hkui-work-log"
      data-status=${this.status ?? nothing}
      data-size=${this.size ?? nothing}
      ?open=${this.open}
      @toggle=${this.onToggle}
    >
      <summary class="hkui-work-log-summary">
        ${this.renderIndicator()}
        <span class="hkui-work-log-label">${this.summary}</span>
        <span class="hkui-work-log-caret" aria-hidden="true">${icon("chevron-right")}</span>
      </summary>
      <ul class="hkui-work-log-list"></ul>
    </details>`;
  }

  protected override firstUpdated() {
    const details = this.querySelector(".hkui-work-log")!;
    const list = details.querySelector(".hkui-work-log-list")!;
    for (const node of this.content) {
      if (node instanceof HTMLUListElement && node.classList.contains("hkui-work-log-list")) {
        list.replaceWith(node);
        continue;
      }
      list.append(node);
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-work-log": HkuiWorkLog;
  }
}
