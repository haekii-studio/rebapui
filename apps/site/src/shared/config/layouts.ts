// 사이트가 보여 주는 레이아웃 묶음과 목록. 플레이그라운드, 리다이렉트, 정적 라우트가 이 원천을 함께 읽는다.
// 만든 레이아웃만 넣는다(ADR 0058 · 0059).

export const LAYOUT_GROUPS = [
  {
    id: "macro",
    label: "Macro Layout",
    labelKo: "1층 · 매크로",
    description:
      "컴포넌트와 장식을 배제하고 뷰포트 전체를 선으로 나누는 가장 거시적인 1차 분할 구조입니다.",
  },
  {
    id: "region",
    label: "Chrome Region",
    labelKo: "2층 · 크롬 영역",
    description:
      "매크로 레이아웃이 잘라 준 헤더·사이드바·보조 패널 칸 안쪽의 슬롯 분할과 모바일 압축 구조입니다.",
  },
  {
    id: "view",
    label: "Content View",
    labelKo: "3층 · 본문 뷰",
    description:
      "MAIN 영역 안쪽에서 페이지 상단·툴바·목록·목록-상세·상세/문서/설정을 배치하는 데이터 뼈대입니다.",
  },
] as const;

export type LayoutGroupId = (typeof LAYOUT_GROUPS)[number]["id"];

export type LayoutSlug =
  | "macro/single"
  | "macro/header-first"
  | "macro/sidebar-first"
  | "region/header"
  | "region/sidebar"
  | "region/aside"
  | "view/header-toolbar"
  | "view/list"
  | "view/list-detail"
  | "view/detail-doc";

export interface LayoutMeta {
  readonly slug: LayoutSlug;
  readonly href: string;
  readonly previewHref: string;
  readonly group: LayoutGroupId;
  readonly label: string;
  readonly name: string;
  readonly description: string;
}

export const LAYOUTS = [
  {
    slug: "macro/single",
    href: "/layouts/macro/single/",
    previewHref: "/layouts/preview/macro/single/",
    group: "macro",
    label: "단일",
    name: "단일 (Single)",
    description:
      "전역 헤더나 사이드바 없이 화면 전체를 하나의 영역으로 쓰는 1차 구조입니다. 전체 캔버스, 중앙 집중 컨테이너, 좌우 2분할의 세 가지 변형과 모바일 1열 전환을 확인합니다.",
  },
  {
    slug: "macro/header-first",
    href: "/layouts/macro/header-first/",
    previewHref: "/layouts/preview/macro/header-first/",
    group: "macro",
    label: "헤더 우선",
    name: "헤더 우선 (Header-First)",
    description:
      "가로선으로 상단 HEADER를 먼저 잘라내고, 그 아래 BODY를 1~3단 열과 푸터로 나누는 1차 구조입니다. 페이지 스크롤과 영역 독립 스크롤, 모바일 드로어 전환을 순수 선으로 확인합니다.",
  },
  {
    slug: "macro/sidebar-first",
    href: "/layouts/macro/sidebar-first/",
    previewHref: "/layouts/preview/macro/sidebar-first/",
    group: "macro",
    label: "사이드바 우선",
    name: "사이드바 우선 (Sidebar-First)",
    description:
      "세로선으로 좌측 SIDEBAR를 위아래 끝까지 먼저 잘라내고, 오른쪽 BODY에 선택적 상단 바와 우측 패널을 조합하는 1차 구조입니다. 좁은 화면에서는 상단 바와 점선 드로어로 접힙니다.",
  },
  {
    slug: "region/header",
    href: "/layouts/region/header/",
    previewHref: "/layouts/preview/region/header/",
    group: "region",
    label: "헤더",
    name: "헤더 (Header)",
    description:
      "상단 HEADER 칸 안쪽을 좌-중-우 3슬롯, 검색 중심, 2단 바로 나누고 좁은 화면에서 드로어 또는 2줄 탭 막대로 압축하는 구조입니다.",
  },
  {
    slug: "region/sidebar",
    href: "/layouts/region/sidebar/",
    previewHref: "/layouts/preview/region/sidebar/",
    group: "region",
    label: "사이드바",
    name: "사이드바 (Sidebar)",
    description:
      "좌측 SIDEBAR 칸 안쪽을 상단 스위처·중앙 독립 스크롤·하단 고정 유틸 3구획과 접힌 레일(64px)로 나누고 모바일 드로어에서도 같은 구조를 유지합니다.",
  },
  {
    slug: "region/aside",
    href: "/layouts/region/aside/",
    previewHref: "/layouts/preview/region/aside/",
    group: "region",
    label: "보조 패널",
    name: "보조 패널 (Aside)",
    description:
      "우측 ASIDE 칸을 좁은 목차 레일(224px), 리사이즈 가능한 작업 인스펙터, 상하 2분할 패널로 구성하고 열기·닫기와 모바일 드로어 전환을 확인합니다.",
  },
  {
    slug: "view/header-toolbar",
    href: "/layouts/view/header-toolbar/",
    previewHref: "/layouts/preview/view/header-toolbar/",
    group: "view",
    label: "페이지 상단 · 툴바",
    name: "페이지 상단 · 툴바 (Header & Toolbar)",
    description:
      "본문 공간 예산에 맞춰 툴바를 압축 팝오버 바, 인라인 노출, 좌측 패싯 필터 열로 배치하고 탭·일괄 선택 컨텍스트 바 전환을 확인합니다.",
  },
  {
    slug: "view/list",
    href: "/layouts/view/list/",
    previewHref: "/layouts/preview/view/list/",
    group: "view",
    label: "목록 뷰",
    name: "목록 뷰 (List View)",
    description:
      "여러 항목을 비교·스캔·탐색하는 본문 뼈대입니다. 전체 폭 테이블, 중앙 정렬 리스트, 균일 그리드, 마손리 다단과 밀도·모바일 전환을 순수 선으로 확인합니다.",
  },
  {
    slug: "view/list-detail",
    href: "/layouts/view/list-detail/",
    previewHref: "/layouts/preview/view/list-detail/",
    group: "view",
    label: "목록-상세",
    name: "목록-상세 (List-Detail)",
    description:
      "목록 맥락을 유지한 채 항목을 빠르게 왕복하는 2단 Split, 우측 오버레이 Drawer, 모바일 단일 화면 푸시 전환을 순수 선으로 확인합니다.",
  },
  {
    slug: "view/detail-doc",
    href: "/layouts/view/detail-doc/",
    previewHref: "/layouts/preview/view/detail-doc/",
    group: "view",
    label: "상세 · 문서 · 설정",
    name: "상세 · 문서 · 설정 (Detail & Document)",
    description:
      "단일 객체 집중(2단 본문+속성), 서사 몰입 문서(좁은 중앙 열), 설정 2단 폼(좌 제목·우 입력 + 하단 저장 바)과 모바일 1열 전환을 확인합니다.",
  },
] as const satisfies readonly LayoutMeta[];
