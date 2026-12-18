import type { PatternEntry } from "../model/types";

export const INDEX_LIST_PATTERN: PatternEntry = {
  slug: "pages/index-list",
  previewHref: "/patterns/preview/pages/index-list/",
  group: "pages",
  label: "리소스 목록 페이지",
  name: "리소스 목록 페이지(Resource Index Page)",
  summary:
    "업무용 앱 셸 안에 헤더·툴바·표 또는 카드 격자와 빈 상태를 조합해 항목을 탐색·비교·생성하는 완성 페이지 평면도입니다.",
  scenes: [
    {
      id: "table",
      label: "표 보기",
      summary:
        "여러 속성을 한눈에 비교하는 표준 목록입니다. 검색·상태 필터·체크박스 일괄 선택·새 프로젝트 모달이 실제로 동작합니다.",
    },
    {
      id: "cards",
      label: "카드 격자",
      summary:
        "요약 설명과 진행률을 함께 읽는 카드 격자 보기입니다. 화면 폭에 맞춰 열 수가 자동으로 조절됩니다.",
    },
    {
      id: "empty",
      label: "초기 빈 상태",
      summary:
        "아직 생성된 항목이 없을 때 빈 표 대신 일러스트와 다음 행동 버튼을 함께 안내하는 첫 진입 화면입니다.",
    },
  ],
  whenToUse: [
    "프로젝트·문서·사용자·일정처럼 같은 성격의 항목을 검색·필터·비교·생성하는 관리 화면",
    "초기 빈 상태부터 수백 건의 목록, 일괄 작업까지 하나의 일관된 골격으로 다룰 때",
  ],
  whenNotToUse: [
    "목록을 떠나지 않고 옆에서 바로 상세 내용을 계속 훑어야 하는 메일·이슈 화면(마스터-디테일이 적합)",
    "지표 요약과 차트가 주인공인 현황 화면(대시보드 평면도가 적합)",
  ],
  alternatives: [
    {
      name: "업무용 앱 셸",
      reason: "목록 외에 상세·설정·대시보드까지 감싸는 바깥 1차 분할 규칙만 필요할 때 참고합니다.",
    },
    {
      name: "페이지 헤더 · 툴바",
      reason: "목록 본문 대신 헤더와 툴바의 밀도·탭·선택 전환 변형만 고를 때 참고합니다.",
    },
  ],
  responsiveRules: [
    {
      area: "표 본문",
      desktop: "정렬 가능한 표로 여러 열의 속성을 한눈에 비교",
      mobile: "가로 스크롤 표를 강요하지 않고 핵심 정보만 추린 세로 카드 목록으로 전환",
    },
    {
      area: "카드 격자",
      desktop: "본문 폭에 맞춰 열 수를 늘려 카드를 균등하게 배치",
      mobile: "단일 열로 쌓아 터치 영역과 가독성을 확보",
    },
    {
      area: "항목 생성 흐름",
      desktop: "짧은 생성 폼은 모달 다이얼로그, 긴 폼은 전용 페이지로 이동",
      mobile: "짧은 필터·생성은 바텀 시트나 전체 폭 모달로 전환",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "표는 카드 안에 또 감싸지 않습니다",
      detail: "표 자체가 테두리와 머리 줄을 가지므로 패딩 있는 카드 안에 이중으로 가두지 않습니다.",
    },
    {
      kind: "do",
      title: "행이 비어 있을 때는 머리 줄만 남기지 않습니다",
      detail: "빈 표 대신 빈 상태 컴포넌트로 이유와 다음 행동을 바로 제시합니다.",
    },
    {
      kind: "do",
      title: "목록 화면은 넓은 최대 폭을 씁니다",
      detail:
        "설정·글 읽기 화면과 달리 표와 카드 격자는 여백을 과도하게 좁히지 않고 열 비교 폭을 확보합니다.",
    },
    {
      kind: "avoid",
      title: "표 한 행에 강조 버튼을 여러 개 두지 않습니다",
      detail: "행 끝 동작은 플레인 아이콘이나 더보기 메뉴로 눌러 데이터 자체를 가리지 않습니다.",
    },
  ],
  components: [
    "sidebar-navigation",
    "drawer",
    "button",
    "text-field",
    "select",
    "segmented-control",
    "table",
    "card",
    "badge",
    "avatar",
    "progress-bar",
    "empty-state",
    "modal-dialog",
    "bottom-sheet",
    "toast",
  ],
  code: {
    wc: `<div class="app-shell">
  <aside class="app-sidebar"><!-- 사이드바 --></aside>
  <main class="app-main">
    <header class="page-header">
      <div>
        <h1>프로젝트</h1>
        <p>진행 상태와 담당자를 한눈에 비교합니다.</p>
      </div>
      <button type="button" class="hkui-button" data-color="brand" data-variant="accent" data-size="s">
        새 프로젝트
      </button>
    </header>

    <div class="page-toolbar">
      <input class="hkui-text-field" data-size="s" type="search" placeholder="이름 검색" aria-label="이름 검색" />
      <select class="hkui-select" data-size="s" aria-label="상태 필터">
        <option value="">상태: 전체</option>
      </select>
    </div>

    <div class="hkui-table-scroll">
      <table class="hkui-table" data-size="s" data-striped>
        <thead>
          <tr><th>이름</th><th>상태</th><th>담당</th><th>갱신</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>디자인 시스템 정비</strong></td>
            <td><span class="hkui-badge" data-color="success" data-size="s">진행 중</span></td>
            <td>김민수</td>
            <td>오늘</td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</div>`,
    react: `import { Badge, Button, EmptyState, Select, Table, TextField } from "@haekii-studio/ui-react";

export function ProjectsIndexPage({ items }: { items: ProjectRow[] }) {
  return (
    <section className="index-page">
      <header className="page-header">
        <div>
          <h1>프로젝트</h1>
          <p>진행 상태와 담당자를 한눈에 비교합니다.</p>
        </div>
        <Button color="brand" variant="accent" size="s">새 프로젝트</Button>
      </header>

      <div className="page-toolbar">
        <TextField size="s" type="search" placeholder="이름 검색" aria-label="이름 검색" />
        <Select size="s" aria-label="상태 필터">
          <option value="">상태: 전체</option>
        </Select>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="아직 프로젝트가 없습니다"
          description="첫 프로젝트를 만들어 팀 일정과 문서를 함께 관리해 보세요."
          actions={<Button color="brand" variant="accent" size="s">첫 프로젝트 만들기</Button>}
        />
      ) : (
        <Table size="s" striped>
          <thead>
            <tr><th>이름</th><th>상태</th><th>담당</th><th>갱신</th></tr>
          </thead>
          <tbody>
            {items.map((row) => (
              <tr key={row.id}>
                <td><strong>{row.name}</strong></td>
                <td><Badge color={row.tone} size="s">{row.status}</Badge></td>
                <td>{row.owner}</td>
                <td>{row.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </section>
  );
}`,
    angular: `<section class="index-page">
  <header class="page-header">
    <div>
      <h1>프로젝트</h1>
      <p>진행 상태와 담당자를 한눈에 비교합니다.</p>
    </div>
    <button hkuiButton color="brand" variant="accent" size="s">새 프로젝트</button>
  </header>

  <div class="page-toolbar">
    <input hkuiTextField size="s" type="search" placeholder="이름 검색" aria-label="이름 검색" />
    <select hkuiSelect size="s" aria-label="상태 필터">
      <option value="">상태: 전체</option>
    </select>
  </div>

  <div class="hkui-table-scroll">
    <table hkuiTable size="s" [striped]="true">
      <thead>
        <tr><th>이름</th><th>상태</th><th>담당</th><th>갱신</th></tr>
      </thead>
      <tbody>
        @for (row of items(); track row.id) {
          <tr>
            <td><strong>{{ row.name }}</strong></td>
            <td><span hkuiBadge [color]="row.tone" size="s">{{ row.status }}</span></td>
            <td>{{ row.owner }}</td>
            <td>{{ row.updatedAt }}</td>
          </tr>
        }
      </tbody>
    </table>
  </div>
</section>`,
  },
};
