import { html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * `<rbui-avatar-group>` · 아바타 묶음. 여러 아바타를 조금씩 겹쳐 한 줄로 놓는다.
 * 안에 role="group"인 `<div class="rbui-avatar-group">`을 그리고 쓰는 쪽이 넣은 아바타를 그대로 옮긴다.
 *
 * ```html
 * <rbui-avatar-group label="참여자">
 *   <rbui-avatar name="김지현"></rbui-avatar>
 *   <rbui-avatar name="Alex Morgan"></rbui-avatar>
 * </rbui-avatar-group>
 * ```
 *
 * @attr label - 무엇의 묶음인지(aria-label)
 */
@customElement("rbui-avatar-group")
export class RbuiAvatarGroup extends RbuiElement {
  @property() label = "";

  protected override render() {
    return html`<div class="rbui-avatar-group" role="group" aria-label=${this.label}></div>`;
  }

  protected override firstUpdated() {
    this.querySelector(".rbui-avatar-group")!.append(...this.content);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-avatar-group": RbuiAvatarGroup;
  }
}
