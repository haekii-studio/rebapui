import { booleanAttribute, Directive, input } from "@angular/core";
import type { Contract } from "@rebap-ui/styles/contract";

type TextFieldContract = Contract["textField"];

/**
 * 텍스트 필드. 원래 input 요소에 붙여 디자인 시스템 CSS(.rbui-text-field)의 클래스와 data 속성을 단다.
 * 입력·폼 제출·폼 연결(ngModel 등)은 브라우저와 Angular 기본 동작 그대로다. 폭은 담는 칸을 채운다.
 *
 * @example
 * ```html
 * <input rbuiTextField size="s" aria-label="제목" />
 * ```
 */
@Directive({
  selector: "input[rbuiTextField]",
  host: {
    class: "rbui-text-field",
    "[attr.data-variant]": "variant() ?? null",
    "[attr.data-size]": "size() ?? null",
    "[attr.aria-invalid]": 'invalid() ? "true" : null',
  },
})
export class RbuiTextField {
  /**
   * 스타일
   * @default "outlined"
   */
  readonly variant = input<TextFieldContract["variant"]>();
  /**
   * 크기
   * @default "m"
   */
  readonly size = input<TextFieldContract["size"]>();
  /** 오류 상태(aria-invalid). 무엇이 틀렸는지는 글로 함께 알린다 */
  readonly invalid = input(false, { transform: booleanAttribute });
}

/**
 * 텍스트 필드를 감싼 칸. 원래 div 요소에 붙여 칸 안 앞뒤에 아이콘이나 버튼을 둔다(.rbui-text-field-control).
 * 감싼 칸이 테두리·바탕·크기를 맡고, 안쪽 `rbuiTextField` 입력 칸은 남은 폭을 채운다.
 * 비활성·읽기 전용·오류는 안쪽 input의 속성을 그대로 따른다.
 *
 * @example
 * ```html
 * <div rbuiTextFieldControl size="s">
 *   <span slot="start" aria-hidden="true"><svg>…</svg></span>
 *   <input rbuiTextField type="search" aria-label="검색" />
 * </div>
 * ```
 */
@Directive({
  selector: "div[rbuiTextFieldControl]",
  host: {
    class: "rbui-text-field-control",
    "[attr.data-variant]": "variant() ?? null",
    "[attr.data-size]": "size() ?? null",
  },
})
export class RbuiTextFieldControl {
  /**
   * 스타일
   * @default "outlined"
   */
  readonly variant = input<TextFieldContract["variant"]>();
  /**
   * 크기
   * @default "m"
   */
  readonly size = input<TextFieldContract["size"]>();
}
