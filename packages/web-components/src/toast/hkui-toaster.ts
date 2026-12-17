import {
  connect,
  createHkuiToastStore,
  group,
  machine,
  toZagToastOptions,
  type Options,
  type Props,
  type HkuiToastMeta,
  type HkuiToastOptions,
} from "@haekii-studio/ui-core/toast";
import { getStatusIconSlot } from "@haekii-studio/ui-core/icons";
import { normalizeProps } from "@zag-js/vanilla";
import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { icon, trustedSvg, watchIcons } from "../shared/icons";
import { HkuiElement } from "../shared/hkui-element";
import { ZagController, ZagMachine } from "../shared/zag-controller";

/** 띄울 토스트 하나. */
export type ToastOptions = HkuiToastOptions;

let nextId = 0;

/** 알림판 저장소에 든 토스트 하나(zag 토스트 기계에 넘길 값). */
type ToastData = Options<string> & { id: string };

/** 토스트 하나의 기계. props는 부를 때마다 그 토스트의 최신 값을 평가해 돌려준다. */
const createToastItem = (props: () => Partial<Props>, onChange: () => void) =>
  new ZagMachine(
    { machine, connect: (service) => connect(service, normalizeProps), props },
    onChange,
  );

type ToastItem = ReturnType<typeof createToastItem>;
type ToastApi = ToastItem["api"];

/** 토스트 하나에 입힐 Zag 속성. 쌓는 배치·역할·이름은 디자인 시스템 CSS와 이 태그가 정하므로 뺀다. */
const rootAttrs = (api: ToastApi) => {
  const attrs: Record<string, unknown> = api.getRootProps();
  // 겹쳐 쌓는 절대 위치 좌표와 애니메이션 변수. .hkui-toaster가 세로 flex로 쌓으므로 쓰지 않는다.
  delete attrs.style;
  // 알림판이 이미 aria-live="polite"라 토스트마다 status를 주면 두 번 읽힌다. 위험 토스트만 role="alert"를 준다.
  delete attrs.role;
  // 역할이 없는 요소에는 이름을 붙이지 못한다. 내용은 알림판이 그대로 읽는다.
  delete attrs["aria-labelledby"];
  delete attrs["aria-describedby"];
  // 토스트 면 자체는 Tab 초점을 받지 않는다. 안의 버튼에 초점이 있을 때 Esc로 닫는 것은 그대로 된다.
  delete attrs.tabindex;
  return attrs;
};

/**
 * `<hkui-toaster>` · 토스트 알림판. 페이지에 하나 두고 show()나 toast()로 결과 알림을 띄운다.
 * 알림판은 처음부터 popover로 띄워 두고 aria-live="polite"를 주어, 첫 토스트도 스크린 리더가 읽는다.
 * 새 토스트는 아래에 쌓이고, 정한 시간이 지나면 스스로 닫힌다. 알림판에 마우스를 올리거나 초점이 들어가 있는 동안에는
 * 모든 토스트가 기다린다. 대기열·쌓기·멈추기·닫기는 Zag.js 토스트 기계가 맡는다.
 *
 * 색을 정하면 제목 앞에 그 색의 기본 아이콘(brand 정보 · success · warning · danger)이 놓인다.
 * icon에 SVG 문자열을 넘기면 그 아이콘을, false를 넘기면 아이콘 없이 띄운다.
 *
 * ```tsx
 * <hkui-toaster></hkui-toaster>
 * toast({ title: "문서를 저장했습니다", color: "success" });
 * ```
 *
 * @attr label - 알림판 이름(aria-label). 비우면 "알림"
 */
@customElement("hkui-toaster")
export class HkuiToaster extends HkuiElement {
  @property() label?: string;

  private readonly store = createHkuiToastStore();
  private readonly baseId = `hkui-toaster-${++nextId}`;
  /** 지금 알림판에 든 토스트. zag 저장소는 새 토스트를 앞에 넣는다. */
  private toasts: ToastData[] = [];
  /** 토스트마다 도는 기계. 알림판에서 빠지면 멈추고 지운다. */
  private readonly items = new Map<string, ToastItem>();

  private readonly group = new ZagController(this, {
    machine: group.machine,
    connect: (service) => group.connect(service, normalizeProps),
    props: () => ({ id: this.baseId, store: this.store }),
  });

  constructor() {
    super();
    watchIcons(this);
  }

  private get region() {
    return this.querySelector<HTMLElement>(".hkui-toaster")!;
  }

  protected override render() {
    // 저장소 순서(새것이 앞)를 뒤집어, 새 토스트가 아래에 오게 한다.
    const toasts = [...this.toasts].reverse();
    return html`<section class="hkui-toaster" aria-label=${this.label || "알림"} popover="manual">
      ${repeat(
        toasts,
        (toast) => toast.id,
        (toast) => {
          const meta = toast.meta as HkuiToastMeta | undefined;
          const color = meta?.color;
          const slot = meta?.icon === undefined ? getStatusIconSlot(color) : undefined;
          const mark = meta?.icon ? trustedSvg(meta.icon) : slot ? icon(slot) : undefined;
          return html`<div
            class="hkui-toast"
            data-color=${color && color !== "neutral" ? color : nothing}
            data-material=${meta?.material ?? nothing}
            role=${color === "danger" ? "alert" : nothing}
          >
            ${mark ? html`<span class="hkui-toast-icon" aria-hidden="true">${mark}</span>` : nothing}
            <p class="hkui-toast-title">${toast.title}</p>
            ${toast.description ? html`<p class="hkui-toast-description">${toast.description}</p>` : nothing}
            ${
              toast.action
                ? html`<button
                    class="hkui-toast-action hkui-button"
                    data-variant="outlined"
                    data-size="s"
                  >
                    ${toast.action.label}
                  </button>`
                : nothing
            }
            <button class="hkui-toast-close">${icon("close")}</button>
          </div>`;
        },
      )}
    </section>`;
  }

  protected override firstUpdated() {
    this.region.showPopover();
  }

  protected override willUpdate() {
    // 알림판 기계가 든 토스트 목록을 읽어 두고, 이미 도는 토스트 기계에 바뀐 값(멈춤·닫기 요청·순서)을 알린다.
    // 그리기 전에 알려야 기계가 다시 그리기를 요청해도 이번 그리기에 합쳐진다.
    this.toasts = (this.group.api?.getToasts() ?? []) as ToastData[];
    for (const toast of this.toasts) this.items.get(toast.id)?.update();
  }

  protected override updated() {
    const api = this.group.api;
    if (!api) return;
    const groupAttrs: Record<string, unknown> = api.getGroupProps({ label: this.label || "알림" });
    // 알림판 자리와 쌓는 방향은 .hkui-toaster CSS가 정한다. zag의 고정 좌표·z-index와 단축키가 붙은 이름은 쓰지 않는다.
    delete groupAttrs.style;
    delete groupAttrs["aria-label"];
    this.group.spread(this.region, groupAttrs);

    // 알림판에서 빠진 토스트의 기계를 멈춘다. 그 요소에 입힌 이벤트도 함께 거둔다.
    const ids = new Set(this.toasts.map((toast) => toast.id));
    for (const [id, item] of this.items) {
      if (ids.has(id)) continue;
      item.stop();
      this.items.delete(id);
    }

    const elements = this.region.querySelectorAll<HTMLElement>(":scope > .hkui-toast");
    // 화면은 저장소 순서를 뒤집어 그렸다.
    [...this.toasts].reverse().forEach((toast, index) => {
      const element = elements[index];
      if (!element) return;
      let item = this.items.get(toast.id);
      if (!item) {
        item = this.createItem(toast.id);
        this.items.set(toast.id, item);
      }
      const toastApi = item.api;
      item.spread(element, rootAttrs(toastApi));
      item.spread(element.querySelector(".hkui-toast-title")!, toastApi.getTitleProps());
      const description = element.querySelector(".hkui-toast-description");
      if (description) item.spread(description, toastApi.getDescriptionProps());
      const action = element.querySelector(".hkui-toast-action");
      if (action) item.spread(action, toastApi.getActionTriggerProps());
      item.spread(element.querySelector(".hkui-toast-close")!, toastApi.getCloseTriggerProps());
    });
  }

  override disconnectedCallback() {
    for (const item of this.items.values()) item.stop();
    this.items.clear();
    super.disconnectedCallback();
  }

  /** 토스트 하나의 기계를 만든다. 값은 알림판이 든 그 토스트의 최신 값이고, 순서(index)는 새것이 0이다. */
  private createItem(id: string) {
    const parent = this.group.service!;
    return createToastItem(
      () => {
        const index = this.toasts.findIndex((toast) => toast.id === id);
        return {
          ...this.toasts[index],
          parent,
          index,
          translations: { closeTriggerLabel: "알림 닫기" },
        };
      },
      () => this.requestUpdate(),
    );
  }

  /** 토스트를 띄우고, 닫을 때 쓸 id를 돌려준다. 같은 id로 다시 띄우면 그 토스트를 고친다. */
  show(options: ToastOptions) {
    return this.store.create(toZagToastOptions(options));
  }

  /** 토스트를 닫는다. 나가는 움직임을 위해 잠시 뒤에 지운다. */
  dismiss(id: string) {
    this.store.dismiss(id);
  }
}

/** 문서의 첫 `<hkui-toaster>`로 토스트를 띄운다. 알림판이 없으면 아무것도 하지 않는다. */
export function toast(options: ToastOptions) {
  return document.querySelector("hkui-toaster")?.show(options);
}

declare global {
  interface HTMLElementTagNameMap {
    "hkui-toaster": HkuiToaster;
  }
}
