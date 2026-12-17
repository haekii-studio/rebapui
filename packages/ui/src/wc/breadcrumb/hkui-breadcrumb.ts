import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-breadcrumb>` · 브레드크럼. 현재 페이지가 상위 계층 어디에 있는지 경로로 보여 준다.
 * 안에 `<nav class="hkui-breadcrumb">``<ol>`을 그리고, 쓰는 쪽이 넣은 링크·글을 항목(li) 하나씩으로 감싼다.
 * 쓰는 쪽이 `<ol>`이나 `<li>`를 직접 넣었으면 그 항목을 그대로 쓴다.
 * 어느 항목에도 aria-current가 없으면 마지막 항목을 현재 페이지(aria-current="page")로 둔다.
 *
 * ```html
 * <hkui-breadcrumb>
 *   <a href="/">홈</a>
 *   <a href="/projects">프로젝트</a>
 *   <span>분기 보고서</span>
 * </hkui-breadcrumb>
 * ```
 *
 * @attr label - 탐색 영역의 이름(aria-label). 기본은 "경로"
 * @attr size - 크기
 */
@customElement("hkui-breadcrumb")
export class HkuiBreadcrumb extends HkuiElement {
  @property() label = "경로";
  @property({ reflect: true }) size?: string;

  protected override render() {
    return html`<nav
      class="hkui-breadcrumb"
      aria-label=${this.label}
      data-size=${this.size ?? nothing}
    >
      <ol></ol>
    </nav>`;
  }

  protected override firstUpdated() {
    const list = this.querySelector(".hkui-breadcrumb > ol")!;
    list.append(...this.items());
    const items = [...list.children];
    // 현재 위치를 따로 적지 않았으면 경로의 끝이 지금 페이지다.
    if (items.length > 0 && !list.querySelector("[aria-current]")) {
      const last = items.at(-1)!;
      (last.firstElementChild ?? last).setAttribute("aria-current", "page");
    }
  }

  /** 쓰는 쪽 내용을 항목(li) 목록으로 바꾼다. 빈 줄바꿈 글은 버린다. */
  private items() {
    const nodes = this.content.flatMap((node) =>
      node instanceof HTMLOListElement || node instanceof HTMLUListElement
        ? [...node.childNodes]
        : [node],
    );
    return nodes
      .filter(
        (node) =>
          node.nodeType === Node.ELEMENT_NODE ||
          (node.nodeType === Node.TEXT_NODE && node.textContent!.trim()),
      )
      .map((node) => {
        if (node instanceof HTMLLIElement) return node;
        const item = document.createElement("li");
        // 맨 글은 span에 담아 현재 위치 표시(aria-current)를 붙일 자리를 만든다.
        if (node.nodeType === Node.TEXT_NODE) {
          const text = document.createElement("span");
          text.append(node.textContent!.trim());
          item.append(text);
        } else item.append(node);
        return item;
      });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-breadcrumb": HkuiBreadcrumb;
  }
}
