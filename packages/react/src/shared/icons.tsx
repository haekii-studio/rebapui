// 컴포넌트가 그리는 기본 아이콘(`@haekii-studio/ui-core/icons`)을 React에서 쓰는 내부 도우미. 공개 내보내기(index.ts)에 넣지 않는다.
import { getIconSvg, subscribeIcons, type IconSlot } from "@haekii-studio/ui-core/icons";
import { useSyncExternalStore } from "react";

/**
 * 지정한 자리의 지금 아이콘 SVG 문자열. 전역 설정(`configureIcons()`)이 바뀌면 다시 그린다.
 * 자리가 없으면 빈 문자열이다.
 */
export function useIconSvg(slot: IconSlot | undefined): string {
  const read = () => (slot ? getIconSvg(slot) : "");
  return useSyncExternalStore(subscribeIcons, read, read);
}
