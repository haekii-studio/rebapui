import { Directive, input } from "@angular/core";
import type { Contract } from "@haekii-studio/ui-styles/contract";

type BreadcrumbContract = Contract["breadcrumb"];

/**
 * 브레드크럼. 원래 nav 요소에 붙여 디자인 시스템 CSS(.hkui-breadcrumb)의 경로 표시로 만든다.
 * 안에 ol > li 항목을 그대로 적고, 현재 페이지 항목에 aria-current="page"를 준다.
 * 라우터 링크는 routerLinkActive의 ariaCurrentWhenActive로 현재 위치를 이을 수 있다.
 *
 * @example
 * ```html
 * <nav hkuiBreadcrumb>
 *   <ol>
 *     <li><a routerLink="/">홈</a></li>
 *     <li><a routerLink="/projects">프로젝트</a></li>
 *     <li><span aria-current="page">분기 보고서</span></li>
 *   </ol>
 * </nav>
 * ```
 */
@Directive({
  selector: "nav[hkuiBreadcrumb]",
  host: {
    class: "hkui-breadcrumb",
    "[attr.aria-label]": "label()",
    "[attr.data-size]": "size() ?? null",
  },
})
export class HkuiBreadcrumb {
  /**
   * 크기
   * @default "m"
   */
  readonly size = input<BreadcrumbContract["size"]>();
  /**
   * 탐색 영역의 이름(aria-label)
   * @default "경로"
   */
  readonly label = input("경로");
}
