import { nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-switch>` · 스위치. 쓰는 쪽이 안에 둔 진짜 `<input type="checkbox">`에 디자인 시스템 모양(.rbui-switch)과
 * role="switch"를 입힌다. 켬·끔으로 읽히고, Space로 켜고 끄기·폼 제출·change 이벤트는 브라우저가 맡는다.
 * 켜는 즉시 반영되는 설정에 쓴다. 글자와 함께 label로 감싼다.
 *
 * ```html
 * <label>
 *   <rbui-switch><input type="checkbox" name="alerts" checked /></rbui-switch>
 *   알림
 * </label>
 * ```
 *
 * @attr size - 크기
 */
@customElement("rbui-switch")
export class RbuiSwitch extends RbuiElement {
  @property({ reflect: true }) size?: string;

  constructor() {
    super();
    this.keepContent = true;
  }

  override connectedCallback() {
    super.connectedCallback();
    // 페이지 전환이나 동적 삽입 직후 첫 스타일 계산 전에 클래스를 붙여 UA 기본 모양이 잠깐 비치지 않게 한다.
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
    input.classList.add("rbui-switch");
    input.setAttribute("role", "switch");
    if (this.size) input.dataset.size = this.size;
    else delete input.dataset.size;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-switch": RbuiSwitch;
  }
}
