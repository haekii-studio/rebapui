// Angular(신호·zoneless)에서 @haekii-studio/ui-core의 Zag.js 기계를 돌리는 내부 다리. 공개 내보내기(index.ts)에 넣지 않는다.
import {
  computed,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  untracked,
  type Signal,
} from "@angular/core";
import { normalizeProps, spreadProps, VanillaMachine, type Attrs } from "@zag-js/vanilla";

/** zag 기계 정의 스키마. `@zag-js/core`를 직접 의존하지 않도록 VanillaMachine의 제약에서 꺼낸다. */
type MachineSchema =
  InstanceType<typeof VanillaMachine> extends VanillaMachine<infer S> ? S : never;

/** 기계의 service. connect에 넘기는 값이다. */
export type ZagService<T extends MachineSchema> = VanillaMachine<T>["service"];

/** 돌고 있는 기계 하나. 입력을 받기 전(첫 변경 감지 전)에는 api·service가 없다. */
export interface ZagMachine<T extends MachineSchema, A> {
  /** 지금 상태의 화면 속성 묶음. 기계 상태가 바뀔 때마다 새로 계산한다. */
  readonly api: Signal<A | undefined>;
  /** 기계의 service. 토스트 하나처럼 부모 기계를 넘길 때 쓴다. */
  readonly service: Signal<ZagService<T> | undefined>;
}

/**
 * zag 바닐라 기계 하나를 컴포넌트·디렉티브의 수명에 묶어 돌린다. 주입 문맥(생성자·필드 초기화)에서 부른다.
 *
 * - 시작 시점: 생성자에서는 아직 입력(input.required 등)을 읽을 수 없으므로, 첫 변경 감지에서 효과(effect)가
 *   처음 돌 때 그때의 props로 기계를 만들어 바로 시작한다. 그 전에는 api가 undefined다.
 * - 갱신: props가 읽는 신호가 바뀌면 같은 효과가 machine.updateProps(props())를 부른다.
 * - 다시 그리기: 기계가 바뀐 것을 알리면(subscribe) 안쪽 tick 신호를 올려 api를 다시 계산하게 한다.
 * - 정리: 컴포넌트·디렉티브가 없어질 때(DestroyRef) 구독을 끊고 기계를 멈춘다.
 *
 * `@zag-js/vanilla` 1.49.0에서 지켜야 할 규칙: props는 함수가 아니라 평가한 일반 객체로 넘긴다.
 * updateProps에 함수를 넘기면 내부 출처 목록(userPropsSources)에 함수가 쌓이기만 하고 빠지지 않는다.
 * 일반 객체는 앞의 값에 합쳐지므로, 지우고 싶은 값은 undefined가 아니라 null로 넘긴다.
 */
export function createZagMachine<T extends MachineSchema, A>(
  machine: ConstructorParameters<typeof VanillaMachine<T>>[0],
  connect: (service: ZagService<T>, normalize: typeof normalizeProps) => A,
  props: () => Partial<T["props"]>,
): ZagMachine<T, A> {
  const tick = signal(0);
  const current = signal<VanillaMachine<T> | undefined>(undefined);
  let unsubscribe: (() => void) | undefined;

  effect(() => {
    const next = props();
    // 기계를 만들고 고치는 동안 부르는 콜백(onValueChange 등)이 읽는 신호를 이 효과의 의존으로 잡지 않는다.
    untracked(() => {
      const running = current();
      if (running) {
        running.updateProps(next);
        return;
      }
      const created = new VanillaMachine(machine, next);
      unsubscribe = created.subscribe(() => tick.update((count) => count + 1));
      created.start();
      current.set(created);
    });
  });

  inject(DestroyRef).onDestroy(() => {
    unsubscribe?.();
    current()?.stop();
  });

  return {
    api: computed(() => {
      tick();
      const running = current();
      return running ? connect(running.service, normalizeProps) : undefined;
    }),
    service: computed(() => current()?.service),
  };
}

/**
 * 요소에 zag 속성·이벤트를 입히고, 속성 묶음이 바뀌면 다시 입힌다. 주입 문맥에서 부른다.
 * attrs가 undefined·null이면(기계가 아직 돌지 않으면) 건너뛴다. scope는 한 요소에 여러 기계가 속성을 입힐 때
 * 서로의 기록을 덮지 않게 나누는 구분 값(보통 기계 id)이다.
 *
 * `@zag-js/vanilla` 1.49.0에서 지켜야 할 규칙: spreadProps가 돌려주는 정리 함수를 다시 입힐 때마다 부르지 않는다.
 * 부르면 직전 속성 기록(prevAttrsMap)이 지워져 바뀐 것만 고치는 비교가 깨진다. spreadProps는 새로 입힐 때
 * 직전 이벤트를 스스로 걷으므로, 마지막 정리 함수만 들고 있다가 없어질 때(DestroyRef) 한 번만 부른다.
 */
export function spreadAttrs(
  element: Element,
  attrs: () => Attrs | null | undefined,
  scope?: () => string | undefined,
): void {
  let cleanup: (() => void) | undefined;
  effect(() => {
    const next = attrs();
    const key = scope?.();
    if (next) cleanup = spreadProps(element, next, key);
  });
  inject(DestroyRef).onDestroy(() => cleanup?.());
}

/** 속성 묶음에서 쓰지 않을 이름을 뺀 새 묶음을 돌려준다. 이름은 normalizeProps를 거친 소문자 이름이다. */
export function omitAttrs<T extends object>(attrs: T, keys: readonly string[]): Attrs {
  const result: Attrs = { ...(attrs as Attrs) };
  for (const key of keys) delete result[key];
  return result;
}

/**
 * 템플릿의 요소에 zag 속성·이벤트를 입히는 내부 디렉티브. 컴포넌트 템플릿에서 [hkuiSpread]="attrs()"로 쓴다.
 * 같은 요소에 Angular 바인딩과 zag 속성이 함께 쓰는 이름(id·hidden 등)을 두지 않는다.
 */
@Directive({ selector: "[hkuiSpread]" })
export class HkuiSpread {
  /** 입힐 속성 묶음(api.getXxxProps()). 없으면 입히지 않는다 */
  readonly hkuiSpread = input<Attrs | null | undefined>();
  /** 한 요소에 여러 기계가 속성을 입힐 때 나누는 구분 값 */
  readonly hkuiSpreadScope = input<string>();

  constructor() {
    spreadAttrs(
      inject<ElementRef<Element>>(ElementRef).nativeElement,
      () => this.hkuiSpread(),
      () => this.hkuiSpreadScope(),
    );
  }
}
