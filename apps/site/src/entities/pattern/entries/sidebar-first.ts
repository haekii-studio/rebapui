import type { IconName } from "@/shared/config/site-icons";
import { iconSvg } from "@/shared/lib/icon-svg";
import type { PatternEntry } from "../model/types";

const ico = (name: IconName) => {
  const s = iconSvg(name);
  return `<svg aria-hidden="true" width="1em" height="1em" viewBox="${s.viewBox}">${s.body}</svg>`;
};

const SIDEBAR_LIVE = `
  <div class="pl-sidebar">
    <div class="pl-sidebar-brand">
      <span class="pl-brand-mark" aria-hidden="true">H</span>
      <span class="pl-brand-text">워크스페이스</span>
      <span class="hkui-badge" data-size="xs">팀</span>
    </div>
    <nav class="hkui-sidebar-navigation pl-sidebar-nav" aria-label="예시 탐색">
      <div class="hkui-sidebar-navigation-body">
        <section class="hkui-sidebar-navigation-group">
          <h4 class="hkui-sidebar-navigation-heading">작업</h4>
          <ul class="hkui-sidebar-navigation-list">
            <li><span class="hkui-sidebar-navigation-item" aria-current="page"><span class="hkui-sidebar-navigation-icon">${ico("home")}</span><span class="hkui-sidebar-navigation-label">개요</span></span></li>
            <li><span class="hkui-sidebar-navigation-item"><span class="hkui-sidebar-navigation-icon">${ico("folder")}</span><span class="hkui-sidebar-navigation-label">프로젝트</span></span></li>
            <li><span class="hkui-sidebar-navigation-item"><span class="hkui-sidebar-navigation-icon">${ico("calendar")}</span><span class="hkui-sidebar-navigation-label">일정</span></span></li>
            <li><span class="hkui-sidebar-navigation-item"><span class="hkui-sidebar-navigation-icon">${ico("document")}</span><span class="hkui-sidebar-navigation-label">문서</span></span></li>
          </ul>
        </section>
      </div>
    </nav>
    <div class="pl-sidebar-foot">
      <span class="hkui-avatar" data-size="s">민</span>
      <div class="pl-user-meta">
        <strong>김민수</strong>
        <span>관리자</span>
      </div>
    </div>
  </div>
`;

const RAIL_LIVE = `
  <div class="pl-rail">
    <span class="pl-brand-mark" aria-hidden="true">H</span>
    <div class="pl-rail-icons">
      <span class="hkui-button" data-variant="filled" data-color="brand" data-size="s" data-icon-only aria-hidden="true">${ico("home")}</span>
      <span class="hkui-button" data-variant="plain" data-size="s" data-icon-only aria-hidden="true">${ico("folder")}</span>
      <span class="hkui-button" data-variant="plain" data-size="s" data-icon-only aria-hidden="true">${ico("calendar")}</span>
      <span class="hkui-button" data-variant="plain" data-size="s" data-icon-only aria-hidden="true">${ico("document")}</span>
    </div>
    <span class="hkui-avatar" data-size="s">민</span>
  </div>
`;

export const SIDEBAR_FIRST_PATTERN: PatternEntry = {
  slug: "shells/sidebar-first",
  group: "shells",
  label: "업무용 앱 셸",
  name: "업무용 앱 셸(Sidebar-First Shell)",
  summary:
    "왼쪽 사이드바와 오른쪽 본문으로 화면을 먼저 나누는 업무 플랫폼 기본 뼈대입니다. 좁은 화면에서는 사이드바를 오버레이 드로어로 접어 본문 폭을 온전히 확보합니다.",
  cardWireframe: `
    <div class="pw-thumb pw-flush" style="grid-template-columns: 30% 1fr;">
      <div class="pw-region pw-focus pw-br" style="padding: 5px; gap: 4px;">
        <div class="pw-mini-bar"></div>
        <div class="pw-box pw-hatch" style="flex: 1;"></div>
        <div class="pw-mini-bar"></div>
      </div>
      <div class="pw-region" style="padding: 5px;">
        <div class="pw-box pw-hatch" style="flex: 1;"></div>
      </div>
    </div>
  `,
  scenes: [
    {
      id: "flush",
      label: "기본 (Flush)",
      summary: "사이드바와 본문이 가는 구분선 하나로 맞닿는 표준 업무용 앱 셸입니다.",
      desktopCaption: "sidebar + main (1px 구분선)",
      mobileCaption: "상단 바 + 오버레이 드로어",
      wireframeDesktop: `
        <div class="pw-flush" style="grid-template-columns: 142px minmax(0, 1fr);">
          <div class="pw-region pw-focus pw-br">
            <div class="pw-box pw-plain" style="height: 28px;"><span class="pw-lbl">brand · 전환</span></div>
            <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">nav groups</span><span class="pw-sub">탐색 메뉴</span></div>
            <div class="pw-box pw-plain" style="height: 28px;"><span class="pw-lbl">계정 · 설정</span></div>
          </div>
          <div class="pw-region">
            <div class="pw-box pw-hatch" style="flex: 1;">
              <span class="pw-lbl">main</span>
              <span class="pw-sub">페이지 평면도가 들어오는 작업 면</span>
            </div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-flush" style="grid-template-rows: 30px minmax(0, 1fr);">
          <div class="pw-box pw-focus pw-bb pw-row-between">
            <span class="pw-chip">☰</span>
            <span class="pw-lbl">top bar</span>
            <span class="pw-chip">●</span>
          </div>
          <div class="pw-region">
            <div class="pw-box pw-hatch" style="flex: 1; padding-left: 66px;">
              <span class="pw-lbl">main</span>
              <span class="pw-sub">전체 폭</span>
            </div>
          </div>
        </div>
        <div class="pw-overlay" style="top: 30px; left: 0; bottom: 0; width: 68px;">
          <span class="pw-lbl">Drawer</span>
          <span class="pw-sub">sidebar</span>
        </div>
      `,
      liveDesktop: `
        <div class="pl-shell-flush">
          ${SIDEBAR_LIVE}
          <div class="pl-main-placeholder">
            <div class="pw-box pw-hatch" style="flex: 1;">
              <span class="pw-lbl">main</span>
              <span class="pw-sub">실제 페이지 본문 영역</span>
            </div>
          </div>
        </div>
      `,
      liveMobile: `
        <div class="pl-mob-shell">
          <div class="pl-mob-topbar">
            <span class="hkui-button" data-variant="plain" data-size="xs" data-icon-only aria-hidden="true">${ico("menu")}</span>
            <strong class="pl-mob-title">프로젝트</strong>
            <span class="hkui-avatar" data-size="xs">민</span>
          </div>
          <div class="pl-main-placeholder" style="padding: 8px;">
            <div class="pw-box pw-hatch" style="flex: 1; padding-left: 64px;">
              <span class="pw-lbl">main</span>
            </div>
          </div>
          <div class="pw-overlay" style="top: 34px; left: 0; bottom: 0; width: 68px;">
            <span class="pw-lbl">Drawer</span>
            <span class="pw-sub">탐색</span>
          </div>
        </div>
      `,
    },
    {
      id: "inset",
      label: "인셋 프레임 (Inset)",
      summary:
        "낮은 바탕 위에 본문 작업 면을 둥근 카드로 띄워 집중도를 높인 워크스페이스 셸입니다.",
      desktopCaption: "낮은 바탕 + 인셋 main 캔버스",
      mobileCaption: "여백 축소 · 일반 본문 전환",
      wireframeDesktop: `
        <div class="pw-flush pw-lowered" style="grid-template-columns: 142px minmax(0, 1fr);">
          <div class="pw-region" style="padding: 8px 6px 8px 8px;">
            <div class="pw-box pw-plain" style="height: 28px;"><span class="pw-lbl">brand</span></div>
            <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">sidebar</span><span class="pw-sub">바탕 위 메뉴</span></div>
            <div class="pw-box pw-plain" style="height: 26px;"><span class="pw-lbl">계정</span></div>
          </div>
          <div class="pw-region" style="padding: 8px 8px 8px 2px;">
            <div class="pw-box pw-focus-hatch" style="flex: 1; border-radius: 9px;">
              <span class="pw-lbl">inset main</span>
              <span class="pw-sub">테두리 · 둥근 모서리 작업 카드</span>
            </div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-flush" style="grid-template-rows: 30px minmax(0, 1fr);">
          <div class="pw-box pw-focus pw-bb pw-row-between">
            <span class="pw-chip">☰</span>
            <span class="pw-lbl">top bar</span>
            <span class="pw-chip">●</span>
          </div>
          <div class="pw-region">
            <div class="pw-box pw-hatch" style="flex: 1;">
              <span class="pw-lbl">main</span>
              <span class="pw-sub">모바일은 인셋 생략</span>
            </div>
          </div>
        </div>
      `,
      liveDesktop: `
        <div class="pl-shell-inset">
          ${SIDEBAR_LIVE}
          <div class="pl-inset-canvas">
            <div class="pw-box pw-hatch" style="flex: 1;">
              <span class="pw-lbl">inset main</span>
              <span class="pw-sub">둥근 작업 면</span>
            </div>
          </div>
        </div>
      `,
      liveMobile: `
        <div class="pl-mob-shell">
          <div class="pl-mob-topbar">
            <span class="hkui-button" data-variant="plain" data-size="xs" data-icon-only aria-hidden="true">${ico("menu")}</span>
            <strong class="pl-mob-title">프로젝트</strong>
            <span class="hkui-avatar" data-size="xs">민</span>
          </div>
          <div class="pl-main-placeholder" style="padding: 8px;">
            <div class="pw-box pw-hatch" style="flex: 1;">
              <span class="pw-lbl">main</span>
              <span class="pw-sub">모바일은 전체 폭</span>
            </div>
          </div>
        </div>
      `,
    },
    {
      id: "collapsed",
      label: "접힘 레일 (Collapsed)",
      summary: "넓은 표나 보드를 볼 때 사이드바를 아이콘 레일로 접어 작업 폭을 넓힌 변형입니다.",
      desktopCaption: "아이콘 레일 + 넓은 main",
      mobileCaption: "모바일 동일(드로어)",
      wireframeDesktop: `
        <div class="pw-flush" style="grid-template-columns: 48px minmax(0, 1fr);">
          <div class="pw-region pw-focus pw-br" style="align-items: center; padding: 6px 4px;">
            <span class="pw-chip">H</span>
            <div class="pw-box pw-hatch" style="width: 100%; flex: 1;"><span class="pw-sub">rail</span></div>
            <span class="pw-chip">●</span>
          </div>
          <div class="pw-region">
            <div class="pw-box pw-hatch" style="flex: 1;">
              <span class="pw-lbl">expanded main</span>
              <span class="pw-sub">넓은 표 · 대시보드 · 캔버스</span>
            </div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-flush" style="grid-template-rows: 30px minmax(0, 1fr);">
          <div class="pw-box pw-focus pw-bb pw-row-between">
            <span class="pw-chip">☰</span>
            <span class="pw-lbl">top bar</span>
            <span class="pw-chip">●</span>
          </div>
          <div class="pw-region">
            <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">main</span></div>
          </div>
        </div>
      `,
      liveDesktop: `
        <div class="pl-shell-rail">
          ${RAIL_LIVE}
          <div class="pl-main-placeholder">
            <div class="pw-box pw-hatch" style="flex: 1;">
              <span class="pw-lbl">expanded main</span>
              <span class="pw-sub">아이콘 레일에는 툴팁을 붙입니다</span>
            </div>
          </div>
        </div>
      `,
      liveMobile: `
        <div class="pl-mob-shell">
          <div class="pl-mob-topbar">
            <span class="hkui-button" data-variant="plain" data-size="xs" data-icon-only aria-hidden="true">${ico("menu")}</span>
            <strong class="pl-mob-title">프로젝트</strong>
            <span class="hkui-avatar" data-size="xs">민</span>
          </div>
          <div class="pl-main-placeholder" style="padding: 8px;">
            <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">main</span></div>
          </div>
        </div>
      `,
    },
  ],
  whenToUse: [
    "메뉴를 자주 오가며 여러 리소스를 관리하는 업무 플랫폼, 어드민, AI 워크스페이스",
    "탐색 항목이 늘어나도 상단 바가 좁아지지 않도록 세로 메뉴 공간이 필요할 때",
    "목록·상세·설정 페이지가 하나의 일관된 외곽 프레임 안에서 전환되어야 할 때",
  ],
  whenNotToUse: [
    "로그인·초대 수락·결제 완료처럼 전역 탐색이 오히려 방해가 되는 단일 완료 흐름",
    "계층 문서와 페이지 목차를 함께 읽는 문서 포털(상단 전역 헤더 중심 셸이 더 적합)",
  ],
  alternatives: [
    {
      name: "중앙 단일 · 좌우 분할 셸",
      reason: "로그인·가입처럼 메뉴 없이 입력 컨테이너 하나에 시선을 모아야 할 때 씁니다.",
    },
    {
      name: "문서 · 포털 셸",
      reason: "상단 전역 탐색과 오른쪽 빠른 목차가 함께 필요한 읽기 중심 사이트에 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "사이드바",
      desktop: "왼쪽 고정 트랙에 상시 펼침(또는 아이콘 레일로 접기)",
      mobile: "화면에서 숨기고 상단 바 메뉴 버튼으로 여는 오버레이 드로어로 전환",
    },
    {
      area: "모바일 상단 바",
      desktop: "숨김(사이드바와 본문 페이지 헤더가 역할을 나눠 맡음)",
      mobile: "메뉴 버튼 · 현재 화면 제목 · 계정 아바타만 담은 얇은 상단 바 노출",
    },
    {
      area: "인셋 여백",
      desktop: "바탕 면 위에 둥근 작업 카드로 본문을 띄워 경계 구분",
      mobile: "불필요한 바깥 여백과 둥글기를 걷어 내고 화면 폭 전체를 본문에 사용",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "구분선은 사이드바 쪽만 책임집니다",
      detail:
        "본문과 사이드바 양쪽에 테두리를 긋지 않고 사이드바 끝쪽 선 하나만 두어 선이 겹치지 않게 합니다.",
    },
    {
      kind: "do",
      title: "본문 트랙은 넘침 방지를 함께 둡니다",
      detail:
        "긴 표나 코드 블록이 사이드바를 밀지 않도록 본문 열이 최소 너비 0까지 줄어들 수 있게 설계합니다.",
    },
    {
      kind: "do",
      title: "접힌 레일 아이콘에는 툴팁을 붙입니다",
      detail:
        "글자를 숨긴 아이콘 레일 상태에서는 초점이나 호버 시 항목 이름을 툴팁으로 바로 알립니다.",
    },
    {
      kind: "avoid",
      title: "사이드바와 본문에 각각 이중 스크롤바를 방치하지 않습니다",
      detail:
        "전체 스크롤과 독립 스크롤 중 한 방식을 정하고, 독립 스크롤 영역에는 스크롤 경계를 명확히 둡니다.",
    },
  ],
  components: ["sidebar-navigation", "drawer", "button", "avatar", "badge", "tooltip"],
  code: {
    wc: `<!-- 바깥 틀: CSS Grid로 sidebar · main을 나누고 좁은 화면은 드로어로 전환 -->
<div class="app-shell">
  <aside class="app-sidebar">
    <nav class="hkui-sidebar-navigation" aria-label="주요 메뉴">
      <div class="hkui-sidebar-navigation-body">
        <section class="hkui-sidebar-navigation-group">
          <h2 class="hkui-sidebar-navigation-heading">작업</h2>
          <ul class="hkui-sidebar-navigation-list">
            <li><a class="hkui-sidebar-navigation-item" href="/overview" aria-current="page">개요</a></li>
            <li><a class="hkui-sidebar-navigation-item" href="/projects">프로젝트</a></li>
          </ul>
        </section>
      </div>
    </nav>
  </aside>

  <main class="app-main">
    <!-- L4 페이지 평면도 배치 -->
  </main>
</div>

<style>
  .app-shell {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-height: 100dvh;
  }

  .app-sidebar {
    display: none;
  }

  @media (min-width: 64rem) {
    .app-shell {
      grid-template-columns: 15rem minmax(0, 1fr);
    }

    .app-sidebar {
      display: flex;
      flex-direction: column;
      position: sticky;
      top: 0;
      height: 100dvh;
      border-inline-end: var(--hkui-sys-border-width-s) var(--hkui-sys-border-style)
        var(--hkui-sys-color-surface-border);
      overflow-y: auto;
    }
  }
</style>`,
    react: `import { useRef } from "react";
import { Button, Drawer, SidebarNavigation } from "@haekii-studio/ui-react";
import { Menu } from "lucide-react";

export function AppShell({ children }: { children: React.ReactNode }) {
  const drawerRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="app-shell">
      <header className="app-mobile-bar">
        <Button
          variant="plain"
          size="s"
          iconOnly
          aria-label="메뉴 열기"
          onClick={() => drawerRef.current?.showModal()}
        >
          <Menu size={16} aria-hidden="true" />
        </Button>
        <strong>워크스페이스</strong>
      </header>

      <aside className="app-sidebar">
        <SidebarNavigation label="주요 메뉴" groups={NAV_GROUPS} />
      </aside>

      <Drawer ref={drawerRef} placement="start" label="주요 메뉴">
        <SidebarNavigation label="주요 메뉴" groups={NAV_GROUPS} />
      </Drawer>

      <main className="app-main">{children}</main>
    </div>
  );
}`,
    angular: `<div class="app-shell">
  <header class="app-mobile-bar">
    <button hkuiButton variant="plain" size="s" iconOnly aria-label="메뉴 열기" (click)="drawer.showModal()">
      <svg aria-hidden="true">…</svg>
    </button>
    <strong>워크스페이스</strong>
  </header>

  <aside class="app-sidebar">
    <nav hkuiSidebarNavigation aria-label="주요 메뉴">
      <!-- 메뉴 그룹 -->
    </nav>
  </aside>

  <dialog #drawer hkuiDrawer placement="start" aria-label="주요 메뉴">
    <!-- 같은 메뉴 목록 -->
  </dialog>

  <main class="app-main">
    <ng-content />
  </main>
</div>`,
  },
};
