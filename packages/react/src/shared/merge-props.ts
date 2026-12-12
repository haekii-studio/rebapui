// 여러 곳에서 온 React 속성을 하나로 합치고, 남이 만든 요소(라우터 링크·툴팁 대상)에 그 속성을 입힌다.
import { cloneElement, type ReactElement, type Ref, type RefCallback, type RefObject } from "react";

type AnyProps = Record<string, unknown>;

/** ref에 요소를 넘긴다. 함수 ref가 정리 함수를 돌려주면(React 19) 그것을 돌려준다. */
export function assignRef<T>(ref: Ref<T> | undefined, value: T | null): (() => void) | undefined {
  if (typeof ref === "function") {
    const cleanup = ref(value);
    return typeof cleanup === "function" ? cleanup : undefined;
  }
  if (ref) (ref as RefObject<T | null>).current = value;
  return undefined;
}

/**
 * 여러 ref를 하나로 묶는다. 요소가 빠지면 정리 함수를 돌려준 함수 ref는 그 정리 함수를,
 * 나머지 ref는 null을 받는다(React 19 ref 정리).
 */
export function composeRefs<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> {
  return (node) => {
    const cleanups = refs.map((ref) => assignRef(ref, node));
    return () => {
      refs.forEach((ref, index) => {
        const cleanup = cleanups[index];
        if (cleanup) cleanup();
        else assignRef(ref, null);
      });
    };
  };
}

const isHandler = (key: string) => /^on[A-Z]/.test(key);

/**
 * 속성 묶음을 왼쪽부터 차례로 합친다. 같은 이름이면 뒤의 값이 이기되,
 * className은 이어 붙이고, style은 얕게 합치고, on* 이벤트 처리기는 앞의 것부터 모두 부르고, ref는 함께 받게 묶는다.
 * 값이 undefined인 속성은 주지 않은 것으로 본다.
 */
export function mergeProps(...sources: (AnyProps | undefined)[]): AnyProps {
  const result: AnyProps = {};
  for (const source of sources) {
    if (!source) continue;
    for (const [key, value] of Object.entries(source)) {
      if (value === undefined) continue;
      const previous = result[key];
      if (previous === undefined) result[key] = value;
      else if (key === "className") result[key] = `${previous as string} ${value as string}`;
      else if (key === "style") result[key] = { ...(previous as object), ...(value as object) };
      else if (key === "ref")
        result[key] = composeRefs(previous as Ref<unknown>, value as Ref<unknown>);
      else if (isHandler(key) && typeof previous === "function" && typeof value === "function") {
        const first = previous as (...args: unknown[]) => void;
        const second = value as (...args: unknown[]) => void;
        result[key] = (...args: unknown[]) => {
          first(...args);
          second(...args);
        };
      } else result[key] = value;
    }
  }
  return result;
}

/**
 * 남이 만든 요소(예: <Link to="/schedule" />, 툴팁으로 감싼 버튼)에 우리 속성을 입혀 그린다.
 * 그 요소에 원래 있던 속성이 뒤에 합쳐져 이기고(className은 이어 붙고, 처리기는 둘 다 불린다),
 * 그 요소의 ref(React 19에서는 props.ref)도 우리 ref와 함께 받는다.
 */
export function renderWithElement(element: ReactElement, ownProps: AnyProps): ReactElement {
  return cloneElement(element, mergeProps(ownProps, element.props as AnyProps));
}

/** 속성 묶음에서 쓰지 않을 이름을 뺀 새 묶음을 돌려준다. */
export function omitProps<T extends object, K extends keyof T>(
  props: T,
  keys: readonly K[],
): Omit<T, K> {
  const result = { ...props };
  for (const key of keys) delete result[key];
  return result;
}
