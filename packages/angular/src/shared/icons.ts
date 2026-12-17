// 컴포넌트가 그리는 기본 아이콘(`@haekii-studio/ui/core/icons`)을 Angular에서 쓰는 내부 도우미. 공개 내보내기(index.ts)에 넣지 않는다.
import { DestroyRef, inject, signal } from "@angular/core";
import { DomSanitizer, type SafeHtml } from "@angular/platform-browser";
import { getIconSvg, subscribeIcons, type IconSlot } from "@haekii-studio/ui/core/icons";

/** 아이콘 SVG를 [innerHTML]에 넣는 도구. 주입 문맥(생성자·필드 초기화)에서 만든다. */
export interface HkuiIcons {
  /** 지정한 자리의 지금 아이콘 SVG 문자열. 신호 문맥에서 읽으면 전역 설정이 바뀔 때 다시 계산된다. */
  markup(slot: IconSlot): string;
  /** 지정한 자리의 지금 아이콘을 [innerHTML]에 넣을 수 있게 돌려준다. */
  html(slot: IconSlot): SafeHtml;
  /** 쓰는 쪽이 넘긴 SVG 문자열을 [innerHTML]에 넣을 수 있게 돌려준다. 믿고 넘긴 값이어야 한다. */
  trust(markup: string): SafeHtml;
}

/**
 * 전역 아이콘 설정(`configureIcons()`)을 구독하고, 컴포넌트·디렉티브가 없어질 때 구독을 끊는다.
 * Angular 기본 정화는 SVG를 지우므로, 코어가 만든 SVG와 쓰는 쪽이 믿고 넘긴 SVG만 정화를 건너뛴다.
 */
export function injectIcons(): HkuiIcons {
  const sanitizer = inject(DomSanitizer);
  const tick = signal(0);
  const unsubscribe = subscribeIcons(() => tick.update((count) => count + 1));
  inject(DestroyRef).onDestroy(unsubscribe);
  const markup = (slot: IconSlot) => {
    tick();
    return getIconSvg(slot);
  };
  return {
    markup,
    html: (slot) => sanitizer.bypassSecurityTrustHtml(markup(slot)),
    trust: (value) => sanitizer.bypassSecurityTrustHtml(value),
  };
}
