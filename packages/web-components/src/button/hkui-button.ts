import { isIconOnly } from "@haekii-studio/ui-core/icon-only";
import { html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";

/**
 * `<hkui-button>` · 버튼. 안에 진짜 `<button class="hkui-button">`을 그려 생김새는 디자인 시스템 CSS가,
 * 누르기·초점·폼 제출은 브라우저가 맡는다. 태그 자신은 display: contents라 배치에 끼어들지 않는다.
 * 글자 없이 아이콘만 넣으면 정사각형 아이콘 버튼이 된다. 이때는 label로 이름을 준다.
 *
 * ```html
 * <hkui-button color="danger" variant="outlined">삭제</hkui-button>
 * <hkui-button variant="plain" label="검색"><svg aria-hidden="true">…</svg></hkui-button>
 * ```
 *
 * @attr color - 색. 동작의 성격
 * @attr variant - 스타일. 눈에 띄는 정도
 * @attr size - 크기
 * @attr material - 면의 재질
 * @attr loading - 로딩 중
 * @attr with-caret - 끝에 아래 화살표
 * @attr disabled - 비활성
 * @attr type - button(기본) · submit · reset — 폼 안에서 누를 때의 동작
 * @attr label - 보이는 글자가 없을 때 읽어 줄 이름(aria-label)
 * @attr popovertarget - 열고 닫을 팝오버의 id(안쪽 button에 그대로 옮긴다)
 * @attr command - 대상에 보낼 명령(예: show-modal)
 * @attr commandfor - 명령을 받을 요소의 id
 * @attr href - 다른 주소로 이동할 때. 있으면 button 대신 링크(`<a>`)로 그린다
 */
@customElement("hkui-button")
export class HkuiButton extends HkuiElement {
  @property({ reflect: true }) color?: string;
  @property({ reflect: true }) variant?: string;
  @property({ reflect: true }) size?: string;
  @property({ reflect: true }) material?: string;
  @property({ type: Boolean, reflect: true }) loading = false;
  @property({ type: Boolean, attribute: "with-caret", reflect: true }) withCaret = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() type: "button" | "submit" | "reset" = "button";
  @property() label?: string;
  @property() popovertarget?: string;
  @property() command?: string;
  @property() commandfor?: string;
  @property() href?: string;

  @state() private iconOnly = false;
  private observer?: MutationObserver;

  protected override render() {
    // 다른 주소로 이동하면 링크로 그린다. 비활성 링크는 href를 빼고 aria-disabled로 알린다.
    if (this.href !== undefined) {
      return html`<a
        class="hkui-button"
        href=${this.disabled ? nothing : this.href}
        aria-disabled=${this.disabled ? "true" : nothing}
        data-color=${this.color ?? nothing}
        data-variant=${this.variant ?? nothing}
        data-size=${this.size ?? nothing}
        data-material=${this.material ?? nothing}
        ?data-with-caret=${this.withCaret}
        ?data-icon-only=${this.iconOnly}
        aria-label=${this.label ?? nothing}
      ></a>`;
    }
    return html`<button
      class="hkui-button"
      type=${this.type}
      data-color=${this.color ?? nothing}
      data-variant=${this.variant ?? nothing}
      data-size=${this.size ?? nothing}
      data-material=${this.material ?? nothing}
      ?data-loading=${this.loading}
      ?data-with-caret=${this.withCaret}
      ?data-icon-only=${this.iconOnly}
      ?disabled=${this.disabled}
      aria-busy=${this.loading ? "true" : nothing}
      aria-label=${this.label ?? nothing}
      popovertarget=${this.popovertarget ?? nothing}
      command=${this.command ?? nothing}
      commandfor=${this.commandfor ?? nothing}
    ></button>`;
  }

  protected override firstUpdated() {
    this.querySelector(".hkui-button")!.append(...this.content);
    this.watchContent();
  }

  override connectedCallback() {
    super.connectedCallback();
    // 문서에서 떼었다 다시 붙이면 지켜보기를 다시 시작한다.
    if (this.hasUpdated) this.watchContent();
  }

  /** 내용이 바뀌어도(글자를 지우고 아이콘만 남기는 등) 아이콘 전용 여부를 다시 본다. */
  private watchContent() {
    const inner = this.querySelector(".hkui-button");
    if (!inner) return;
    const check = () => (this.iconOnly = isIconOnly(inner));
    check();
    this.observer?.disconnect();
    this.observer = new MutationObserver(check);
    this.observer.observe(inner, { childList: true, characterData: true, subtree: true });
  }

  override disconnectedCallback() {
    this.observer?.disconnect();
    super.disconnectedCallback();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-button": HkuiButton;
  }
}
