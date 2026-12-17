import { avatarInitials } from "@haekii-studio/ui-core/initials";
import { html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-avatar>` · 아바타. 사람이나 대상을 사진이나 이니셜로 작게 보여 준다. 안에 `<span class="hkui-avatar">`을 그린다.
 * src가 있으면 사진을 보이고, 없거나 불러오지 못하면 이름에서 뽑은 이니셜을 대신 보인다.
 * 이니셜만 보일 때는 겉 요소가 role="img"와 이름을 받아 스크린 리더가 누구인지 읽는다.
 *
 * ```html
 * <hkui-avatar src="/people/42.jpg" name="김지현"></hkui-avatar>
 * <hkui-avatar name="Alex Morgan" color="brand"></hkui-avatar>
 * ```
 *
 * @attr src - 사진 주소. 비우거나 불러오지 못하면 이니셜을 보인다
 * @attr name - 사람이나 대상의 이름. 접근성 이름과 이니셜의 원천
 * @attr alt - 접근성 이름. 비우면 name을 쓰고, 빈 글자("")면 꾸밈으로 두어 읽지 않는다
 * @attr initials - 이니셜을 직접 정한다. 비우면 name에서 뽑는다
 * @attr color - 이니셜 바탕색
 * @attr size - 크기
 * @attr shape - 모양
 */
@customElement("hkui-avatar")
export class HkuiAvatar extends HkuiElement {
  @property() src?: string;
  @property() name?: string;
  @property() alt?: string;
  @property() initials?: string;
  @property({ reflect: true }) color?: string;
  @property({ reflect: true }) size?: string;
  @property({ reflect: true }) shape?: string;

  /** 사진을 불러오지 못했는지. 주소가 바뀌면 다시 시도한다. */
  @state() private failed = false;

  protected override willUpdate(changed: PropertyValues<this>) {
    if (changed.has("src")) this.failed = false;
  }

  protected override render() {
    const label = this.alt ?? this.name ?? "";
    const decorative = this.alt === "";
    const attributes = {
      color: this.color ?? nothing,
      size: this.size ?? nothing,
      shape: this.shape ?? nothing,
    };
    if (this.src && !this.failed)
      return html`<span
        class="hkui-avatar"
        data-color=${attributes.color}
        data-size=${attributes.size}
        data-shape=${attributes.shape}
        ><img src=${this.src} alt=${label} @error=${() => (this.failed = true)}
      /></span>`;
    return html`<span
      class="hkui-avatar"
      role=${decorative ? nothing : "img"}
      aria-label=${decorative || !label ? nothing : label}
      aria-hidden=${decorative ? "true" : nothing}
      data-color=${attributes.color}
      data-size=${attributes.size}
      data-shape=${attributes.shape}
      ><span class="hkui-avatar-fallback" aria-hidden="true"
        >${this.initials ?? avatarInitials(this.name ?? this.alt)}</span
      ></span
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-avatar": HkuiAvatar;
  }
}
