import { connect, machine, TABS_DEFAULTS } from "@haekii-studio/ui-core/tabs";
import { normalizeProps } from "@zag-js/vanilla";
import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HkuiElement } from "../shared/hkui-element";
import { ZagController } from "../shared/zag-controller";

let nextId = 0;

const isDisabled = (tab: HTMLElement) =>
  (tab instanceof HTMLButtonElement && tab.disabled) ||
  tab.getAttribute("aria-disabled") === "true";

/**
 * `<hkui-tabs>` · 탭. 같은 화면 안에서 여러 보기나 패널을 오가는 전환 목록이다.
 * slot="tab"을 준 버튼을 탭 목록(role="tablist")으로, data-panel을 준 요소를 그 값의 패널로 옮기고
 * 고른 탭의 패널만 보인다. 방향키·Home·End로 탭 사이를 옮기며 바로 고르고, 비활성 탭은 건너뛴다.
 *
 * ```html
 * <hkui-tabs value="overview" label="문서 보기">
 *   <button slot="tab" value="overview">개요</button>
 *   <button slot="tab" value="activity">활동</button>
 *   <div data-panel="overview">프로젝트 목표와 일정을 확인합니다.</div>
 *   <div data-panel="activity">최근 변경 기록을 시간순으로 봅니다.</div>
 * </hkui-tabs>
 * ```
 *
 * 패널을 두지 않으면 탭 목록만 그려 아래 내용의 보기를 바꾸는 데 쓴다. 이때 탭은 패널을 가리키지 않는다.
 * 탭과 패널은 처음 붙을 때 한 번 읽는다.
 *
 * @attr value - 고른 탭의 값. 비우면 처음 쓸 수 있는 탭
 * @attr label - 탭 목록의 이름(aria-label)
 * @attr variant - 스타일
 * @attr size - 크기
 * @attr orientation - 탭 목록 방향
 * @fires change - 사용자가 다른 탭을 고를 때. detail.value에 고른 값이 담긴다
 */
@customElement("hkui-tabs")
export class HkuiTabs extends HkuiElement {
  @property({ reflect: true }) value?: string;
  @property() label?: string;
  @property({ reflect: true }) variant?: string;
  @property({ reflect: true }) size?: string;
  @property({ reflect: true }) orientation?: string;

  private readonly baseId = `hkui-tabs-${++nextId}`;
  private tabs: { element: HTMLElement; value: string; disabled: boolean }[] = [];
  private panels = new Map<string, HTMLElement>();

  private readonly zag = new ZagController(this, {
    machine,
    connect: (service) => connect(service, normalizeProps),
    props: () => ({
      ...TABS_DEFAULTS,
      id: this.baseId,
      // 쓰는 쪽이 준 탭·패널 id를 그대로 쓴다. zag는 이 id로 탭을 찾아 초점을 옮긴다.
      ids: {
        trigger: (value: string) => this.tabs.find((tab) => tab.value === value)?.element.id ?? "",
        content: (value: string) => this.panels.get(value)?.id ?? "",
      },
      value: this.value ?? null,
      orientation:
        this.orientation === "vertical" ? ("vertical" as const) : ("horizontal" as const),
      // 오른쪽에서 왼쪽으로 쓰는 문서에서는 좌우 방향키가 뒤바뀐다.
      dir:
        this.isConnected && getComputedStyle(this).direction === "rtl"
          ? ("rtl" as const)
          : ("ltr" as const),
      translations: { listLabel: this.label },
      onValueChange: ({ value }) => {
        if (value === null || value === this.value) return;
        this.value = value;
        this.dispatchEvent(new CustomEvent("change", { detail: { value }, bubbles: true }));
      },
    }),
  });

  override connectedCallback() {
    super.connectedCallback();
    if (this.tabs.length) return;
    // 기계가 처음부터 탭 id와 고른 값을 알도록, 그리기 전에 쓰는 쪽 내용에서 탭과 패널을 읽어 둔다.
    const elements = this.content.filter((node) => node instanceof HTMLElement);
    const tabs = elements.filter((node) => node.slot === "tab");
    for (const node of elements)
      if (node.slot !== "tab" && node.dataset.panel !== undefined)
        this.panels.set(node.dataset.panel, node);
    this.tabs = tabs.map((element, index) => {
      element.id ||= `${this.baseId}-tab-${index}`;
      return {
        element,
        value: element.getAttribute("value") ?? element.dataset.value ?? String(index),
        disabled: isDisabled(element),
      };
    });
    this.tabs.forEach(({ value }, index) => {
      const panel = this.panels.get(value);
      if (panel) panel.id ||= `${this.baseId}-panel-${index}`;
    });
    // 고른 값이 없으면 처음 쓸 수 있는 탭을 고른다.
    this.value ??= this.tabs.find((tab) => !tab.disabled)?.value;
  }

  protected override render() {
    return html`<div
      class="hkui-tabs"
      data-variant=${this.variant ?? nothing}
      data-size=${this.size ?? nothing}
      data-orientation=${this.orientation ?? nothing}
    >
      <div class="hkui-tabs-list"></div>
    </div>`;
  }

  protected override firstUpdated() {
    const root = this.querySelector<HTMLElement>(".hkui-tabs")!;
    const list = root.querySelector<HTMLElement>(".hkui-tabs-list")!;
    const tabs = new Set<Node>(this.tabs.map((tab) => tab.element));
    const panels = new Set<Node>(this.panels.values());
    for (const node of this.content) {
      if (tabs.has(node)) {
        (node as HTMLElement).classList.add("hkui-tabs-tab");
        list.append(node);
      } else if (panels.has(node)) {
        (node as HTMLElement).classList.add("hkui-tabs-panel");
        root.append(node);
      } else if (node.nodeType !== Node.TEXT_NODE || node.textContent?.trim()) {
        root.append(node);
      }
    }
  }

  protected override updated() {
    const api = this.zag.api;
    if (!api) return;
    // Lit가 그린 목록과 옮겨 온 탭·패널에 Zag가 정한 속성·이벤트를 입힌다. 상태가 바뀌면 바뀐 것만 고친다.
    const list = this.querySelector<HTMLElement>(".hkui-tabs-list")!;
    this.zag.spread(list, api.getListProps());
    // 가로가 기본 방향이므로 세로일 때만 알린다.
    if (this.orientation !== "vertical") list.removeAttribute("aria-orientation");
    for (const { element, value, disabled } of this.tabs) {
      this.zag.spread(element, api.getTriggerProps({ value, disabled }));
      // zag는 고른 탭에만 aria-controls를 둔다. 패널이 있는 탭은 모두 자기 패널을 가리키고,
      // 패널이 없는 탭(목록만 쓰는 경우)은 없는 id를 가리키지 않도록 뺀다.
      const panel = this.panels.get(value);
      if (panel) {
        element.setAttribute("aria-controls", panel.id);
        this.zag.spread(panel, api.getContentProps({ value }));
      } else element.removeAttribute("aria-controls");
    }
    // 고른 탭이 없거나 막혀 있으면 처음 쓸 수 있는 탭이 Tab 초점을 받는다.
    const reachable = this.tabs.some((tab) => !tab.disabled && tab.element.tabIndex === 0);
    if (!reachable) {
      const first = this.tabs.find((tab) => !tab.disabled);
      if (first) first.element.tabIndex = 0;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-tabs": HkuiTabs;
  }
}
