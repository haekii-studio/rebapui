import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-drawer>` · 드로어. 안에 진짜 모달 `<dialog class="hkui-drawer">`를 그리고 쓰는 쪽 내용을 옮긴다.
 * 초점 가두기·뒤 화면 비활성·Esc 닫기는 브라우저 dialog가 맡는다.
 *
 * command·commandfor는 dialog의 id를 가리켜야 하므로, 태그의 id는 안쪽 dialog로 옮긴다.
 *
 * ```html
 * <hkui-button command="show-modal" commandfor="filters">필터</hkui-button>
 * <hkui-drawer id="filters" label="필터">…</hkui-drawer>
 * ```
 *
 * @attr placement - 밀려 나오는 가장자리(글 방향 기준). 기본은 끝 쪽
 * @attr label - 패널 이름(aria-label)
 * @attr material - 면의 재질
 */
@customElement("hkui-drawer")
export class HkuiDrawer extends HkuiElement {
  @property({ reflect: true }) placement?: string;
  @property() label?: string;
  @property({ reflect: true }) material?: string;

  private dialogId?: string;

  override connectedCallback() {
    if (!this.hasUpdated && this.id) {
      this.dialogId = this.id;
      this.removeAttribute("id");
    }
    super.connectedCallback();
  }

  /** 안쪽 dialog. 스크립트로 열고 닫을 때 쓴다. */
  get dialog() {
    return this.querySelector("dialog");
  }

  show() {
    this.dialog?.showModal();
  }

  close() {
    this.dialog?.close();
  }

  protected override render() {
    return html`<dialog
      class="hkui-drawer"
      id=${this.dialogId ?? nothing}
      data-placement=${this.placement ?? nothing}
      data-material=${this.material ?? nothing}
      closedby="any"
      aria-label=${this.label ?? nothing}
    ></dialog>`;
  }

  protected override firstUpdated() {
    this.dialog?.append(...this.content);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-drawer": HkuiDrawer;
  }
}
