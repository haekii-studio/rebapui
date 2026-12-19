import type { PatternEntry } from "../model/types";

export const HEADER_FIRST_PATTERN: PatternEntry = {
  slug: "macro-layout/header-first",
  previewHref: "/patterns/preview/macro-layout/header-first/",
  group: "macro-layout",
  label: "헤더 우선",
  name: "헤더 우선 (Header-First)",
  summary:
    "가로선으로 상단 HEADER를 먼저 잘라내고, 그 아래 BODY를 1~3단 열과 푸터로 나누는 1차 구조입니다. 페이지 스크롤과 영역 독립 스크롤, 모바일 드로어 전환을 순수 선으로 확인합니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 하단 열 구성·우측 패널 폭·푸터·스크롤 모델을 조합하고 스크롤과 모바일 전환을 확인합니다.",
    },
  ],
  recipeControls: [
    {
      id: "columns",
      label: "하단 열 구성",
      default: "three-col",
      options: [
        { value: "single", label: "단일 본문" },
        { value: "left-main", label: "좌측 + 본문" },
        { value: "main-right", label: "본문 + 우측" },
        { value: "three-col", label: "3단 (좌·본문·우)" },
      ],
    },
    {
      id: "right",
      label: "우측 패널 폭",
      default: "rail",
      when: { control: "columns", values: ["main-right", "three-col"] },
      options: [
        { value: "rail", label: "보조 레일 · 224px" },
        { value: "wide", label: "작업 패널 · 리사이즈" },
      ],
    },
    {
      id: "footer",
      label: "푸터",
      default: "off",
      options: [
        { value: "off", label: "없음" },
        { value: "on", label: "표시" },
      ],
    },
    {
      id: "scroll",
      label: "스크롤 모델",
      default: "page",
      options: [
        { value: "page", label: "페이지 스크롤" },
        { value: "split", label: "영역 독립 스크롤" },
      ],
    },
  ],
  whenToUse: [
    "상단 전역 헤더가 뷰포트 가로 전체를 최우선으로 점유해야 하는 문서·포털·워크스페이스",
    "하단 본문을 단일·2단·3단으로 바꾸면서도 동일한 외곽 가로 분할을 유지할 때",
    "페이지 전체 스크롤과 영역별 독립 스크롤을 한 구조 안에서 비교·선택할 때",
  ],
  whenNotToUse: [
    "좌측 사이드바가 화면 최상단부터 최하단까지 세로 전체를 지배해야 하는 업무 앱(사이드바 우선 권장)",
    "전역 탐색 없이 단일 입력이나 캔버스에만 집중해야 하는 화면(단일 권장)",
  ],
  alternatives: [
    {
      name: "사이드바 우선 (Sidebar-First)",
      reason:
        "상단 가로 바를 없애거나 본문 위로 한정하고 좌측 세로 공간을 끝까지 확보할 때 씁니다.",
    },
    {
      name: "단일 (Single)",
      reason: "헤더와 보조 열을 모두 제거하고 뷰포트 전체를 하나의 영역으로 쓸 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "상단 헤더",
      desktop: "뷰포트 전체 폭의 고정 높이 트랙(56px)을 가로 실선으로 분리합니다.",
      mobile: "활성화된 좌·우측 열이 있을 때만 드로어 열기 문자 버튼을 노출합니다.",
    },
    {
      area: "좌측 열 · 우측 열",
      desktop:
        "하단 열 구성에 따라 좌측 240px, 우측 224px 레일 또는 리사이즈 패널 트랙으로 엽니다.",
      mobile: "고정 트랙을 숨기고 점선 경계선의 오버레이 드로어로 전환합니다.",
    },
    {
      area: "하단 탭 바",
      desktop: "숨깁니다.",
      mobile: "가로 우선 구조의 기본 탐색 슬롯으로 하단 48px 탭 바를 노출합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "경계선은 본문이 아니라 주변 트랙이 소유합니다",
      detail:
        "헤더 하단, 좌측 열 우측, 우측 열 좌측, 푸터 상단에만 실선을 두어 선 중복을 막습니다.",
    },
    {
      kind: "do",
      title: "페이지 스크롤과 영역 독립 스크롤을 명확히 구분합니다",
      detail:
        "페이지 스크롤은 고정 영역에 상단 정렬을, 독립 스크롤은 바깥 고정 높이와 내부 최소 높이 0을 함께 지정합니다.",
    },
    {
      kind: "do",
      title: "오버레이 드로어는 점선 경계로 레이아웃 트랙과 분리합니다",
      detail: "트랙을 밀지 않고 떠 있는 층임을 실선과 다른 선 스타일로 즉시 드러냅니다.",
    },
    {
      kind: "avoid",
      title: "가변 본문 열에 최소 폭 제한을 빼지 않습니다",
      detail: "본문 열이 0까지 줄어들지 못하면 넓은 표나 긴 문장이 양옆 트랙을 밀어냅니다.",
    },
  ],
  components: [],
  code: {
    wc: `<div class="hf-shell" data-columns="three-col" data-right="rail" data-footer="off" data-scroll="page">
  <header class="hf-header"><!-- 56px 전역 헤더 --></header>
  <aside class="hf-side"><!-- 240px 좌측 열 --></aside>
  <main class="hf-main"><!-- minmax(0, 1fr) 본문 --></main>
  <aside class="hf-aside"><!-- 224px ~ 리사이즈 우측 열 --></aside>
  <footer class="hf-footer"><!-- 64px 선택 푸터 --></footer>
  <nav class="hf-tabbar" aria-label="하단 탐색"><!-- 모바일 48px 탭 바 --></nav>
</div>

<style>
  .hf-shell {
    --hf-header-h: 56px;
    --hf-side-w: 240px;
    --hf-right-w: 224px;
    --hf-footer-h: 64px;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: var(--hf-header-h) minmax(0, 1fr) 48px;
    grid-template-areas:
      "header"
      "main"
      "tabbar";
    min-height: 100dvh;
  }

  .hf-shell[data-scroll="split"] {
    height: 100dvh;
    overflow: hidden;
  }

  .hf-header { grid-area: header; border-bottom: 1px solid var(--wf-line); }
  .hf-side   { grid-area: side;   border-inline-end: 1px solid var(--wf-line); }
  .hf-main   { grid-area: main;   min-width: 0; }
  .hf-aside  { grid-area: aside;  border-inline-start: 1px solid var(--wf-line); }
  .hf-footer { grid-area: footer; border-top: 1px solid var(--wf-line); }
  .hf-tabbar { grid-area: tabbar; border-top: 1px solid var(--wf-line); }

  @media (min-width: 52rem) {
    .hf-tabbar { display: none; }

    .hf-shell[data-columns="three-col"] {
      grid-template-columns: var(--hf-side-w) minmax(0, 1fr) var(--hf-right-w);
      grid-template-rows: var(--hf-header-h) minmax(0, 1fr);
      grid-template-areas:
        "header header header"
        "side   main   aside";
    }

    .hf-shell[data-scroll="page"] :is(.hf-header, .hf-side, .hf-aside) {
      position: sticky;
      align-self: start;
    }

    .hf-shell[data-scroll="split"] :is(.hf-side, .hf-main, .hf-aside) {
      min-height: 0;
      overflow-y: auto;
    }
  }
</style>`,
    react: `type Columns = "single" | "left-main" | "main-right" | "three-col";
type RightMode = "rail" | "wide";
type ScrollModel = "page" | "split";

interface HeaderFirstLayoutProps {
  columns?: Columns;
  right?: RightMode;
  footer?: boolean;
  scroll?: ScrollModel;
  header: React.ReactNode;
  side?: React.ReactNode;
  aside?: React.ReactNode;
  footerSlot?: React.ReactNode;
  children: React.ReactNode;
}

export function HeaderFirstLayout({
  columns = "three-col",
  right = "rail",
  footer = false,
  scroll = "page",
  header,
  side,
  aside,
  footerSlot,
  children,
}: HeaderFirstLayoutProps) {
  return (
    <div
      className="hf-shell"
      data-columns={columns}
      data-right={right}
      data-footer={footer ? "on" : "off"}
      data-scroll={scroll}
    >
      <header className="hf-header">{header}</header>
      {side && <aside className="hf-side">{side}</aside>}
      <main className="hf-main">{children}</main>
      {aside && <aside className="hf-aside">{aside}</aside>}
      {footer && <footer className="hf-footer">{footerSlot}</footer>}
    </div>
  );
}`,
    angular: `<div
  class="hf-shell"
  [attr.data-columns]="columns()"
  [attr.data-right]="right()"
  [attr.data-footer]="footer() ? 'on' : 'off'"
  [attr.data-scroll]="scroll()"
>
  <header class="hf-header"><ng-content select="[shellHeader]" /></header>
  <aside class="hf-side"><ng-content select="[shellSide]" /></aside>
  <main class="hf-main"><ng-content /></main>
  <aside class="hf-aside"><ng-content select="[shellAside]" /></aside>
  @if (footer()) {
    <footer class="hf-footer"><ng-content select="[shellFooter]" /></footer>
  }
</div>`,
  },
};
