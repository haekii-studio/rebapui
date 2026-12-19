// 사이트가 보여 주는 실전 화면 템플릿 묶음과 목록(ADR 0058 · 0060).
// 플레이그라운드, 리다이렉트, 정적 라우트가 이 원천을 함께 읽는다.

export const TEMPLATE_GROUPS = [
  {
    id: "auth",
    label: "Authentication",
    labelKo: "인증",
    description: "전역 탐색 없이 단일 흐름에 집중하는 로그인·가입 진입 화면 패턴입니다.",
  },
  {
    id: "data",
    label: "Data & List",
    labelKo: "목록 · 표",
    description: "검색·필터·정렬·다중 선택과 고밀도 표 비교를 다루는 데이터 탐색 화면입니다.",
  },
  {
    id: "workspace",
    label: "Workspace",
    labelKo: "업무 워크스페이스",
    description: "사이드바 중심 앱 셸과 목록-상세 왕복 화면을 조합한 업무 공간 패턴입니다.",
  },
  {
    id: "settings",
    label: "Settings",
    labelKo: "설정 · 폼",
    description: "긴 환경 설정을 구획과 변경 감지 저장 바로 정리하는 폼 화면 패턴입니다.",
  },
] as const;

export type TemplateGroupId = (typeof TEMPLATE_GROUPS)[number]["id"];

export type TemplateSlug =
  | "auth/login"
  | "data/table"
  | "workspace/app-shell"
  | "workspace/inbox-split"
  | "settings/account";

export interface TemplateMeta {
  readonly slug: TemplateSlug;
  readonly href: string;
  readonly previewHref: string;
  readonly group: TemplateGroupId;
  readonly label: string;
  readonly name: string;
  readonly description: string;
}

export const TEMPLATES = [
  {
    slug: "auth/login",
    href: "/templates/auth/login/",
    previewHref: "/templates/preview/auth/login/",
    group: "auth",
    label: "로그인",
    name: "로그인 (Login)",
    description:
      "중앙 카드형, 좌우 분할형, 미니멀 패스키·소셜형의 세 가지 로그인 화면 구성을 한곳에서 비교하고 모바일 1열 전환을 확인합니다.",
  },
  {
    slug: "data/table",
    href: "/templates/data/table/",
    previewHref: "/templates/preview/data/table/",
    group: "data",
    label: "데이터 테이블",
    name: "데이터 테이블 (Data Table)",
    description:
      "프로젝트 과제 목록을 검색·필터·정렬·행 다중 선택(일괄 작업 바)과 함께 다루는 고밀도 표 페이지입니다. 압축 툴바와 인라인 툴바, 밀도를 전환해 비교합니다.",
  },
  {
    slug: "workspace/app-shell",
    href: "/templates/workspace/app-shell/",
    previewHref: "/templates/preview/workspace/app-shell/",
    group: "workspace",
    label: "업무 워크스페이스",
    name: "업무 워크스페이스 (App Workspace)",
    description:
      "접히는 좌측 사이드바, 브레드크럼 상단 바, 요약 지표 카드, 최근 작업 목록과 선택적 우측 활동 패널을 조합한 업무 앱 기본 화면입니다.",
  },
  {
    slug: "workspace/inbox-split",
    href: "/templates/workspace/inbox-split/",
    previewHref: "/templates/preview/workspace/inbox-split/",
    group: "workspace",
    label: "목록-상세",
    name: "목록-상세 (Inbox & Split View)",
    description:
      "목록 맥락을 유지한 채 항목을 빠르게 왕복하는 2단 Split, 우측 상세 Drawer, 모바일 단일 화면 푸시 전환을 실제 항목 선택과 답글 입력으로 확인합니다.",
  },
  {
    slug: "settings/account",
    href: "/templates/settings/account/",
    previewHref: "/templates/preview/settings/account/",
    group: "settings",
    label: "설정 화면",
    name: "설정 화면 (Settings Form)",
    description:
      "프로필·알림·공개 범위·위험 구역을 2단 구획 또는 탭 형식으로 정리하고, 값을 바꾸면 나타나는 하단 고정 저장 바를 확인합니다.",
  },
] as const satisfies readonly TemplateMeta[];
