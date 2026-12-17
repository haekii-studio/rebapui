import { attachSheetGestures } from "@haekii-studio/ui-core/sheet-gestures";
import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

let count = 0;

/**
 * `<hkui-bottom-sheet>` · 바텀 시트. 안에 진짜 `<dialog class="hkui-bottom-sheet">`를 그리고 쓰는 쪽 내용을 옮긴다.
 * 모달로 열면 초점 가두기·뒤 화면 비활성·Esc 닫기를 브라우저 dialog가 맡고, 시트를 아래로 끌어 닫을 수도 있다.
 * 높이는 내용만큼이고, 화면 상한을 넘으면 본문만 안에서 스크롤된다.
 * 뒤 화면을 함께 써야 하면 non-modal을 주고 show()로 연다. 이때는 백드롭을 눌러도 닫히지 않고 닫기 버튼이나 Esc로 닫는다.
 *
 * command·commandfor는 dialog의 id를 가리켜야 하므로, 태그의 id는 안쪽 dialog로 옮긴다.
 *
 * ```html
 * <hkui-button command="show-modal" commandfor="share">공유</hkui-button>
 * <hkui-bottom-sheet id="share" label="공유 방법">…</hkui-bottom-sheet>
 * ```
 *
 * @attr backdrop - 뒤 막의 모양
 * @attr material - 면의 재질
 * @attr non-modal - 뒤 화면을 함께 쓰는 비모달 시트. show()로 열고 백드롭으로는 닫히지 않는다
 * @attr label - 시트 이름(aria-label)
 * @fires close - 시트가 닫힐 때(Esc·백드롭·끌어서 닫기·닫기 버튼·close() 모두)
 */
@customElement("hkui-bottom-sheet")
export class HkuiBottomSheet extends HkuiElement {
  @property({ reflect: true }) backdrop?: string;
  @property({ reflect: true }) material?: string;
  @property({ type: Boolean, attribute: "non-modal", reflect: true }) nonModal = false;
  @property() label?: string;

  private dialogId?: string;
  private detach?: () => void;
  private readonly fallbackId = `hkui-bottom-sheet-${++count}`;

  override connectedCallback() {
    if (!this.hasUpdated && this.id) {
      this.dialogId = this.id;
      this.removeAttribute("id");
    }
    super.connectedCallback();
    // 문서에서 떼었다 다시 붙이면 끌기·Esc 귀를 다시 단다.
    if (this.hasUpdated) this.attach();
  }

  /** 안쪽 dialog. 스크립트로 열고 닫을 때 쓴다. */
  get dialog() {
    return this.querySelector("dialog");
  }

  /** 시트를 연다. non-modal이면 뒤 화면을 그대로 쓸 수 있게 연다. */
  show() {
    if (this.nonModal) this.dialog?.show();
    else this.dialog?.showModal();
  }

  close() {
    this.dialog?.close();
  }

  protected override render() {
    return html`<dialog
      class="hkui-bottom-sheet"
      id=${this.dialogId ?? this.fallbackId}
      data-backdrop=${this.backdrop ?? nothing}
      data-material=${this.material ?? nothing}
      closedby=${this.nonModal ? "none" : "any"}
      aria-label=${this.label ?? nothing}
    >
      <div class="hkui-bottom-sheet-body"></div>
    </dialog>`;
  }

  protected override firstUpdated() {
    this.querySelector(".hkui-bottom-sheet-body")?.append(...this.content);
    // dialog의 close는 위로 올라오지 않으므로, 태그에서 다시 알려 쓰는 쪽이 태그에 귀를 대면 되게 한다.
    this.dialog?.addEventListener("close", () => this.dispatchEvent(new Event("close")));
    this.attach();
  }

  private attach() {
    this.detach?.();
    const dialog = this.dialog;
    if (dialog) this.detach = attachSheetGestures(dialog);
  }

  override disconnectedCallback() {
    this.detach?.();
    this.detach = undefined;
    super.disconnectedCallback();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-bottom-sheet": HkuiBottomSheet;
  }
}
