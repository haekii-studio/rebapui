import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-field-group>` · 필드 묶음. 여러 폼 필드를 같은 간격으로 세로로 쌓는다(`<div class="hkui-field-group">`).
 *
 * ```html
 * <hkui-field-group>
 *   <hkui-field label="프로젝트 이름">…</hkui-field>
 *   <hkui-field label="설명">…</hkui-field>
 * </hkui-field-group>
 * ```
 */
@customElement("hkui-field-group")
export class HkuiFieldGroup extends HkuiElement {
  protected override render() {
    return html`<div class="hkui-field-group"></div>`;
  }

  protected override firstUpdated() {
    this.querySelector(".hkui-field-group")!.append(...this.content);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-field-group": HkuiFieldGroup;
  }
}
