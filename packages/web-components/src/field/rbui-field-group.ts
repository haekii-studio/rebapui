import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-field-group>` · 필드 묶음. 여러 폼 필드를 같은 간격으로 세로로 쌓는다(`<div class="rbui-field-group">`).
 *
 * ```html
 * <rbui-field-group>
 *   <rbui-field label="프로젝트 이름">…</rbui-field>
 *   <rbui-field label="설명">…</rbui-field>
 * </rbui-field-group>
 * ```
 */
@customElement("rbui-field-group")
export class RbuiFieldGroup extends RbuiElement {
  protected override render() {
    return html`<div class="rbui-field-group"></div>`;
  }

  protected override firstUpdated() {
    this.querySelector(".rbui-field-group")!.append(...this.content);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-field-group": RbuiFieldGroup;
  }
}
