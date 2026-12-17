import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-spinner>` · 스피너. 끝나는 시점을 알 수 없는 짧은 작업을 기다리는 동안 도는 고리를 그린다.
 * role="status"와 이름을 붙여 스크린 리더에 무엇을 기다리는지 알린다.
 *
 * ```html
 * <hkui-spinner label="문서 불러오는 중"></hkui-spinner>
 * ```
 *
 * @attr size - 고리 지름
 * @attr label - 무엇을 기다리는지(aria-label). 비우면 "불러오는 중"
 */
@customElement("hkui-spinner")
export class HkuiSpinner extends HkuiElement {
  @property({ reflect: true }) size?: string;
  @property() label?: string;

  protected override render() {
    return html`<span
      class="hkui-spinner"
      role="status"
      data-size=${this.size ?? nothing}
      aria-label=${this.label || "불러오는 중"}
    ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-spinner": HkuiSpinner;
  }
}
