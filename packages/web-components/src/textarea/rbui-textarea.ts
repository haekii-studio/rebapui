import { nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-textarea>` · 텍스트 영역. 쓰는 쪽이 안에 둔 진짜 `<textarea>`에 디자인 시스템 모양(.rbui-textarea)을 입힌다.
 * 스크립트가 돌기 전에도 브라우저 기본 입력 칸으로 보이고 동작한다. 이름·값·플레이스홀더·필수·비활성·읽기 전용·줄 수(rows)는
 * `<textarea>`의 속성을 그대로 쓰고, 입력·폼 제출·input/change 이벤트도 브라우저가 맡는다.
 *
 * ```html
 * <label for="summary">설명</label>
 * <rbui-textarea resize="auto">
 *   <textarea id="summary" name="summary" placeholder="목표와 범위"></textarea>
 * </rbui-textarea>
 * ```
 *
 * 폭은 담는 칸을 채운다. 좁히려면 감싸는 칸이나 안쪽 `<textarea>`에 CSS로 width를 준다.
 *
 * @attr variant - 스타일
 * @attr size - 크기
 * @attr resize - 크기 조절
 * @attr invalid - 오류 상태(안쪽 textarea에 aria-invalid="true")
 */
@customElement("rbui-textarea")
export class RbuiTextarea extends RbuiElement {
  @property({ reflect: true }) variant?: string;
  @property({ reflect: true }) size?: string;
  @property({ reflect: true }) resize?: string;
  @property({ type: Boolean, reflect: true }) invalid = false;

  constructor() {
    super();
    this.keepContent = true;
  }

  override connectedCallback() {
    super.connectedCallback();
    // 페이지 전환이나 동적 삽입 직후 첫 스타일 계산 전에 클래스를 붙여 UA 기본 테두리가 잠깐 비치지 않게 한다.
    this.sync();
  }

  /** 안쪽 진짜 입력 칸. */
  get textarea() {
    return this.querySelector("textarea");
  }

  /** 입력한 값. 안쪽 `<textarea>`의 value와 같다. */
  get value() {
    return this.textarea?.value;
  }

  set value(value: string | undefined) {
    if (this.textarea && value !== undefined) this.textarea.value = value;
  }

  protected override render() {
    return nothing;
  }

  protected override updated() {
    this.sync();
  }

  private sync() {
    const textarea = this.textarea;
    if (!textarea) return;
    textarea.classList.add("rbui-textarea");
    if (this.variant) textarea.dataset.variant = this.variant;
    else delete textarea.dataset.variant;
    if (this.size) textarea.dataset.size = this.size;
    else delete textarea.dataset.size;
    if (this.resize) textarea.dataset.resize = this.resize;
    else delete textarea.dataset.resize;
    if (this.invalid) textarea.setAttribute("aria-invalid", "true");
    else textarea.removeAttribute("aria-invalid");
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-textarea": RbuiTextarea;
  }
}
