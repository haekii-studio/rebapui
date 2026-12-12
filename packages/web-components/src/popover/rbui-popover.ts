import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-popover>` · 팝오버. 태그 자신이 popover 면이 된다. 안에 따로 그리지 않으므로 id·popovertarget 연결과
 * 바깥 누르기·Esc 닫기가 브라우저 기본 동작 그대로다.
 *
 * ```html
 * <rbui-button popovertarget="view-options">보기</rbui-button>
 * <rbui-popover id="view-options" label="보기 옵션">…</rbui-popover>
 * ```
 *
 * @attr label - 면의 이름(aria-label)
 * @attr material - 면의 재질
 */
@customElement("rbui-popover")
export class RbuiPopover extends RbuiElement {
  @property() label?: string;
  @property({ reflect: true }) material?: string;

  override connectedCallback() {
    // 자기 자신이 면이라 내용을 옮기지 않는다. 바탕 클래스가 내용을 떼어 내기 전에 표시해 둔다.
    this.keepContent = true;
    // 태그 자신이 면이라 면 클래스를 직접 붙인다. add라 쓰는 쪽이 준 클래스는 그대로 남는다.
    // eslint-disable-next-line wc/no-self-class
    this.classList.add("rbui-popover");
    if (!this.hasAttribute("popover")) this.setAttribute("popover", "auto");
    super.connectedCallback();
  }

  protected override updated() {
    if (this.label) this.setAttribute("aria-label", this.label);
    else this.removeAttribute("aria-label");
    // 태그 자신이 면이라 재질을 호스트의 data 속성으로 옮긴다.
    if (this.material) this.setAttribute("data-material", this.material);
    else this.removeAttribute("data-material");
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-popover": RbuiPopover;
  }
}
