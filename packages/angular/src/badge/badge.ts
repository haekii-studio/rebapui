import { Directive, input } from "@angular/core";
import type { Contract } from "@haekii-studio/ui-styles/contract";

type BadgeContract = Contract["badge"];

/**
 * 배지. 원래 span 요소에 붙여 디자인 시스템 CSS(.hkui-badge)의 작은 상태·분류·개수 표지로 만든다.
 * slot="start"·"end"를 준 요소는 글자 앞·뒤에 놓인다.
 *
 * @example
 * ```html
 * <span hkuiBadge color="success">
 *   <svg slot="start" aria-hidden="true">…</svg>
 *   진행 중
 * </span>
 * ```
 */
@Directive({
  selector: "span[hkuiBadge]",
  host: {
    class: "hkui-badge",
    "[attr.data-color]": "color() ?? null",
    "[attr.data-variant]": "variant() ?? null",
    "[attr.data-size]": "size() ?? null",
    "[attr.data-shape]": "shape() ?? null",
  },
})
export class HkuiBadge {
  /**
   * 내용의 성격(색)
   * @default "neutral"
   */
  readonly color = input<BadgeContract["color"]>();
  /**
   * 스타일
   * @default "filled"
   */
  readonly variant = input<BadgeContract["variant"]>();
  /**
   * 크기
   * @default "m"
   */
  readonly size = input<BadgeContract["size"]>();
  /**
   * 모양
   * @default "pill"
   */
  readonly shape = input<BadgeContract["shape"]>();
}
