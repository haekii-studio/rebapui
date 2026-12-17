// 컴포넌트가 그리는 기본 아이콘(`@haekii-studio/ui-core/icons`)을 Lit 템플릿에 넣는 내부 도우미. 공개 내보내기(index.ts)에 넣지 않는다.
import {
  getIconSvg,
  subscribeIcons,
  type GetIconSvgOptions,
  type IconSlot,
} from "@haekii-studio/ui-core/icons";
import type { ReactiveControllerHost } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";

/** 전역 아이콘 설정(`configureIcons()`)이 바뀌면 붙어 있는 태그를 다시 그린다. 생성자에서 부른다. */
export function watchIcons(host: ReactiveControllerHost) {
  let unsubscribe: (() => void) | undefined;
  host.addController({
    hostConnected() {
      unsubscribe = subscribeIcons(() => host.requestUpdate());
    },
    hostDisconnected() {
      unsubscribe?.();
      unsubscribe = undefined;
    },
  });
}

/** 지금 설정의 아이콘 SVG를 템플릿에 그대로 넣는다. 코어가 만든 믿을 수 있는 문자열만 넘긴다. */
export const icon = (slot: IconSlot, options?: GetIconSvgOptions) =>
  unsafeHTML(getIconSvg(slot, options));

/** 쓰는 쪽이 넘긴 SVG 문자열을 그대로 넣는다. 이 값은 쓰는 쪽이 믿고 넘긴 것이어야 한다. */
export const trustedSvg = (markup: string) => unsafeHTML(markup);
