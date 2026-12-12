import { Directive, input } from "@angular/core";
import type { Contract } from "@rebap-ui/styles/contract";

type SwitchContract = Contract["switch"];

/**
 * 스위치. 원래 체크박스 요소에 붙여 디자인 시스템 CSS(.rbui-switch)의 모양과 role="switch"를 단다.
 * 켬·끔으로 읽히고, Space로 켜고 끄기·폼 연결은 브라우저와 Angular 기본 동작 그대로다. 글자와 함께 label로 감싼다.
 *
 * @example
 * ```html
 * <label><input type="checkbox" rbuiSwitch /> 알림</label>
 * ```
 */
@Directive({
  selector: "input[type=checkbox][rbuiSwitch]",
  host: {
    class: "rbui-switch",
    role: "switch",
    "[attr.data-size]": "size() ?? null",
  },
})
export class RbuiSwitch {
  /**
   * 크기
   * @default "m"
   */
  readonly size = input<SwitchContract["size"]>();
}
