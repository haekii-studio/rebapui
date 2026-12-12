import { LitElement } from "lit";

/**
 * rbui 웹 컴포넌트의 바탕. Shadow DOM을 쓰지 않고 자기 자신에 그린다.
 * 그래야 디자인 시스템 CSS(.rbui-*)와 쓰는 쪽 CSS가 그대로 닿고, id로 다른 요소를 가리키는
 * popovertarget·commandfor 연결과 폼 제출도 브라우저 기본 동작 그대로 이어진다.
 */
export class RbuiElement extends LitElement {
  /** 처음 붙을 때 쓰는 쪽이 넣어 둔 내용(글자·아이콘). 그리기 전에 떼어 두었다가 안쪽 요소에 옮긴다. */
  protected content: Node[] = [];

  /** 태그 자신이 그 요소 역할을 해 내용을 그대로 둘 때 true(예: 팝오버 면). */
  protected keepContent = false;

  protected override createRenderRoot() {
    return this;
  }

  override connectedCallback() {
    if (this.hasUpdated || this.keepContent) {
      super.connectedCallback();
      return;
    }
    // 문서를 읽는 도중에 태그가 붙으면(예: async로 불러온 스크립트) 아직 안쪽 내용이 다 들어오지 않았을 수 있다.
    // 그때는 문서를 다 읽은 뒤에 내용을 떼어 내고 처음 그리기를 시작한다.
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", this.connectWhenParsed, { once: true });
      return;
    }
    this.takeContent();
    super.connectedCallback();
  }

  override disconnectedCallback() {
    // 문서를 다 읽기 전에 떨어지면 기다리던 처음 그리기를 취소한다.
    document.removeEventListener("DOMContentLoaded", this.connectWhenParsed);
    super.disconnectedCallback();
  }

  private connectWhenParsed = () => {
    this.takeContent();
    super.connectedCallback();
  };

  private takeContent() {
    this.content = [...this.childNodes];
    this.replaceChildren();
  }
}
