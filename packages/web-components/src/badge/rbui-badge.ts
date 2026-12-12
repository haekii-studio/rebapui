import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-badge>` · 배지. 상태·분류·개수를 짧게 알리는 작은 표지다. 안에 `<span class="rbui-badge">`을 그리고
 * 쓰는 쪽이 넣은 글자를 그대로 옮긴다. slot="start"·"end"를 준 요소는 글자 앞·뒤에 놓인다.
 *
 * ```html
 * <rbui-badge color="success">
 *   <svg slot="start" aria-hidden="true">…</svg>
 *   진행 중
 * </rbui-badge>
 * ```
 *
 * @attr color - 내용의 성격(색). 기본은 중립
 * @attr variant - 스타일
 * @attr size - 크기
 * @attr shape - 모양
 */
@customElement("rbui-badge")
export class RbuiBadge extends RbuiElement {
  @property({ reflect: true }) color?: string;
  @property({ reflect: true }) variant?: string;
  @property({ reflect: true }) size?: string;
  @property({ reflect: true }) shape?: string;

  protected override render() {
    return html`<span
      class="rbui-badge"
      data-color=${this.color ?? nothing}
      data-variant=${this.variant ?? nothing}
      data-size=${this.size ?? nothing}
      data-shape=${this.shape ?? nothing}
    ></span>`;
  }

  protected override firstUpdated() {
    this.querySelector(".rbui-badge")!.append(...this.content);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-badge": RbuiBadge;
  }
}
