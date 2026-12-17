import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-progress-bar>` · 프로그레스 바. 안에 브라우저 기본 `<progress class="hkui-progress-bar">`를 그린다.
 * 값을 주면 진행률을, 비우면 양을 모르는 작업으로 보고 오가는 막대를 보인다.
 *
 * ```html
 * <hkui-progress-bar value="40" label="파일 올리는 중"></hkui-progress-bar>
 * ```
 *
 * @attr value - 지금까지 한 양. 비우면 양을 모르는 작업
 * @attr max - 전체 양. 기본 100
 * @attr label - 무엇이 진행 중인지(aria-label)
 */
@customElement("hkui-progress-bar")
export class HkuiProgressBar extends HkuiElement {
  @property({ type: Number }) value?: number;
  @property({ type: Number }) max = 100;
  @property() label?: string;

  /** 안쪽 progress. */
  get progress() {
    return this.querySelector("progress");
  }

  protected override render() {
    return html`<progress
      class="hkui-progress-bar"
      max=${this.max}
      aria-label=${this.label ?? nothing}
    ></progress>`;
  }

  protected override updated() {
    // value 속성이 있으면 브라우저가 양을 아는 막대로 본다. 비울 때는 속성 자체를 지워야 오가는 막대로 돌아간다.
    const progress = this.progress!;
    if (this.value == null || Number.isNaN(this.value)) progress.removeAttribute("value");
    else progress.value = this.value;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-progress-bar": HkuiProgressBar;
  }
}
