import type { LayoutEntry } from "../model/types";

export const VIEW_LIST_LAYOUT: LayoutEntry = {
  slug: "view/list",
  previewHref: "/layouts/preview/view/list/",
  group: "view",
  label: "목록 뷰",
  name: "목록 뷰 (List View)",
  summary:
    "여러 항목을 비교·스캔·탐색하는 본문 뼈대입니다. 전체 폭 테이블, 중앙 정렬 리스트, 균일 그리드, 마손리 다단과 밀도·모바일 전환을 순수 선으로 확인합니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 목록 형태와 행·간격 밀도를 바꾸고, 데스크톱·모바일 스크롤 안전성을 확인합니다.",
    },
  ],
  controls: [
    {
      id: "pattern",
      label: "목록 형태",
      default: "table-full",
      options: [
        { value: "table-full", label: "전체 폭 테이블" },
        { value: "list-centered", label: "중앙 정렬 리스트" },
        { value: "grid-cards", label: "균일 그리드" },
        { value: "masonry", label: "마손리 다단" },
      ],
    },
    {
      id: "density",
      label: "행 · 간격 밀도",
      default: "comfortable",
      options: [
        { value: "comfortable", label: "보통" },
        { value: "compact", label: "고밀도" },
      ],
    },
  ],
  whenToUse: [
    "동일 속성을 세로로 빠르게 비교·편집해야 하는 데이터 화면(전체 폭 테이블)",
    "긴 제목과 상태를 편안한 시선 폭으로 훑어보는 읽기 중심 목록(중앙 정렬 리스트)",
    "미리보기 비율이 일정한 자산 탐색(균일 그리드)과 높이가 제각각인 수집형 탐색(마손리 다단)",
  ],
  whenNotToUse: [
    "목록을 유지한 채 선택 항목의 상세를 자주 열어 왕복하는 화면(목록-상세 권장)",
    "단일 객체의 전체 속성과 본문을 깊게 읽어야 하는 화면(상세 · 문서 · 설정 권장)",
  ],
  alternatives: [
    {
      name: "목록-상세 (List-Detail)",
      reason: "항목을 누를 때마다 화면을 넘기지 않고 오른쪽 분할이나 드로어로 상세를 볼 때 씁니다.",
    },
    {
      name: "페이지 상단 · 툴바 (Header & Toolbar)",
      reason: "목록 뷰 상단의 필터·정렬·패싯·일괄 선택 공간 예산을 정할 때 먼저 조합합니다.",
    },
  ],
  responsiveRules: [
    {
      area: "전체 폭 테이블",
      desktop: "뷰포트 100% 폭을 쓰고 헤더 행을 상단에 고정해 세로 비교를 유지합니다.",
      mobile: "최소 폭(720px)을 유지한 채 가로 스크롤 컨테이너로 감싸 화면 넘침을 막습니다.",
    },
    {
      area: "중앙 정렬 리스트",
      desktop: "최대 760px 열을 가운데 두고 양옆에 점선 여백 가이드를 표시합니다.",
      mobile: "여백 가이드를 접고 100% 전체 폭 단일 행으로 확장합니다.",
    },
    {
      area: "균일 그리드 · 마손리",
      desktop:
        "균일 그리드는 minmax(220px, 1fr) 자동 채우기, 마손리는 3단 220px 다단으로 배치합니다.",
      mobile: "두 형태 모두 1열로 접어 세로 스크롤 흐름으로 단순화합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "행 밀도와 간격을 한 변수로 묶어 리듬을 지킵니다",
      detail: "보통(52px / 16px)과 고밀도(36px / 8px)의 행 높이와 카드 간격을 동시에 조절합니다.",
    },
    {
      kind: "do",
      title: "넓은 테이블은 반드시 가로 스크롤 경계 안에 둡니다",
      detail:
        "열 폭을 억지로 찌그러뜨리지 않고 최소 폭을 보장해 가독성과 뷰포트 폭을 동시에 지킵니다.",
    },
    {
      kind: "do",
      title: "마손리 카드에는 break-inside: avoid를 지정합니다",
      detail: "가변 높이 블록이 다단 경계에서 반으로 잘리지 않게 막습니다.",
    },
    {
      kind: "avoid",
      title: "스캔용 리스트를 과도하게 넓은 모니터 끝까지 늘리지 않습니다",
      detail: "제목과 오른쪽 메타 거리가 멀어지면 한 줄 시선 추적이 끊깁니다.",
    },
  ],
  code: {
    wc: `<section class="vl-shell" data-pattern="table-full" data-density="comfortable">
  <!-- table-full -->
  <div class="vl-table-scroll">
    <table class="vl-table">
      <thead>
        <tr>
          <th>COL 01 · ID</th>
          <th>COL 02 · TITLE</th>
          <th>COL 03 · OWNER</th>
          <th>COL 04 · STATUS</th>
          <th>COL 05 · UPDATED</th>
          <th>COL 06 · ACTION</th>
        </tr>
      </thead>
      <tbody><!-- 10 rows --></tbody>
    </table>
  </div>

  <!-- list-centered -->
  <div class="vl-centered-wrap">
    <div class="vl-list"><!-- max-width: 760px --></div>
  </div>

  <!-- grid-cards -->
  <div class="vl-grid"><!-- repeat(auto-fill, minmax(220px, 1fr)) --></div>

  <!-- masonry -->
  <div class="vl-masonry"><!-- columns: 3 220px --></div>
</section>

<style>
  .vl-shell {
    --vl-row-h: 52px;
    --vl-gap: 16px;
  }
  .vl-shell[data-density="compact"] {
    --vl-row-h: 36px;
    --vl-gap: 8px;
  }

  .vl-table-scroll { overflow: auto; }
  .vl-table { width: 100%; min-width: 720px; border-collapse: separate; border-spacing: 0; }
  .vl-table thead th { position: sticky; top: 0; border-bottom: 1px solid var(--wf-line-strong); }
  .vl-table tbody td { height: var(--vl-row-h); border-bottom: 1px solid var(--wf-line-subtle); }

  .vl-centered-wrap { display: grid; grid-template-columns: minmax(0, 1fr); }
  .vl-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--vl-gap); }
  .vl-masonry { columns: 1; column-gap: var(--vl-gap); }
  .vl-masonry > * { break-inside: avoid; margin-bottom: var(--vl-gap); }

  @media (min-width: 52rem) {
    .vl-centered-wrap {
      grid-template-columns: minmax(0, 1fr) minmax(0, 760px) minmax(0, 1fr);
    }
    .vl-grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
    .vl-masonry { columns: 3 220px; }
  }
</style>`,
    react: `type ListPattern = "table-full" | "list-centered" | "grid-cards" | "masonry";
type ListDensity = "comfortable" | "compact";

interface ViewListProps {
  pattern?: ListPattern;
  density?: ListDensity;
  children: React.ReactNode;
}

export function ViewList({
  pattern = "table-full",
  density = "comfortable",
  children,
}: ViewListProps) {
  return (
    <section className="vl-shell" data-pattern={pattern} data-density={density}>
      {pattern === "table-full" && <div className="vl-table-scroll">{children}</div>}
      {pattern === "list-centered" && (
        <div className="vl-centered-wrap">
          <div className="vl-gutter" aria-hidden="true" />
          <div className="vl-list">{children}</div>
          <div className="vl-gutter" aria-hidden="true" />
        </div>
      )}
      {pattern === "grid-cards" && <div className="vl-grid">{children}</div>}
      {pattern === "masonry" && <div className="vl-masonry">{children}</div>}
    </section>
  );
}`,
    angular: `<section class="vl-shell" [attr.data-pattern]="pattern()" [attr.data-density]="density()">
  @switch (pattern()) {
    @case ('table-full') {
      <div class="vl-table-scroll"><ng-content /></div>
    }
    @case ('list-centered') {
      <div class="vl-centered-wrap">
        <div class="vl-gutter" aria-hidden="true"></div>
        <div class="vl-list"><ng-content /></div>
        <div class="vl-gutter" aria-hidden="true"></div>
      </div>
    }
    @case ('grid-cards') {
      <div class="vl-grid"><ng-content /></div>
    }
    @case ('masonry') {
      <div class="vl-masonry"><ng-content /></div>
    }
  }
</section>`,
  },
};
