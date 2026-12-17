import { getStatusIconSlot } from "../../core/utils/icons";
import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { icon, watchIcons } from "../shared/icons";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-callout>` · 콜아웃. 본문 속에 두는 참고·주의 상자다. 안에 `<div class="hkui-callout">`을 그리고
 * 쓰는 쪽이 넣은 제목·문단·목록을 그대로 옮긴다. slot="icon"을 준 요소는 첫 줄 앞에 놓인다.
 * 아이콘을 넣지 않으면 색에 맞는 기본 아이콘(brand 정보 · success · warning · danger)을 그린다. neutral에는 없다.
 *
 * ```html
 * <hkui-callout color="warning">
 *   <strong>저장 공간이 거의 찼습니다</strong>
 *   <p>남은 공간이 5% 아래입니다.</p>
 * </hkui-callout>
 * <hkui-callout color="success">
 *   <svg slot="icon" aria-hidden="true">…</svg>
 *   <p>직접 넣은 아이콘이 기본 아이콘 대신 놓인다.</p>
 * </hkui-callout>
 * ```
 *
 * @attr color - 내용의 성격(색). 기본은 브랜드
 * @attr variant - 스타일
 * @attr size - 크기
 * @attr hide-icon - 색에 맞는 기본 아이콘을 그리지 않는다
 */
@customElement("hkui-callout")
export class HkuiCallout extends HkuiElement {
  @property({ reflect: true }) color?: string;
  @property({ reflect: true }) variant?: string;
  @property({ reflect: true }) size?: string;
  @property({ type: Boolean, reflect: true, attribute: "hide-icon" }) hideIcon = false;

  constructor() {
    super();
    watchIcons(this);
  }

  /** 쓰는 쪽이 slot="icon"으로 직접 넣은 아이콘이 있는지. */
  private get hasCustomIcon() {
    return this.content.some(
      (node) => node instanceof Element && node.getAttribute("slot") === "icon",
    );
  }

  protected override render() {
    const slot =
      this.hideIcon || this.hasCustomIcon ? undefined : getStatusIconSlot(this.color ?? "brand");
    return html`<div
      class="hkui-callout"
      data-color=${this.color ?? nothing}
      data-variant=${this.variant ?? nothing}
      data-size=${this.size ?? nothing}
    >
      ${
        slot
          ? html`<span slot="icon" data-hkui-default-icon="" aria-hidden="true"
              >${icon(slot)}</span
            >`
          : nothing
      }
      <div class="hkui-callout-body"></div>
    </div>`;
  }

  protected override firstUpdated() {
    const box = this.querySelector(".hkui-callout")!;
    const body = box.querySelector(".hkui-callout-body")!;
    for (const node of this.content) {
      if (node instanceof Element && node.getAttribute("slot") === "icon") {
        box.insertBefore(node, body);
      } else {
        body.append(node);
      }
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-callout": HkuiCallout;
  }
}
