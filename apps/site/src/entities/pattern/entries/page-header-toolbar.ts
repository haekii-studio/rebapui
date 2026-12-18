import type { PatternEntry } from "../model/types";

export const PAGE_HEADER_TOOLBAR_PATTERN: PatternEntry = {
  slug: "regions/page-header-toolbar",
  previewHref: "/patterns/preview/regions/page-header-toolbar/",
  group: "regions",
  label: "페이지 헤더 · 툴바",
  name: "페이지 헤더 · 툴바(Page Header & Toolbar)",
  summary:
    "본문 상단 제목과 대표 동작, 바로 아래 검색·필터·보기 전환·일괄 선택을 시선 위계에 맞춰 정리하는 구획 레시피입니다.",
  scenes: [
    {
      id: "standard",
      label: "표준 (2단)",
      summary:
        "브레드크럼·제목·설명·대표 버튼을 상단 헤더에 두고, 검색·필터·보기 전환을 바로 아래 툴바에 분리한 기본형입니다.",
    },
    {
      id: "compact",
      label: "고밀도 (1줄)",
      summary:
        "설명을 생략하고 제목·검색·필터·대표 동작을 한 줄에 압축해 표·데이터 영역을 최대한 위로 끌어올린 어드민형입니다.",
    },
    {
      id: "tabbed",
      label: "탭 통합",
      summary:
        "헤더 바닥 구분선 위에 언더라인 탭을 밀착시켜 상태별 보기를 전환하고, 그 아래에 검색·필터 툴바를 둡니다.",
    },
    {
      id: "bulk",
      label: "일괄 선택 전환",
      summary:
        "행을 체크하면 평소 툴바 자리의 높이를 그대로 유지한 채 브랜드 톤의 선택 작업 바로 즉시 바뀝니다.",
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
      mobile: "대표 버튼만 짧게 남기고 나머지 보조 동작은 더보기 메뉴나 다음 줄로 정리",
    },
    {
      area: "검색·필터 툴바",
      desktop: "검색 칸 옆에 필터 선택기와 보기 전환을 한 줄에 배치",
      mobile: "검색 칸을 넓게 두고 세부 필터는 필터 버튼 하나로 묶어 바텀 시트로 열기",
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
    "checkbox",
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
import { Plus } from "lucide-react";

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
          <Button color="brand" variant="accent" size="s" start={<Plus size={16} aria-hidden="true" />}>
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
