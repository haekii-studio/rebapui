import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-empty-state>` · 빈 상태. 보여 줄 내용이 없을 때 그 자리에 이유와 다음 행동을 안내한다.
 * 안에 `<div class="rbui-empty-state">`를 그리고 쓰는 쪽이 넣은 그림·제목·설명·동작을 그대로 옮긴다.
 * slot="illustration"을 준 요소는 그림 자리, slot="actions"를 준 요소는 동작 버튼 묶음이 된다.
 *
 * ```html
 * <rbui-empty-state>
 *   <div slot="illustration" data-art="drawing"><img src="…/empty-01.webp" alt="" /></div>
 *   <h2>아직 프로젝트가 없습니다</h2>
 *   <p>첫 프로젝트를 만들어 팀과 일정을 정리해 보세요.</p>
 *   <div slot="actions"><rbui-button color="brand">새 프로젝트</rbui-button></div>
 * </rbui-empty-state>
 * ```
 *
 * @attr size - 크기
 */
@customElement("rbui-empty-state")
export class RbuiEmptyState extends RbuiElement {
  @property({ reflect: true }) size?: string;

  protected override render() {
    return html`<div class="rbui-empty-state" data-size=${this.size ?? nothing}></div>`;
  }

  protected override firstUpdated() {
    this.querySelector(".rbui-empty-state")!.append(...this.content);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-empty-state": RbuiEmptyState;
  }
}
