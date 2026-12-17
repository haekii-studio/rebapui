import {
  BUTTON_ICONS,
  EMPTY_STATE_ICONS,
  type EmptyStateIcon,
  SIDEBAR_NAVIGATION_ICONS,
  type SidebarNavigationIcon,
  TABS_ICONS,
  type TabsIcon,
} from "@/entities/catalog";
import type { IconName } from "@haekii-studio/ui-assets/icons";
import { iconSvg } from "@/shared/lib/icon-svg";

type IconData = ReturnType<typeof iconSvg>;

const byRole = <Role extends string>(icons: Record<Role, IconName>) =>
  Object.fromEntries(
    Object.entries<IconName>(icons).map(([role, icon]) => [role, iconSvg(icon)]),
  ) as Record<Role, IconData>;

/**
 * 예시가 쓰는 아이콘을 빌드 때 SVG 조각으로 펼친 묶음. 버튼류는 역할(leading·only·note),
 * 사이드바·빈 상태·탭은 항목 역할 이름 그대로 싣는다. 웹 컴포넌트 렌더러와 React 아일랜드가 같은 묶음을 받는다.
 */
export const EXAMPLE_ICONS = {
  leading: iconSvg(BUTTON_ICONS.leading),
  only: iconSvg(BUTTON_ICONS.only),
  note: iconSvg(BUTTON_ICONS.note),
  ...byRole<SidebarNavigationIcon>(SIDEBAR_NAVIGATION_ICONS),
  ...byRole<EmptyStateIcon>(EMPTY_STATE_ICONS),
  ...byRole<TabsIcon>(TABS_ICONS),
};
