import type { LayoutEntry } from "../model/types";

export const REGION_ASIDE_LAYOUT: LayoutEntry = {
  slug: "region/aside",
  previewHref: "/layouts/preview/region/aside/",
  group: "region",
  label: "보조 패널",
  name: "보조 패널 (Aside)",
  summary:
    "우측 ASIDE 칸을 좁은 목차 레일(224px), 리사이즈 가능한 작업 인스펙터, 상하 2분할 패널로 구성하고 열기·닫기와 모바일 우측 드로어 전환을 순수 선으로 확인합니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 역할·열림 상태를 바꾸고 목차 클릭, 인스펙터 리사이즈·탭 전환, 상하 독립 스크롤, 모바일 우측 드로어를 확인합니다.",
    },
  ],
  controls: [
    {
      id: "role",
      label: "역할 · 구성",
      default: "toc-rail",
      options: [
        { value: "toc-rail", label: "목차 레일 · 224px" },
        { value: "inspector", label: "작업 인스펙터 · 리사이즈" },
        { value: "dual-stack", label: "상하 2분할 · 320px" },
      ],
    },
    {
      id: "open",
      label: "열림 상태",
      default: "open",
      options: [
        { value: "open", label: "열림" },
        { value: "closed", label: "닫힘 · 본문 확장" },
      ],
    },
  ],
  whenToUse: [
    "긴 문서 옆에서 현재 위치와 섹션 이동을 돕는 좁은 고정 목차 레일이 필요할 때",
    "선택한 항목의 속성과 변경 이력을 탭으로 전환하며 폭을 조절해 보는 작업 패널이 필요할 때",
    "속성 편집과 활동 로그를 위아래 두 독립 스크롤 창으로 동시에 띄워야 할 때",
  ],
  whenNotToUse: [
    "앱 전체의 1차 탐색 메뉴를 배치할 때(사이드바 영역 권장)",
    "항목 선택과 상세 편집이 본문 안에서 동등한 비중으로 맞붙어야 할 때(목록-상세 뷰 권장)",
  ],
  alternatives: [
    {
      name: "사이드바 (Sidebar)",
      reason: "화면 최상위 영역 전환이나 전역 워크스페이스 이동이 목적일 때 씁니다.",
    },
    {
      name: "목록-상세 (List-Detail)",
      reason: "보조 도구가 아니라 본문 자체가 목록과 상세의 2단 구조일 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "역할별 폭",
      desktop:
        "목차 레일은 224px 고정 sticky 열, 작업 인스펙터는 240px~520px 드래그 리사이즈 열, 상하 2분할은 320px 고정 열로 엽니다.",
      mobile: "우측 트랙을 숨기고 본문 상단 바의 버튼으로 우측 점선 오버레이 드로어를 엽니다.",
    },
    {
      area: "열림 상태",
      desktop: "닫히면 우측 트랙이 사라지고 본문 영역이 가로 전체 폭으로 확장됩니다.",
      mobile: "모바일 드로어는 필요할 때만 열어 본문 위에 겹치고, 닫히면 본문을 그대로 유지합니다.",
    },
    {
      area: "내부 스크롤",
      desktop:
        "목차 레일은 본문 스크롤에 맞춰 상단 고정하고, 인스펙터는 본문 영역만, 상하 2분할은 위·아래 창이 각각 스크롤됩니다.",
      mobile:
        "우측 드로어 안에서도 현재 선택된 역할의 내부 구획과 스크롤 규칙을 동일하게 유지합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "목차 레일의 활성 표시 막대는 왼쪽 가이드선 위에 겹칩니다",
      detail:
        "흐린 세로 가이드선과 진한 활성 막대를 같은 축에 두어 현재 섹션이 즉시 구분되게 합니다.",
    },
    {
      kind: "do",
      title: "리사이즈 인스펙터는 키보드 조절과 최소·최대 범위를 함께 제공합니다",
      detail: "좌측 경계 핸들에 포인터 드래그와 방향키 이동, 현재 폭 안내 속성을 같이 연결합니다.",
    },
    {
      kind: "do",
      title: "상하 2분할 패널은 두 영역을 같은 비율과 실선 경계로 가릅니다",
      detail: "각 영역에 최소 높이 0을 주어 긴 로그가 위쪽 속성 영역을 밀어내지 않게 합니다.",
    },
    {
      kind: "avoid",
      title: "닫힘 상태에서 빈 세로 구분선이나 리사이즈 핸들을 남기지 않습니다",
      detail: "트랙을 접을 때 경계선과 핸들을 함께 감춰 본문이 깔끔하게 전체 폭을 쓰게 합니다.",
    },
  ],
  code: {
    wc: `<div class="ra-shell" data-role="inspector" data-open="open">
  <main class="ra-main">
    <div class="ra-main-bar">
      <span>MAIN</span>
      <button type="button" data-ra-toggle aria-pressed="true">[|] ASIDE</button>
    </div>
    <!-- 본문 -->
  </main>

  <aside class="ra-aside" aria-label="보조 패널">
    <div
      class="wf-resizer"
      role="separator"
      aria-orientation="vertical"
      aria-valuemin="240"
      aria-valuemax="520"
      aria-valuenow="340"
      tabindex="0"
    ></div>
    <header class="ra-head">INSPECTOR</header>
    <div class="ra-tabs" role="tablist">
      <button type="button" role="tab" aria-selected="true">PROPS</button>
      <button type="button" role="tab" aria-selected="false">HISTORY</button>
    </div>
    <div class="ra-body"><!-- 독립 스크롤 본문 --></div>
    <footer class="ra-foot"><!-- 고정 액션 슬롯 --></footer>
  </aside>
</div>

<style>
  .ra-shell {
    --ra-w: 224px;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-height: 100dvh;
  }

  .ra-shell[data-role="inspector"] { --ra-w: 340px; height: 100dvh; overflow: hidden; }
  .ra-shell[data-role="dual-stack"] { --ra-w: 320px; height: 100dvh; overflow: hidden; }

  @media (min-width: 52rem) {
    .ra-shell[data-open="open"] {
      grid-template-columns: minmax(0, 1fr) var(--ra-w);
    }

    .ra-aside {
      position: relative;
      display: grid;
      min-width: 0;
      min-height: 0;
      border-inline-start: 1px solid var(--wf-line);
    }

    .ra-shell[data-open="closed"] .ra-aside {
      display: none;
    }

    .ra-shell[data-role="toc-rail"] .ra-aside {
      position: sticky;
      top: 0;
      height: 100dvh;
      align-self: start;
    }

    .ra-shell[data-role="inspector"] .ra-aside {
      grid-template-rows: auto auto minmax(0, 1fr) auto;
      overflow: hidden;
    }

    .ra-shell[data-role="dual-stack"] .ra-aside {
      grid-template-rows: minmax(0, 1fr) minmax(0, 1fr);
      overflow: hidden;
    }
  }
</style>`,
    react: `type AsideRole = "toc-rail" | "inspector" | "dual-stack";

interface RegionAsideProps {
  role?: AsideRole;
  open?: boolean;
  onToggle?: () => void;
  asideSlot: React.ReactNode;
  children: React.ReactNode;
}

export function RegionAside({
  role = "toc-rail",
  open = true,
  onToggle,
  asideSlot,
  children,
}: RegionAsideProps) {
  return (
    <div className="ra-shell" data-role={role} data-open={open ? "open" : "closed"}>
      <main className="ra-main">
        <div className="ra-main-bar">
          <span>MAIN</span>
          <button type="button" onClick={onToggle} aria-pressed={open}>
            [|] ASIDE
          </button>
        </div>
        {children}
      </main>
      {open && <aside className="ra-aside">{asideSlot}</aside>}
    </div>
  );
}`,
    angular: `<div
  class="ra-shell"
  [attr.data-role]="role()"
  [attr.data-open]="open() ? 'open' : 'closed'"
>
  <main class="ra-main">
    <div class="ra-main-bar">
      <span>MAIN</span>
      <button type="button" [attr.aria-pressed]="open()" (click)="toggle.emit()">
        [|] ASIDE
      </button>
    </div>
    <ng-content />
  </main>
  @if (open()) {
    <aside class="ra-aside">
      <ng-content select="[shellAside]" />
    </aside>
  }
</div>`,
  },
};
