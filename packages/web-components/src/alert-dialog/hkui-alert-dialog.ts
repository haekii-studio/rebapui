import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

let count = 0;

/**
 * `<hkui-alert-dialog>` · 얼럿 다이얼로그. 안에 진짜 모달 `<dialog class="hkui-alert-dialog" role="alertdialog">`를 그리고
 * 쓰는 쪽 내용을 옮긴다. Esc로만 닫히고 백드롭을 눌러서는 닫히지 않는다.
 *
 * 내용의 첫 문단을 설명으로 보고 aria-describedby로 잇는다. 스크린 리더가 열자마자 질문과 설명을 함께 읽는다.
 * command·commandfor는 dialog의 id를 가리켜야 하므로, 태그의 id는 안쪽 dialog로 옮긴다.
 *
 * ```html
 * <hkui-button color="danger" command="show-modal" commandfor="delete">삭제</hkui-button>
 * <hkui-alert-dialog id="delete" label="프로젝트 삭제">
 *   <h2>프로젝트를 삭제할까요?</h2>
 *   <p>삭제한 프로젝트는 되돌릴 수 없습니다.</p>
 *   <footer>…</footer>
 * </hkui-alert-dialog>
 * ```
 *
 * @attr label - 창 이름(aria-label)
 * @attr material - 면의 재질
 */
@customElement("hkui-alert-dialog")
export class HkuiAlertDialog extends HkuiElement {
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
      class="hkui-alert-dialog"
      id=${this.dialogId ?? nothing}
      role="alertdialog"
      data-material=${this.material ?? nothing}
      closedby="closerequest"
      aria-label=${this.label ?? nothing}
    ></dialog>`;
  }

  protected override firstUpdated() {
    const dialog = this.dialog;
    if (!dialog) return;
    dialog.append(...this.content);
    const description = dialog.querySelector(":scope > p");
    if (description) {
      description.id ||= `hkui-alert-dialog-${++count}`;
      dialog.setAttribute("aria-describedby", description.id);
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-alert-dialog": HkuiAlertDialog;
  }
}
