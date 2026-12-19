import type { PatternEntry } from "../model/types";

export const SIDEBAR_FIRST_PATTERN: PatternEntry = {
  slug: "macro-layout/sidebar-first",
  previewHref: "/patterns/preview/macro-layout/sidebar-first/",
  group: "macro-layout",
  label: "사이드바 우선",
  name: "사이드바 우선 (Sidebar-First)",
  summary:
    "세로선으로 좌측 SIDEBAR를 위아래 끝까지 먼저 잘라내고, 오른쪽 BODY에 선택적 상단 바와 우측 패널을 조합하는 1차 구조입니다. 좁은 화면에서는 상단 바와 점선 드로어로 접힙니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 사이드바 상태·본문 상단 바·우측 패널·스크롤 모델을 조합하고 모바일 드로어 전환을 확인합니다.",
    },
  ],
  recipeControls: [
    {
      id: "sidebar",
      label: "좌측 사이드바",
      default: "expanded",
      options: [
        { value: "expanded", label: "펼침 · 248px" },
        { value: "rail", label: "접힌 레일 · 64px" },
      ],
    },
    {
      id: "topBar",
      label: "본문 상단 바",
      default: "off",
      options: [
        { value: "off", label: "없음" },
        { value: "on", label: "표시" },
      ],
    },
    {
      id: "right",
      label: "우측 패널",
      default: "off",
      options: [
        { value: "off", label: "없음" },
        { value: "rail", label: "보조 레일 · 240px" },
        { value: "wide", label: "작업 패널 · 리사이즈" },
      ],
    },
    {
      id: "scroll",
      label: "스크롤 모델",
      default: "split",
      options: [
        { value: "split", label: "영역 독립 스크롤" },
        { value: "page", label: "페이지 스크롤" },
      ],
    },
  ],
  whenToUse: [
    "좌측 탐색을 화면 위아래 끝까지 고정해 여러 업무 영역을 빠르게 전환하는 앱",
    "상단 바를 켜더라도 사이드바를 침범하지 않고 본문 위쪽에만 배치해야 할 때",
    "사이드바 접기(248px ↔ 64px)와 우측 리사이즈 작업 패널로 본문 면적을 조절할 때",
  ],
  whenNotToUse: [
    "상단 전역 헤더가 모든 열 위를 가로로 먼저 덮어야 하는 문서·서비스(헤더 우선 권장)",
    "메뉴가 전혀 없는 단일 집중 흐름(단일 권장)",
  ],
  alternatives: [
    {
      name: "헤더 우선 (Header-First)",
      reason: "전역 헤더가 가로 전체를 최우선으로 지배하고 하단에 1~3단과 푸터를 둘 때 씁니다.",
    },
    {
      name: "단일 (Single)",
      reason: "사이드바 없이 화면 전체를 단일 영역이나 좌우 2분할로 쓸 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "좌측 사이드바",
      desktop: "뷰포트 전체 높이 세로 트랙(248px 또는 접힌 레일 64px)으로 고정합니다.",
      mobile: "트랙을 숨기고 모바일 상단 바의 문자 버튼으로 여는 좌측 점선 드로어로 전환합니다.",
    },
    {
      area: "본문 상단 바 · 모바일 바",
      desktop: "선택한 경우에만 본문 상단(48px)에 배치하며 사이드바를 침범하지 않습니다.",
      mobile: "모바일 전용 상단 바(48px)로 교체해 좌·우측 드로어 열기 버튼을 둡니다.",
    },
    {
      area: "우측 패널",
      desktop: "없음, 보조 레일(240px), 또는 드래그 리사이즈 작업 패널(240px~520px)로 엽니다.",
      mobile: "트랙을 숨기고 우측 버튼으로 여는 우측 점선 드로어로 전환합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "본문 상단 바는 사이드바 오른쪽 영역만 차지합니다",
      detail: "가로선이 세로선을 가로지르지 않게 배치해 헤더 우선 구조와 위계를 분명히 가릅니다.",
    },
    {
      kind: "do",
      title: "독립 스크롤을 기본값으로 두어 각 영역을 따로 탐색합니다",
      detail:
        "바깥을 100dvh 고정으로 묶고 사이드바·본문·우측 패널 각각에 독립 스크롤을 허용합니다.",
    },
    {
      kind: "do",
      title: "접힌 레일 폭에서도 이름표와 토글 버튼이 넘치지 않게 합니다",
      detail: "64px 폭 안에서는 축약 라벨과 번호 슬롯으로 전환해 가로 스크롤을 방지합니다.",
    },
    {
      kind: "avoid",
      title: "모바일에서 데스크톱 상단 바와 모바일 바를 겹쳐 두지 않습니다",
      detail: "좁은 화면에서는 모바일 바 하나만 남겨 본문 세로 공간을 확보합니다.",
    },
  ],
  components: [],
  code: {
    wc: `<div class="sf-shell" data-sidebar="expanded" data-top-bar="off" data-right="off" data-scroll="split">
  <header class="sf-mobile-bar"><!-- 모바일 48px 바 --></header>
  <aside class="sf-sidebar"><!-- 248px / 64px 전체 높이 사이드바 --></aside>
  <header class="sf-topbar"><!-- 선택 48px 본문 상단 바 --></header>
  <main class="sf-main"><!-- minmax(0, 1fr) 본문 --></main>
  <aside class="sf-aside"><!-- 선택 240px ~ 리사이즈 우측 패널 --></aside>
</div>

<style>
  .sf-shell {
    --sf-sidebar-w: 248px;
    --sf-right-w: 240px;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 48px minmax(0, 1fr);
    grid-template-areas:
      "mobilebar"
      "main";
    height: 100dvh;
    overflow: hidden;
  }

  .sf-shell[data-sidebar="rail"] { --sf-sidebar-w: 64px; }
  .sf-shell[data-scroll="page"] { height: auto; min-height: 100dvh; overflow: visible; }

  .sf-sidebar { grid-area: sidebar; border-inline-end: 1px solid var(--wf-line); }
  .sf-topbar  { grid-area: topbar;  border-bottom: 1px solid var(--wf-line); }
  .sf-main    { grid-area: main;    min-width: 0; }
  .sf-aside   { grid-area: aside;   border-inline-start: 1px solid var(--wf-line); }

  @media (min-width: 52rem) {
    .sf-mobile-bar { display: none; }

    .sf-shell[data-top-bar="on"][data-right="rail"] {
      grid-template-columns: var(--sf-sidebar-w) minmax(0, 1fr) var(--sf-right-w);
      grid-template-rows: 48px minmax(0, 1fr);
      grid-template-areas:
        "sidebar topbar topbar"
        "sidebar main   aside";
    }

    .sf-shell[data-scroll="split"] :is(.sf-sidebar, .sf-main, .sf-aside) {
      min-height: 0;
      overflow-y: auto;
    }

    .sf-shell[data-scroll="page"] :is(.sf-sidebar, .sf-topbar, .sf-aside) {
      position: sticky;
      top: 0;
      align-self: start;
    }
  }
</style>`,
    react: `type SidebarState = "expanded" | "rail";
type RightPanel = "off" | "rail" | "wide";
type ScrollModel = "split" | "page";

interface SidebarFirstLayoutProps {
  sidebar?: SidebarState;
  topBar?: boolean;
  right?: RightPanel;
  scroll?: ScrollModel;
  sidebarSlot: React.ReactNode;
  topBarSlot?: React.ReactNode;
  asideSlot?: React.ReactNode;
  children: React.ReactNode;
}

export function SidebarFirstLayout({
  sidebar = "expanded",
  topBar = false,
  right = "off",
  scroll = "split",
  sidebarSlot,
  topBarSlot,
  asideSlot,
  children,
}: SidebarFirstLayoutProps) {
  return (
    <div
      className="sf-shell"
      data-sidebar={sidebar}
      data-top-bar={topBar ? "on" : "off"}
      data-right={right}
      data-scroll={scroll}
    >
      <aside className="sf-sidebar">{sidebarSlot}</aside>
      {topBar && <header className="sf-topbar">{topBarSlot}</header>}
      <main className="sf-main">{children}</main>
      {right !== "off" && <aside className="sf-aside">{asideSlot}</aside>}
    </div>
  );
}`,
    angular: `<div
  class="sf-shell"
  [attr.data-sidebar]="sidebar()"
  [attr.data-top-bar]="topBar() ? 'on' : 'off'"
  [attr.data-right]="right()"
  [attr.data-scroll]="scroll()"
>
  <aside class="sf-sidebar"><ng-content select="[shellSidebar]" /></aside>
  @if (topBar()) {
    <header class="sf-topbar"><ng-content select="[shellTopBar]" /></header>
  }
  <main class="sf-main"><ng-content /></main>
  @if (right() !== 'off') {
    <aside class="sf-aside"><ng-content select="[shellAside]" /></aside>
  }
</div>`,
  },
};
