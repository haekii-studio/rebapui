import { useCallback, useState } from "react";

/**
 * 띄운 면(메뉴·툴팁·알림판)을 그릴 곳을 찾는다. 돌려준 ref를 컴포넌트 자리의 요소에 달면,
 * 그 요소가 부분 영역 테마([data-hkui-theme]) 안에 있을 때 가장 가까운 그 영역을 container로 준다.
 * 영역이 없거나 문서 전체 테마(html)면 container는 null이고, 쓰는 쪽이 document.body에 그린다.
 * mounted는 자리를 확인한 뒤(브라우저에서 그린 뒤)에만 참이라, 서버 렌더링에서는 띄운 면을 그리지 않는다.
 *
 * @example
 * ```tsx
 * const portal = useThemePortal();
 * <div ref={portal.ref}>…</div>
 * {portal.mounted && createPortal(면, portal.container ?? document.body)}
 * ```
 */
export function useThemePortal() {
  const [target, setTarget] = useState<{ container: HTMLElement | null } | null>(null);
  const ref = useCallback((node: Element | null) => {
    if (!node) return;
    const theme = node.closest<HTMLElement>("[data-hkui-theme]");
    const container = theme && theme !== document.documentElement ? theme : null;
    setTarget((current) => (current && current.container === container ? current : { container }));
  }, []);
  return { ref, mounted: target !== null, container: target?.container ?? null };
}
