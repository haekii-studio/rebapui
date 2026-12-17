import { Directive, input } from "@angular/core";
import type { Contract } from "@haekii-studio/ui-styles/contract";

type SkeletonContract = Contract["skeleton"];

/**
 * 스켈레톤. 원래 div 요소에 붙여 디자인 시스템 CSS(.hkui-skeleton)의 aria-hidden 자리로 만든다.
 * 감싼 영역(이름 붙인 section 등)에 aria-busy를 주어 불러오는 중임을 알린다.
 *
 * @example
 * ```html
 * <section aria-busy="true" aria-label="프로젝트 불러오는 중">
 *   <div hkuiSkeleton shape="circle"></div>
 *   <div hkuiSkeleton width="60%"></div>
 * </section>
 * ```
 */
@Directive({
  selector: "div[hkuiSkeleton]",
  host: {
    class: "hkui-skeleton",
    "aria-hidden": "true",
    "[attr.data-shape]": "shape() ?? null",
    "[style.width]": "width() ?? null",
    "[style.height]": "height() ?? null",
  },
})
export class HkuiSkeleton {
  /**
   * 자리 모양
   * @default "text"
   */
  readonly shape = input<SkeletonContract["shape"]>();
  /** 폭(CSS 길이). 비우면 모양마다 정한 기본 폭 */
  readonly width = input<string>();
  /** 높이(CSS 길이). 비우면 모양마다 정한 기본 높이 */
  readonly height = input<string>();
}
