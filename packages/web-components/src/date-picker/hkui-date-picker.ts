import {
  addMonths,
  type CalendarDate,
  clamp,
  compareMonth,
  firstOfMonth,
  formatter,
  isOutOfRange,
  monthWeeks,
  moveByKey,
  normalizeWeekStart,
  parseIso,
  sameDay,
  sameMonth,
  toIso,
  today,
} from "@haekii-studio/ui-core/date";
import { connect, DATE_PICKER_POPOVER_DEFAULTS, machine } from "@haekii-studio/ui-core/popover";
import { normalizeProps } from "@zag-js/vanilla";
import { html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { icon, watchIcons } from "../shared/icons";
import { HkuiElement } from "../shared/hkui-element";
import { ZagController } from "../shared/zag-controller";

let nextId = 0;

/**
 * `<hkui-date-picker>` · 날짜 선택기. 달력에서 날짜 하나를 고르는 입력 칸이다. 누르면 달력 팝업이 열리고,
 * inline을 주면 여는 칸 없이 달력을 바로 그려 바텀 시트·팝오버·폼 본문에 끼워 넣는다.
 * 값은 "YYYY-MM-DD" 문자열이고, 화면에는 로캘에 맞춰 "2026년 6월 15일 (월)"처럼 보인다.
 * 방향키·Home·End·PageUp·PageDown으로 날짜를 옮기고 Enter·Space로 고르며, Esc와 바깥 누르기로 닫는다.
 * 폼 이름이 있으면 고른 값이 폼으로 제출된다.
 *
 * ```html
 * <hkui-date-picker label="마감일" name="due" value="2026-06-15"></hkui-date-picker>
 * <hkui-date-picker label="회의 날짜" inline min="2026-06-01" max="2026-06-30"></hkui-date-picker>
 * ```
 *
 * 여는 칸 끝의 달력 아이콘을 바꾸려면 `slot="icon"`을 준 요소를 안에 둔다. 전역 교체는 `configureIcons()`로 한다.
 *
 * ```html
 * <hkui-date-picker label="마감일">
 *   <svg slot="icon" viewBox="0 0 24 24">…</svg>
 * </hkui-date-picker>
 * ```
 *
 * @attr value - 고른 날짜(YYYY-MM-DD)
 * @attr min - 고를 수 있는 가장 이른 날짜(YYYY-MM-DD)
 * @attr max - 고를 수 있는 가장 늦은 날짜(YYYY-MM-DD)
 * @attr locale - 날짜를 보이는 로캘. 기본 ko-KR
 * @attr week-starts-on - 주의 시작 요일. 0(일요일, 기본)~6(토요일)
 * @attr placeholder - 고른 날짜가 없을 때 보일 플레이스홀더
 * @attr label - 무엇을 고르는지 알리는 이름(aria-label)
 * @attr variant - 여는 칸의 스타일
 * @attr size - 여는 칸의 크기
 * @attr material - 달력 팝업 면의 재질
 * @attr inline - 여는 칸 없이 달력을 바로 그린다
 * @attr disabled - 비활성
 * @attr invalid - 오류 상태(여는 칸에 aria-invalid="true")
 * @attr name - 폼으로 제출할 때의 이름
 * @fires change - 고른 날짜가 바뀔 때. detail.value에 YYYY-MM-DD가 담긴다
 */
@customElement("hkui-date-picker")
export class HkuiDatePicker extends HkuiElement {
  @property() value?: string;
  @property() min?: string;
  @property() max?: string;
  @property() locale = "ko-KR";
  @property({ attribute: "week-starts-on" }) weekStartsOn: number | string = 0;
  @property() placeholder = "날짜 선택";
  @property() label?: string;
  @property({ reflect: true }) variant?: string;
  @property({ reflect: true }) size?: string;
  @property({ reflect: true }) material?: string;
  @property({ type: Boolean, reflect: true }) inline = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property() name?: string;

  /** 팝업이 열려 있는지. */
  @state() open = false;
  @state() private month: CalendarDate = firstOfMonth(today());
  @state() private focused: CalendarDate = today();

  private readonly baseId = `hkui-date-picker-${++nextId}`;
  /** 쓰는 쪽이 slot="icon"으로 넣은 달력 아이콘. 없으면 기본 아이콘을 쓴다. */
  private customIcon?: Element;
  private pendingFocus = false;
  /** 닫을 때 여는 칸으로 초점을 돌릴지. 팝업 안에 초점이 있었을 때만 돌린다. */
  private returnFocus = false;

  // 팝업의 열고 닫기·위치 계산·바깥 누르기와 Esc로 닫기·초점 되돌리기는 Zag.js 팝오버 기계가 맡는다.
  // 열림은 open 프로퍼티가 정하고(제어 모드), 기계가 닫으려 하면 onOpenChange로 open을 내린다.
  private readonly zag = new ZagController(this, {
    machine,
    connect: (service) => connect(service, normalizeProps),
    props: () => ({
      ...DATE_PICKER_POPOVER_DEFAULTS,
      id: this.baseId,
      ids: {
        trigger: `${this.baseId}-trigger`,
        content: `${this.baseId}-popup`,
        positioner: `${this.baseId}-positioner`,
      },
      open: this.open && !this.inline,
      onOpenChange: ({ open }) => {
        if (open) this.show();
        else this.close(this.contains(document.activeElement));
      },
      // 팝업 안에 초점이 없었으면(스크립트로 닫거나 다른 칸을 눌러 닫음) 지금 초점을 그대로 둔다.
      finalFocusEl: () =>
        this.returnFocus
          ? this.querySelector<HTMLElement>(".hkui-date-picker-trigger")
          : (document.activeElement as HTMLElement | null),
    }),
  });

  private get selected() {
    return parseIso(this.value);
  }

  private get range() {
    return { min: parseIso(this.min), max: parseIso(this.max) };
  }

  private get weekStart() {
    return normalizeWeekStart(this.weekStartsOn);
  }

  constructor() {
    super();
    watchIcons(this);
  }

  /** 팝업을 연다. 고른 날짜(없으면 오늘)에 초점이 간다. */
  show() {
    if (this.disabled || this.inline) return;
    this.open = true;
  }

  /** 팝업을 닫는다. */
  hide() {
    this.close(false);
  }

  override connectedCallback() {
    super.connectedCallback();
    this.customIcon ??= this.content.find(
      (node): node is Element => node instanceof Element && node.getAttribute("slot") === "icon",
    );
    this.showMonth(this.selected ?? today());
  }

  protected override willUpdate(changed: Map<PropertyKey, unknown>) {
    // 막혀 있거나 인라인이면 팝업을 열지 않는다.
    if (this.open && (this.disabled || this.inline)) this.close(false);
    // 열 때는 고른 날짜(없으면 오늘)가 든 달을 보이고 그 날짜에 초점을 옮긴다.
    if (changed.has("open") && this.open) {
      this.showMonth(this.selected ?? today());
      this.pendingFocus = true;
    }
    // 바깥에서 값을 바꾸면 닫혀 있는 동안 그 달을 보인다.
    if (changed.has("value") && !this.open && this.selected) this.showMonth(this.selected);
  }

  /** 그 날짜가 든 달을 보이고, 그 달에서 초점을 받을 날짜를 정한다. */
  private showMonth(date: CalendarDate) {
    const { min, max } = this.range;
    const target = clamp(date, min, max);
    this.month = firstOfMonth(target);
    this.focused = this.focusIn(this.month, target);
  }

  /** 달 안에서 Tab으로 닿을 날짜. 고른 날짜, 오늘, 그 달 1일 순으로 그 달에 있는 것을 고른다. */
  private focusIn(month: CalendarDate, preferred?: CalendarDate) {
    const { min, max } = this.range;
    const candidate = [preferred, this.selected, today()].find(
      (date) => date && sameMonth(date, month),
    );
    return clamp(candidate ?? month, min, max);
  }

  /** 팝업을 닫는다. 초점을 되돌리는 일은 Zag가 닫은 뒤에 한다(finalFocusEl). */
  private close(returnFocus: boolean) {
    if (!this.open) return;
    this.returnFocus = returnFocus;
    this.open = false;
  }

  private onTriggerKeydown(event: KeyboardEvent) {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    this.show();
  }

  /** Zag가 Esc로 팝업을 닫았으면, 그 Esc가 감싼 대화상자·바텀 시트까지 닫지 않게 막는다. */
  private onPopupKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && event.defaultPrevented) event.stopPropagation();
  }

  private onGridKeydown(event: KeyboardEvent) {
    const next = moveByKey(this.focused, event, this.weekStart);
    if (!next) return;
    event.preventDefault();
    const { min, max } = this.range;
    const target = clamp(next, min, max);
    this.focused = target;
    if (!sameMonth(target, this.month)) this.month = firstOfMonth(target);
    this.pendingFocus = true;
  }

  private moveMonth(step: number) {
    this.month = addMonths(this.month, step);
    this.focused = this.focusIn(this.month);
  }

  private choose(date: CalendarDate) {
    const { min, max } = this.range;
    if (this.disabled || isOutOfRange(date, min, max)) return;
    const value = toIso(date);
    this.focused = date;
    if (!sameMonth(date, this.month)) {
      this.month = firstOfMonth(date);
      this.pendingFocus = true;
    }
    if (value !== this.value) {
      this.value = value;
      this.dispatchEvent(new CustomEvent("change", { detail: { value }, bubbles: true }));
    }
    if (!this.inline) this.close(true);
  }

  protected override render() {
    const format = formatter(this.locale);
    const selected = this.selected;
    const text = selected ? format.value(selected) : this.placeholder;
    const label = this.label ? `${this.label}, ${text}` : undefined;
    return html`<div
      class="hkui-date-picker"
      data-variant=${this.variant ?? nothing}
      data-size=${this.size ?? nothing}
      ?data-inline=${this.inline}
      ?data-invalid=${this.inline && this.invalid}
    >
      ${
        this.inline
          ? this.renderCalendar()
          : html`<button
              type="button"
              class="hkui-date-picker-trigger"
              aria-label=${label ?? nothing}
              aria-invalid=${this.invalid ? "true" : nothing}
              ?disabled=${this.disabled}
              @keydown=${this.onTriggerKeydown}
            >
              <span class="hkui-date-picker-value" ?data-placeholder=${!selected}>${text}</span>
              <span class="hkui-date-picker-icon" aria-hidden="true"
                >${this.customIcon ?? icon("calendar")}</span
              >
            </button>`
      }
      ${this.name ? html`<input type="hidden" name=${this.name} .value=${this.value ?? ""} />` : nothing}
      ${
        this.inline
          ? nothing
          : html`<div class="hkui-date-picker-positioner">
              <div
                class="hkui-date-picker-popup"
                aria-label=${this.label ? `${this.label} 선택` : "날짜 선택"}
                data-material=${this.material ?? nothing}
                hidden
                @keydown=${this.onPopupKeydown}
              >
                ${this.open ? this.renderCalendar() : nothing}
              </div>
            </div>`
      }
    </div>`;
  }

  private renderCalendar() {
    const format = formatter(this.locale);
    const { min, max } = this.range;
    const selected = this.selected;
    const now = today();
    const titleId = `${this.baseId}-title`;
    const previous = addMonths(this.month, -1);
    const next = addMonths(this.month, 1);
    // 범위 밖의 달로는 넘어가지 않는다.
    const atMin = Boolean(min && compareMonth(previous, min) < 0);
    const atMax = Boolean(max && compareMonth(next, max) > 0);
    return html`<div
      class="hkui-date-picker-calendar"
      role=${this.inline && this.label ? "group" : nothing}
      aria-label=${this.inline && this.label ? this.label : nothing}
    >
      <div class="hkui-date-picker-header">
        <button
          type="button"
          class="hkui-date-picker-nav"
          data-direction="prev"
          aria-label="이전 달"
          ?disabled=${this.disabled || atMin}
          @click=${() => this.moveMonth(-1)}
        >
          ${icon("chevron-left")}
        </button>
        <div id=${titleId} class="hkui-date-picker-title" aria-live="polite">
          ${format.title(this.month)}
        </div>
        <button
          type="button"
          class="hkui-date-picker-nav"
          data-direction="next"
          aria-label="다음 달"
          ?disabled=${this.disabled || atMax}
          @click=${() => this.moveMonth(1)}
        >
          ${icon("chevron-right")}
        </button>
      </div>
      <table
        class="hkui-date-picker-grid"
        role="grid"
        aria-labelledby=${titleId}
        @keydown=${this.onGridKeydown}
      >
        <thead>
          <tr>
            ${format
              .weekdays(this.weekStart)
              .map((day) => html`<th scope="col" abbr=${day.long}>${day.short}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${monthWeeks(this.month, this.weekStart).map(
            (week) =>
              html`<tr>
                ${week.map(({ date, iso, outside }) => {
                  const isSelected = sameDay(date, selected);
                  const blocked = this.disabled || isOutOfRange(date, min, max);
                  return html`<td aria-selected=${isSelected ? "true" : nothing}>
                    <button
                      type="button"
                      class="hkui-date-picker-day"
                      tabindex=${sameDay(date, this.focused) && !this.disabled ? "0" : "-1"}
                      data-date=${iso}
                      ?data-outside=${outside}
                      aria-current=${sameDay(date, now) ? "date" : nothing}
                      ?disabled=${blocked}
                      @click=${() => this.choose(date)}
                    >
                      <span aria-hidden="true">${date.day}</span>
                      <span class="hkui-date-picker-day-label">${format.full(date)}</span>
                    </button>
                  </td>`;
                })}
              </tr>`,
          )}
        </tbody>
      </table>
    </div>`;
  }

  protected override updated() {
    const api = this.zag.api;
    const trigger = this.querySelector<HTMLElement>(".hkui-date-picker-trigger");
    if (api && trigger) {
      // Lit가 그린 여는 칸·위치 잡는 틀·팝업에 Zag가 정한 속성·이벤트를 입힌다. 상태가 바뀌면 바뀐 것만 고친다.
      this.zag.spread(trigger, api.getTriggerProps());
      this.zag.spread(
        this.querySelector(".hkui-date-picker-positioner")!,
        api.getPositionerProps(),
      );
      // 팝업 이름은 aria-label로 준다. Zag의 제목·설명 연결은 쓰지 않는다.
      const content: Record<string, unknown> = api.getContentProps();
      delete content["aria-labelledby"];
      delete content["aria-describedby"];
      this.zag.spread(this.querySelector(".hkui-date-picker-popup")!, content);
    }
    // 팝업이 실제로 보인 뒤에 날짜 칸으로 초점을 옮긴다. 숨은 요소는 초점을 받지 못한다.
    // 팝업은 화면에 고정해 띄우고 위치는 Floating UI가 잡으므로, 자리 잡기 전 위치로 페이지가 스크롤되지 않게 막는다.
    if (!this.pendingFocus || (!this.inline && !api?.open)) return;
    this.pendingFocus = false;
    this.querySelector<HTMLButtonElement>(
      `.hkui-date-picker-day[data-date="${toIso(this.focused)}"]`,
    )?.focus({ preventScroll: !this.inline });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-date-picker": HkuiDatePicker;
  }
}
