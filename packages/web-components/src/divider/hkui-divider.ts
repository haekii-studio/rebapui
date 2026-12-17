import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-divider>` · 구분선. 영역이나 목록 묶음을 가늘게 나눈다.
 * 가로선이고 안에 글자가 없으면 `<hr class="hkui-divider">`을, 세로선이거나 글자를 넣으면
 * role="separator"인 `<div class="hkui-divider">`을 그린다. 넣은 글자는 가로선 가운데에 놓인다.
 *
 * ```html
 * <hkui-divider></hkui-divider>
 * <hkui-divider><span>또는</span></hkui-divider>
 * <hkui-divider orientation="vertical"></hkui-divider>
 * <hkui-divider variant="dashed"></hkui-divider>
 * ```
 *
 * @attr orientation - 선 방향
 * @attr variant - 선 모양
 * @attr decorative - 꾸밈으로만 긋는 선. 스크린 리더가 경계로 읽지 않는다
 */
@customElement("hkui-divider")
export class HkuiDivider extends HkuiElement {
  @property({ reflect: true }) orientation?: string;
  @property({ reflect: true }) variant?: string;
  @property({ type: Boolean, reflect: true }) decorative = false;

  /** 공백만 있는 글자를 뺀, 쓰는 쪽이 넣은 이름표 내용. */
  private get label() {
    return this.content.filter(
      (node) => node.nodeType !== Node.TEXT_NODE || node.textContent?.trim(),
    );
  }

  protected override render() {
    const vertical = this.orientation === "vertical";
    if (!vertical && this.label.length === 0)
      return html`<hr
        class="hkui-divider"
        aria-hidden=${this.decorative ? "true" : nothing}
        data-variant=${this.variant ?? nothing}
      />`;
    return html`<div
      class="hkui-divider"
      role=${this.decorative ? "none" : "separator"}
      aria-orientation=${vertical && !this.decorative ? "vertical" : nothing}
      data-orientation=${this.orientation ?? nothing}
      data-variant=${this.variant ?? nothing}
    ></div>`;
  }

  protected override updated() {
    // 그리는 요소가 hr과 div 사이에서 바뀌어도 이름표가 가로선 안에 남게 매번 옮긴다. 세로선에는 글자를 두지 않는다.
    const line = this.querySelector("div.hkui-divider");
    if (!line || this.orientation === "vertical") return;
    const label = this.label;
    if (label.some((node) => node.parentNode !== line)) line.append(...label);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-divider": HkuiDivider;
  }
}
