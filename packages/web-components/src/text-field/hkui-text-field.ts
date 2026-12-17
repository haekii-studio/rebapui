import { nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-text-field>` · 텍스트 필드. 쓰는 쪽이 안에 둔 진짜 `<input>`에 디자인 시스템 모양(.hkui-text-field)을 입힌다.
 * 스크립트가 돌기 전에도 브라우저 기본 입력 칸으로 보이고 동작한다. 이름·값·플레이스홀더·필수·비활성·읽기 전용은
 * `<input>`의 속성을 그대로 쓰고, 입력·폼 제출·input/change 이벤트도 브라우저가 맡는다.
 *
 * ```html
 * <label for="title">제목</label>
 * <hkui-text-field size="s">
 *   <input id="title" name="title" placeholder="문서 제목" />
 * </hkui-text-field>
 * ```
 *
 * 칸 안 앞뒤에 아이콘이나 버튼을 두려면 `slot="start"`·`slot="end"`를 준 요소를 `<input>` 앞뒤에 둔다.
 * 그러면 태그 자신이 테두리·바탕·크기를 맡는 칸(.hkui-text-field-control)이 되고, 안쪽 입력 칸은 남은 폭을 채운다.
 *
 * ```html
 * <hkui-text-field>
 *   <span slot="start" aria-hidden="true"><svg>…</svg></span>
 *   <input type="search" aria-label="검색" />
 * </hkui-text-field>
 * ```
 *
 * 폭은 담는 칸을 채운다. 좁히려면 감싸는 칸이나 안쪽 `<input>`에 CSS로 width를 준다.
 *
 * @attr variant - 스타일
 * @attr size - 크기
 * @attr invalid - 오류 상태(안쪽 input에 aria-invalid="true")
 */
@customElement("hkui-text-field")
export class HkuiTextField extends HkuiElement {
  @property({ reflect: true }) variant?: string;
  @property({ reflect: true }) size?: string;
  @property({ type: Boolean, reflect: true }) invalid = false;

  /** 앞뒤 요소를 나중에 넣거나 빼도 칸 모양을 다시 정한다. */
  private readonly observer = new MutationObserver(() => this.sync());

  constructor() {
    super();
    this.keepContent = true;
  }

  override connectedCallback() {
    super.connectedCallback();
    // 페이지 전환이나 동적 삽입 직후 첫 스타일 계산 전에 클래스를 붙여 UA 기본 테두리가 잠깐 비치지 않게 한다.
    this.sync();
    this.observer.observe(this, { childList: true });
  }

  override disconnectedCallback() {
    this.observer.disconnect();
    super.disconnectedCallback();
  }

  /** 안쪽 진짜 입력 칸. */
  get input() {
    return this.querySelector("input");
  }

  /** 입력한 값. 안쪽 `<input>`의 value와 같다. */
  get value() {
    return this.input?.value;
  }

  set value(value: string | undefined) {
    if (this.input && value !== undefined) this.input.value = value;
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
    input.classList.add("hkui-text-field");
    if (this.variant) input.dataset.variant = this.variant;
    else delete input.dataset.variant;
    if (this.size) input.dataset.size = this.size;
    else delete input.dataset.size;
    if (this.invalid) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");

    // 앞뒤 요소가 있으면 태그 자신이 테두리·바탕·크기를 맡는 칸이 된다. 없으면 안쪽 입력 칸만 칠한다.
    const control = Boolean(this.querySelector(':scope > :is([slot="start"], [slot="end"])'));
    // 앞뒤 요소를 감싼 칸은 태그 자신이다. 쓰는 쪽 자식을 다른 요소로 옮기지 않으려고 자기 클래스를 단다.
    // eslint-disable-next-line wc/no-self-class
    this.classList.toggle("hkui-text-field-control", control);
    if (control && this.variant) this.dataset.variant = this.variant;
    else delete this.dataset.variant;
    if (control && this.size) this.dataset.size = this.size;
    else delete this.dataset.size;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-text-field": HkuiTextField;
  }
}
