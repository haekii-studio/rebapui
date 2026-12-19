import type { LayoutEntry } from "../model/types";

export const VIEW_HEADER_TOOLBAR_LAYOUT: LayoutEntry = {
  slug: "view/header-toolbar",
  previewHref: "/layouts/preview/view/header-toolbar/",
  group: "view",
  label: "페이지 상단 · 툴바",
  name: "페이지 상단 · 툴바 (Header & Toolbar)",
  summary:
    "본문 공간 예산에 맞춰 툴바를 압축 팝오버 바, 인라인 노출, 좌측 패싯 필터 열로 배치하고 상단 탭 행과 일괄 선택 컨텍스트 바 전환을 순수 선으로 확인합니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 툴바 배치·상단 행 구조·일괄 선택 바를 조합하고, 팝오버·탭·모바일 패싯 드로어 동작을 확인합니다.",
    },
  ],
  controls: [
    {
      id: "toolbar",
      label: "툴바 배치",
      default: "compact-bar",
      options: [
        { value: "compact-bar", label: "압축 팝오버 바" },
        { value: "inline", label: "인라인 노출" },
        { value: "facet-side", label: "좌측 패싯 열" },
      ],
    },
    {
      id: "headerStyle",
      label: "상단 행 구조",
      default: "single-row",
      options: [
        { value: "single-row", label: "1단 · 제목 + 액션" },
        { value: "with-tabs", label: "2단 · 브레드크럼 + 탭" },
      ],
    },
    {
      id: "bulkBar",
      label: "일괄 선택 바",
      default: "off",
      options: [
        { value: "off", label: "일반 상태" },
        { value: "on", label: "선택 활성" },
      ],
    },
  ],
  whenToUse: [
    "필터·정렬·뷰 전환 조작과 본문 표시 공간 사이의 제로섬 예산을 명확히 설계할 때",
    "다중 필터 조합이 필요해 압축 바 대신 좌측 220px 패싯 열로 빼야 하는 카탈로그·탐색 화면",
    "항목을 여러 개 선택했을 때 같은 툴바 자리에서 일괄 작업 바로 전환하는 관리 화면",
  ],
  whenNotToUse: [
    "조작 버튼이 전혀 필요 없는 순수 서사 문서나 단일 읽기 화면(상세 · 문서 · 설정 권장)",
    "전역 탐색 헤더 자체를 설계하는 단계(2층 크롬 영역의 헤더 권장)",
  ],
  alternatives: [
    {
      name: "목록 뷰 (List View)",
      reason:
        "툴바 아래 데이터 영역의 테이블·리스트·그리드·마손리 배치를 결정할 때 함께 조합합니다.",
    },
    {
      name: "상세 · 문서 · 설정 (Detail & Document)",
      reason: "집합 필터링 없이 단일 항목의 속성과 서사에 집중할 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "상단 행 · 탭",
      desktop: "제목과 액션을 한 줄로 정렬하고, 2단 모드에서는 하단에 가로 탭 줄을 둡니다.",
      mobile: "액션 버튼이 넘치면 줄바꿈하며, 탭 줄은 가로 스크롤로 뷰포트 폭을 지킵니다.",
    },
    {
      area: "툴바 · 패싯 열",
      desktop:
        "압축 바는 1줄 유지, 인라인은 가로 나열, 패싯 모드는 좌측 220px 열을 본문과 나란히 둡니다.",
      mobile:
        "인라인 컨트롤은 자연 줄바꿈하고, 좌측 패싯 열은 숨긴 뒤 [FACETS] 버튼의 점선 드로어로 엽니다.",
    },
    {
      area: "일괄 선택 바",
      desktop: "일반 툴바와 같은 자리를 실선 컨텍스트 바로 교체해 본문 밀림을 막습니다.",
      mobile: "선택 개수와 주요 액션을 줄바꿈 안전 영역 안에 압축 노출합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "툴바와 본문은 같은 공간 예산을 나눠 씁니다",
      detail:
        "자주 쓰는 1~4개만 인라인에 두고, 저빈도 필터는 팝오버나 활성 토큰 줄로 접어 본문 높이를 지킵니다.",
    },
    {
      kind: "do",
      title: "활성 필터 토큰 줄은 필터가 켜졌을 때만 공간을 차지합니다",
      detail:
        "적용된 조건이 없으면 토큰 줄 자체를 숨겨 콘텐츠 뷰포트가 세로 높이를 회수하게 합니다.",
    },
    {
      kind: "do",
      title: "일괄 선택 바는 일반 툴바를 밀어내지 않고 교체합니다",
      detail:
        "선택 모드 진입 시 본문 시작 좌표가 흔들리지 않도록 같은 행 트랙 위에 겹치거나 치환합니다.",
    },
    {
      kind: "avoid",
      title: "모든 필터 입력을 상단에 여러 줄로 상시 펼치지 않습니다",
      detail: "상단 크롬이 2~3줄 이상 누적되면 실제 데이터 영역이 첫 화면 아래로 밀립니다.",
    },
  ],
  code: {
    wc: `<section class="vht-shell" data-toolbar="compact-bar" data-header-style="single-row" data-bulk-bar="off">
  <header class="vht-header">
    <div class="vht-header-top">
      <div class="vht-title-group">
        <span class="vht-breadcrumb">SECTION / SUB-VIEW</span>
        <h1>TITLE SLOT</h1>
      </div>
      <div class="vht-actions">
        <button type="button">[SECONDARY]</button>
        <button type="button">[PRIMARY]</button>
      </div>
    </div>
    <nav class="vht-tabs" aria-label="뷰 탭">
      <button type="button" aria-selected="true">TAB 01</button>
      <button type="button" aria-selected="false">TAB 02</button>
      <button type="button" aria-selected="false">TAB 03</button>
      <button type="button" aria-selected="false">TAB 04</button>
    </nav>
  </header>

  <div class="vht-toolbar-area">
    <div class="vht-toolbar-row"><!-- compact-bar / inline / facet trigger --></div>
    <div class="vht-tokens"><!-- 활성 필터가 있을 때만 표시 --></div>
    <div class="vht-bulk-bar"><!-- 3 SELECTED | [ACTION A] [ACTION B] [CLEAR] --></div>
  </div>

  <div class="vht-body">
    <aside class="vht-facet-side" aria-label="패싯 필터"><!-- 220px --></aside>
    <div class="vht-viewport"><!-- CONTENT VIEWPORT --></div>
  </div>
</section>

<style>
  .vht-shell {
    display: grid;
    grid-template-rows: auto auto minmax(0, 1fr);
    min-height: 100dvh;
  }

  .vht-header { border-bottom: 1px solid var(--wf-line); }
  .vht-toolbar-area { border-bottom: 1px solid var(--wf-line); }
  .vht-tabs { display: none; overflow-x: auto; }
  .vht-shell[data-header-style="with-tabs"] .vht-tabs { display: flex; }

  .vht-bulk-bar { display: none; border: 1px solid var(--wf-line-strong); }
  .vht-shell[data-bulk-bar="on"] :is(.vht-toolbar-row, .vht-tokens) { display: none; }
  .vht-shell[data-bulk-bar="on"] .vht-bulk-bar { display: flex; }

  .vht-body { display: grid; grid-template-columns: minmax(0, 1fr); min-height: 0; }
  .vht-facet-side { display: none; border-inline-end: 1px solid var(--wf-line); }

  @media (min-width: 52rem) {
    .vht-shell[data-toolbar="facet-side"] .vht-body {
      grid-template-columns: 220px minmax(0, 1fr);
    }
    .vht-shell[data-toolbar="facet-side"] .vht-facet-side { display: grid; }
  }
</style>`,
    react: `type ToolbarMode = "compact-bar" | "inline" | "facet-side";
type HeaderStyle = "single-row" | "with-tabs";

interface ViewHeaderToolbarProps {
  toolbar?: ToolbarMode;
  headerStyle?: HeaderStyle;
  bulkSelected?: number;
  title: React.ReactNode;
  actions?: React.ReactNode;
  tabs?: React.ReactNode;
  controls?: React.ReactNode;
  facets?: React.ReactNode;
  children: React.ReactNode;
}

export function ViewHeaderToolbar({
  toolbar = "compact-bar",
  headerStyle = "single-row",
  bulkSelected = 0,
  title,
  actions,
  tabs,
  controls,
  facets,
  children,
}: ViewHeaderToolbarProps) {
  const bulkActive = bulkSelected > 0;
  return (
    <section
      className="vht-shell"
      data-toolbar={toolbar}
      data-header-style={headerStyle}
      data-bulk-bar={bulkActive ? "on" : "off"}
    >
      <header className="vht-header">
        <div className="vht-header-top">
          <div className="vht-title-group">{title}</div>
          <div className="vht-actions">{actions}</div>
        </div>
        {headerStyle === "with-tabs" && tabs && <nav className="vht-tabs">{tabs}</nav>}
      </header>

      <div className="vht-toolbar-area">
        {bulkActive ? (
          <div className="vht-bulk-bar">{bulkSelected} SELECTED</div>
        ) : (
          <div className="vht-toolbar-row">{controls}</div>
        )}
      </div>

      <div className="vht-body">
        {toolbar === "facet-side" && facets && <aside className="vht-facet-side">{facets}</aside>}
        <div className="vht-viewport">{children}</div>
      </div>
    </section>
  );
}`,
    angular: `<section
  class="vht-shell"
  [attr.data-toolbar]="toolbar()"
  [attr.data-header-style]="headerStyle()"
  [attr.data-bulk-bar]="bulkSelected() > 0 ? 'on' : 'off'"
>
  <header class="vht-header">
    <div class="vht-header-top">
      <div class="vht-title-group"><ng-content select="[viewTitle]" /></div>
      <div class="vht-actions"><ng-content select="[viewActions]" /></div>
    </div>
    @if (headerStyle() === 'with-tabs') {
      <nav class="vht-tabs"><ng-content select="[viewTabs]" /></nav>
    }
  </header>

  <div class="vht-toolbar-area">
    @if (bulkSelected() > 0) {
      <div class="vht-bulk-bar"><ng-content select="[viewBulkBar]" /></div>
    } @else {
      <div class="vht-toolbar-row"><ng-content select="[viewToolbar]" /></div>
    }
  </div>

  <div class="vht-body">
    @if (toolbar() === 'facet-side') {
      <aside class="vht-facet-side"><ng-content select="[viewFacets]" /></aside>
    }
    <div class="vht-viewport"><ng-content /></div>
  </div>
</section>`,
  },
};
