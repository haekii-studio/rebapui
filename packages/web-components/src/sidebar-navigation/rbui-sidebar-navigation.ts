import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-sidebar-navigation>` · 사이드바. 그룹 제목과 링크, 현재 위치 표시를 갖춘 왼쪽 메뉴다.
 * 안에 `<nav class="rbui-sidebar-navigation">`을 그리고, 쓰는 쪽이 넣은 머리말·본문·묶음·항목을 그대로 옮긴다.
 * 묶음 제목과 항목은 .rbui-sidebar-navigation-* 클래스로 적고, 현재 화면 항목에 aria-current="page"를 준다.
 *
 * ```html
 * <rbui-sidebar-navigation label="주 메뉴">
 *   <div class="rbui-sidebar-navigation-body">
 *     <section class="rbui-sidebar-navigation-group" aria-labelledby="nav-work">
 *       <h2 id="nav-work" class="rbui-sidebar-navigation-heading">업무</h2>
 *       <ul class="rbui-sidebar-navigation-list">
 *         <li>
 *           <a class="rbui-sidebar-navigation-item" href="/schedule" aria-current="page">
 *             <svg class="rbui-sidebar-navigation-icon" aria-hidden="true">…</svg>
 *             <span class="rbui-sidebar-navigation-label">일정</span>
 *           </a>
 *         </li>
 *       </ul>
 *     </section>
 *   </div>
 * </rbui-sidebar-navigation>
 * ```
 *
 * @attr label - 탐색 영역의 이름(aria-label). 기본은 "주 메뉴"
 * @attr size - 크기
 * @attr collapsed - 아이콘만 남는 좁은 레일로 접는다. 이름은 화면에서만 숨겨 그대로 읽힌다
 */
@customElement("rbui-sidebar-navigation")
export class RbuiSidebarNavigation extends RbuiElement {
  @property() label = "주 메뉴";
  @property({ reflect: true }) size?: string;
  @property({ type: Boolean, reflect: true }) collapsed = false;

  protected override render() {
    return html`<nav
      class="rbui-sidebar-navigation"
      aria-label=${this.label}
      data-size=${this.size ?? nothing}
      ?data-collapsed=${this.collapsed}
    ></nav>`;
  }

  protected override firstUpdated() {
    this.querySelector(".rbui-sidebar-navigation")!.append(...this.content);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-sidebar-navigation": RbuiSidebarNavigation;
  }
}
