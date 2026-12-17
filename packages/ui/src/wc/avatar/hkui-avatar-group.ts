import { html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-avatar-group>` · 아바타 묶음. 여러 아바타를 조금씩 겹쳐 한 줄로 놓는다.
 * 안에 role="group"인 `<div class="hkui-avatar-group">`을 그리고 쓰는 쪽이 넣은 아바타를 그대로 옮긴다.
 *
 * ```html
 * <hkui-avatar-group label="참여자">
 *   <hkui-avatar name="김지현"></hkui-avatar>
 *   <hkui-avatar name="Alex Morgan"></hkui-avatar>
 * </hkui-avatar-group>
 * ```
 *
 * @attr label - 무엇의 묶음인지(aria-label)
 */
@customElement("hkui-avatar-group")
export class HkuiAvatarGroup extends HkuiElement {
  @property() label = "";

  protected override render() {
    return html`<div class="hkui-avatar-group" role="group" aria-label=${this.label}></div>`;
  }

  protected override firstUpdated() {
    this.querySelector(".hkui-avatar-group")!.append(...this.content);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-avatar-group": HkuiAvatarGroup;
  }
}
