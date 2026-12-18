import type { IconName } from "@haekii-studio/ui/assets/icons";
import { iconSvg } from "@/shared/lib/icon-svg";
import type { PatternEntry } from "../model/types";

const ico = (name: IconName) => {
  const s = iconSvg(name);
  return `<svg aria-hidden="true" width="1em" height="1em" viewBox="${s.viewBox}">${s.body}</svg>`;
};

const CONTEXTUAL_DESKTOP_OFF = `
  <div class="pl-shell-mini">
    <div class="pw-box pw-hatch-soft pw-br pl-side-stub"><span class="pw-sub">nav</span></div>
    <div class="pl-page-col">
      <div class="pl-head-row">
        <div class="pl-head-text">
          <h4 class="pl-title">문서 목록</h4>
          <p class="pl-desc">항목을 선택하면 아래 툴바가 일괄 작업 바로 바뀝니다.</p>
        </div>
        <div class="pl-actions">
          <span class="hkui-button" data-color="brand" data-variant="accent" data-size="s">${ico("plus")} 새 문서</span>
        </div>
      </div>
      <div class="pl-toolbar">
        <div class="pl-group">
          <span class="pl-search-box"><span class="pl-search-ico">${ico("search")}</span><input class="hkui-text-field" data-size="s" placeholder="문서 검색" aria-label="문서 검색" readonly /></span>
          <select class="hkui-select" data-size="s" aria-label="상태 필터"><option>상태: 전체</option></select>
          <select class="hkui-select" data-size="s" aria-label="분류 필터"><option>분류: 전체</option></select>
        </div>
        <span class="hkui-button" data-variant="plain" data-size="s">최신순</span>
      </div>
      <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Table · 0개 선택</span></div>
    </div>
  </div>
`;

const CONTEXTUAL_DESKTOP_ON = `
  <div class="pl-shell-mini">
    <div class="pw-box pw-hatch-soft pw-br pl-side-stub"><span class="pw-sub">nav</span></div>
    <div class="pl-page-col">
      <div class="pl-head-row">
        <div class="pl-head-text">
          <h4 class="pl-title">문서 목록</h4>
          <p class="pl-desc">항목을 선택하면 아래 툴바가 일괄 작업 바로 바뀝니다.</p>
        </div>
        <div class="pl-actions">
          <span class="hkui-button" data-color="brand" data-variant="accent" data-size="s">${ico("plus")} 새 문서</span>
        </div>
      </div>
      <div class="pl-toolbar pl-toolbar-selected">
        <div class="pl-group">
          <span class="hkui-badge" data-color="brand" data-variant="filled" data-size="s">3개 선택됨</span>
          <span class="hkui-button" data-variant="plain" data-size="xs">선택 해제</span>
        </div>
        <div class="pl-group">
          <span class="hkui-button" data-variant="outlined" data-size="xs">보관</span>
          <span class="hkui-button" data-variant="outlined" data-size="xs">태그 지정</span>
          <span class="hkui-button" data-variant="outlined" data-color="danger" data-size="xs">삭제</span>
        </div>
      </div>
      <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Table · 3개 행 선택됨</span></div>
    </div>
  </div>
`;

const CONTEXTUAL_MOBILE_OFF = `
  <div class="pl-mob-page">
    <div class="pl-mob-head">
      <strong class="pl-mob-title">문서 목록</strong>
      <span class="hkui-button" data-color="brand" data-variant="accent" data-size="xs">${ico("plus")} 추가</span>
    </div>
    <div class="pl-group">
      <input class="hkui-text-field" data-size="s" placeholder="검색" aria-label="검색" style="flex:1; min-width:0;" readonly />
      <span class="hkui-button" data-variant="outlined" data-size="s">필터</span>
    </div>
    <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Card List</span></div>
  </div>
`;

const CONTEXTUAL_MOBILE_ON = `
  <div class="pl-mob-page">
    <div class="pl-toolbar pl-toolbar-selected" style="padding-inline: 6px;">
      <span class="hkui-badge" data-color="brand" data-variant="filled" data-size="xs">3개</span>
      <div class="pl-group">
        <span class="hkui-button" data-variant="outlined" data-size="xs">보관</span>
        <span class="hkui-button" data-variant="outlined" data-color="danger" data-size="xs">삭제</span>
      </div>
    </div>
    <div class="pl-group">
      <input class="hkui-text-field" data-size="s" placeholder="검색" aria-label="검색" style="flex:1; min-width:0;" readonly />
      <span class="hkui-button" data-variant="outlined" data-size="s">필터</span>
    </div>
    <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">3개 선택됨</span></div>
  </div>
`;

export const PAGE_HEADER_TOOLBAR_PATTERN: PatternEntry = {
  slug: "regions/page-header-toolbar",
  group: "regions",
  label: "페이지 헤더 · 툴바",
  name: "페이지 헤더 · 툴바(Page Header & Toolbar)",
  summary:
    "본문 맨 위 제목·대표 동작과 그 아래 검색·필터·보기 전환을 시선 위계에 맞춰 정리하는 구획 레시피입니다. 밀도와 작업 성격에 따라 표준 분리형, 고밀도 스트립, 탭 통합형, 선택 전환형 중 골라 씁니다.",
  cardWireframe: `
    <div class="pw-thumb pw-region" style="padding: 6px; gap: 4px;">
      <div class="pw-box pw-focus pw-row-between" style="height: 22px; padding: 0 5px;">
        <span class="pw-mini-bar" style="width: 42%;"></span>
        <span class="pw-mini-cta"></span>
      </div>
      <div class="pw-box pw-focus pw-row-between" style="height: 15px; padding: 0 5px;">
        <span class="pw-mini-bar" style="width: 50%;"></span>
        <span class="pw-mini-bar" style="width: 20%;"></span>
      </div>
      <div class="pw-box pw-hatch" style="flex: 1;"></div>
    </div>
  `,
  scenes: [
    {
      id: "standard",
      label: "표준 분리형",
      summary:
        "관리자·업무 목록의 기본형입니다. 헤더와 툴바 사이에 선을 긋지 않고 여백으로 띄우며, 툴바 컨트롤을 한 단계 작게 눌러 시선 경쟁을 줄입니다.",
      desktopCaption: "여백 분리 헤더 + S 크기 툴바",
      mobileCaption: "제목·추가 한 줄 + 검색·필터 버튼",
      wireframeDesktop: `
        <div class="pw-flush" style="grid-template-columns: 54px minmax(0, 1fr);">
          <div class="pw-box pw-hatch-soft pw-br"><span class="pw-sub">nav</span></div>
          <div class="pw-region" style="padding: 10px 12px; gap: 8px;">
            <div class="pw-box pw-focus pw-row-between" style="height: 46px; padding: 0 10px;">
              <div style="text-align: left;"><span class="pw-lbl">PageHeader</span><div class="pw-sub">브레드크럼 · 제목 · 한 줄 설명</div></div>
              <div class="pw-row"><span class="pw-chip">보조</span><span class="pw-chip-cta">+ 대표 동작</span></div>
            </div>
            <div class="pw-box pw-focus pw-row-between" style="height: 30px; padding: 0 10px;">
              <div class="pw-row"><span class="pw-chip">검색 (S)</span><span class="pw-chip">필터 ▾</span></div>
              <div class="pw-row"><span class="pw-chip">정렬</span><span class="pw-chip">표 | 카드</span></div>
            </div>
            <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Content Body</span><span class="pw-sub">표 · 카드 격자</span></div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-region" style="width: 100%; padding: 8px; gap: 6px;">
          <div class="pw-box pw-focus pw-row-between" style="height: 36px; padding: 0 7px;">
            <span class="pw-lbl">Header</span>
            <span class="pw-chip-cta">+ 추가</span>
          </div>
          <div class="pw-box pw-focus pw-row-between" style="height: 28px; padding: 0 7px;">
            <span class="pw-chip" style="flex: 1; text-align: left;">검색</span>
            <span class="pw-chip">필터</span>
          </div>
          <div class="pw-box pw-hatch" style="flex: 1; padding-bottom: 48px;"><span class="pw-lbl">List</span></div>
        </div>
        <div class="pw-overlay" style="left: 6px; right: 6px; bottom: 6px; height: 46px;">
          <span class="pw-lbl">BottomSheet</span>
          <span class="pw-sub">필터 · 정렬</span>
        </div>
      `,
      liveDesktop: `
        <div class="pl-shell-mini">
          <div class="pw-box pw-hatch-soft pw-br pl-side-stub"><span class="pw-sub">nav</span></div>
          <div class="pl-page-col">
            <div class="pl-head-row">
              <div class="pl-head-text">
                <nav class="hkui-breadcrumb" data-size="s" aria-label="예시 경로">
                  <ol><li><span>워크스페이스</span></li><li><span aria-current="page">프로젝트</span></li></ol>
                </nav>
                <h4 class="pl-title">프로젝트</h4>
                <p class="pl-desc">진행 중인 분기 프로젝트와 담당 팀을 관리합니다.</p>
              </div>
              <div class="pl-actions">
                <span class="hkui-button" data-variant="outlined" data-size="s">내보내기</span>
                <span class="hkui-button" data-color="brand" data-variant="accent" data-size="s">${ico("plus")} 새 프로젝트</span>
              </div>
            </div>
            <div class="pl-toolbar">
              <div class="pl-group">
                <span class="pl-search-box"><span class="pl-search-ico">${ico("search")}</span><input class="hkui-text-field" data-size="s" placeholder="이름 검색" aria-label="이름 검색" readonly /></span>
                <select class="hkui-select" data-size="s" aria-label="상태"><option>상태: 전체</option></select>
              </div>
              <div class="pl-group">
                <span class="hkui-button" data-variant="plain" data-size="s">최신순</span>
                <div class="hkui-segmented-control" data-size="xs" aria-label="보기 방식">
                  <label><input type="radio" name="pht-view-std" checked />표</label>
                  <label><input type="radio" name="pht-view-std" />카드</label>
                </div>
              </div>
            </div>
            <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Table / Card Grid</span></div>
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
          <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Card List</span></div>
        </div>
      `,
    },
    {
      id: "compact",
      label: "고밀도 스트립",
      summary:
        "이슈·일정처럼 매일 반복해서 조작하는 작업 화면용입니다. 큰 제목과 설명을 빼고 얇은 헤어라인 바 두 줄로 압축해 데이터 면적을 최대한 확보합니다.",
      desktopCaption: "얇은 헤더 바 + 필터 칩 스트립",
      mobileCaption: "미니 바 + 가로 칩 줄",
      wireframeDesktop: `
        <div class="pw-flush" style="grid-template-columns: 54px minmax(0, 1fr);">
          <div class="pw-box pw-hatch-soft pw-br"><span class="pw-sub">nav</span></div>
          <div class="pw-flush" style="grid-template-rows: 36px 32px minmax(0, 1fr);">
            <div class="pw-box pw-focus pw-bb pw-row-between" style="padding: 0 10px;">
              <div class="pw-row"><span class="pw-lbl">제목</span><span class="pw-chip">24</span></div>
              <div class="pw-row"><span class="pw-chip">표시</span><span class="pw-chip-cta">+ 추가</span></div>
            </div>
            <div class="pw-box pw-plain pw-bb pw-row-between" style="padding: 0 10px;">
              <div class="pw-row"><span class="pw-chip">+ 필터</span><span class="pw-chip">진행 중 ×</span></div>
              <span class="pw-chip">목록 | 보드</span>
            </div>
            <div class="pw-region"><div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Dense Workspace (80%+)</span></div></div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-flush" style="grid-template-rows: 32px 28px minmax(0, 1fr);">
          <div class="pw-box pw-focus pw-bb pw-row-between" style="padding: 0 7px;">
            <span class="pw-lbl">☰ 작업 24</span>
            <span class="pw-chip-cta">+</span>
          </div>
          <div class="pw-box pw-plain pw-bb pw-row-between" style="padding: 0 7px;">
            <span class="pw-chip">+ 필터</span>
            <span class="pw-chip">진행 중 ×</span>
          </div>
          <div class="pw-region"><div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Dense List</span></div></div>
        </div>
      `,
      liveDesktop: `
        <div class="pl-shell-mini">
          <div class="pw-box pw-hatch-soft pw-br pl-side-stub"><span class="pw-sub">nav</span></div>
          <div class="pl-compact-col">
            <div class="pl-strip pl-strip-head">
              <div class="pl-group">
                <strong class="pl-compact-title">작업 항목</strong>
                <span class="hkui-badge" data-size="xs">24</span>
              </div>
              <div class="pl-group">
                <span class="hkui-button" data-variant="outlined" data-size="xs">표시 옵션</span>
                <span class="hkui-button" data-color="brand" data-variant="accent" data-size="xs">${ico("plus")} 새 작업</span>
              </div>
            </div>
            <div class="pl-strip pl-strip-filter">
              <div class="pl-group">
                <span class="hkui-button" data-variant="outlined" data-size="xs">${ico("filter")} 필터 추가</span>
                <span class="hkui-badge" data-color="brand" data-size="s">상태: 진행 중</span>
                <span class="hkui-badge" data-size="s">담당: 나</span>
              </div>
              <div class="hkui-segmented-control" data-size="xs" aria-label="작업 보기">
                <label><input type="radio" name="pht-view-cmp" checked />목록</label>
                <label><input type="radio" name="pht-view-cmp" />보드</label>
              </div>
            </div>
            <div class="pl-main-placeholder">
              <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Dense Table / Board</span></div>
            </div>
          </div>
        </div>
      `,
      liveMobile: `
        <div class="pl-compact-col" style="width: 100%;">
          <div class="pl-strip pl-strip-head" style="padding-inline: 8px;">
            <div class="pl-group">
              <span class="hkui-button" data-variant="plain" data-size="xs" data-icon-only aria-hidden="true">${ico("menu")}</span>
              <strong class="pl-compact-title">작업</strong>
              <span class="hkui-badge" data-size="xs">24</span>
            </div>
            <span class="hkui-button" data-color="brand" data-variant="accent" data-size="xs" data-icon-only aria-hidden="true">${ico("plus")}</span>
          </div>
          <div class="pl-strip pl-strip-filter" style="padding-inline: 8px;">
            <span class="hkui-button" data-variant="outlined" data-size="xs">${ico("filter")}</span>
            <span class="hkui-badge" data-color="brand" data-size="xs">진행 중</span>
          </div>
          <div class="pl-main-placeholder" style="padding: 8px;">
            <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Rows</span></div>
          </div>
        </div>
      `,
    },
    {
      id: "tabbed",
      label: "탭 통합형",
      summary:
        "프로젝트 상세나 설정처럼 하위 화면이 여럿일 때 씁니다. 언더라인 탭을 헤더 바닥 구분선 하나에 겹쳐 수평선이 겹치지 않게 정리합니다.",
      desktopCaption: "헤더 + 바닥선 통합 언더라인 탭",
      mobileCaption: "제목·더보기 + 가로 탭",
      wireframeDesktop: `
        <div class="pw-flush" style="grid-template-columns: 54px minmax(0, 1fr);">
          <div class="pw-box pw-hatch-soft pw-br"><span class="pw-sub">nav</span></div>
          <div class="pw-flush" style="grid-template-rows: 46px 28px minmax(0, 1fr);">
            <div class="pw-box pw-focus pw-row-between" style="padding: 0 12px;">
              <div class="pw-row"><span class="pw-lbl">프로젝트 상세</span><span class="pw-chip">진행 중</span></div>
              <div class="pw-row"><span class="pw-chip">편집</span><span class="pw-chip">⋯</span></div>
            </div>
            <div class="pw-box pw-plain pw-bb pw-row-between" style="padding: 0 12px; justify-content: flex-start; gap: 10px;">
              <span class="pw-lbl">개요</span>
              <span class="pw-chip-cta">문서</span>
              <span class="pw-sub">멤버</span>
              <span class="pw-sub">설정</span>
            </div>
            <div class="pw-region" style="padding: 8px 12px;">
              <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Tab Panel</span></div>
            </div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-flush" style="grid-template-rows: 34px 26px minmax(0, 1fr);">
          <div class="pw-box pw-focus pw-row-between" style="padding: 0 7px;">
            <span class="pw-lbl">← 분기 계획</span>
            <span class="pw-chip">⋯</span>
          </div>
          <div class="pw-box pw-plain pw-bb" style="flex-direction: row; justify-content: flex-start; gap: 8px; padding: 0 7px;">
            <span class="pw-sub">개요</span>
            <span class="pw-chip-cta">문서</span>
            <span class="pw-sub">설정</span>
          </div>
          <div class="pw-region"><div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Panel</span></div></div>
        </div>
      `,
      liveDesktop: `
        <div class="pl-shell-mini">
          <div class="pw-box pw-hatch-soft pw-br pl-side-stub"><span class="pw-sub">nav</span></div>
          <div class="pl-compact-col">
            <div class="pl-tabbed-head">
              <nav class="hkui-breadcrumb" data-size="s" aria-label="예시 경로">
                <ol><li><span>프로젝트</span></li><li><span aria-current="page">분기 계획</span></li></ol>
              </nav>
              <div class="pl-head-row" style="align-items: center;">
                <div class="pl-group">
                  <h4 class="pl-title">분기 계획</h4>
                  <span class="hkui-badge" data-color="success" data-size="s">진행 중</span>
                </div>
                <div class="pl-actions">
                  <span class="hkui-button" data-variant="outlined" data-size="s">편집</span>
                  <span class="hkui-button" data-variant="outlined" data-size="s" data-icon-only aria-hidden="true">${ico("more-horizontal")}</span>
                </div>
              </div>
            </div>
            <div class="pl-tabs-strip">
              <span class="pl-tab">개요</span>
              <span class="pl-tab pl-tab-active">문서 <span class="hkui-badge" data-size="xs">12</span></span>
              <span class="pl-tab">참여자</span>
              <span class="pl-tab">설정</span>
            </div>
            <div class="pl-main-placeholder" style="gap: 8px;">
              <div class="pl-toolbar">
                <span class="pl-search-box"><span class="pl-search-ico">${ico("search")}</span><input class="hkui-text-field" data-size="s" placeholder="문서 찾기" aria-label="문서 찾기" readonly /></span>
                <span class="hkui-button" data-color="brand" data-variant="accent" data-size="s">${ico("plus")} 새 문서</span>
              </div>
              <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Tab Content</span></div>
            </div>
          </div>
        </div>
      `,
      liveMobile: `
        <div class="pl-compact-col" style="width: 100%;">
          <div class="pl-strip" style="padding: 8px 8px 4px;">
            <strong class="pl-compact-title">← 분기 계획</strong>
            <span class="hkui-button" data-variant="plain" data-size="xs" data-icon-only aria-hidden="true">${ico("more-horizontal")}</span>
          </div>
          <div class="pl-tabs-strip" style="padding-inline: 8px; gap: 10px;">
            <span class="pl-tab">개요</span>
            <span class="pl-tab pl-tab-active">문서</span>
            <span class="pl-tab">설정</span>
          </div>
          <div class="pl-main-placeholder" style="padding: 8px;">
            <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Panel</span></div>
          </div>
        </div>
      `,
    },
    {
      id: "contextual",
      label: "선택 전환형",
      summary:
        "목록 항목을 체크했을 때 새 바를 덧붙여 표를 밀지 않고, 기존 툴바 자리를 같은 높이의 일괄 작업 바로 부드럽게 치환합니다.",
      desktopCaption: "동일 높이 인플레이스 치환",
      mobileCaption: "상단 일괄 액션 치환",
      wireframeDesktop: `
        <div class="pw-flush" style="grid-template-columns: 54px minmax(0, 1fr);">
          <div class="pw-box pw-hatch-soft pw-br"><span class="pw-sub">nav</span></div>
          <div class="pw-region" style="padding: 10px 12px; gap: 8px;">
            <div class="pw-box pw-plain pw-row-between" style="height: 36px; padding: 0 10px;">
              <span class="pw-lbl">PageHeader</span>
              <span class="pw-chip-cta">+ 추가</span>
            </div>
            <div class="pw-box pw-focus pw-row-between" style="height: 32px; padding: 0 10px;">
              <div class="pw-row"><span class="pw-chip-cta">3개 선택됨</span><span class="pw-sub">선택 해제</span></div>
              <div class="pw-row"><span class="pw-chip">보관</span><span class="pw-chip">삭제</span></div>
            </div>
            <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Table (높이 밀림 없음)</span></div>
          </div>
        </div>
      `,
      wireframeMobile: `
        <div class="pw-region" style="width: 100%; padding: 8px; gap: 6px;">
          <div class="pw-box pw-focus pw-row-between" style="height: 32px; padding: 0 7px;">
            <span class="pw-chip-cta">3개</span>
            <div class="pw-row"><span class="pw-chip">보관</span><span class="pw-chip">삭제</span></div>
          </div>
          <div class="pw-box pw-hatch" style="flex: 1;"><span class="pw-lbl">Selected Rows</span></div>
        </div>
      `,
      liveDesktop: CONTEXTUAL_DESKTOP_ON,
      liveMobile: CONTEXTUAL_MOBILE_ON,
      interactiveToggle: {
        offLabel: "선택 해제 상태 보기",
        onLabel: "항목 선택 상태 보기",
        liveDesktopOn: CONTEXTUAL_DESKTOP_OFF,
        liveMobileOn: CONTEXTUAL_MOBILE_OFF,
      },
    },
  ],
  whenToUse: [
    "리소스 목록·상세·설정 화면의 맨 위에서 현재 위치와 핵심 동작, 탐색 도구를 정리할 때",
    "검색·필터·보기 전환·일괄 작업을 한곳에 모아 시선이 위에서 아래로 자연스럽게 흐르게 할 때",
  ],
  whenNotToUse: [
    "로그인·초대 수락처럼 제목과 입력 폼만 중앙에 놓는 단일 진입 화면",
    "채팅 스레드처럼 상단 헤더를 최소화하고 하단 입력기에 시선을 집중해야 하는 대화 화면",
  ],
  alternatives: [
    {
      name: "탭(Tabs)",
      reason: "헤더 없이 카드나 섹션 안쪽의 내용만 짧게 전환할 때는 단독 탭을 씁니다.",
    },
    {
      name: "세그먼트 컨트롤(Segmented Control)",
      reason: "페이지 이동이 아니라 같은 데이터의 보기 방식이나 기간만 바로 바꿀 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "대표·보조 버튼",
      desktop: "제목 오른쪽 끝에 보조 버튼과 대표 버튼을 나란히 배치",
      mobile: "대표 버튼만 짧게 남기고 나머지 보조 동작은 더보기 메뉴로 접음",
    },
    {
      area: "검색·필터 툴바",
      desktop: "검색 칸 옆에 필터 선택기와 정렬·보기 전환을 한 줄에 배치",
      mobile: "검색 칸을 넓게 두고 세부 필터와 정렬은 필터 버튼 하나로 묶어 바텀 시트로 열기",
    },
    {
      area: "언더라인 탭",
      desktop: "헤더 바닥 구분선 위에 탭 전체를 가로로 나열",
      mobile: "줄바꿈 대신 가로 스크롤을 허용해 탭 높이가 두 줄로 늘어나지 않게 유지",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "강조 대표 버튼은 화면당 하나만 둡니다",
      detail: "눈에 띄는 강조 스타일 버튼이 둘 이상 놓이면 무엇이 가장 중요한 동작인지 흐려집니다.",
    },
    {
      kind: "do",
      title: "툴바 컨트롤은 본문보다 한 단계 작게 둡니다",
      detail: "검색·필터·정렬에 S 크기를 쓰면 제목과 대표 버튼 아래에서 차분하게 받쳐 줍니다.",
    },
    {
      kind: "do",
      title: "선택 전환 바는 평소 툴바와 높이를 맞춥니다",
      detail: "체크박스를 누를 때 표가 위아래로 밀리지 않아 연속 선택이 편안합니다.",
    },
    {
      kind: "avoid",
      title: "헤더·툴바·표 사이에 구분선을 겹쳐 긋지 않습니다",
      detail: "여백으로 떼거나 바닥선 하나에 탭 밑줄을 겹쳐 수평선 개수를 최소화합니다.",
    },
  ],
  components: [
    "breadcrumb",
    "button",
    "badge",
    "text-field",
    "select",
    "segmented-control",
    "tabs",
    "dropdown-menu",
    "bottom-sheet",
  ],
  code: {
    wc: `<header class="page-header">
  <div class="page-header-main">
    <nav class="hkui-breadcrumb" data-size="s" aria-label="경로">
      <ol>
        <li><a href="/">워크스페이스</a></li>
        <li><span aria-current="page">프로젝트</span></li>
      </ol>
    </nav>
    <h1>프로젝트</h1>
    <p>진행 중인 분기 프로젝트와 담당 팀을 관리합니다.</p>
  </div>
  <div class="page-header-actions">
    <button type="button" class="hkui-button" data-variant="outlined" data-size="s">내보내기</button>
    <button type="button" class="hkui-button" data-color="brand" data-variant="accent" data-size="s">새 프로젝트</button>
  </div>
</header>

<div class="page-toolbar">
  <div class="page-toolbar-start">
    <input class="hkui-text-field" data-size="s" type="search" placeholder="이름 검색" aria-label="이름 검색" />
    <select class="hkui-select" data-size="s" aria-label="상태 필터">
      <option value="">상태: 전체</option>
    </select>
  </div>
  <div class="page-toolbar-end">
    <div class="hkui-segmented-control" data-size="s" aria-label="보기 방식">
      <label><input type="radio" name="view" value="table" checked />표</label>
      <label><input type="radio" name="view" value="card" />카드</label>
    </div>
  </div>
</div>`,
    react: `import { Breadcrumb, Button, SegmentedControl, Select, TextField } from "@haekii-studio/ui-react";
import { Icon } from "@haekii-studio/ui-react/icons";

export function ProjectsHeaderToolbar({ view, onViewChange }: Props) {
  return (
    <>
      <header className="page-header">
        <div className="page-header-main">
          <Breadcrumb size="s" items={[{ label: "워크스페이스", href: "/" }, { label: "프로젝트" }]} />
          <h1>프로젝트</h1>
          <p>진행 중인 분기 프로젝트와 담당 팀을 관리합니다.</p>
        </div>
        <div className="page-header-actions">
          <Button variant="outlined" size="s">내보내기</Button>
          <Button color="brand" variant="accent" size="s" start={<Icon name="plus" />}>
            새 프로젝트
          </Button>
        </div>
      </header>

      <div className="page-toolbar">
        <div className="page-toolbar-start">
          <TextField size="s" type="search" placeholder="이름 검색" aria-label="이름 검색" />
          <Select size="s" aria-label="상태 필터">
            <option value="">상태: 전체</option>
          </Select>
        </div>
        <SegmentedControl
          size="s"
          label="보기 방식"
          value={view}
          onValueChange={onViewChange}
          options={[
            { value: "table", label: "표" },
            { value: "card", label: "카드" },
          ]}
        />
      </div>
    </>
  );
}`,
    angular: `<header class="page-header">
  <div class="page-header-main">
    <nav hkuiBreadcrumb size="s" aria-label="경로">
      <ol>
        <li><a routerLink="/">워크스페이스</a></li>
        <li><span aria-current="page">프로젝트</span></li>
      </ol>
    </nav>
    <h1>프로젝트</h1>
    <p>진행 중인 분기 프로젝트와 담당 팀을 관리합니다.</p>
  </div>
  <div class="page-header-actions">
    <button hkuiButton variant="outlined" size="s">내보내기</button>
    <button hkuiButton color="brand" variant="accent" size="s">새 프로젝트</button>
  </div>
</header>

<div class="page-toolbar">
  <input hkuiTextField size="s" type="search" placeholder="이름 검색" aria-label="이름 검색" />
  <select hkuiSelect size="s" aria-label="상태 필터">
    <option value="">상태: 전체</option>
  </select>
</div>`,
  },
};
