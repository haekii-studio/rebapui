import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-skeleton>` · 스켈레톤. 내용을 불러오는 동안 실제 화면 모양대로 놓는 회색 자리를 그린다.
 * 자리 자체는 읽을 것이 없어 aria-hidden으로 두므로, 감싼 영역(이름 붙인 section 등)에 aria-busy를 준다.
 *
 * ```html
 * <section aria-busy="true" aria-label="프로젝트 불러오는 중">
 *   <rbui-skeleton shape="circle"></rbui-skeleton>
 *   <rbui-skeleton width="60%"></rbui-skeleton>
 * </section>
 * ```
 *
 * @attr shape - 자리 모양
 * @attr width - 폭(CSS 길이). 비우면 모양마다 정한 기본 폭
 * @attr height - 높이(CSS 길이). 비우면 모양마다 정한 기본 높이
 */
@customElement("rbui-skeleton")
export class RbuiSkeleton extends RbuiElement {
  @property({ reflect: true }) shape?: string;
  @property() width?: string;
  @property() height?: string;

  protected override render() {
    return html`<div
      class="rbui-skeleton"
      aria-hidden="true"
      data-shape=${this.shape ?? nothing}
      style=${styleMap({ width: this.width, height: this.height })}
    ></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-skeleton": RbuiSkeleton;
  }
}
