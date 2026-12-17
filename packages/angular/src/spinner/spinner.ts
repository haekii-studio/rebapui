import { Directive, input } from "@angular/core";
import type { Contract } from "@haekii-studio/ui-styles/contract";

type SpinnerContract = Contract["spinner"];

/**
 * 스피너. 원래 span 요소에 붙여 디자인 시스템 CSS(.hkui-spinner)의 도는 고리로 만들고,
 * role="status"와 이름을 붙여 스크린 리더에 무엇을 기다리는지 알린다.
 *
 * @example
 * ```html
 * <span hkuiSpinner label="문서 불러오는 중"></span>
 * ```
 */
@Directive({
  selector: "span[hkuiSpinner]",
  host: {
    class: "hkui-spinner",
    role: "status",
    "[attr.data-size]": "size() ?? null",
    "[attr.aria-label]": "label()",
  },
})
export class HkuiSpinner {
  /**
   * 고리 지름
   * @default "m"
   */
  readonly size = input<SpinnerContract["size"]>();
  /**
   * 무엇을 기다리는지(aria-label)
   * @default "불러오는 중"
   */
  readonly label = input("불러오는 중");
}
