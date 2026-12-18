import type { IconName } from "@haekii-studio/ui/assets/icons";
import { iconSvg } from "@/shared/lib/icon-svg";
import type { PatternEntry } from "../model/types";

const ico = (name: IconName) => {
  const s = iconSvg(name);
  return `<svg aria-hidden="true" width="1em" height="1em" viewBox="${s.viewBox}">${s.body}</svg>`;
};

const MINI_SIDEBAR = `
  <div class="pl-sidebar pl-sidebar-narrow">
    <div class="pl-sidebar-brand">
      <span class="pl-brand-mark" aria-hidden="true">H</span>
      <span class="pl-brand-text">스튜디오</span>
    </div>
    <nav class="hkui-sidebar-navigation pl-sidebar-nav" aria-label="예시 메뉴">
      <div class="hkui-sidebar-navigation-body">
        <ul class="hkui-sidebar-navigation-list">
          <li><span class="hkui-sidebar-navigation-item"><span class="hkui-sidebar-navigation-icon">${ico("home")}</span><span class="hkui-sidebar-navigation-label">홈</span></span></li>
          <li><span class="hkui-sidebar-navigation-item" aria-current="page"><span class="hkui-sidebar-navigation-icon">${ico("folder")}</span><span class="hkui-sidebar-navigation-label">프로젝트</span></span></li>
          <li><span class="hkui-sidebar-navigation-item"><span class="hkui-sidebar-navigation-icon">${ico("document")}</span><span class="hkui-sidebar-navigation-label">문서</span></span></li>
          <li><span class="hkui-sidebar-navigation-item"><span class="hkui-sidebar-navigation-icon">${ico("calendar")}</span><span class="hkui-sidebar-navigation-label">일정</span></span></li>
        </ul>
      </div>
    </nav>
  </div>
`;

const PAGE_HEAD_AND_TOOLBAR = (mode: "table" | "card") => `
  <div class="pl-head-row" style="align-items: center;">
    <div class="pl-head-text">
      <h4 class="pl-title">프로젝트</h4>
      <p class="pl-desc">진행 상태와 담당자를 한눈에 비교합니다.</p>
    </div>
    <span class="hkui-button" data-color="brand" data-variant="accent" data-size="s">${ico("plus")} 새 프로젝트</span>
  </div>
  <div class="pl-toolbar">
    <div class="pl-group">
      <span class="pl-search-box"><span class="pl-search-ico">${ico("search")}</span><input class="hkui-text-field" data-size="s" placeholder="이름 검색" aria-label="이름 검색" readonly /></span>
      <select class="hkui-select" data-size="s" aria-label="상태"><option>상태: 전체</option></select>
    </div>
    <div class="hkui-segmented-control" data-size="xs" aria-label="보기 전환">
      <label><input type="radio" name="idx-view-${mode}" ${mode === "table" ? "checked" : ""} />표</label>
      <label><input type="radio" name="idx-view-${mode}" ${mode === "card" ? "checked" : ""} />카드</label>
    </div>
  </div>
`;

export const INDEX_LIST_PATTERN: PatternEntry = {
  slug: "pages/index-list",
  group: "pages",
  label: "리소스 목록 페이지",
  name: "리소스 목록 페이지(Resource Index Page)",
  summary:
    "업무용 앱 셸 안에 페이지 헤더, 검색·필터 툴바, 표 또는 카드 격자, 빈 상태를 하나로 묶은 완성 페이지 평면도입니다.",
  cardWireframe: `
    <div class="pw-thumb pw-flush" style="grid-template-columns: 26% 1fr;">
      <div class="pw-box pw-hatch-soft pw-br"></div>
      <div class="pw-region" style="padding: 5px; gap: 3px;">
        <div class="pw-row-between"><span class="pw-mini-bar" style="width: 38%;"></span><span class="pw-mini-cta"></span></div>
        <div class="pw-mini-bar" style="width: 66%;"></div>
        <div class="pw-box pw-focus-hatch" style="flex: 1;"></div>
      </div>
    </div>
  `,
  scenes: [
    {
      id: "table",
      label: "표 목록 (비교 중심)",
      summary:
        "상태·담당자·수정일처럼 정형 속성을 행과 열로 나란히 비교해야 하는 업무 목록의 표준 평면도입니다.",
      desktopCaption: "앱 셸 + 헤더 + 툴바 + 표",
      mobileCaption: "검색·필터 + 카드형 행 목록",
      wireframeDesktop: `
        <div class="pw-flush" style="grid-template-columns: 92px minmax(0, 1fr);">
          <div class="pw-box pw-hatch-soft pw-br"><span class="pw-sub">sidebar</span></div>
          <div class="pw-region" style="padding: 10px 12px; gap: 7px;">
            <div class="pw-box pw-plain pw-row-between" style="height: 36px; padding: 0 9px;">
              <span class="pw-lbl">PageHeader</span>
              <span class="pw-chip-cta">+ 새 프로젝트</span>
            </div>
            <div class="pw-box pw-plain pw-row-between" style="height: 28px; padding: 0 9px;">
              <div class="pw-row"><span class="pw-chip">검색</span><span class="pw-chip">상태 ▾</span></div>
              <span class="pw-chip">표 | 카드</span>
            </div>
            <div class="pw-box pw-focus-hatch" style="flex: 1;">
              <span class="pw-lbl">Table</span>
              <span class="pw-sub">열 정렬 · 상태 배지 · 행 끝 동작</span>
            </div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-region" style="width: 100%; padding: 7px; gap: 5px;">
          <div class="pw-box pw-plain pw-row-between" style="height: 30px; padding: 0 7px;">
            <span class="pw-lbl">☰ 프로젝트</span>
            <span class="pw-chip-cta">+</span>
          </div>
          <div class="pw-box pw-plain pw-row-between" style="height: 26px; padding: 0 7px;">
            <span class="pw-chip" style="flex: 1; text-align: left;">검색</span>
            <span class="pw-chip">필터</span>
          </div>
          <div class="pw-box pw-focus-hatch" style="height: 54px;"><span class="pw-lbl">항목 카드 1</span></div>
          <div class="pw-box pw-focus-hatch" style="height: 54px;"><span class="pw-lbl">항목 카드 2</span></div>
          <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-sub">…</span></div>
        </div>
      `,
      liveDesktop: `
        <div class="pl-shell-index">
          ${MINI_SIDEBAR}
          <div class="pl-page-col">
            ${PAGE_HEAD_AND_TOOLBAR("table")}
            <div class="hkui-table-scroll pl-table-wrap">
              <table class="hkui-table" data-size="s" data-striped>
                <thead>
                  <tr>
                    <th scope="col">이름</th>
                    <th scope="col">상태</th>
                    <th scope="col">담당</th>
                    <th scope="col">갱신</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>디자인 시스템 정비</strong></td>
                    <td><span class="hkui-badge" data-color="success" data-size="xs">진행 중</span></td>
                    <td>김민수</td>
                    <td>오늘</td>
                  </tr>
                  <tr>
                    <td><strong>분기 일정 포털</strong></td>
                    <td><span class="hkui-badge" data-color="warning" data-size="xs">검토 중</span></td>
                    <td>이서연</td>
                    <td>어제</td>
                  </tr>
                  <tr>
                    <td><strong>문서 검색 개선</strong></td>
                    <td><span class="hkui-badge" data-size="xs">대기</span></td>
                    <td>박지훈</td>
                    <td>3일 전</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `,
      liveMobile: `
        <div class="pl-mob-page">
          <div class="pl-mob-head">
            <div class="pl-group">
              <span class="hkui-button" data-variant="plain" data-size="xs" data-icon-only aria-hidden="true">${ico("menu")}</span>
              <strong class="pl-mob-title">프로젝트</strong>
            </div>
            <span class="hkui-button" data-color="brand" data-variant="accent" data-size="xs">${ico("plus")} 추가</span>
          </div>
          <div class="pl-group">
            <input class="hkui-text-field" data-size="s" placeholder="검색" aria-label="검색" style="flex: 1; min-width: 0;" readonly />
            <span class="hkui-button" data-variant="outlined" data-size="s">${ico("filter")}</span>
          </div>
          <div class="pl-mob-cards">
            <article class="hkui-card pl-mob-item" data-size="s">
              <div class="pl-mob-item-head"><strong>디자인 시스템 정비</strong><span class="hkui-badge" data-color="success" data-size="xs">진행 중</span></div>
              <span class="pl-mob-meta">김민수 · 오늘</span>
            </article>
            <article class="hkui-card pl-mob-item" data-size="s">
              <div class="pl-mob-item-head"><strong>분기 일정 포털</strong><span class="hkui-badge" data-color="warning" data-size="xs">검토 중</span></div>
              <span class="pl-mob-meta">이서연 · 어제</span>
            </article>
          </div>
        </div>
      `,
    },
    {
      id: "cards",
      label: "카드 격자 (탐색 중심)",
      summary:
        "요약 설명이나 시각 미리보기를 훑어 항목을 고르는 카탈로그·템플릿 목록에 쓰는 격자 변형입니다.",
      desktopCaption: "앱 셸 + 헤더 + 툴바 + 카드 격자",
      mobileCaption: "1열 카드 스택",
      wireframeDesktop: `
        <div class="pw-flush" style="grid-template-columns: 92px minmax(0, 1fr);">
          <div class="pw-box pw-hatch-soft pw-br"><span class="pw-sub">sidebar</span></div>
          <div class="pw-region" style="padding: 10px 12px; gap: 7px;">
            <div class="pw-box pw-plain pw-row-between" style="height: 36px; padding: 0 9px;">
              <span class="pw-lbl">PageHeader</span>
              <span class="pw-chip-cta">+ 추가</span>
            </div>
            <div class="pw-box pw-plain pw-row-between" style="height: 28px; padding: 0 9px;">
              <span class="pw-chip">검색 · 필터</span>
              <span class="pw-chip">표 | 카드</span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; flex: 1;">
              <div class="pw-box pw-focus-hatch"><span class="pw-lbl">Card 1</span></div>
              <div class="pw-box pw-focus-hatch"><span class="pw-lbl">Card 2</span></div>
              <div class="pw-box pw-focus-hatch"><span class="pw-lbl">Card 3</span></div>
            </div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-region" style="width: 100%; padding: 7px; gap: 5px;">
          <div class="pw-box pw-plain pw-row-between" style="height: 30px; padding: 0 7px;">
            <span class="pw-lbl">☰ 프로젝트</span>
            <span class="pw-chip-cta">+</span>
          </div>
          <div class="pw-box pw-focus-hatch" style="flex: 1;"><span class="pw-lbl">Card 1</span></div>
          <div class="pw-box pw-focus-hatch" style="flex: 1;"><span class="pw-lbl">Card 2</span></div>
        </div>
      `,
      liveDesktop: `
        <div class="pl-shell-index">
          ${MINI_SIDEBAR}
          <div class="pl-page-col">
            ${PAGE_HEAD_AND_TOOLBAR("card")}
            <div class="pl-card-grid">
              <article class="hkui-card pl-demo-card" data-size="s">
                <div class="pl-mob-item-head"><strong>디자인 시스템</strong><span class="hkui-badge" data-color="success" data-size="xs">진행 중</span></div>
                <p class="pl-card-desc">공통 토큰과 컴포넌트 문서를 정리합니다.</p>
                <span class="pl-mob-meta">김민수 · 오늘</span>
              </article>
              <article class="hkui-card pl-demo-card" data-size="s">
                <div class="pl-mob-item-head"><strong>일정 포털</strong><span class="hkui-badge" data-color="warning" data-size="xs">검토 중</span></div>
                <p class="pl-card-desc">팀 회의와 분기 마일스톤을 공유합니다.</p>
                <span class="pl-mob-meta">이서연 · 어제</span>
              </article>
              <article class="hkui-card pl-demo-card" data-size="s">
                <div class="pl-mob-item-head"><strong>문서 검색</strong><span class="hkui-badge" data-size="xs">대기</span></div>
                <p class="pl-card-desc">사내 가이드와 회의록 색인을 정비합니다.</p>
                <span class="pl-mob-meta">박지훈 · 3일 전</span>
              </article>
            </div>
          </div>
        </div>
      `,
      liveMobile: `
        <div class="pl-mob-page">
          <div class="pl-mob-head">
            <strong class="pl-mob-title">프로젝트</strong>
            <span class="hkui-button" data-color="brand" data-variant="accent" data-size="xs">${ico("plus")} 추가</span>
          </div>
          <div class="pl-mob-cards">
            <article class="hkui-card pl-demo-card" data-size="s">
              <div class="pl-mob-item-head"><strong>디자인 시스템</strong><span class="hkui-badge" data-color="success" data-size="xs">진행 중</span></div>
              <p class="pl-card-desc">공통 토큰과 컴포넌트 문서를 정리합니다.</p>
            </article>
            <article class="hkui-card pl-demo-card" data-size="s">
              <div class="pl-mob-item-head"><strong>일정 포털</strong><span class="hkui-badge" data-color="warning" data-size="xs">검토 중</span></div>
              <p class="pl-card-desc">팀 회의와 분기 마일스톤을 공유합니다.</p>
            </article>
          </div>
        </div>
      `,
    },
    {
      id: "empty",
      label: "빈 상태 (초기 · 결과 없음)",
      summary:
        "아직 항목이 없거나 필터 조건에 맞는 결과가 없을 때 표·격자 자리에 이유와 다음 행동을 바로 놓습니다.",
      desktopCaption: "헤더 유지 + 본문 빈 상태 안내",
      mobileCaption: "중앙 빈 상태 + 다음 행동",
      wireframeDesktop: `
        <div class="pw-flush" style="grid-template-columns: 92px minmax(0, 1fr);">
          <div class="pw-box pw-hatch-soft pw-br"><span class="pw-sub">sidebar</span></div>
          <div class="pw-region" style="padding: 10px 12px; gap: 7px;">
            <div class="pw-box pw-plain pw-row-between" style="height: 36px; padding: 0 9px;">
              <span class="pw-lbl">PageHeader</span>
              <span class="pw-chip-cta">+ 새 프로젝트</span>
            </div>
            <div class="pw-box pw-focus" style="flex: 1; gap: 5px;">
              <span class="pw-lbl">EmptyState</span>
              <span class="pw-sub">이유 설명 + 첫 항목 생성 또는 필터 초기화</span>
              <span class="pw-chip-cta">첫 프로젝트 만들기</span>
            </div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-region" style="width: 100%; padding: 7px; gap: 5px;">
          <div class="pw-box pw-plain pw-row-between" style="height: 30px; padding: 0 7px;">
            <span class="pw-lbl">☰ 프로젝트</span>
            <span class="pw-chip-cta">+</span>
          </div>
          <div class="pw-box pw-focus" style="flex: 1; gap: 5px;">
            <span class="pw-lbl">EmptyState</span>
            <span class="pw-chip-cta">새로 만들기</span>
          </div>
        </div>
      `,
      liveDesktop: `
        <div class="pl-shell-index">
          ${MINI_SIDEBAR}
          <div class="pl-page-col">
            <div class="pl-head-row" style="align-items: center;">
              <div class="pl-head-text">
                <h4 class="pl-title">프로젝트</h4>
                <p class="pl-desc">진행 상태와 담당자를 한눈에 비교합니다.</p>
              </div>
              <span class="hkui-button" data-color="brand" data-variant="accent" data-size="s">${ico("plus")} 새 프로젝트</span>
            </div>
            <div class="pl-empty-box">
              <div class="hkui-empty-state" data-size="s">
                <div slot="illustration">${ico("inbox")}</div>
                <p class="hkui-empty-state-title">아직 프로젝트가 없습니다</p>
                <p class="hkui-empty-state-description">첫 프로젝트를 만들어 팀 일정과 문서를 함께 관리해 보세요.</p>
                <div slot="actions">
                  <span class="hkui-button" data-color="brand" data-variant="accent" data-size="s">${ico("plus")} 첫 프로젝트 만들기</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `,
      liveMobile: `
        <div class="pl-mob-page">
          <div class="pl-mob-head">
            <strong class="pl-mob-title">프로젝트</strong>
            <span class="hkui-button" data-color="brand" data-variant="accent" data-size="xs">${ico("plus")}</span>
          </div>
          <div class="pl-empty-box" style="flex: 1;">
            <div class="hkui-empty-state" data-size="s">
              <div slot="illustration">${ico("inbox")}</div>
              <p class="hkui-empty-state-title">항목이 없습니다</p>
              <div slot="actions">
                <span class="hkui-button" data-color="brand" data-variant="accent" data-size="xs">새로 만들기</span>
              </div>
            </div>
          </div>
        </div>
      `,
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
    "empty-state",
    "bottom-sheet",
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
