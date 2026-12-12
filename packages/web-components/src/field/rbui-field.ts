import { html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RbuiElement } from "../shared/rbui-element";

/**
 * 필드가 찾아 잇는 입력 칸. 처음 나오는 하나만 잇는다.
 * 날짜 선택기는 폼 값을 숨은 input에 담고 실제로 누르는 칸은 여는 버튼이라, 숨은 input을 빼고 그 버튼을 잇는다.
 */
const CONTROL = "input:not([type='hidden']), textarea, select, .rbui-date-picker-trigger";
/** 입력 칸을 감싸 오류·비활성 상태를 직접 그리는 태그. 상태를 이 태그에 넘겨야 다시 그려도 지워지지 않는다. */
const OWNER = "rbui-text-field, rbui-textarea, rbui-select, rbui-checkbox, rbui-date-picker";

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | HTMLButtonElement;
type Owner = HTMLElement & { invalid?: boolean; disabled?: boolean };
type Synced = "invalid" | "required" | "disabled";

let count = 0;

/**
 * `<rbui-field>` · 폼 필드. 라벨·입력 칸·도움말·오류 문구를 한 묶음(`<div class="rbui-field">`)으로 그린다.
 * 안에 넣은 입력 칸(input·textarea·select, `<rbui-text-field>` 같은 태그 안의 것도 포함)을 찾아
 * 라벨의 for, 도움말·오류 문구의 aria-describedby, 오류의 aria-invalid, 필수(required)·비활성(disabled)을 잇는다.
 * 입력 칸에 id가 없으면 새로 붙인다.
 *
 * ```html
 * <rbui-field label="프로젝트 이름" description="팀원에게 보이는 이름입니다." required>
 *   <rbui-text-field><input name="name" /></rbui-text-field>
 * </rbui-field>
 * ```
 *
 * @attr label - 라벨 글
 * @attr description - 도움말 글
 * @attr error - 오류 문구. 주면 오류 상태가 된다
 * @attr invalid - 오류 상태(입력 칸에 aria-invalid="true")
 * @attr required - 필수 입력(입력 칸에 required, 라벨에 * 표시)
 * @attr disabled - 비활성(입력 칸에 disabled)
 * @attr orientation - 배치
 */
@customElement("rbui-field")
export class RbuiField extends RbuiElement {
  @property() label?: string;
  @property() description?: string;
  @property() error?: string;
  @property({ type: Boolean, reflect: true }) invalid = false;
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ reflect: true }) orientation?: string;

  private readonly baseId = `rbui-field-${++count}`;
  private readonly labelElement = Object.assign(document.createElement("label"), {
    className: "rbui-field-label",
  });
  private readonly descriptionElement = Object.assign(document.createElement("p"), {
    className: "rbui-field-description",
    id: `${this.baseId}-description`,
  });
  private readonly errorElement = Object.assign(document.createElement("p"), {
    className: "rbui-field-error",
    id: `${this.baseId}-error`,
  });
  // 필드가 입력 칸에 직접 준 상태. 쓰는 쪽이 입력 칸에 따로 준 상태는 필드가 거두지 않는다.
  private readonly applied: Record<Synced, boolean> = {
    invalid: false,
    required: false,
    disabled: false,
  };

  constructor() {
    super();
    this.errorElement.setAttribute("role", "alert");
  }

  /** 필드가 이은 입력 칸. */
  get control() {
    return this.querySelector<Control>(`.rbui-field :is(${CONTROL})`);
  }

  private get isInvalid() {
    return this.invalid || Boolean(this.error);
  }

  protected override render() {
    return html`<div
      class="rbui-field"
      data-orientation=${this.orientation ?? nothing}
      ?data-invalid=${this.isInvalid}
      ?data-disabled=${this.disabled}
      ?data-required=${this.required}
    ></div>`;
  }

  protected override firstUpdated() {
    this.querySelector(".rbui-field")!.append(...this.content);
  }

  protected override updated() {
    const body = this.querySelector(".rbui-field")!;
    this.renderLabel(body);
    // 도움말·오류는 있을 때만 끝에 둔다. 이미 놓인 오류 문구를 옮기면 다시 읽히므로 새로 생길 때만 넣는다.
    this.place(body, this.descriptionElement, this.description, this.errorElement);
    this.place(body, this.errorElement, this.error);
    this.connectControl();
    // 날짜 선택기처럼 입력 칸을 스스로 그리는 태그는 필드보다 늦게 그려진다. 그 태그가 다 그려진 뒤 한 번 더 잇는다.
    if (!this.control) {
      const pending = [
        ...body.querySelectorAll<Owner & { updateComplete?: Promise<unknown> }>(OWNER),
      ]
        .map((element) => element.updateComplete)
        .filter(Boolean);
      if (pending.length > 0) void Promise.all(pending).then(() => this.connectControl());
    }
  }

  private renderLabel(body: Element) {
    const label = this.labelElement;
    if (!this.label) {
      label.remove();
      return;
    }
    label.textContent = this.label;
    if (this.required) {
      const mark = Object.assign(document.createElement("span"), {
        className: "rbui-field-required",
        textContent: "*",
      });
      mark.setAttribute("aria-hidden", "true");
      label.append(mark);
    }
    if (body.firstChild !== label) body.prepend(label);
  }

  private place(body: Element, node: HTMLElement, text: string | undefined, before?: HTMLElement) {
    if (!text) {
      node.remove();
      return;
    }
    if (node.textContent !== text) node.textContent = text;
    if (node.parentNode === body) return;
    if (before?.parentNode === body) body.insertBefore(node, before);
    else body.append(node);
  }

  private connectControl() {
    const control = this.control;
    if (!control) return;
    if (!control.id) control.id = `${this.baseId}-control`;
    this.labelElement.htmlFor = control.id;

    // 쓰는 쪽이 준 aria-describedby는 남기고, 필드의 도움말·오류 id만 바꿔 끼운다.
    const own = [this.descriptionElement.id, this.errorElement.id];
    const ids = (control.getAttribute("aria-describedby") ?? "")
      .split(/\s+/)
      .filter((id) => id && !own.includes(id));
    if (this.descriptionElement.isConnected) ids.push(this.descriptionElement.id);
    if (this.errorElement.isConnected) ids.push(this.errorElement.id);
    if (ids.length > 0) control.setAttribute("aria-describedby", ids.join(" "));
    else control.removeAttribute("aria-describedby");

    // <rbui-text-field invalid>·<rbui-date-picker disabled>처럼 감싼 태그가 상태를 그리면 그 태그에 넘겨,
    // 태그가 다시 그려도 지워지지 않게 한다. 필드 바깥의 태그는 건드리지 않는다.
    const wrapper = control.closest<Owner>(OWNER);
    const owner = wrapper && this.contains(wrapper) ? wrapper : null;
    this.sync("invalid", this.isInvalid, (on) => {
      if (owner && "invalid" in owner) owner.invalid = on;
      if (on) control.setAttribute("aria-invalid", "true");
      else control.removeAttribute("aria-invalid");
    });
    this.sync("required", this.required, (on) => {
      const element: HTMLElement = control;
      if ("required" in control) control.required = on;
      // 버튼(날짜 선택기의 여는 칸)은 필수 속성을 받지 못하고 aria-required도 허용되지 않는다.
      // 필수 표시는 라벨의 *로만 보이고, 값 검사는 쓰는 쪽이 오류 문구로 알린다.
      else if (!(element instanceof HTMLButtonElement)) {
        if (on) element.setAttribute("aria-required", "true");
        else element.removeAttribute("aria-required");
      }
    });
    this.sync("disabled", this.disabled, (on) => {
      if (owner && "disabled" in owner) owner.disabled = on;
      control.disabled = on;
    });
  }

  /** 켜면 입력 칸에 주고, 필드가 준 것만 끌 때 거둔다. */
  private sync(name: Synced, on: boolean, apply: (on: boolean) => void) {
    if (on) {
      apply(true);
      this.applied[name] = true;
    } else if (this.applied[name]) {
      apply(false);
      this.applied[name] = false;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "rbui-field": RbuiField;
  }
}
