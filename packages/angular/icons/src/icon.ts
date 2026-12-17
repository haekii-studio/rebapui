import { computed, Directive, inject, input } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { getIcon, iconBody, type IconName, type IconVariant } from "@haekii-studio/ui/assets/icons";

/**
 * 내장 Soft Squircle 아이콘(80종). 원래 svg 요소에 붙여 아이콘 패스와 접근성·RTL 속성을 채운다.
 * 색은 `currentColor`를 따르고, 크기를 생략하면 바깥 CSS 크기를 따른다.
 * 번들 경량화를 위해 `@haekii-studio/ui-angular/icons` 서브패스로만 불러온다.
 *
 * @example
 * ```html
 * <svg hkuiIcon="search" variant="duotone" [size]="20"></svg>
 * <svg hkuiIcon="alert-circle" label="오류"></svg>
 * ```
 */
@Directive({
  selector: "svg[hkuiIcon]",
  host: {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "[attr.stroke-width]": "strokeWidth()",
    "[attr.width]": "size() ?? null",
    "[attr.height]": "size() ?? null",
    "[attr.data-flip-rtl]": "flipRtl() ? '' : null",
    "[attr.role]": "label() ? 'img' : null",
    "[attr.aria-label]": "label() ?? null",
    "[attr.aria-hidden]": "label() ? null : 'true'",
    "[attr.focusable]": "label() ? null : 'false'",
    "[innerHTML]": "body()",
  },
})
export class HkuiIcon {
  private readonly sanitizer = inject(DomSanitizer);

  /** 내장 Soft Squircle 아이콘 이름(80종) */
  readonly name = input.required<IconName>({ alias: "hkuiIcon" });
  /**
   * 아이콘 표현
   * @default "linear"
   */
  readonly variant = input<IconVariant>("linear");
  /** 크기(px 숫자나 CSS 길이 문자열). 생략하면 바깥 CSS 크기를 따른다 */
  readonly size = input<number | string>();
  /**
   * 선 굵기
   * @default 1.5
   */
  readonly strokeWidth = input<number>(1.5);
  /** 단독 의미 아이콘일 때 붙일 접근성 이름(role="img", aria-label). 생략하면 aria-hidden="true" */
  readonly label = input<string>();

  protected readonly flipRtl = computed(() => Boolean(getIcon(this.name()).flipRtl));
  protected readonly body = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(iconBody(this.name(), this.variant())),
  );
}
