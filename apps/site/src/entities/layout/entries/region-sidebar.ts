import type { LayoutEntry } from "../model/types";

export const REGION_SIDEBAR_LAYOUT: LayoutEntry = {
  slug: "region/sidebar",
  previewHref: "/layouts/preview/region/sidebar/",
  group: "region",
  label: "사이드바",
  name: "사이드바 (Sidebar)",
  summary:
    "좌측 SIDEBAR 칸 안쪽을 상단 스위처·중앙 독립 스크롤·하단 고정 유틸 3구획과 접힌 레일(64px)로 나누고, 그룹·평면 목록 구조와 모바일 드로어까지 같은 해부 구조로 검증합니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 폭 상태·내부 구획·목록 구조를 조합하고 헤더의 접기 버튼과 중앙 독립 스크롤, 모바일 드로어를 확인합니다.",
    },
  ],
  controls: [
    {
      id: "state",
      label: "폭 상태",
      default: "expanded",
      options: [
        { value: "expanded", label: "펼침 · 248px" },
        { value: "rail", label: "접힌 레일 · 64px" },
      ],
    },
    {
      id: "sections",
      label: "내부 구획",
      default: "three-zone",
      options: [
        { value: "three-zone", label: "3구획 · 상·중·하" },
        { value: "two-zone", label: "2구획 · 상·중" },
      ],
    },
    {
      id: "density",
      label: "목록 구조",
      default: "grouped",
      options: [
        { value: "grouped", label: "그룹 구분" },
        { value: "flat", label: "단일 평면" },
      ],
    },
  ],
  whenToUse: [
    "워크스페이스 전환기·긴 탐색 목록·하단 프로필/유틸이 한 세로 칸 안에서 서로 스크롤을 방해하지 않게 배치할 때",
    "펼침 폭과 좁은 레일 폭 사이를 오가면서도 넘침 없이 같은 탐색 구조를 유지해야 할 때",
    "데스크톱 고정 사이드바의 내부 구획과 모바일 좌측 드로어의 내부 구획을 완전히 일치시키고 싶을 때",
  ],
  whenNotToUse: [
    "탐색 항목이 적어 상단 헤더 한 줄로 끝나는 서비스(헤더 영역 권장)",
    "본문 옆에서 문서 목차나 선택 항목 속성을 편집할 때(보조 패널 영역 권장)",
  ],
  alternatives: [
    {
      name: "헤더 (Header)",
      reason: "항목 수가 적고 가로 공간을 최대한 본문에 양보해야 할 때 씁니다.",
    },
    {
      name: "보조 패널 (Aside)",
      reason: "전역 이동이 아니라 현재 화면의 목차·속성·활동 로그를 다룰 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "폭 상태",
      desktop:
        "펼침(248px)에서는 라벨·그룹 제목·스위처를 모두 보이고, 접힌 레일(64px)에서는 축약 슬롯과 중앙 정렬 번호로 압축합니다.",
      mobile:
        "고정 사이드바 트랙을 숨기고 모바일 상단 바의 메뉴 버튼으로 좌측 점선 드로어를 엽니다.",
    },
    {
      area: "내부 구획",
      desktop:
        "3구획은 상단과 하단을 고정하고 중앙만 독립 스크롤하며, 2구획은 하단 영역을 빼고 중앙 목록을 바닥까지 잇습니다.",
      mobile: "오버레이 드로어 안에서도 같은 상·중·하 구획과 스크롤 규칙을 그대로 유지합니다.",
    },
    {
      area: "목록 구조",
      desktop:
        "그룹 구분은 그룹 제목과 점선 구분선을 두고, 단일 평면은 구분 없이 이어진 목록으로 둡니다.",
      mobile: "드로어 안에서도 선택한 그룹 구분 또는 단일 평면 구조를 동일하게 반영합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "중앙 스크롤 구획에 최소 높이 0을 반드시 지정합니다",
      detail:
        "가변 행 안의 목록이 넘칠 때 바깥 사이드바와 하단 유틸까지 밀어내지 않고 중앙만 스크롤되게 합니다.",
    },
    {
      kind: "do",
      title: "접힌 레일 폭에서는 그룹 제목을 구분선으로 압축합니다",
      detail:
        "64px 폭에서 긴 대문자 제목을 그대로 두면 줄 바꿈과 가로 넘침이 생기므로 축약 기호나 선만 남깁니다.",
    },
    {
      kind: "do",
      title: "하단 고정 영역은 실선으로 중앙 목록과 경계를 나눕니다",
      detail: "스크롤되는 항목과 항상 고정되는 유틸 슬롯이 시각적으로 섞이지 않게 합니다.",
    },
    {
      kind: "avoid",
      title: "모바일 드로어에서 데스크톱 레일 폭을 그대로 따라 하지 않습니다",
      detail: "드로어는 이미 본문 위에 뜬 임시 층이므로 읽기 쉬운 펼침 폭과 라벨을 유지합니다.",
    },
  ],
  code: {
    wc: `<aside class="rs-sidebar" data-state="expanded" data-sections="three-zone" data-density="grouped">
  <div class="rs-top">
    <div class="rs-switcher">WORKSPACE / SWITCHER</div>
    <button type="button" class="rs-toggle" aria-pressed="false">[&lt;]</button>
  </div>
  <nav class="rs-middle" aria-label="주 탐색">
    <section class="rs-group">
      <h2 class="rs-group-title">GROUP A</h2>
      <div class="rs-item">ITEM 01</div>
    </section>
  </nav>
  <div class="rs-bottom">
    <span>UTILITY</span>
    <span>PROFILE</span>
  </div>
</aside>

<style>
  .rs-shell {
    --rs-sidebar-w: 248px;
    display: grid;
    grid-template-columns: var(--rs-sidebar-w) minmax(0, 1fr);
    height: 100dvh;
    overflow: hidden;
  }

  .rs-shell[data-state="rail"] {
    --rs-sidebar-w: 64px;
  }

  .rs-sidebar {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
    min-height: 0;
    border-inline-end: 1px solid var(--wf-line);
    overflow: hidden;
  }

  .rs-sidebar[data-sections="two-zone"] {
    grid-template-rows: auto minmax(0, 1fr);
  }

  .rs-sidebar[data-sections="two-zone"] .rs-bottom {
    display: none;
  }

  .rs-top {
    border-bottom: 1px solid var(--wf-line);
  }

  .rs-middle {
    min-height: 0;
    overflow-y: auto;
  }

  .rs-bottom {
    border-top: 1px solid var(--wf-line);
  }

  .rs-group + .rs-group {
    border-top: 1px dashed var(--wf-line);
  }
</style>`,
    react: `type SidebarState = "expanded" | "rail";
type SidebarSections = "three-zone" | "two-zone";
type SidebarDensity = "grouped" | "flat";

interface RegionSidebarProps {
  state?: SidebarState;
  sections?: SidebarSections;
  density?: SidebarDensity;
  topSlot: React.ReactNode;
  navSlot: React.ReactNode;
  bottomSlot?: React.ReactNode;
}

export function RegionSidebar({
  state = "expanded",
  sections = "three-zone",
  density = "grouped",
  topSlot,
  navSlot,
  bottomSlot,
}: RegionSidebarProps) {
  return (
    <aside
      className="rs-sidebar"
      data-state={state}
      data-sections={sections}
      data-density={density}
    >
      <div className="rs-top">{topSlot}</div>
      <nav className="rs-middle" aria-label="주 탐색">
        {navSlot}
      </nav>
      {sections === "three-zone" && <div className="rs-bottom">{bottomSlot}</div>}
    </aside>
  );
}`,
    angular: `<aside
  class="rs-sidebar"
  [attr.data-state]="state()"
  [attr.data-sections]="sections()"
  [attr.data-density]="density()"
>
  <div class="rs-top"><ng-content select="[sidebarTop]" /></div>
  <nav class="rs-middle" aria-label="주 탐색">
    <ng-content select="[sidebarNav]" />
  </nav>
  @if (sections() === 'three-zone') {
    <div class="rs-bottom"><ng-content select="[sidebarBottom]" /></div>
  }
</aside>`,
  },
};
