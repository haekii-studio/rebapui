import { Directive, input } from "@angular/core";
import type { Contract } from "@rebap-ui/styles/contract";

type SelectContract = Contract["select"];

/**
 * 셀렉트. 원래 select 요소에 붙여 디자인 시스템 CSS(.rbui-select)의 클래스와 data 속성을 단다.
 * 키보드·폼 제출·change 이벤트와 폼 연결(ngModel 등)은 브라우저와 Angular 기본 동작 그대로다. 폭은 담는 칸을 채운다.
 *
 * @example
 * ```html
 * <select rbuiSelect size="s" aria-label="상태">…</select>
 * ```
 */
@Directive({
  selector: "select[rbuiSelect]",
  host: {
    class: "rbui-select",
    "[attr.data-variant]": "variant() ?? null",
    "[attr.data-size]": "size() ?? null",
  },
})
export class RbuiSelect {
  /**
   * 스타일
   * @default "outlined"
   */
  readonly variant = input<SelectContract["variant"]>();
  /**
   * 크기
   * @default "m"
   */
  readonly size = input<SelectContract["size"]>();
}
