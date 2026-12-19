import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

let nextId = 0;

interface Choice {
  value: string;
  label: string;
  disabled: boolean;
}

/**
 * `<hkui-segmented-control>` · 세그먼트 컨트롤. 안에 둔 `<option>`을 진짜 라디오 묶음으로 바꿔 그린다.
 * 방향키 이동·선택은 브라우저 라디오가 맡고, 생김새는 디자인 시스템 CSS가 맡는다.
 *
 * ```html
 * <hkui-segmented-control label="보기" name="view">
 *   <option value="list" selected>목록</option>
 *   <option value="card">카드</option>
 * </hkui-segmented-control>
 * ```
 *
 * 고른 값은 value 속성(읽기·쓰기)으로 다루고, 바뀌면 브라우저 change 이벤트가 태그까지 올라온다.
 * option 목록은 처음 붙을 때 한 번 읽는다.
 *
 * @attr label - 묶음 이름(aria-label)
 * @attr name - 라디오 이름. 없으면 자동으로 정한다
 * @attr value - 고른 값
 * @attr size - 크기
 * @attr fit - 칸 폭 맞추기(equal · content)
 * @attr disabled - 묶음 전체 비활성
 * @fires change - 고른 값이 바뀔 때(브라우저 라디오 이벤트)
 */
@customElement("hkui-segmented-control")
export class HkuiSegmentedControl extends HkuiElement {
  @property() label?: string;
  @property() name = `hkui-segmented-${++nextId}`;
  @property({ reflect: true }) value?: string;
  @property({ reflect: true }) size?: string;
  @property({ reflect: true }) fit?: string;
  @property({ type: Boolean, reflect: true }) disabled = false;

  private choices: Choice[] = [];

  constructor() {
    super();
    this.addEventListener("change", (event) => {
      const input = event.target as HTMLInputElement;
      if (input.type === "radio") this.value = input.value;
    });
  }

  override connectedCallback() {
    super.connectedCallback();
    if (this.choices.length) return;
    const options = this.content.filter(
      (node): node is HTMLOptionElement => node instanceof HTMLOptionElement,
    );
    this.choices = options.map((option) => ({
      value: option.value,
      label: option.textContent?.trim() ?? option.value,
      disabled: option.disabled,
    }));
    this.value ??=
      options.find((option) => option.hasAttribute("selected"))?.value ?? this.choices[0]?.value;
  }

  protected override render() {
    return html`<div
      class="hkui-segmented-control"
      role="radiogroup"
      aria-label=${this.label ?? nothing}
      aria-disabled=${this.disabled ? "true" : nothing}
      data-size=${this.size ?? nothing}
      data-fit=${this.fit ?? nothing}
    >
      ${this.choices.map(
        (choice) =>
          html`<label
            ><input
              type="radio"
              name=${this.name}
              .value=${choice.value}
              .checked=${choice.value === this.value}
              ?disabled=${this.disabled || choice.disabled}
            />${choice.label}</label
          >`,
      )}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-segmented-control": HkuiSegmentedControl;
  }
}
