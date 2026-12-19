import type { LayoutEntry } from "../model/types";

export const REGION_HEADER_LAYOUT: LayoutEntry = {
  slug: "region/header",
  previewHref: "/layouts/preview/region/header/",
  group: "region",
  label: "헤더",
  name: "헤더 (Header)",
  summary:
    "상단 HEADER 칸 안쪽을 좌·중·우 3분할, 검색 중심, 2단 바로 나누고 좁은 화면에서 드로어 또는 2줄 탭 막대로 압축하는 크롬 영역 구조입니다. 본문 스크롤을 내려 고정 방식 차이도 함께 확인합니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 슬롯 배치·모바일 압축·고정 방식을 조합하고 데스크톱 정렬과 모바일 압축, 스크롤 고정을 확인합니다.",
    },
  ],
  controls: [
    {
      id: "arrangement",
      label: "슬롯 배치",
      default: "three-slot",
      options: [
        { value: "three-slot", label: "좌·중·우 3분할" },
        { value: "search-center", label: "검색 중심" },
        { value: "two-tier", label: "2단 헤더" },
      ],
    },
    {
      id: "mobile",
      label: "모바일 압축",
      default: "drawer",
      options: [
        { value: "drawer", label: "드로어 압축" },
        { value: "two-row", label: "2줄 분할" },
      ],
    },
    {
      id: "sticky",
      label: "고정 방식",
      default: "sticky",
      options: [
        { value: "sticky", label: "상단 고정 · sticky" },
        { value: "static", label: "문서 흐름 · static" },
      ],
    },
  ],
  whenToUse: [
    "상단 전역 헤더 안에서 브랜드·탐색·검색·보조 동작 슬롯의 비율과 중앙 정렬 기준을 먼저 검증할 때",
    "좁은 화면에서 탐색 슬롯을 드로어로 감출지, 바로 접근할 수 있는 가로 스크롤 2줄 막대로 펼칠지 비교할 때",
    "문서·앱 특성에 따라 헤더를 상단에 고정할지 문서 흐름과 함께 밀어 올릴지 결정할 때",
  ],
  whenNotToUse: [
    "전역 헤더 없이 좌측 세로 사이드바가 최상단부터 최하단까지 화면을 지배해야 할 때(사이드바 영역 권장)",
    "본문 목록 위의 필터·정렬·일괄 선택 툴바를 설계할 때(페이지 상단 · 툴바 권장)",
  ],
  alternatives: [
    {
      name: "사이드바 (Sidebar)",
      reason: "탐색 항목이 많고 계층이 깊어 상단 가로 한 줄로 감당하기 어려울 때 씁니다.",
    },
    {
      name: "페이지 상단 · 툴바 (Header & Toolbar)",
      reason: "전역 탐색이 아니라 현재 본문 데이터의 검색·필터·정렬 바를 다룰 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "슬롯 트랙",
      desktop:
        "3분할은 양쪽 균등 트랙으로 중앙 탐색을 정중앙에 고정하고, 검색 중심은 중앙 검색 슬롯 폭을 제한하며, 2단은 상하 행으로 나눕니다.",
      mobile:
        "모든 배치를 한 줄 기본 슬롯과 선택된 압축 규칙(드로어 또는 2줄 분할)으로 단순화합니다.",
    },
    {
      area: "탐색 압축",
      desktop: "탐색 슬롯을 헤더 안에 그대로 노출합니다.",
      mobile:
        "드로어 압축은 메뉴 버튼으로 점선 오버레이를 열고, 2줄 분할은 하단 행을 가로 스크롤 가능한 동일 폭 탭 막대로 유지합니다.",
    },
    {
      area: "고정 방식",
      desktop:
        "상단 고정은 본문 스크롤 중에도 헤더를 뷰포트 위 끝에 붙들고, 문서 흐름은 함께 올라갑니다.",
      mobile: "좁은 화면에서도 같은 고정 방식을 적용해 세로 공간 점유와 접근성을 비교합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "중앙 탐색이 있는 3분할은 양쪽 열에 같은 가변 비율을 줍니다",
      detail:
        "좌·우 내용 길이가 달라도 중앙 슬롯이 화면 정중앙에서 흔들리지 않게 양쪽을 같은 비율 트랙으로 맞춥니다.",
    },
    {
      kind: "do",
      title: "2단 헤더는 위 행과 아래 행을 약한 구분선으로 가릅니다",
      detail:
        "유틸리티 행과 보조 탐색 행의 경계는 점선으로, 헤더와 본문의 경계는 실선으로 두어 위계를 분명히 합니다.",
    },
    {
      kind: "do",
      title: "맥락 본문은 약하게 눌러 헤더 슬롯에 시선을 고정합니다",
      detail:
        "배경 본문은 빗금과 흐린 점선 상자로 처리해 탐색·검색 슬롯 구조만 또렷하게 읽히게 합니다.",
    },
    {
      kind: "avoid",
      title: "좁은 화면에서 중앙 탐색과 검색 슬롯을 억지로 한 줄에 우겨 넣지 않습니다",
      detail: "드로어 오버레이나 2줄 가로 스크롤 행으로 빼내 줄 바꿈과 가로 넘침을 막습니다.",
    },
  ],
  code: {
    wc: `<header class="rh-header" data-arrangement="three-slot" data-mobile="drawer" data-sticky="sticky">
  <div class="rh-row-main">
    <div class="rh-slot-start">
      <button type="button" class="rh-drawer-btn" aria-expanded="false">[=]</button>
      <span>BRAND</span>
    </div>
    <nav class="rh-slot-center" aria-label="주 탐색">
      <span>NAV 01</span>
      <span>NAV 02</span>
      <span>NAV 03</span>
      <span>NAV 04</span>
    </nav>
    <div class="rh-slot-end">
      <span>ACT</span>
      <span>UTIL</span>
    </div>
  </div>
  <nav class="rh-row-sub" aria-label="보조 탐색">
    <span>SUB 01</span>
    <span>SUB 02</span>
    <span>SUB 03</span>
    <span>SUB 04</span>
  </nav>
</header>

<style>
  .rh-header {
    position: relative;
    border-bottom: 1px solid var(--wf-line);
    background: var(--wf-bg);
  }

  .rh-header[data-sticky="sticky"] {
    position: sticky;
    top: 0;
    z-index: 20;
  }

  .rh-row-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 56px;
    padding-inline: 0.75rem;
    gap: 0.75rem;
  }

  .rh-slot-center { display: none; }
  .rh-row-sub { display: none; }

  .rh-header[data-mobile="two-row"] .rh-drawer-btn { display: none; }
  .rh-header[data-mobile="two-row"] .rh-row-sub {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(88px, 1fr);
    min-height: 40px;
    border-top: 1px dashed var(--wf-line);
    overflow-x: auto;
  }

  @media (min-width: 52rem) {
    .rh-drawer-btn { display: none; }

    .rh-header[data-arrangement="three-slot"] .rh-row-main {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    }

    .rh-header[data-arrangement="three-slot"] .rh-slot-center {
      display: flex;
      gap: 0.5rem;
    }

    .rh-header[data-arrangement="search-center"] .rh-row-main {
      display: grid;
      grid-template-columns: auto minmax(220px, 480px) auto;
      justify-content: space-between;
    }

    .rh-header[data-arrangement="two-tier"] .rh-row-main {
      min-height: 52px;
    }

    .rh-header[data-arrangement="two-tier"] .rh-row-sub {
      display: flex;
      align-items: center;
      min-height: 40px;
      border-top: 1px dashed var(--wf-line);
    }
  }
</style>`,
    react: `type HeaderArrangement = "three-slot" | "search-center" | "two-tier";
type MobileStrategy = "drawer" | "two-row";
type StickyMode = "sticky" | "static";

interface RegionHeaderProps {
  arrangement?: HeaderArrangement;
  mobile?: MobileStrategy;
  sticky?: StickyMode;
  start: React.ReactNode;
  center?: React.ReactNode;
  end: React.ReactNode;
  subNav?: React.ReactNode;
}

export function RegionHeader({
  arrangement = "three-slot",
  mobile = "drawer",
  sticky = "sticky",
  start,
  center,
  end,
  subNav,
}: RegionHeaderProps) {
  return (
    <header
      className="rh-header"
      data-arrangement={arrangement}
      data-mobile={mobile}
      data-sticky={sticky}
    >
      <div className="rh-row-main">
        <div className="rh-slot-start">{start}</div>
        {center && <div className="rh-slot-center">{center}</div>}
        <div className="rh-slot-end">{end}</div>
      </div>
      {subNav && <nav className="rh-row-sub">{subNav}</nav>}
    </header>
  );
}`,
    angular: `<header
  class="rh-header"
  [attr.data-arrangement]="arrangement()"
  [attr.data-mobile]="mobile()"
  [attr.data-sticky]="sticky()"
>
  <div class="rh-row-main">
    <div class="rh-slot-start"><ng-content select="[headerStart]" /></div>
    <div class="rh-slot-center"><ng-content select="[headerCenter]" /></div>
    <div class="rh-slot-end"><ng-content select="[headerEnd]" /></div>
  </div>
  @if (arrangement() === 'two-tier' || mobile() === 'two-row') {
    <nav class="rh-row-sub" aria-label="보조 탐색">
      <ng-content select="[headerSubNav]" />
    </nav>
  }
</header>`,
  },
};
