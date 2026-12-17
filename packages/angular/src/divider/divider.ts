import { booleanAttribute, computed, Directive, ElementRef, inject, input } from "@angular/core";
import type { Contract } from "@haekii-studio/ui-styles/contract";

type DividerContract = Contract["divider"];

/**
 * 구분선. 원래 hr이나 div 요소에 붙여 디자인 시스템 CSS(.hkui-divider)의 가는 선으로 만든다.
 * 글자 없는 가로선은 hr에, 세로선이나 글자를 넣은 가로선은 div에 붙인다. div는 role="separator"를 받는다.
 *
 * @example
 * ```html
 * <hr hkuiDivider />
 * <div hkuiDivider><span>또는</span></div>
 * <div hkuiDivider orientation="vertical"></div>
 * <hr hkuiDivider variant="dashed" />
 * ```
 */
@Directive({
  selector: "hr[hkuiDivider], div[hkuiDivider]",
  host: {
    class: "hkui-divider",
    "[attr.role]": "role()",
    "[attr.aria-orientation]": "isDiv && vertical() && !decorative() ? 'vertical' : null",
    "[attr.aria-hidden]": "!isDiv && decorative() ? 'true' : null",
    "[attr.data-orientation]": "orientation() ?? null",
    "[attr.data-variant]": "variant() ?? null",
  },
})
export class HkuiDivider {
  /** 붙은 요소가 div인지. hr은 원래 구분선 역할이라 role을 달지 않는다. */
  protected readonly isDiv =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.localName === "div";

  /**
   * 선 방향
   * @default "horizontal"
   */
  readonly orientation = input<DividerContract["orientation"]>();
  /**
   * 선 모양
   * @default "solid"
   */
  readonly variant = input<DividerContract["variant"]>();
  /** 꾸밈으로만 긋는 선. 스크린 리더가 경계로 읽지 않는다 */
  readonly decorative = input(false, { transform: booleanAttribute });

  protected readonly vertical = computed(() => this.orientation() === "vertical");
  protected readonly role = computed(() =>
    this.isDiv ? (this.decorative() ? "none" : "separator") : null,
  );
}
