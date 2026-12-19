// 사이트가 보여 주는 패턴 묶음과 목록. 플레이그라운드, 리다이렉트, 정적 라우트가 이 원천을 함께 읽는다.
// 만든 패턴만 넣는다(ADR 0056 · 0058).

export const PATTERN_GROUPS = [
  {
    id: "macro-layout",
    label: "Macro Layout",
    labelKo: "매크로 레이아웃",
    description:
      "컴포넌트와 스타일을 배제하고 뷰포트 전체를 선으로 나누는 가장 거시적인 1차 분할 구조입니다.",
  },
] as const;

export type PatternGroupId = (typeof PATTERN_GROUPS)[number]["id"];

export type PatternSlug =
  "macro-layout/single" | "macro-layout/header-first" | "macro-layout/sidebar-first";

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
    slug: "macro-layout/single",
    href: "/patterns/macro-layout/single/",
    previewHref: "/patterns/preview/macro-layout/single/",
    group: "macro-layout",
    label: "단일",
    name: "단일 (Single)",
    description:
      "전역 헤더나 사이드바 없이 화면 전체를 하나의 영역으로 쓰는 1차 구조입니다. 전체 캔버스, 중앙 집중 컨테이너, 좌우 2분할의 세 가지 변형과 모바일 1열 전환을 확인합니다.",
  },
  {
    slug: "macro-layout/header-first",
    href: "/patterns/macro-layout/header-first/",
    previewHref: "/patterns/preview/macro-layout/header-first/",
    group: "macro-layout",
    label: "헤더 우선",
    name: "헤더 우선 (Header-First)",
    description:
      "가로선으로 상단 HEADER를 먼저 잘라내고, 그 아래 BODY를 1~3단 열과 푸터로 나누는 1차 구조입니다. 페이지 스크롤과 영역 독립 스크롤, 모바일 드로어 전환을 순수 선으로 확인합니다.",
  },
  {
    slug: "macro-layout/sidebar-first",
    href: "/patterns/macro-layout/sidebar-first/",
    previewHref: "/patterns/preview/macro-layout/sidebar-first/",
    group: "macro-layout",
    label: "사이드바 우선",
    name: "사이드바 우선 (Sidebar-First)",
    description:
      "세로선으로 좌측 SIDEBAR를 위아래 끝까지 먼저 잘라내고, 오른쪽 BODY에 선택적 상단 바와 우측 패널을 조합하는 1차 구조입니다. 좁은 화면에서는 상단 바와 점선 드로어로 접힙니다.",
  },
] as const satisfies readonly PatternMeta[];
