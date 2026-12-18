// 사이트가 보여 주는 패턴 묶음과 목록. 사이드바, 개요 페이지, 정적 라우트가 이 원천을 함께 읽는다.
// 만든 패턴만 넣는다(ADR 0056 · 0058).

export const PATTERN_GROUPS = [
  {
    id: "shells",
    label: "App Shells",
    labelKo: "앱 셸",
    description:
      "화면 전체를 큰 영역으로 나누고 스크롤과 모바일 전환을 정하는 거시 레이아웃입니다.",
  },
  {
    id: "regions",
    label: "Regions",
    labelKo: "구획",
    description:
      "사이드바와 본문 같은 영역 안에서 헤더·툴바·보조 패널을 배치하는 조합 레시피입니다.",
  },
  {
    id: "pages",
    label: "Pages",
    labelKo: "페이지",
    description: "앱 셸과 구획 레시피를 묶어 하나의 업무 화면으로 완성한 페이지 평면도입니다.",
  },
] as const;

export type PatternGroupId = (typeof PATTERN_GROUPS)[number]["id"];

export type PatternSlug =
  "shells/sidebar-first" | "regions/page-header-toolbar" | "pages/index-list";

export interface PatternMeta {
  readonly slug: PatternSlug;
  readonly href: string;
  readonly previewHref: string;
  readonly group: PatternGroupId;
  readonly label: string;
  readonly name: string;
  readonly description: string;
}

export const PATTERNS = [
  {
    slug: "shells/sidebar-first",
    href: "/patterns/shells/sidebar-first/",
    previewHref: "/patterns/preview/shells/sidebar-first/",
    group: "shells",
    label: "업무용 앱 셸",
    name: "업무용 앱 셸(Sidebar-First Shell)",
    description:
      "왼쪽 사이드바와 오른쪽 본문으로 화면을 나누고, 좁은 화면에서는 사이드바를 오버레이 드로어로 접는 업무 플랫폼 기본 뼈대입니다.",
  },
  {
    slug: "regions/page-header-toolbar",
    href: "/patterns/regions/page-header-toolbar/",
    previewHref: "/patterns/preview/regions/page-header-toolbar/",
    group: "regions",
    label: "페이지 헤더 · 툴바",
    name: "페이지 헤더 · 툴바(Page Header & Toolbar)",
    description:
      "본문 상단 제목과 대표 동작, 바로 아래 검색·필터·보기 전환·일괄 선택을 시선 위계에 맞춰 정리하는 구획 레시피입니다.",
  },
  {
    slug: "pages/index-list",
    href: "/patterns/pages/index-list/",
    previewHref: "/patterns/preview/pages/index-list/",
    group: "pages",
    label: "리소스 목록 페이지",
    name: "리소스 목록 페이지(Resource Index Page)",
    description:
      "업무용 앱 셸 안에 헤더·툴바·표 또는 카드 격자와 빈 상태를 조합해 항목을 탐색·비교·생성하는 완성 페이지 평면도입니다.",
  },
] as const satisfies readonly PatternMeta[];
