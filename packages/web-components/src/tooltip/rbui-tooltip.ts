import { connect, machine, TOOLTIP_DEFAULTS } from "@rebap-ui/core/tooltip";
import { normalizeProps } from "@zag-js/vanilla";
import { html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";
import { ZagController } from "../shared/zag-controller";

let nextId = 0;

/** 안에서 초점을 받는 첫 요소. 이 요소에 마우스를 올리거나 초점이 가면 툴팁이 뜬다. */
const FOCUSABLE = "button, a[href], input, select, textarea, [tabindex]";

/**
 * `<rbui-tooltip>` · 툴팁. 감싼 요소에 마우스를 올리거나 키보드 초점이 가면 그 위에 짧은 설명을 띄운다.
 * 감싼 내용 중 초점을 받는 첫 요소(버튼·링크·입력)를 여는 요소로 삼는다.
 * 생김새는 디자인 시스템 CSS가, 열고 닫기·지연·위치 계산·aria-describedby 연결은 Zag.js 상태 기계가 맡는다.
 *
 * ```html
 * <rbui-tooltip content="이름 바꾸기">
 *   <rbui-button label="이름 바꾸기">…</rbui-button>
 * </rbui-tooltip>
 * ```
 *
 * @attr content - 띄울 설명
 */
@customElement("rbui-tooltip")
export class RbuiTooltip extends RbuiElement {
  /** 띄울 설명. 바탕 클래스의 content(옮길 내용)와 겹치지 않게 프로퍼티 이름만 따로 둔다. */
  @property({ attribute: "content" }) tip = "";

  private readonly machineId = `rbui-tooltip-${++nextId}`;

  private readonly zag = new ZagController(this, {
    machine,
    connect: (service) => connect(service, normalizeProps),
    props: () => ({ ...TOOLTIP_DEFAULTS, id: this.machineId }),
  });

  protected override firstUpdated() {
    this.querySelector(".rbui-tooltip-trigger")!.append(...this.content);
    // 감싼 웹 컴포넌트가 안쪽 버튼을 그린 뒤에 그 버튼에 동작을 입힌다.
    const children = [...this.querySelectorAll(".rbui-tooltip-trigger > *")] as (Element & {
      updateComplete?: Promise<unknown>;
    })[];
    void Promise.all(children.map((child) => child.updateComplete)).then(() =>
      this.requestUpdate(),
    );
  }

  /** 툴팁을 띄운다. 스크립트로 열어 둘 때 쓴다. */
  show() {
    this.zag.api?.setOpen(true);
  }

  protected override render() {
    return html`<span class="rbui-tooltip-trigger" style="display: contents"></span>
      <div class="rbui-tooltip-positioner">
        <div class="rbui-tooltip" hidden>${this.tip}</div>
      </div>`;
  }

  protected override updated() {
    const api = this.zag.api;
    const trigger = this.querySelector<HTMLElement>(`.rbui-tooltip-trigger :is(${FOCUSABLE})`);
    if (!api || !trigger) return;
    this.zag.spread(trigger, api.getTriggerProps());
    this.zag.spread(this.querySelector(".rbui-tooltip-positioner")!, api.getPositionerProps());
    this.zag.spread(this.querySelector(".rbui-tooltip")!, api.getContentProps());
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-tooltip": RbuiTooltip;
  }
}
