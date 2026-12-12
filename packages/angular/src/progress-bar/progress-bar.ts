import { Directive, input } from "@angular/core";

/**
 * 프로그레스 바. 원래 progress 요소에 붙여 디자인 시스템 CSS(.rbui-progress-bar)의 막대로 만든다.
 * 진행률은 progress의 value·max를 그대로 쓰고, value를 비우면 양을 모르는 작업으로 보고 오가는 막대를 보인다.
 *
 * @example
 * ```html
 * <progress rbuiProgressBar [value]="uploaded" max="100" label="파일 올리는 중"></progress>
 * ```
 */
@Directive({
  selector: "progress[rbuiProgressBar]",
  host: {
    class: "rbui-progress-bar",
    "[attr.aria-label]": "label()",
  },
})
export class RbuiProgressBar {
  /** 무엇이 진행 중인지(aria-label) */
  readonly label = input.required<string>();
}
