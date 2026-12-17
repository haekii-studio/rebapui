import { nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-checkbox>` · 체크박스. 쓰는 쪽이 안에 둔 진짜 `<input type="checkbox">`에 디자인 시스템 모양(.rbui-checkbox)을 입힌다.
 * 스크립트가 돌기 전에도 브라우저 기본 체크박스로 보이고 동작한다. 이름·값·켬·필수·비활성은 `<input>`의 속성을 그대로 쓰고,
 * Space로 켜고 끄기·폼 제출·change 이벤트도 브라우저가 맡는다. 글자와 함께 label로 감싼다.
 *
 * ```html
 * <label>
 *   <rbui-checkbox><input type="checkbox" name="notify" checked /></rbui-checkbox>
 *   알림 받기
 * </label>
 * ```
 *
 * @attr size - 크기
 * @attr indeterminate - 일부만 켬(안쪽 input의 indeterminate)
 * @attr invalid - 잘못된 값(안쪽 input에 aria-invalid="true")
 */
@customElement("rbui-checkbox")
export class RbuiCheckbox extends RbuiElement {
  @property({ reflect: true }) size?: string;
  @property({ type: Boolean, reflect: true }) indeterminate = false;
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

  /** 안쪽 진짜 체크박스. */
  get input() {
    return this.querySelector<HTMLInputElement>("input[type=checkbox]");
  }

  /** 켬 여부. 안쪽 `<input>`의 checked와 같다. */
  get checked() {
    return this.input?.checked ?? false;
  }

  set checked(checked: boolean) {
    if (this.input) this.input.checked = checked;
  }

  protected override render() {
    return nothing;
  }

  protected override updated() {
    this.sync();
  }

  private sync() {
    const input = this.input;
    if (!input) return;
    input.classList.add("rbui-checkbox");
    if (this.size) input.dataset.size = this.size;
    else delete input.dataset.size;
    input.indeterminate = this.indeterminate;
    if (this.invalid) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-checkbox": RbuiCheckbox;
  }
}
