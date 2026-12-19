// 사이트가 보여 주는 패턴 묶음과 목록. 플레이그라운드, 리다이렉트, 정적 라우트가 이 원천을 함께 읽는다.
// 만든 패턴만 넣는다(ADR 0056 · 0058).

export const PATTERN_GROUPS = [
  {
    id: "layouts",
    label: "Layouts",
    labelKo: "레이아웃",
    description:
      "화면 전체를 큰 영역으로 나누고 스크롤과 경계 연출, 모바일 전환을 정하는 바깥 1차 골격입니다.",
  },
  {
    id: "blocks",
    label: "Blocks",
    labelKo: "블록",
    description:
      "레이아웃 안쪽에서 페이지 헤더·툴바·사이드바 구성 등을 조합하는 표준 UI 블록입니다.",
  },
  {
    id: "pages",
    label: "Pages",
    labelKo: "페이지",
    description: "레이아웃과 블록을 묶어 하나의 업무 화면으로 완성한 페이지 예시입니다.",
  },
] as const;

export type PatternGroupId = (typeof PATTERN_GROUPS)[number]["id"];

export type PatternSlug = "layouts/header-first" | "layouts/sidebar-first";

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
    slug: "layouts/header-first",
    href: "/patterns/layouts/header-first/",
    previewHref: "/patterns/preview/layouts/header-first/",
    group: "layouts",
    label: "헤더 우선",
    name: "헤더 우선 레이아웃(Header-First)",
    description:
      "상단 헤더를 기준으로 단일·좌측·우측·3단 열 구조와 우측 패널 폭, 실선·소프트 페이드·톤 분리·인셋·리퀴드 글래스 경계 연출을 조합하는 앱 셸 레시피입니다.",
  },
  {
    slug: "layouts/sidebar-first",
    href: "/patterns/layouts/sidebar-first/",
    previewHref: "/patterns/preview/layouts/sidebar-first/",
    group: "layouts",
    label: "사이드바 우선",
    name: "사이드바 우선 레이아웃(Sidebar-First)",
    description:
      "왼쪽 사이드바와 오른쪽 본문 영역으로 화면을 나누고, 좁은 화면에서는 사이드바를 오버레이 드로어로 접는 업무용 앱 기본 골격입니다.",
  },
] as const satisfies readonly PatternMeta[];
