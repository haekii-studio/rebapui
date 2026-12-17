import { spreadProps, VanillaMachine, type Attrs } from "@zag-js/vanilla";
import type { ReactiveController, ReactiveElement } from "lit";

/** zag 기계 정의 스키마. `@zag-js/core`를 직접 의존하지 않도록 VanillaMachine의 제약에서 꺼낸다. */
type MachineSchema =
  InstanceType<typeof VanillaMachine> extends VanillaMachine<infer S> ? S : never;

export interface ZagOptions<T extends MachineSchema, A> {
  /** `@haekii-studio/ui-core`가 내보내는 zag 기계(machine). */
  machine: ConstructorParameters<typeof VanillaMachine<T>>[0];
  /** 기계에 넘길 속성. 부를 때마다 지금 값으로 평가한 일반 객체를 돌려준다. */
  props: () => Partial<T["props"]>;
  /** 기계 상태를 화면 속성 묶음(api)으로 바꾼다. 보통 (service) => connect(service, normalizeProps). */
  connect: (service: VanillaMachine<T>["service"]) => A;
}

/**
 * 돌고 있는 zag 바닐라 기계 하나와, 그 기계가 요소에 입힌 속성·이벤트의 정리를 묶는다.
 * 태그 하나에 기계 하나면 ZagController를, 토스트처럼 항목마다 기계가 생기고 사라지면 이것을 직접 쓴다.
 *
 * `@zag-js/vanilla` 1.49.0에서 지켜야 할 두 가지를 여기서 맡는다.
 * 1. 속성은 함수가 아니라 평가한 일반 객체로 넘긴다. updateProps에 함수를 넘기면 내부 출처 목록(userPropsSources)에
 *    함수가 쌓이기만 하고 빠지지 않는다. 일반 객체는 하나로 합쳐진다.
 * 2. spreadProps가 돌려주는 정리 함수는 그릴 때마다 부르지 않는다. 그러면 직전 속성 기록이 지워져 바뀐 것만 고치는
 *    비교가 깨진다. 요소마다 마지막 정리 함수만 들고 있다가, 기계를 멈추거나 그 요소가 문서에서 빠졌을 때만 부른다.
 */
export class ZagMachine<T extends MachineSchema, A> {
  readonly machine: VanillaMachine<T>;
  /** 기계의 service. 안의 값은 늘 지금 상태를 읽으므로 한 번 꺼내 두고 다시 쓴다. */
  readonly service: VanillaMachine<T>["service"];

  /** 기계 id. 같은 요소에 여러 기계가 속성을 입혀도 서로의 기록을 덮지 않게 spreadProps의 구분 값으로 쓴다. */
  private readonly id?: string;
  private readonly unsubscribe: () => void;
  private readonly cleanups = new Map<Element, () => void>();

  /** 기계를 만들어 시작한다. 상태가 바뀔 때마다 onChange를 부른다. */
  constructor(
    private readonly options: ZagOptions<T, A>,
    onChange: () => void,
  ) {
    const props = options.props();
    this.id = (props as { id?: string }).id;
    this.machine = new VanillaMachine(options.machine, props);
    this.service = this.machine.service;
    this.unsubscribe = this.machine.subscribe(onChange);
    this.machine.start();
  }

  /** 지금 상태의 화면 속성 묶음. */
  get api(): A {
    return this.options.connect(this.service);
  }

  /**
   * 지금 속성으로 기계를 고친다. 기계는 바뀐 것을 알리며 onChange를 부르므로,
   * Lit 태그에서는 그리기 전(willUpdate·hostUpdate)에 불러 다시 그리기 요청이 이번 그리기에 합쳐지게 한다.
   */
  update() {
    this.machine.updateProps(this.options.props());
  }

  /** 요소에 zag 속성·이벤트를 입힌다. 직전에 입힌 것과 비교해 바뀐 것만 고친다. */
  spread(element: Element, attrs: Attrs) {
    this.prune();
    this.cleanups.set(element, spreadProps(element, attrs, this.id));
  }

  /** 기계를 멈추고 입힌 이벤트와 비교 기록을 모두 거둔다. */
  stop() {
    for (const cleanup of this.cleanups.values()) cleanup();
    this.cleanups.clear();
    this.unsubscribe();
    this.machine.stop();
  }

  /** 문서에서 빠진 요소(지워진 목록 항목 등)에 걸어 둔 이벤트와 비교 기록을 거둔다. */
  private prune() {
    for (const [element, cleanup] of this.cleanups) {
      if (element.isConnected) continue;
      cleanup();
      this.cleanups.delete(element);
    }
  }
}

/**
 * Lit 태그에서 zag 바닐라 기계 하나를 돌리는 공용 컨트롤러.
 * 처음 그린 뒤 기계를 만들어 시작하고, 상태가 바뀌면 태그를 다시 그리며, 태그 속성이 바뀌면 기계에 알리고,
 * 문서에서 떨어지면 멈춘다(다시 붙으면 새로 시작). 지켜야 할 규칙은 ZagMachine이 맡는다.
 */
export class ZagController<T extends MachineSchema, A> implements ReactiveController {
  private current?: ZagMachine<T, A>;

  constructor(
    private readonly host: ReactiveElement,
    private readonly options: ZagOptions<T, A>,
  ) {
    host.addController(this);
  }

  /** 돌고 있는 기계. 처음 그리기 전과 떨어져 있는 동안은 없다. */
  get machine() {
    return this.current?.machine;
  }

  /** 기계의 service. 기계가 돌지 않으면 없다. */
  get service() {
    return this.current?.service;
  }

  /** 지금 상태의 화면 속성 묶음. 기계가 돌지 않으면 없다. */
  get api(): A | undefined {
    return this.current?.api;
  }

  hostConnected() {
    // 옮겨 붙은 경우. 처음 붙을 때는 그려진 뒤(hostUpdated)에 시작한다.
    if (this.host.hasUpdated && !this.current) this.start();
  }

  hostUpdate() {
    // 태그 속성이 바뀌었으면 기계에도 알린다. 그리는 도중이라 여기서 생기는 다시 그리기 요청은 이번 그리기에 합쳐진다.
    this.current?.update();
  }

  hostUpdated() {
    if (!this.current && this.host.isConnected) this.start();
  }

  hostDisconnected() {
    this.current?.stop();
    this.current = undefined;
  }

  /** 지금 속성으로 기계를 고친다. 태그 바깥 상태(목록 거르기 등)가 바뀌었을 때 부른다. */
  update() {
    this.current?.update();
  }

  /** 요소에 zag 속성·이벤트를 입힌다. 직전에 입힌 것과 비교해 바뀐 것만 고친다. */
  spread(element: Element, attrs: Attrs) {
    this.current?.spread(element, attrs);
  }

  private start() {
    this.current = new ZagMachine(this.options, () => this.host.requestUpdate());
    this.host.requestUpdate();
  }
}
