import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-card>` · 카드. 안에 `<div class="rbui-card">`을 그리고 쓰는 쪽이 넣은 내용을 그대로 옮긴다.
 * 안쪽 요소에 slot="media"·"header"·"footer"를 주면 미디어·제목·푸터 자리에 놓이고, 나머지는 본문이다.
 * 제목 안의 링크나 버튼에 class="rbui-card-link"를 주면 카드 어디를 눌러도 그 동작을 한다.
 *
 * ```html
 * <rbui-card>
 *   <img slot="media" src="…" alt="" />
 *   <h3 slot="header"><a class="rbui-card-link" href="/projects/42">주간 회의록</a></h3>
 *   <p>지난주 결정 사항과 다음 할 일을 정리했습니다.</p>
 * </rbui-card>
 * ```
 *
 * @attr variant - 스타일
 * @attr size - 안쪽 여백 단계
 * @attr material - 면의 재질
 */
@customElement("rbui-card")
export class RbuiCard extends RbuiElement {
  @property({ reflect: true }) variant?: string;
  @property({ reflect: true }) size?: string;
  @property({ reflect: true }) material?: string;

  protected override render() {
    return html`<div
      class="rbui-card"
      data-variant=${this.variant ?? nothing}
      data-size=${this.size ?? nothing}
      data-material=${this.material ?? nothing}
    ></div>`;
  }

  protected override firstUpdated() {
    this.querySelector(".rbui-card")!.append(...this.content);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-card": RbuiCard;
  }
}
