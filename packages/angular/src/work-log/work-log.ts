import { Component, computed, input, model } from "@angular/core";
import type { Contract } from "@haekii-studio/ui/contract";
import { injectIcons } from "../shared/icons";

type WorkLogContract = Contract["workLog"];

/**
 * 작업 로그. 원래 details 요소에 붙여 디자인 시스템 CSS(.hkui-work-log)의 한 줄 접이식 작업 로그로 만든다.
 * 안에 `<li class="hkui-work-log-item">` 항목을 넣으면 왼쪽 세로선 목록에 차례로 놓인다.
 *
 * @example
 * ```html
 * <details hkuiWorkLog summary="도구 2건 실행 · 1.2초" status="done">
 *   <li class="hkui-work-log-item" data-status="done">
 *     <span class="hkui-work-log-item-label">search_docs("policy")</span>
 *   </li>
 * </details>
 * ```
 */
@Component({
  selector: "details[hkuiWorkLog]",
  host: {
    class: "hkui-work-log",
    "[attr.data-status]": "status() ?? null",
    "[attr.data-size]": "size() ?? null",
    "[open]": "open()",
    "(toggle)": "onToggle($event)",
  },
  template: `
    <summary class="hkui-work-log-summary">
      @if (status() === "running") {
        <span class="hkui-work-log-indicator" aria-hidden="true">
          <span class="hkui-work-log-spinner"></span>
        </span>
      } @else if (status() === "warning" || status() === "danger") {
        <span
          class="hkui-work-log-indicator"
          aria-hidden="true"
          [innerHTML]="statusIconHtml()"
        ></span>
      }
      <span class="hkui-work-log-label">{{ summary() }}</span>
      <span class="hkui-work-log-caret" aria-hidden="true" [innerHTML]="caretHtml()"></span>
    </summary>
    <ul class="hkui-work-log-list">
      <ng-content />
    </ul>
  `,
})
export class HkuiWorkLog {
  /** 접힌 상태에 보여 줄 한 줄 요약 문구 */
  readonly summary = input("");
  /**
   * 전체 작업 상태
   * @default "done"
   */
  readonly status = input<WorkLogContract["status"]>();
  /**
   * 글자와 간격 크기
   * @default "m"
   */
  readonly size = input<WorkLogContract["size"]>();
  /** 단계 목록 열림 상태(양방향 바인딩 지원) */
  readonly open = model(false);

  private readonly icons = injectIcons();
  protected readonly caretHtml = computed(() => this.icons.html("chevron-right"));
  protected readonly statusIconHtml = computed(() =>
    this.icons.html(this.status() === "danger" ? "danger" : "warning"),
  );

  protected onToggle(event: Event) {
    const details = event.target as HTMLDetailsElement;
    this.open.set(details.open);
  }
}
