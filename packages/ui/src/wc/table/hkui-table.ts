import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-table>` · 표. 행과 열로 정리한 정보를 보여 준다. 태그 자신이 가로 스크롤 상자(.hkui-table-scroll)가 되고,
 * 쓰는 쪽이 안에 둔 진짜 `<table>`에 .hkui-table 클래스와 속성을 입힌다. 표 마크업은 그대로 두므로
 * 머리 칸·정렬(aria-sort)·행 선택은 표준 표 마크업으로 적는다.
 *
 * ```html
 * <hkui-table striped>
 *   <table>
 *     <caption>프로젝트 목록</caption>
 *     <thead><tr><th scope="col">이름</th><th scope="col" data-align="end">진행률</th></tr></thead>
 *     <tbody><tr><td>디자인 시스템</td><td data-align="end">85%</td></tr></tbody>
 *   </table>
 * </hkui-table>
 * ```
 *
 * @attr size - 칸 여백과 글자 크기
 * @attr striped - 짝수 행에 연한 줄무늬
 * @attr sticky-header - 스크롤할 때 머리 줄을 위에 고정. 태그에 max-height를 주면 태그 안에서 고정된다
 */
@customElement("hkui-table")
export class HkuiTable extends HkuiElement {
  @property({ reflect: true }) size?: string;
  @property({ type: Boolean, reflect: true }) striped = false;
  @property({ type: Boolean, reflect: true, attribute: "sticky-header" }) stickyHeader = false;

  // 쓰는 쪽이나 프레임워크가 표를 나중에 넣거나 바꿔도 클래스와 속성을 다시 입힌다.
  private readonly observer = new MutationObserver(() => this.decorate());

  override connectedCallback() {
    // 표 마크업을 그대로 두고 태그 자신이 스크롤 상자가 된다. 바탕 클래스가 내용을 떼어 내기 전에 표시해 둔다.
    this.keepContent = true;
    // 태그 자신이 스크롤 상자라 상자 클래스를 직접 붙인다. add라 쓰는 쪽이 준 클래스는 그대로 남는다.
    // eslint-disable-next-line wc/no-self-class
    this.classList.add("hkui-table-scroll");
    super.connectedCallback();
    this.decorate();
    this.observer.observe(this, { childList: true });
  }

  override disconnectedCallback() {
    this.observer.disconnect();
    super.disconnectedCallback();
  }

  /** 태그가 꾸미는 표. */
  get table() {
    return this.querySelector<HTMLTableElement>(":scope > table");
  }

  protected override updated() {
    this.decorate();
  }

  private decorate() {
    const table = this.table;
    if (!table) return;
    table.classList.add("hkui-table");
    if (this.size) table.dataset.size = this.size;
    else delete table.dataset.size;
    table.toggleAttribute("data-striped", this.striped);
    table.toggleAttribute("data-sticky-header", this.stickyHeader);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-table": HkuiTable;
  }
}
