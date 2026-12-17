/**
 * Haekii UI 자체 Soft Squircle SVG 아이콘 묶음(80종).
 *
 * `viewBox="0 0 24 24"`, 2px 여백, 연속 큐빅 베지어 스퀘어클과 둥근 꼭짓점, `stroke-width="1.5"` 규격으로
 * `linear`(기본) · `duotone`(보조 면 16%) · `solid`(채움 실루엣 + 배경 독립 음각) 세 표현을 지원한다.
 * 모든 아이콘은 `currentColor`를 따르고 내부 `id`를 쓰지 않아 라이트·다크·강제 색 모드와 중복 렌더링에 안전하다.
 *
 * @example
 * ```ts
 * import { iconsForCore, renderIconSvg } from "@haekii-studio/ui/assets/icons";
 * import { configureIcons } from "@haekii-studio/ui/core/icons";
 *
 * const svg = renderIconSvg("calendar", { variant: "duotone", size: 20 });
 *
 * // 컴포넌트 기본 내장 아이콘 전체를 Soft Duotone으로 바꾼다.
 * configureIcons(iconsForCore("duotone"));
 * ```
 */

/** 아이콘 표현. `linear`가 기본이다. */
export const ICON_VARIANTS = ["linear", "duotone", "solid"] as const;
export type IconVariant = (typeof ICON_VARIANTS)[number];

/** 아이콘 분류. 확인 사이트 Assets 갤러리의 묶음과 필터에 쓴다. */
export const ICON_CATEGORIES = [
  "arrows",
  "actions",
  "status",
  "navigation",
  "content",
  "design",
  "system",
] as const;
export type IconCategory = (typeof ICON_CATEGORIES)[number];

/** 분류별 한국어 이름. */
export const ICON_CATEGORY_LABELS: Readonly<Record<IconCategory, string>> = {
  arrows: "화살표 · 방향",
  actions: "동작 · 편집",
  status: "상태 · 알림",
  navigation: "탐색 · 레이아웃",
  content: "문서 · 일정 · 소통",
  design: "테마 · 디자인",
  system: "사용자 · 보안 · 시스템",
};

/** 아이콘 한 개의 정의. */
export interface IconDefinition<Name extends string = string> {
  readonly name: Name;
  readonly labelKo: string;
  readonly category: IconCategory;
  readonly keywords: readonly string[];
  /** 아랍어·히브리어 등 오른쪽에서 왼쪽으로 읽는 환경에서 좌우 반전할지. */
  readonly flipRtl?: boolean;
  /** 기본 Soft Linear 안쪽 SVG. */
  readonly linear: string;
  /** Soft Duotone 안쪽 SVG. 닫힌 면이 없는 순수 선 기호는 생략하고 linear를 그대로 쓴다. */
  readonly duotone?: string;
  /** Soft Solid 안쪽 SVG. 배경색에 기대지 않는 evenodd 음각이나 투명도 겹침으로 그린다. */
  readonly solid?: string;
}

const dFill = (d: string) =>
  `<path d="${d}" fill="currentColor" fill-opacity="0.16" stroke="none"/>`;
const dCircle = (cx: number, cy: number, r: number) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" fill-opacity="0.16" stroke="none"/>`;
const sFill = (d: string) =>
  `<path d="${d}" fill="currentColor" fill-rule="evenodd" stroke="none"/>`;
const sSoft = (d: string, opacity = 0.32) =>
  `<path d="${d}" fill="currentColor" fill-opacity="${opacity}" stroke="none"/>`;
const dot = (cx: number, cy: number, r = 1) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`;

const STAR_PATH =
  "M11.3 4.29Q12 2.9 12.7 4.29L14.09 7.07Q14.79 8.46 16.32 8.69L19.41 9.17Q20.94 9.4 19.84 10.49L17.62 12.68Q16.52 13.77 16.77 15.3L17.28 18.37Q17.53 19.9 16.15 19.19L13.38 17.76Q12 17.05 10.62 17.76L7.85 19.19Q6.47 19.9 6.72 18.37L7.23 15.3Q7.48 13.77 6.38 12.68L4.16 10.49Q3.06 9.4 4.59 9.17L7.68 8.69Q9.21 8.46 9.91 7.07Z";
const GEAR_PATH =
  "M9.79 3.93Q10.05 2.81 11.2 2.81L12.8 2.81Q13.95 2.81 14.21 3.93L14.4 4.71Q14.6 5.56 15.36 5.99L15.52 6.09Q16.28 6.52 17.11 6.27L17.89 6.04Q18.99 5.71 19.56 6.71L20.37 8.1Q20.94 9.1 20.1 9.89L19.52 10.43Q18.88 11.03 18.88 11.9L18.88 12.1Q18.88 12.97 19.52 13.57L20.1 14.11Q20.94 14.9 20.37 15.9L19.56 17.29Q18.99 18.29 17.89 17.96L17.11 17.73Q16.28 17.48 15.52 17.91L15.36 18.01Q14.6 18.44 14.4 19.29L14.21 20.07Q13.95 21.19 12.8 21.19L11.2 21.19Q10.05 21.19 9.79 20.07L9.6 19.29Q9.4 18.44 8.64 18.01L8.48 17.91Q7.72 17.48 6.89 17.73L6.11 17.96Q5.01 18.29 4.44 17.29L3.63 15.9Q3.06 14.9 3.9 14.11L4.48 13.57Q5.12 12.97 5.12 12.1L5.12 11.9Q5.12 11.03 4.48 10.43L3.9 9.89Q3.06 9.1 3.63 8.1L4.44 6.71Q5.01 5.71 6.11 6.04L6.89 6.27Q7.72 6.52 8.48 6.09L8.64 5.99Q9.4 5.56 9.6 4.71Z";

const CALENDAR_BODY = "M3 12.75C3 5.7 4.3 4.5 12 4.5s9 1.2 9 8.25-1.3 8.25-9 8.25-9-1.2-9-8.25Z";
const CALENDAR_TOP = "M3.2 10.2C3.35 5.45 4.85 4.5 12 4.5s8.65.95 8.8 5.7H3.2Z";
const WARNING_TRI =
  "M9.55 5.35C10.63 3.45 13.37 3.45 14.45 5.35l6.15 10.75C21.66 17.95 20.32 20.25 18.15 20.25H5.85C3.68 20.25 2.34 17.95 3.4 16.1L9.55 5.35Z";
const BELL_BODY =
  "M5.75 10.25a6.25 6.25 0 0 1 12.5 0v2.45c0 1.05.45 2.02 1.18 2.74.82.8.26 2.06-.88 2.06H5.45c-1.14 0-1.7-1.26-.88-2.06.73-.72 1.18-1.69 1.18-2.74v-2.45Z";
const HOME_BODY =
  "M3.5 11.1c0-1.45.6-2.55 1.75-3.45l4.4-3.45a3.8 3.8 0 0 1 4.7 0l4.4 3.45c1.15.9 1.75 2 1.75 3.45v4.65c0 3.2-1.45 4.75-4.75 4.75h-7.5C4.95 20.5 3.5 18.95 3.5 15.75V11.1Z";
const FOLDER_BODY =
  "M2.75 11.25C2.75 6.1 3.7 4.25 8.5 4.25h1.2c1.25 0 1.85.25 2.65 1.2l.85 1c.55.65 1 .9 1.9.9h1.4c3.65 0 4.75 1.05 4.75 4.65v2.75c0 3.85-1.15 5-5.25 5H8c-4.1 0-5.25-1.15-5.25-5v-3.5Z";
const DOC_BODY =
  "M4.25 12C4.25 4.9 5.5 2.75 12 2.75S19.75 4.9 19.75 12 18.5 21.25 12 21.25 4.25 19.1 4.25 12Z";
const SQUIRCLE_18 = "M3 12C3 4.3 4.3 3 12 3s9 1.3 9 9-1.3 9-9 9-9-1.3-9-9Z";
const COPY_FRONT =
  "M8 14.375C8 9.25 9.25 8 14.375 8S20.75 9.25 20.75 14.375 19.5 20.75 14.375 20.75 8 19.5 8 14.375Z";
const MOON_BODY =
  "M11.1 3.75c-.55-.02-.95.53-.74 1.04a6.75 6.75 0 0 0 8.83 8.83c.51-.21 1.06.19 1.04.74A8.5 8.5 0 1 1 11.1 3.75Z";
const SHIELD_BODY =
  "M12 2.8c2.3 1.45 4.85 2.2 7.5 2.45.45 5.45-1.1 10.65-6.15 14.7-.82.65-1.88.65-2.7 0C5.6 15.9 4.05 10.7 4.5 5.25 7.15 5 9.7 4.25 12 2.8Z";
const BOOKMARK_BODY =
  "M5.5 7.5C5.5 4.4 6.85 3.25 12 3.25s6.5 1.15 6.5 4.25v11.35c0 1.4-1.55 2.2-2.7 1.38L12.7 18a1.2 1.2 0 0 0-1.4 0l-3.1 2.23c-1.15.82-2.7.02-2.7-1.38V7.5Z";
const MESSAGE_BODY =
  "M3 11.25C3 5.75 5.15 4 12 4s9 1.75 9 7.25-2.15 7.25-9 7.25c-1.2 0-2.3-.08-3.25-.25l-3.6 2.1c-.95.55-2.05-.32-1.8-1.38l.62-2.62C3.3 15.2 3 13.5 3 11.25Z";
const MAIL_BODY = "M3 12C3 6.2 4.5 4.75 12 4.75s9 1.45 9 7.25-1.5 7.25-9 7.25-9-1.45-9-7.25Z";
const MONITOR_BODY = "M3 10.5C3 4.65 4.2 3.75 12 3.75s9 .9 9 6.75-1.2 6.75-9 6.75-9-.9-9-6.75Z";
const KEYBOARD_BODY = "M2.75 12C2.75 6.4 4.25 5 12 5s9.25 1.4 9.25 7-1.5 7-9.25 7-9.25-1.4-9.25-7Z";
const LOCK_BODY =
  "M4.75 15.25C4.75 11.15 6.1 10 12 10s7.25 1.15 7.25 5.25S17.9 20.5 12 20.5s-7.25-1.15-7.25-5.25Z";
const FILTER_BODY =
  "M3.75 6.15C3.4 5.15 4.15 4.25 5.2 4.25h13.6c1.05 0 1.8.9 1.45 1.9l-4.55 6.05a3 3 0 0 0-.6 1.8v4.15c0 1.15-1.2 1.9-2.25 1.4l-2.6-1.25a2.1 2.1 0 0 1-1.2-1.9v-2.4a3 3 0 0 0-.6-1.8L3.75 6.15Z";
const TRASH_BODY =
  "M5.75 6.75l.7 10.15c.18 2.65 1.35 3.85 4.05 3.85h3c2.7 0 3.87-1.2 4.05-3.85l.7-10.15Z";
const TAG_BODY =
  "M4 8.2C4 5.2 5.2 4 8.2 4h3.15a3.5 3.5 0 0 1 2.48 1.03l5.74 5.74a2.8 2.8 0 0 1 0 3.96l-4.84 4.84a2.8 2.8 0 0 1-3.96 0l-5.74-5.74A3.5 3.5 0 0 1 4 11.35V8.2Z";
const ROCKET_BODY =
  "M14.7 3.75c2.25-.9 4.55-.85 5.55.15s1.05 3.3.15 5.55c-1.1 2.75-3.25 5.3-5.85 7.15l-2.45.25-4.95-4.95.25-2.45C9.25 6.85 11.8 4.85 14.7 3.75Z";
const PALETTE_BODY =
  "M12 3a9 9 0 1 0 0 18c1.45 0 2.35-.95 2.35-2.1 0-.6-.25-1.1-.55-1.5-.35-.45-.5-.85-.5-1.35 0-1.1.9-1.95 2-1.95h1.95A3.75 3.75 0 0 0 21 10.35C21 6.15 16.95 3 12 3Z";
const SPARKLE_BIG =
  "M10.2 3.8c.25-.75 1.35-.75 1.6 0l1.15 3.45a4.5 4.5 0 0 0 2.8 2.8l3.45 1.15c.75.25.75 1.35 0 1.6l-3.45 1.15a4.5 4.5 0 0 0-2.8 2.8l-1.15 3.45c-.25.75-1.35.75-1.6 0L9.05 16.75a4.5 4.5 0 0 0-2.8-2.8L2.8 12.8c-.75-.25-.75-1.35 0-1.6l3.45-1.15a4.5 4.5 0 0 0 2.8-2.8L10.2 3.8Z";

/** Haekii UI 자체 아이콘 80종 전체 목록. */
export const ICONS = [
  // ---------- 1. 화살표 · 방향 (13) ----------
  {
    name: "chevron-down",
    labelKo: "아래 꺾쇠",
    category: "arrows",
    keywords: ["chevron", "down", "아래", "펼치기", "셀렉트"],
    linear: '<path d="M6 9.25l4.6 4.6a2 2 0 0 0 2.8 0l4.6-4.6"/>',
    solid: '<path d="M6 9.25l4.6 4.6a2 2 0 0 0 2.8 0l4.6-4.6" stroke-width="2.1"/>',
  },
  {
    name: "chevron-up",
    labelKo: "위 꺾쇠",
    category: "arrows",
    keywords: ["chevron", "up", "위", "접기"],
    linear: '<path d="M6 14.75l4.6-4.6a2 2 0 0 1 2.8 0l4.6 4.6"/>',
    solid: '<path d="M6 14.75l4.6-4.6a2 2 0 0 1 2.8 0l4.6 4.6" stroke-width="2.1"/>',
  },
  {
    name: "chevron-left",
    labelKo: "왼쪽 꺾쇠",
    category: "arrows",
    keywords: ["chevron", "left", "prev", "이전", "왼쪽"],
    flipRtl: true,
    linear: '<path d="M14.75 6l-4.6 4.6a2 2 0 0 0 0 2.8l4.6 4.6"/>',
    solid: '<path d="M14.75 6l-4.6 4.6a2 2 0 0 0 0 2.8l4.6 4.6" stroke-width="2.1"/>',
  },
  {
    name: "chevron-right",
    labelKo: "오른쪽 꺾쇠",
    category: "arrows",
    keywords: ["chevron", "right", "next", "다음", "오른쪽"],
    flipRtl: true,
    linear: '<path d="M9.25 6l4.6 4.6a2 2 0 0 1 0 2.8l-4.6 4.6"/>',
    solid: '<path d="M9.25 6l4.6 4.6a2 2 0 0 1 0 2.8l-4.6 4.6" stroke-width="2.1"/>',
  },
  {
    name: "arrow-up",
    labelKo: "위 화살표",
    category: "arrows",
    keywords: ["arrow", "up", "top", "위로", "올리기"],
    linear: '<path d="M12 19.25V5M6.75 10l3.9-3.9a1.9 1.9 0 0 1 2.7 0l3.9 3.9"/>',
    solid: '<path d="M12 19.25V5M6.75 10l3.9-3.9a1.9 1.9 0 0 1 2.7 0l3.9 3.9" stroke-width="2.1"/>',
  },
  {
    name: "arrow-down",
    labelKo: "아래 화살표",
    category: "arrows",
    keywords: ["arrow", "down", "아래로", "내리기"],
    linear: '<path d="M12 4.75V19M6.75 14l3.9 3.9a1.9 1.9 0 0 0 2.7 0l3.9-3.9"/>',
    solid: '<path d="M12 4.75V19M6.75 14l3.9 3.9a1.9 1.9 0 0 0 2.7 0l3.9-3.9" stroke-width="2.1"/>',
  },
  {
    name: "arrow-left",
    labelKo: "왼쪽 화살표",
    category: "arrows",
    keywords: ["arrow", "left", "back", "뒤로", "이전"],
    flipRtl: true,
    linear: '<path d="M19.25 12H5M10 6.75l-3.9 3.9a1.9 1.9 0 0 0 0 2.7l3.9 3.9"/>',
    solid:
      '<path d="M19.25 12H5M10 6.75l-3.9 3.9a1.9 1.9 0 0 0 0 2.7l3.9 3.9" stroke-width="2.1"/>',
  },
  {
    name: "arrow-right",
    labelKo: "오른쪽 화살표",
    category: "arrows",
    keywords: ["arrow", "right", "forward", "다음", "이동"],
    flipRtl: true,
    linear: '<path d="M4.75 12H19M14 6.75l3.9 3.9a1.9 1.9 0 0 1 0 2.7L14 17.25"/>',
    solid:
      '<path d="M4.75 12H19M14 6.75l3.9 3.9a1.9 1.9 0 0 1 0 2.7L14 17.25" stroke-width="2.1"/>',
  },
  {
    name: "arrows-horizontal",
    labelKo: "양방향 전환",
    category: "arrows",
    keywords: ["swap", "transfer", "switch", "교체", "전환", "대신"],
    linear:
      '<path d="M19.25 8.5H5.25m0 0 3.2-3.2M5.25 8.5l3.2 3.2M4.75 15.5h14m0 0-3.2-3.2m3.2 3.2-3.2 3.2"/>',
    solid:
      '<path d="M19.25 8.5H5.25m0 0 3.2-3.2M5.25 8.5l3.2 3.2M4.75 15.5h14m0 0-3.2-3.2m3.2 3.2-3.2 3.2" stroke-width="2"/>',
  },
  {
    name: "external-link",
    labelKo: "외부 링크",
    category: "arrows",
    keywords: ["external", "open", "new-tab", "외부", "새창"],
    flipRtl: true,
    linear:
      '<path d="M14.5 4.25h4.25a1 1 0 0 1 1 1V9.5M19.25 4.75 11.5 12.5"/><path d="M11 4.5C5.25 4.5 4 5.75 4 12.25S5.25 20 11.75 20s7.75-1.25 7.75-7"/>',
    duotone: `${dFill("M4 12.25C4 5.75 5.25 4.5 11.75 4.5h3v7.75c0 4.5-1.25 7.75-7.75 7.75-2 0-3-2.5-3-7.75Z")}<path d="M14.5 4.25h4.25a1 1 0 0 1 1 1V9.5M19.25 4.75 11.5 12.5"/><path d="M11 4.5C5.25 4.5 4 5.75 4 12.25S5.25 20 11.75 20s7.75-1.25 7.75-7"/>`,
    solid:
      '<path d="M14.5 4.25h4.25a1 1 0 0 1 1 1V9.5M19.25 4.75 11.5 12.5" stroke-width="2"/><path d="M11 4.5C5.25 4.5 4 5.75 4 12.25S5.25 20 11.75 20s7.75-1.25 7.75-7" stroke-width="2"/>',
  },
  {
    name: "refresh",
    labelKo: "새로고침",
    category: "arrows",
    keywords: ["refresh", "reload", "sync", "새로고침", "동기화"],
    linear: '<path d="M19.5 12a7.5 7.5 0 1 1-1.95-5.05L19.5 9"/><path d="M19.75 4.75V9H15.5"/>',
    solid: '<path d="M19.5 12a7.5 7.5 0 1 1-1.95-5.05L19.5 9M19.75 4.75V9H15.5" stroke-width="2"/>',
  },
  {
    name: "maximize",
    labelKo: "전체 화면",
    category: "arrows",
    keywords: ["fullscreen", "expand", "maximize", "확대", "전체화면"],
    linear:
      '<path d="M4.25 9.25V7.5c0-2.1 1.15-3.25 3.25-3.25h1.75M19.75 9.25V7.5c0-2.1-1.15-3.25-3.25-3.25h-1.75M4.25 14.75v1.75c0 2.1 1.15 3.25 3.25 3.25h1.75M19.75 14.75v1.75c0 2.1-1.15 3.25-3.25 3.25h-1.75"/>',
    solid:
      '<path d="M4.25 9.25V7.5c0-2.1 1.15-3.25 3.25-3.25h1.75M19.75 9.25V7.5c0-2.1-1.15-3.25-3.25-3.25h-1.75M4.25 14.75v1.75c0 2.1 1.15 3.25 3.25 3.25h1.75M19.75 14.75v1.75c0 2.1-1.15 3.25-3.25 3.25h-1.75" stroke-width="2"/>',
  },
  {
    name: "minimize",
    labelKo: "화면 축소",
    category: "arrows",
    keywords: ["exit-fullscreen", "shrink", "minimize", "축소", "나가기"],
    linear:
      '<path d="M9.25 4.25V6c0 2.1-1.15 3.25-3.25 3.25H4.25M14.75 4.25V6c0 2.1 1.15 3.25 3.25 3.25h1.75M9.25 19.75V18c0-2.1-1.15-3.25-3.25-3.25H4.25M14.75 19.75V18c0-2.1 1.15-3.25 3.25-3.25h1.75"/>',
    solid:
      '<path d="M9.25 4.25V6c0 2.1-1.15 3.25-3.25 3.25H4.25M14.75 4.25V6c0 2.1 1.15 3.25 3.25 3.25h1.75M9.25 19.75V18c0-2.1-1.15-3.25-3.25-3.25H4.25M14.75 19.75V18c0-2.1 1.15-3.25 3.25-3.25h1.75" stroke-width="2"/>',
  },

  // ---------- 2. 동작 · 편집 (17) ----------
  {
    name: "plus",
    labelKo: "더하기",
    category: "actions",
    keywords: ["plus", "add", "new", "추가", "만들기"],
    linear: '<path d="M12 5.25v13.5M5.25 12h13.5"/>',
    solid: '<path d="M12 5.25v13.5M5.25 12h13.5" stroke-width="2.1"/>',
  },
  {
    name: "plus-circle",
    labelKo: "원형 추가",
    category: "actions",
    keywords: ["add-circle", "plus", "create", "추가", "생성"],
    linear: '<circle cx="12" cy="12" r="9.25"/><path d="M12 8.25v7.5M8.25 12h7.5"/>',
    duotone: `${dCircle(12, 12, 9.25)}<circle cx="12" cy="12" r="9.25"/><path d="M12 8.25v7.5M8.25 12h7.5"/>`,
    solid: sFill(
      "M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Zm0 5.15a.8.8 0 0 1 .8.8v2.5h2.5a.8.8 0 0 1 0 1.6h-2.5v2.5a.8.8 0 0 1-1.6 0v-2.5H8.7a.8.8 0 0 1 0-1.6h2.5V8.7a.8.8 0 0 1 .8-.8Z",
    ),
  },
  {
    name: "minus",
    labelKo: "빼기",
    category: "actions",
    keywords: ["minus", "remove", "빼기", "제거"],
    linear: '<path d="M5.25 12h13.5"/>',
    solid: '<path d="M5.25 12h13.5" stroke-width="2.1"/>',
  },
  {
    name: "close",
    labelKo: "닫기",
    category: "actions",
    keywords: ["close", "cancel", "clear", "x", "닫기", "취소"],
    linear: '<path d="M6.75 6.75 17.25 17.25M17.25 6.75 6.75 17.25"/>',
    solid: '<path d="M6.75 6.75 17.25 17.25M17.25 6.75 6.75 17.25" stroke-width="2.1"/>',
  },
  {
    name: "check",
    labelKo: "확인",
    category: "actions",
    keywords: ["check", "done", "ok", "완료", "선택"],
    linear: '<path d="M5 13l3.6 3.6a1.75 1.75 0 0 0 2.52-.08L19 7.5"/>',
    solid: '<path d="M5 13l3.6 3.6a1.75 1.75 0 0 0 2.52-.08L19 7.5" stroke-width="2.1"/>',
  },
  {
    name: "search",
    labelKo: "검색",
    category: "actions",
    keywords: ["search", "find", "magnifier", "찾기", "검색"],
    linear: '<circle cx="11.25" cy="11.25" r="7.75"/><path d="m17.25 17.25 3.25 3.25"/>',
    duotone: `${dCircle(11.25, 11.25, 7.75)}<circle cx="11.25" cy="11.25" r="7.75"/><path d="m17.25 17.25 3.25 3.25"/>`,
    solid: `${sFill("M11.25 3.5a7.75 7.75 0 1 0 0 15.5 7.75 7.75 0 0 0 0-15.5Zm-3.1 6.7a3.2 3.2 0 0 1 3.1-3.1.75.75 0 0 1 0 1.5 1.7 1.7 0 0 0-1.6 1.6.75.75 0 0 1-1.5 0Z")}<path d="m17.5 17.5 3 3" stroke-width="2.1"/>`,
  },
  {
    name: "edit",
    labelKo: "편집",
    category: "actions",
    keywords: ["edit", "pen", "pencil", "write", "수정", "편집", "쓰기"],
    linear:
      '<path d="M14.3 5.25a2.4 2.4 0 0 1 3.4 0l1.05 1.05a2.4 2.4 0 0 1 0 3.4l-8.95 8.95a3.5 3.5 0 0 1-1.7.93l-2.7.65a.9.9 0 0 1-1.08-1.08l.65-2.7a3.5 3.5 0 0 1 .93-1.7l8.4-9.5Z"/><path d="m12.8 6.8 4.4 4.4"/>',
    duotone: `${dFill("M14.3 5.25a2.4 2.4 0 0 1 3.4 0l1.05 1.05a2.4 2.4 0 0 1 0 3.4l-8.95 8.95a3.5 3.5 0 0 1-1.7.93l-2.7.65a.9.9 0 0 1-1.08-1.08l.65-2.7a3.5 3.5 0 0 1 .93-1.7l8.4-9.5Z")}<path d="M14.3 5.25a2.4 2.4 0 0 1 3.4 0l1.05 1.05a2.4 2.4 0 0 1 0 3.4l-8.95 8.95a3.5 3.5 0 0 1-1.7.93l-2.7.65a.9.9 0 0 1-1.08-1.08l.65-2.7a3.5 3.5 0 0 1 .93-1.7l8.4-9.5Z"/><path d="m12.8 6.8 4.4 4.4"/>`,
    solid: `${sFill("M13.5 6.05 5.9 14.7a3.5 3.5 0 0 0-.93 1.7l-.65 2.7a.9.9 0 0 0 1.08 1.08l2.7-.65a3.5 3.5 0 0 0 1.7-.93l8.1-8.1-4.4-4.45Z")}${sSoft("M14.3 5.25a2.4 2.4 0 0 1 3.4 0l1.05 1.05a2.4 2.4 0 0 1 0 3.4l-.85.85-4.4-4.45.8-.85Z", 0.45)}`,
  },
  {
    name: "trash",
    labelKo: "삭제",
    category: "actions",
    keywords: ["trash", "delete", "remove", "삭제", "휴지통"],
    linear:
      '<path d="M4 6.75h16M9 6.75V5.4c0-1.2.9-2.15 2.1-2.15h1.8c1.2 0 2.1.95 2.1 2.15v1.35"/><path d="M5.75 6.75l.7 10.15c.18 2.65 1.35 3.85 4.05 3.85h3c2.7 0 3.87-1.2 4.05-3.85l.7-10.15"/><path d="M10 11v4.75M14 11v4.75"/>',
    duotone: `${dFill(TRASH_BODY)}<path d="M4 6.75h16M9 6.75V5.4c0-1.2.9-2.15 2.1-2.15h1.8c1.2 0 2.1.95 2.1 2.15v1.35"/><path d="M5.75 6.75l.7 10.15c.18 2.65 1.35 3.85 4.05 3.85h3c2.7 0 3.87-1.2 4.05-3.85l.7-10.15"/><path d="M10 11v4.75M14 11v4.75"/>`,
    solid: `${sFill("M5.75 7.4l.7 9.5c.18 2.65 1.35 3.85 4.05 3.85h3c2.7 0 3.87-1.2 4.05-3.85l.7-9.5H5.75ZM10 10.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5a.75.75 0 0 1 .75-.75Zm4 0a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5a.75.75 0 0 1 .75-.75Z")}<path d="M4.25 6.25h15.5M9 6.25V5.2c0-1.1.9-1.95 2.1-1.95h1.8c1.2 0 2.1.85 2.1 1.95v1.05" stroke-width="1.75"/>`,
  },
  {
    name: "copy",
    labelKo: "복사",
    category: "actions",
    keywords: ["copy", "duplicate", "clone", "복사", "복제"],
    linear: `<path d="${COPY_FRONT}"/><path d="M15.75 8C15.5 4.2 14.2 3.25 9.625 3.25 4.5 3.25 3.25 4.5 3.25 9.625c0 4.575.95 5.875 4.75 6.125"/>`,
    duotone: `${dFill(COPY_FRONT)}<path d="${COPY_FRONT}"/><path d="M15.75 8C15.5 4.2 14.2 3.25 9.625 3.25 4.5 3.25 3.25 4.5 3.25 9.625c0 4.575.95 5.875 4.75 6.125"/>`,
    solid: `${sSoft("M3.25 9.625C3.25 4.5 4.5 3.25 9.625 3.25S16 4.5 16 9.625 14.75 16 9.625 16 3.25 14.75 3.25 9.625Z", 0.35)}${sFill(COPY_FRONT)}`,
  },
  {
    name: "download",
    labelKo: "내려받기",
    category: "actions",
    keywords: ["download", "save", "export", "다운로드", "설치", "저장"],
    linear:
      '<path d="M12 4.25V15m0 0-3.75-3.6M12 15l3.75-3.6"/><path d="M4.25 15.25c0 3.3 1.3 4.5 7.75 4.5s7.75-1.2 7.75-4.5"/>',
    solid:
      '<path d="M12 4.25V15m0 0-3.75-3.6M12 15l3.75-3.6M4.25 15.25c0 3.3 1.3 4.5 7.75 4.5s7.75-1.2 7.75-4.5" stroke-width="2"/>',
  },
  {
    name: "upload",
    labelKo: "올리기",
    category: "actions",
    keywords: ["upload", "import", "업로드", "올리기"],
    linear:
      '<path d="M12 15.25V4.5m0 0-3.75 3.6M12 4.5l3.75 3.6"/><path d="M4.25 15.25c0 3.3 1.3 4.5 7.75 4.5s7.75-1.2 7.75-4.5"/>',
    solid:
      '<path d="M12 15.25V4.5m0 0-3.75 3.6M12 4.5l3.75 3.6M4.25 15.25c0 3.3 1.3 4.5 7.75 4.5s7.75-1.2 7.75-4.5" stroke-width="2"/>',
  },
  {
    name: "share",
    labelKo: "공유",
    category: "actions",
    keywords: ["share", "send", "공유", "보내기"],
    linear:
      '<circle cx="17.25" cy="6.25" r="2.5"/><circle cx="6.75" cy="12" r="2.5"/><circle cx="17.25" cy="17.75" r="2.5"/><path d="M8.95 10.8 15.05 7.45M8.95 13.2 15.05 16.55"/>',
    duotone: `${dCircle(17.25, 6.25, 2.5)}${dCircle(6.75, 12, 2.5)}${dCircle(17.25, 17.75, 2.5)}<circle cx="17.25" cy="6.25" r="2.5"/><circle cx="6.75" cy="12" r="2.5"/><circle cx="17.25" cy="17.75" r="2.5"/><path d="M8.95 10.8 15.05 7.45M8.95 13.2 15.05 16.55"/>`,
    solid:
      '<path d="M8.95 10.8 15.05 7.45M8.95 13.2 15.05 16.55" stroke-width="1.75" opacity="0.45"/><circle cx="17.25" cy="6.25" r="2.8" fill="currentColor" stroke="none"/><circle cx="6.75" cy="12" r="2.8" fill="currentColor" stroke="none"/><circle cx="17.25" cy="17.75" r="2.8" fill="currentColor" stroke="none"/>',
  },
  {
    name: "filter",
    labelKo: "필터",
    category: "actions",
    keywords: ["filter", "funnel", "필터", "거르기"],
    linear: `<path d="${FILTER_BODY}"/>`,
    duotone: `${dFill(FILTER_BODY)}<path d="${FILTER_BODY}"/>`,
    solid: sFill(FILTER_BODY),
  },
  {
    name: "sliders",
    labelKo: "세부 조절",
    category: "actions",
    keywords: ["sliders", "tuning", "options", "조절", "옵션", "설정"],
    linear:
      '<path d="M4 7.5h3M12 7.5h8M4 16.5h8M17 16.5h3"/><circle cx="9.5" cy="7.5" r="2.5"/><circle cx="14.5" cy="16.5" r="2.5"/>',
    duotone: `${dCircle(9.5, 7.5, 2.5)}${dCircle(14.5, 16.5, 2.5)}<path d="M4 7.5h3M12 7.5h8M4 16.5h8M17 16.5h3"/><circle cx="9.5" cy="7.5" r="2.5"/><circle cx="14.5" cy="16.5" r="2.5"/>`,
    solid:
      '<path d="M4 7.5h16M4 16.5h16" stroke-width="1.75" opacity="0.35"/><circle cx="9.5" cy="7.5" r="3" fill="currentColor" stroke="none"/><circle cx="14.5" cy="16.5" r="3" fill="currentColor" stroke="none"/>',
  },
  {
    name: "shuffle",
    labelKo: "무작위",
    category: "actions",
    keywords: ["shuffle", "random", "섞기", "랜덤"],
    linear:
      '<path d="M3.75 7.5h2.4c1.9 0 3.15.95 4.45 2.75l2.8 3.5c1.3 1.8 2.55 2.75 4.45 2.75h2.15"/><path d="M3.75 16.5h2.4c1.55 0 2.65-.65 3.7-1.9M14.1 9.4c1.05-1.25 2.15-1.9 3.75-1.9H20"/><path d="m17.5 5 2.5 2.5-2.5 2.5M17.5 14l2.5 2.5-2.5 2.5"/>',
    solid:
      '<path d="M3.75 7.5h2.4c1.9 0 3.15.95 4.45 2.75l2.8 3.5c1.3 1.8 2.55 2.75 4.45 2.75h2.15M3.75 16.5h2.4c1.55 0 2.65-.65 3.7-1.9M14.1 9.4c1.05-1.25 2.15-1.9 3.75-1.9H20M17.5 5l2.5 2.5-2.5 2.5M17.5 14l2.5 2.5-2.5 2.5" stroke-width="1.9"/>',
  },
  {
    name: "more-horizontal",
    labelKo: "더 보기(가로)",
    category: "actions",
    keywords: ["more", "ellipsis", "menu", "더보기"],
    linear: `${dot(6, 12, 1.35)}${dot(12, 12, 1.35)}${dot(18, 12, 1.35)}`,
    solid: `${dot(6, 12, 1.75)}${dot(12, 12, 1.75)}${dot(18, 12, 1.75)}`,
  },
  {
    name: "more-vertical",
    labelKo: "더 보기(세로)",
    category: "actions",
    keywords: ["more", "kebab", "menu", "더보기"],
    linear: `${dot(12, 6, 1.35)}${dot(12, 12, 1.35)}${dot(12, 18, 1.35)}`,
    solid: `${dot(12, 6, 1.75)}${dot(12, 12, 1.75)}${dot(12, 18, 1.75)}`,
  },

  // ---------- 3. 상태 · 알림 (10) ----------
  {
    name: "info",
    labelKo: "정보",
    category: "status",
    keywords: ["info", "information", "notice", "정보", "안내"],
    linear: `<circle cx="12" cy="12" r="9.25"/><path d="M12 11.75v4.5"/>${dot(12, 8.25)}`,
    duotone: `${dCircle(12, 12, 9.25)}<circle cx="12" cy="12" r="9.25"/><path d="M12 11.75v4.5"/>${dot(12, 8.25)}`,
    solid: sFill(
      "M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Zm0 4.45a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Zm0 3.8a.8.8 0 0 1 .8.8v4.2a.8.8 0 0 1-1.6 0v-4.2a.8.8 0 0 1 .8-.8Z",
    ),
  },
  {
    name: "check-circle",
    labelKo: "성공",
    category: "status",
    keywords: ["success", "check", "complete", "성공", "완료"],
    linear:
      '<circle cx="12" cy="12" r="9.25"/><path d="M8.25 12.4l1.95 1.95a1.15 1.15 0 0 0 1.65-.04l3.9-4.31"/>',
    duotone: `${dCircle(12, 12, 9.25)}<circle cx="12" cy="12" r="9.25"/><path d="M8.25 12.4l1.95 1.95a1.15 1.15 0 0 0 1.65-.04l3.9-4.31"/>`,
    solid: sFill(
      "M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Zm4.15 6.4a.78.78 0 0 0-1.12-1.08l-4.3 4.48-1.56-1.56a.78.78 0 1 0-1.1 1.1l2.12 2.12a.78.78 0 0 0 1.12-.02l4.84-5.04Z",
    ),
  },
  {
    name: "warning",
    labelKo: "주의",
    category: "status",
    keywords: ["warning", "caution", "alert", "주의", "경고"],
    linear: `<path d="${WARNING_TRI}"/><path d="M12 9.25v3.75"/>${dot(12, 16.25)}`,
    duotone: `${dFill(WARNING_TRI)}<path d="${WARNING_TRI}"/><path d="M12 9.25v3.75"/>${dot(12, 16.25)}`,
    solid: sFill(
      `${WARNING_TRI}M12 8.75a.8.8 0 0 0-.8.8v3.4a.8.8 0 0 0 1.6 0v-3.4a.8.8 0 0 0-.8-.8Zm0 6.5a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1Z`,
    ),
  },
  {
    name: "alert-circle",
    labelKo: "오류",
    category: "status",
    keywords: ["error", "danger", "alert", "오류", "위험"],
    linear: `<circle cx="12" cy="12" r="9.25"/><path d="M12 7.75v4.5"/>${dot(12, 15.75)}`,
    duotone: `${dCircle(12, 12, 9.25)}<circle cx="12" cy="12" r="9.25"/><path d="M12 7.75v4.5"/>${dot(12, 15.75)}`,
    solid: sFill(
      "M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Zm0 4.5a.8.8 0 0 1 .8.8v4.2a.8.8 0 0 1-1.6 0v-4.2a.8.8 0 0 1 .8-.8Zm0 7.45a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Z",
    ),
  },
  {
    name: "help-circle",
    labelKo: "도움말",
    category: "status",
    keywords: ["help", "question", "faq", "도움말", "질문"],
    linear: `<circle cx="12" cy="12" r="9.25"/><path d="M9.75 9.35a2.35 2.35 0 1 1 3.7 1.9c-.75.5-1.45.95-1.45 2"/>${dot(12, 16.25)}`,
    duotone: `${dCircle(12, 12, 9.25)}<circle cx="12" cy="12" r="9.25"/><path d="M9.75 9.35a2.35 2.35 0 1 1 3.7 1.9c-.75.5-1.45.95-1.45 2"/>${dot(12, 16.25)}`,
    solid: `${sSoft("M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Z", 0.24)}<path d="M9.75 9.35a2.35 2.35 0 1 1 3.7 1.9c-.75.5-1.45.95-1.45 2" stroke-width="1.9"/>${dot(12, 16.25, 1.15)}`,
  },
  {
    name: "bell",
    labelKo: "알림",
    category: "status",
    keywords: ["bell", "notification", "alarm", "알림", "종"],
    linear: `<path d="${BELL_BODY}"/><path d="M12 2.75v1.25M9.5 20.35a3.5 3.5 0 0 0 5 0"/>`,
    duotone: `${dFill(BELL_BODY)}<path d="${BELL_BODY}"/><path d="M12 2.75v1.25M9.5 20.35a3.5 3.5 0 0 0 5 0"/>`,
    solid: `${sFill(BELL_BODY)}<path d="M9.5 20.35a3.5 3.5 0 0 0 5 0" stroke-width="1.9"/>`,
  },
  {
    name: "clock",
    labelKo: "시계",
    category: "status",
    keywords: ["clock", "time", "schedule", "시간", "시계"],
    linear: '<circle cx="12" cy="12" r="9.25"/><path d="M12 7.5v4.5l3 2"/>',
    duotone: `${dCircle(12, 12, 9.25)}<circle cx="12" cy="12" r="9.25"/><path d="M12 7.5v4.5l3 2"/>`,
    solid: sFill(
      "M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Zm0 4a.8.8 0 0 1 .8.8v4.05l2.65 1.75a.8.8 0 0 1-.88 1.33l-3-2a.8.8 0 0 1-.37-.68V7.55a.8.8 0 0 1 .8-.8Z",
    ),
  },
  {
    name: "history",
    labelKo: "기록",
    category: "status",
    keywords: ["history", "activity", "recent", "기록", "활동", "최근"],
    linear:
      '<path d="M12 8v4l2.75 2"/><path d="M4.2 8.2A8.5 8.5 0 1 1 4.6 16"/><path d="M3.75 4.75V8.5h3.75"/>',
    duotone: `${dCircle(12, 12, 8.5)}<path d="M12 8v4l2.75 2"/><path d="M4.2 8.2A8.5 8.5 0 1 1 4.6 16"/><path d="M3.75 4.75V8.5h3.75"/>`,
    solid:
      '<path d="M12 8v4l2.75 2M4.2 8.2A8.5 8.5 0 1 1 4.6 16M3.75 4.75V8.5h3.75" stroke-width="1.95"/>',
  },
  {
    name: "star",
    labelKo: "즐겨찾기",
    category: "status",
    keywords: ["star", "favorite", "별", "즐겨찾기"],
    linear: `<path d="${STAR_PATH}"/>`,
    duotone: `${dFill(STAR_PATH)}<path d="${STAR_PATH}"/>`,
    solid: sFill(STAR_PATH),
  },
  {
    name: "sparkles",
    labelKo: "반짝임 · AI",
    category: "status",
    keywords: ["sparkles", "stars", "ai", "llm", "반짝", "자동"],
    linear: `<path d="${SPARKLE_BIG}"/><path d="M18.75 3.75v3.5M17 5.5h3.5"/>`,
    duotone: `${dFill(SPARKLE_BIG)}<path d="${SPARKLE_BIG}"/><path d="M18.75 3.75v3.5M17 5.5h3.5"/>`,
    solid: `${sFill(SPARKLE_BIG)}<path d="M18.75 3.75v3.5M17 5.5h3.5" stroke-width="1.85"/>`,
  },

  // ---------- 4. 탐색 · 레이아웃 (12) ----------
  {
    name: "home",
    labelKo: "홈",
    category: "navigation",
    keywords: ["home", "house", "main", "홈", "첫화면"],
    linear: `<path d="${HOME_BODY}"/><path d="M9.5 16.5h5"/>`,
    duotone: `${dFill(HOME_BODY)}<path d="${HOME_BODY}"/><path d="M9.5 16.5h5"/>`,
    solid: sFill(`${HOME_BODY}M9.5 15.5a.8.8 0 0 0 0 1.6h5a.8.8 0 0 0 0-1.6h-5Z`),
  },
  {
    name: "menu",
    labelKo: "메뉴",
    category: "navigation",
    keywords: ["menu", "hamburger", "메뉴", "목록"],
    linear: '<path d="M4.5 7h15M4.5 12h15M4.5 17h15"/>',
    solid: '<path d="M4.5 7h15M4.5 12h15M4.5 17h15" stroke-width="2.1"/>',
  },
  {
    name: "grid",
    labelKo: "격자 · 컴포넌트",
    category: "navigation",
    keywords: ["grid", "widget", "dashboard", "components", "격자", "대시보드", "개요"],
    linear:
      '<path d="M3.25 6.875C3.25 4.2 4.2 3.25 6.875 3.25S10.5 4.2 10.5 6.875 9.55 10.5 6.875 10.5 3.25 9.55 3.25 6.875Z"/><path d="M13.5 6.875C13.5 4.2 14.45 3.25 17.125 3.25S20.75 4.2 20.75 6.875 19.8 10.5 17.125 10.5 13.5 9.55 13.5 6.875Z"/><path d="M3.25 17.125C3.25 14.45 4.2 13.5 6.875 13.5S10.5 14.45 10.5 17.125 9.55 20.75 6.875 20.75 3.25 19.8 3.25 17.125Z"/><path d="M13.5 17.125C13.5 14.45 14.45 13.5 17.125 13.5S20.75 14.45 20.75 17.125 19.8 20.75 17.125 20.75 13.5 19.8 13.5 17.125Z"/>',
    duotone: `${dFill("M3.25 6.875C3.25 4.2 4.2 3.25 6.875 3.25S10.5 4.2 10.5 6.875 9.55 10.5 6.875 10.5 3.25 9.55 3.25 6.875Z")}${dFill("M13.5 17.125C13.5 14.45 14.45 13.5 17.125 13.5S20.75 14.45 20.75 17.125 19.8 20.75 17.125 20.75 13.5 19.8 13.5 17.125Z")}<path d="M3.25 6.875C3.25 4.2 4.2 3.25 6.875 3.25S10.5 4.2 10.5 6.875 9.55 10.5 6.875 10.5 3.25 9.55 3.25 6.875Z"/><path d="M13.5 6.875C13.5 4.2 14.45 3.25 17.125 3.25S20.75 4.2 20.75 6.875 19.8 10.5 17.125 10.5 13.5 9.55 13.5 6.875Z"/><path d="M3.25 17.125C3.25 14.45 4.2 13.5 6.875 13.5S10.5 14.45 10.5 17.125 9.55 20.75 6.875 20.75 3.25 19.8 3.25 17.125Z"/><path d="M13.5 17.125C13.5 14.45 14.45 13.5 17.125 13.5S20.75 14.45 20.75 17.125 19.8 20.75 17.125 20.75 13.5 19.8 13.5 17.125Z"/>`,
    solid: `${sFill("M3.25 6.875C3.25 4.2 4.2 3.25 6.875 3.25S10.5 4.2 10.5 6.875 9.55 10.5 6.875 10.5 3.25 9.55 3.25 6.875ZM13.5 17.125C13.5 14.45 14.45 13.5 17.125 13.5S20.75 14.45 20.75 17.125 19.8 20.75 17.125 20.75 13.5 19.8 13.5 17.125Z")}${sSoft("M13.5 6.875C13.5 4.2 14.45 3.25 17.125 3.25S20.75 4.2 20.75 6.875 19.8 10.5 17.125 10.5 13.5 9.55 13.5 6.875ZM3.25 17.125C3.25 14.45 4.2 13.5 6.875 13.5S10.5 14.45 10.5 17.125 9.55 20.75 6.875 20.75 3.25 19.8 3.25 17.125Z", 0.45)}`,
  },
  {
    name: "list",
    labelKo: "목록",
    category: "navigation",
    keywords: ["list", "toc", "outline", "목록", "목차"],
    linear: `<path d="M9 7h10.5M9 12h10.5M9 17h7.5"/>${dot(5.25, 7, 1.15)}${dot(5.25, 12, 1.15)}${dot(5.25, 17, 1.15)}`,
    solid: `<path d="M9 7h10.5M9 12h10.5M9 17h7.5" stroke-width="2"/>${dot(5.25, 7, 1.4)}${dot(5.25, 12, 1.4)}${dot(5.25, 17, 1.4)}`,
  },
  {
    name: "layers",
    labelKo: "레이어 · 토큰",
    category: "navigation",
    keywords: ["layers", "stack", "material", "레이어", "층", "재질"],
    linear:
      '<path d="M10.8 4.25a2.6 2.6 0 0 1 2.4 0l6.4 3.25c1.05.53 1.05 2.02 0 2.55l-6.4 3.25a2.6 2.6 0 0 1-2.4 0L4.4 10.05c-1.05-.53-1.05-2.02 0-2.55l6.4-3.25Z"/><path d="m4.25 13.25 6.55 3.35a2.6 2.6 0 0 0 2.4 0l6.55-3.35M4.25 16.75l6.55 3.35a2.6 2.6 0 0 0 2.4 0l6.55-3.35"/>',
    duotone: `${dFill("M10.8 4.25a2.6 2.6 0 0 1 2.4 0l6.4 3.25c1.05.53 1.05 2.02 0 2.55l-6.4 3.25a2.6 2.6 0 0 1-2.4 0L4.4 10.05c-1.05-.53-1.05-2.02 0-2.55l6.4-3.25Z")}<path d="M10.8 4.25a2.6 2.6 0 0 1 2.4 0l6.4 3.25c1.05.53 1.05 2.02 0 2.55l-6.4 3.25a2.6 2.6 0 0 1-2.4 0L4.4 10.05c-1.05-.53-1.05-2.02 0-2.55l6.4-3.25Z"/><path d="m4.25 13.25 6.55 3.35a2.6 2.6 0 0 0 2.4 0l6.55-3.35M4.25 16.75l6.55 3.35a2.6 2.6 0 0 0 2.4 0l6.55-3.35"/>`,
    solid: `${sFill("M10.8 4.25a2.6 2.6 0 0 1 2.4 0l6.4 3.25c1.05.53 1.05 2.02 0 2.55l-6.4 3.25a2.6 2.6 0 0 1-2.4 0L4.4 10.05c-1.05-.53-1.05-2.02 0-2.55l6.4-3.25Z")}<path d="m4.25 13.75 6.55 3.35a2.6 2.6 0 0 0 2.4 0l6.55-3.35M4.25 17.25l6.55 3.35a2.6 2.6 0 0 0 2.4 0l6.55-3.35" stroke-width="1.85" opacity="0.55"/>`,
  },
  {
    name: "sidebar",
    labelKo: "사이드바",
    category: "navigation",
    keywords: ["sidebar", "panel", "drawer", "사이드바", "패널"],
    flipRtl: true,
    linear: `<path d="${SQUIRCLE_18}"/><path d="M9.25 3.1v17.8"/>`,
    duotone: `${dFill("M3 12C3 4.3 4.3 3 9.25 3v18C4.3 21 3 19.7 3 12Z")}<path d="${SQUIRCLE_18}"/><path d="M9.25 3.1v17.8"/>`,
    solid: `${sSoft(SQUIRCLE_18, 0.25)}${sFill("M3 12C3 4.3 4.3 3 9.5 3v18C4.3 21 3 19.7 3 12Z")}`,
  },
  {
    name: "inbox",
    labelKo: "받은함",
    category: "navigation",
    keywords: ["inbox", "tray", "받은함", "수신함"],
    linear: `<path d="${SQUIRCLE_18}"/><path d="M3.15 13.25h4.4c.7 0 1.3.38 1.65 1l.6 1.05c.35.62.95 1 1.65 1h1.1c.7 0 1.3-.38 1.65-1l.6-1.05c.35-.62.95-1 1.65-1h4.4"/>`,
    duotone: `${dFill("M3.15 13.25h4.4c.7 0 1.3.38 1.65 1l.6 1.05c.35.62.95 1 1.65 1h1.1c.7 0 1.3-.38 1.65-1l.6-1.05c.35-.62.95-1 1.65-1h4.4C20.8 19.6 19.3 21 12 21s-8.8-1.4-8.85-7.75Z")}<path d="${SQUIRCLE_18}"/><path d="M3.15 13.25h4.4c.7 0 1.3.38 1.65 1l.6 1.05c.35.62.95 1 1.65 1h1.1c.7 0 1.3-.38 1.65-1l.6-1.05c.35-.62.95-1 1.65-1h4.4"/>`,
    solid: `${sSoft(SQUIRCLE_18, 0.25)}${sFill("M3.1 13.25h4.45c.7 0 1.3.38 1.65 1l.6 1.05c.35.62.95 1 1.65 1h1.1c.7 0 1.3-.38 1.65-1l.6-1.05c.35-.62.95-1 1.65-1h4.45C20.8 19.6 19.3 21 12 21s-8.8-1.4-8.9-7.75Z")}`,
  },
  {
    name: "bookmark",
    labelKo: "북마크",
    category: "navigation",
    keywords: ["bookmark", "save", "북마크", "보관"],
    linear: `<path d="${BOOKMARK_BODY}"/>`,
    duotone: `${dFill(BOOKMARK_BODY)}<path d="${BOOKMARK_BODY}"/>`,
    solid: sFill(BOOKMARK_BODY),
  },
  {
    name: "rocket",
    labelKo: "로켓 · 맨 위로",
    category: "navigation",
    keywords: ["rocket", "launch", "top", "로켓", "출시", "맨위로"],
    linear: `<path d="${ROCKET_BODY}"/><path d="M7.5 11.75 4.25 12.2l1.85 2.75M12.25 16.5l-.45 3.25-2.75-1.85M5.5 18.5l-1.5 1.5"/>${dot(14.5, 9.5, 1.35)}`,
    duotone: `${dFill(ROCKET_BODY)}<path d="${ROCKET_BODY}"/><path d="M7.5 11.75 4.25 12.2l1.85 2.75M12.25 16.5l-.45 3.25-2.75-1.85M5.5 18.5l-1.5 1.5"/>${dot(14.5, 9.5, 1.35)}`,
    solid: `${sFill(`${ROCKET_BODY}M14.5 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z`)}${sSoft("M7.5 11.75 3.9 12.25l2.2 3.15 1.4-3.65ZM12.25 16.5l-.5 3.6-3.15-2.2 3.65-1.4Z", 0.45)}`,
  },
  {
    name: "compass",
    labelKo: "탐색",
    category: "navigation",
    keywords: ["compass", "explore", "discover", "탐색", "나침반"],
    linear:
      '<circle cx="12" cy="12" r="9.25"/><path d="M15.4 8.6l-1.85 4.95a1.5 1.5 0 0 1-.88.88L7.7 16.3l1.85-4.95a1.5 1.5 0 0 1 .88-.88L15.4 8.6Z"/>',
    duotone: `${dCircle(12, 12, 9.25)}<circle cx="12" cy="12" r="9.25"/><path d="M15.4 8.6l-1.85 4.95a1.5 1.5 0 0 1-.88.88L7.7 16.3l1.85-4.95a1.5 1.5 0 0 1 .88-.88L15.4 8.6Z"/>`,
    solid: sFill(
      "M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Zm3.4 5.85-1.85 4.95a1.5 1.5 0 0 1-.88.88L7.7 16.3l1.85-4.95a1.5 1.5 0 0 1 .88-.88L15.4 8.6Z",
    ),
  },
  {
    name: "link",
    labelKo: "링크",
    category: "navigation",
    keywords: ["link", "url", "chain", "링크", "연결"],
    linear:
      '<path d="M10.25 13.75a4.25 4.25 0 0 0 6 0l2.75-2.75a4.25 4.25 0 0 0-6-6l-1.5 1.5"/><path d="M13.75 10.25a4.25 4.25 0 0 0-6 0L5 13a4.25 4.25 0 0 0 6 6l1.5-1.5"/>',
    solid:
      '<path d="M10.25 13.75a4.25 4.25 0 0 0 6 0l2.75-2.75a4.25 4.25 0 0 0-6-6l-1.5 1.5M13.75 10.25a4.25 4.25 0 0 0-6 0L5 13a4.25 4.25 0 0 0 6 6l1.5-1.5" stroke-width="2"/>',
  },
  {
    name: "tag",
    labelKo: "태그",
    category: "navigation",
    keywords: ["tag", "label", "price", "태그", "라벨", "분류"],
    linear: `<path d="${TAG_BODY}"/>${dot(8.5, 8.5, 1.15)}`,
    duotone: `${dFill(TAG_BODY)}<path d="${TAG_BODY}"/>${dot(8.5, 8.5, 1.15)}`,
    solid: sFill(`${TAG_BODY}M8.5 7.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z`),
  },

  // ---------- 5. 문서 · 일정 · 소통 (10) ----------
  {
    name: "calendar",
    labelKo: "달력 · 일정",
    category: "content",
    keywords: ["calendar", "date", "schedule", "달력", "일정", "날짜"],
    linear: `<path d="${CALENDAR_BODY}"/><path d="M8 2.75v3M16 2.75v3M3.35 10h17.3"/><path d="M8 14.75h3"/>${dot(15.5, 14.75, 1.1)}`,
    duotone: `${dFill(CALENDAR_TOP)}<path d="${CALENDAR_BODY}"/><path d="M8 2.75v3M16 2.75v3M3.35 10h17.3"/><path d="M8 14.75h3"/>${dot(15.5, 14.75, 1.1)}`,
    solid: sFill(
      "M8 2.5a.85.85 0 0 1 .85.85v1.4h6.3v-1.4a.85.85 0 0 1 1.7 0v1.55C20.25 5.4 21 7.2 21 12.75c0 7.05-1.3 8.25-9 8.25s-9-1.2-9-8.25c0-5.55.75-7.35 4.15-7.85V3.35A.85.85 0 0 1 8 2.5ZM6.5 9a.75.75 0 0 0 0 1.5h11a.75.75 0 0 0 0-1.5h-11ZM8 14a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5H8Zm7.5-.3a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1Z",
    ),
  },
  {
    name: "document",
    labelKo: "문서",
    category: "content",
    keywords: ["document", "file", "page", "docs", "문서", "파일"],
    linear: `<path d="${DOC_BODY}"/><path d="M8.25 9h7.5M8.25 12.75h7.5M8.25 16.5h4.25"/>`,
    duotone: `${dFill(DOC_BODY)}<path d="${DOC_BODY}"/><path d="M8.25 9h7.5M8.25 12.75h7.5M8.25 16.5h4.25"/>`,
    solid: sFill(
      `${DOC_BODY}M8.25 8.25a.75.75 0 0 0 0 1.5h7.5a.75.75 0 0 0 0-1.5h-7.5Zm0 3.75a.75.75 0 0 0 0 1.5h7.5a.75.75 0 0 0 0-1.5h-7.5Zm0 3.75a.75.75 0 0 0 0 1.5h4.25a.75.75 0 0 0 0-1.5H8.25Z`,
    ),
  },
  {
    name: "folder",
    labelKo: "폴더",
    category: "content",
    keywords: ["folder", "project", "directory", "폴더", "프로젝트"],
    linear: `<path d="${FOLDER_BODY}"/>`,
    duotone: `${dFill(FOLDER_BODY)}<path d="${FOLDER_BODY}"/>`,
    solid: sFill(`${FOLDER_BODY}M7.5 14.5a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5h-5Z`),
  },
  {
    name: "book",
    labelKo: "가이드 · 책",
    category: "content",
    keywords: ["book", "guide", "read", "intro", "소개", "책", "가이드"],
    linear:
      '<path d="M4 6.75C4 4.4 5.5 3.5 9.25 3.5h8.25c1.5 0 2.25.75 2.25 2.25v11.5c0 1.5-.75 2.25-2.25 2.25H7.25C5.1 19.5 4 18.4 4 16.5V6.75Z"/><path d="M4.25 16.75c0-1.35 1-2.25 2.75-2.25h12.5M8.75 8.25h6.5"/>',
    duotone: `${dFill("M4 6.75C4 4.4 5.5 3.5 9.25 3.5h8.25c1.5 0 2.25.75 2.25 2.25V14.5H7c-1.75 0-3 .9-3 2.25V6.75Z")}<path d="M4 6.75C4 4.4 5.5 3.5 9.25 3.5h8.25c1.5 0 2.25.75 2.25 2.25v11.5c0 1.5-.75 2.25-2.25 2.25H7.25C5.1 19.5 4 18.4 4 16.5V6.75Z"/><path d="M4.25 16.75c0-1.35 1-2.25 2.75-2.25h12.5M8.75 8.25h6.5"/>`,
    solid: `${sFill("M4 6.75C4 4.4 5.5 3.5 9.25 3.5h8.25c1.5 0 2.25.75 2.25 2.25V14.5H7c-1.75 0-3 .9-3 2.25V6.75Zm4.75.75a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Z")}${sSoft("M4 16.75c0-1.35 1.25-2.25 3-2.25h12.75v2.75c0 1.5-.75 2.25-2.25 2.25H7.25C5.1 19.5 4 18.4 4 16.75Z", 0.35)}`,
  },
  {
    name: "image",
    labelKo: "그림 · 갤러리",
    category: "content",
    keywords: ["image", "photo", "gallery", "illustration", "이미지", "그림", "일러스트"],
    linear: `<path d="${SQUIRCLE_18}"/><circle cx="9" cy="9" r="1.75"/><path d="M4.2 17.8l4.25-4.1a2 2 0 0 1 2.8 0l2.1 2.05a1.8 1.8 0 0 0 2.45.05l1.1-1a1.8 1.8 0 0 1 2.45.05l1.25 1.2"/>`,
    duotone: `${dFill(SQUIRCLE_18)}<path d="${SQUIRCLE_18}"/><circle cx="9" cy="9" r="1.75"/><path d="M4.2 17.8l4.25-4.1a2 2 0 0 1 2.8 0l2.1 2.05a1.8 1.8 0 0 0 2.45.05l1.1-1a1.8 1.8 0 0 1 2.45.05l1.25 1.2"/>`,
    solid: `${sSoft(SQUIRCLE_18, 0.25)}${sFill("M9 7.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM8.45 13.7 4 18c1.1 2.15 3.35 3 8 3 5.2 0 7.7-1.2 8.65-4.7l-1.3-1.25a1.8 1.8 0 0 0-2.45-.05l-1.1 1a1.8 1.8 0 0 1-2.45-.05l-2.1-2.25a2 2 0 0 0-2.8 0Z")}`,
  },
  {
    name: "mail",
    labelKo: "메일",
    category: "content",
    keywords: ["mail", "email", "message", "메일", "이메일"],
    linear: `<path d="${MAIL_BODY}"/><path d="m6.5 9.25 4.2 3.15a2.15 2.15 0 0 0 2.6 0l4.2-3.15"/>`,
    duotone: `${dFill(MAIL_BODY)}<path d="${MAIL_BODY}"/><path d="m6.5 9.25 4.2 3.15a2.15 2.15 0 0 0 2.6 0l4.2-3.15"/>`,
    solid: sFill(
      `${MAIL_BODY}M6.05 8.65a.75.75 0 0 1 1.05-.15l4.05 3.05a1.4 1.4 0 0 0 1.7 0l4.05-3.05a.75.75 0 1 1 .9 1.2l-4.05 3.05a2.9 2.9 0 0 1-3.5 0L6.2 9.7a.75.75 0 0 1-.15-1.05Z`,
    ),
  },
  {
    name: "message",
    labelKo: "대화 · 댓글",
    category: "content",
    keywords: ["message", "chat", "comment", "대화", "댓글", "메시지"],
    linear: `<path d="${MESSAGE_BODY}"/><path d="M8.5 10.25h7M8.5 13.75h4.25"/>`,
    duotone: `${dFill(MESSAGE_BODY)}<path d="${MESSAGE_BODY}"/><path d="M8.5 10.25h7M8.5 13.75h4.25"/>`,
    solid: sFill(
      `${MESSAGE_BODY}M8.5 9.5a.75.75 0 0 0 0 1.5h7a.75.75 0 0 0 0-1.5h-7Zm0 3.5a.75.75 0 0 0 0 1.5h4.25a.75.75 0 0 0 0-1.5H8.5Z`,
    ),
  },
  {
    name: "paperclip",
    labelKo: "첨부",
    category: "content",
    keywords: ["paperclip", "attach", "file", "첨부", "파일"],
    linear:
      '<path d="M16.75 11.25 10.5 17.5a3.7 3.7 0 0 1-5.25-5.25l7.25-7.25a2.5 2.5 0 0 1 3.55 3.55l-7 7a1.25 1.25 0 0 1-1.77-1.77l6.22-6.23"/>',
    solid:
      '<path d="M16.75 11.25 10.5 17.5a3.7 3.7 0 0 1-5.25-5.25l7.25-7.25a2.5 2.5 0 0 1 3.55 3.55l-7 7a1.25 1.25 0 0 1-1.77-1.77l6.22-6.23" stroke-width="1.9"/>',
  },
  {
    name: "code",
    labelKo: "코드",
    category: "content",
    keywords: ["code", "dev", "html", "코드", "개발"],
    linear:
      '<path d="M8.25 8.25 4.8 11.1a1.2 1.2 0 0 0 0 1.8l3.45 2.85M15.75 8.25l3.45 2.85a1.2 1.2 0 0 1 0 1.8l-3.45 2.85M13.5 5.75l-3 12.5"/>',
    solid:
      '<path d="M8.25 8.25 4.8 11.1a1.2 1.2 0 0 0 0 1.8l3.45 2.85M15.75 8.25l3.45 2.85a1.2 1.2 0 0 1 0 1.8l-3.45 2.85M13.5 5.75l-3 12.5" stroke-width="2"/>',
  },
  {
    name: "text",
    labelKo: "글꼴 · 문자",
    category: "content",
    keywords: ["text", "font", "typography", "글꼴", "문자", "타이포"],
    linear:
      '<path d="M5 7.5V6.25c0-1 .75-1.75 1.75-1.75h10.5c1 0 1.75.75 1.75 1.75V7.5M12 4.75V19.5M8.75 19.5h6.5"/>',
    solid:
      '<path d="M5 7.5V6.25c0-1 .75-1.75 1.75-1.75h10.5c1 0 1.75.75 1.75 1.75V7.5M12 4.75V19.5M8.75 19.5h6.5" stroke-width="2.1"/>',
  },

  // ---------- 6. 테마 · 디자인 (10) ----------
  {
    name: "sun",
    labelKo: "라이트 모드",
    category: "design",
    keywords: ["sun", "light", "bright", "밝게", "라이트", "해"],
    linear:
      '<circle cx="12" cy="12" r="5"/><path d="M12 2.75V4M12 20v1.25M2.75 12H4M20 12h1.25M5.46 5.46l.9.9M17.64 17.64l.9.9M18.54 5.46l-.9.9M6.36 17.64l-.9.9"/>',
    duotone: `${dCircle(12, 12, 5)}<circle cx="12" cy="12" r="5"/><path d="M12 2.75V4M12 20v1.25M2.75 12H4M20 12h1.25M5.46 5.46l.9.9M17.64 17.64l.9.9M18.54 5.46l-.9.9M6.36 17.64l-.9.9"/>`,
    solid:
      '<circle cx="12" cy="12" r="5.25" fill="currentColor" stroke="none"/><path d="M12 2.75V4M12 20v1.25M2.75 12H4M20 12h1.25M5.46 5.46l.9.9M17.64 17.64l.9.9M18.54 5.46l-.9.9M6.36 17.64l-.9.9" stroke-width="2"/>',
  },
  {
    name: "moon",
    labelKo: "다크 모드",
    category: "design",
    keywords: ["moon", "dark", "night", "어둡게", "다크", "달"],
    linear: `<path d="${MOON_BODY}"/>`,
    duotone: `${dFill(MOON_BODY)}<path d="${MOON_BODY}"/>`,
    solid: sFill(MOON_BODY),
  },
  {
    name: "monitor",
    labelKo: "시스템 · 화면",
    category: "design",
    keywords: ["monitor", "system", "desktop", "시스템", "모니터", "데스크톱"],
    linear: `<path d="${MONITOR_BODY}"/><path d="M12 17.25V20.5M8.5 20.5h7"/>`,
    duotone: `${dFill(MONITOR_BODY)}<path d="${MONITOR_BODY}"/><path d="M12 17.25V20.5M8.5 20.5h7"/>`,
    solid: `${sFill(MONITOR_BODY)}<path d="M12 17.25V20.5M8.5 20.5h7" stroke-width="1.9"/>`,
  },
  {
    name: "palette",
    labelKo: "색 · 팔레트",
    category: "design",
    keywords: ["palette", "color", "theme", "색", "테마", "팔레트"],
    linear: `<path d="${PALETTE_BODY}"/>${dot(8.25, 10.5, 1.05)}${dot(11.25, 7.5, 1.05)}${dot(15.5, 8.5, 1.05)}${dot(7.75, 14.5, 1.05)}`,
    duotone: `${dFill(PALETTE_BODY)}<path d="${PALETTE_BODY}"/>${dot(8.25, 10.5, 1.05)}${dot(11.25, 7.5, 1.05)}${dot(15.5, 8.5, 1.05)}${dot(7.75, 14.5, 1.05)}`,
    solid: sFill(
      `${PALETTE_BODY}M8.25 9.35a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm3-3a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm4.25 1a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm-7.75 6a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z`,
    ),
  },
  {
    name: "wand",
    labelKo: "커스터마이징",
    category: "design",
    keywords: ["wand", "magic", "customize", "커스터마이징", "마법", "꾸미기"],
    linear:
      '<path d="M4.2 19.8a1.55 1.55 0 0 1 0-2.2l9.75-9.75a1.55 1.55 0 0 1 2.2 2.2L6.4 19.8a1.55 1.55 0 0 1-2.2 0Z"/><path d="M12.2 9.6l2.2 2.2M17 3.25v2.5M15.75 4.5h2.5M19.5 11.25v2M18.5 12.25h2M7.5 4.75v2M6.5 5.75h2"/>',
    duotone: `${dFill("M4.2 19.8a1.55 1.55 0 0 1 0-2.2l9.75-9.75a1.55 1.55 0 0 1 2.2 2.2L6.4 19.8a1.55 1.55 0 0 1-2.2 0Z")}<path d="M4.2 19.8a1.55 1.55 0 0 1 0-2.2l9.75-9.75a1.55 1.55 0 0 1 2.2 2.2L6.4 19.8a1.55 1.55 0 0 1-2.2 0Z"/><path d="M12.2 9.6l2.2 2.2M17 3.25v2.5M15.75 4.5h2.5M19.5 11.25v2M18.5 12.25h2M7.5 4.75v2M6.5 5.75h2"/>`,
    solid: `${sFill("M4.2 19.8a1.55 1.55 0 0 1 0-2.2l9.75-9.75a1.55 1.55 0 0 1 2.2 2.2L6.4 19.8a1.55 1.55 0 0 1-2.2 0Z")}<path d="M17 3.25v2.5M15.75 4.5h2.5M19.5 11.25v2M18.5 12.25h2M7.5 4.75v2M6.5 5.75h2" stroke-width="1.85"/>`,
  },
  {
    name: "ruler",
    labelKo: "모양 · 치수",
    category: "design",
    keywords: ["ruler", "shape", "size", "radius", "모양", "치수", "자"],
    linear:
      '<path d="M5.25 14.5 14.5 5.25a2.4 2.4 0 0 1 3.4 0l.85.85a2.4 2.4 0 0 1 0 3.4L9.5 18.75a2.4 2.4 0 0 1-3.4 0l-.85-.85a2.4 2.4 0 0 1 0-3.4Z"/><path d="m12.75 7.25 1.5 1.5M10 10l1.5 1.5M7.25 12.75l1.5 1.5"/>',
    duotone: `${dFill("M5.25 14.5 14.5 5.25a2.4 2.4 0 0 1 3.4 0l.85.85a2.4 2.4 0 0 1 0 3.4L9.5 18.75a2.4 2.4 0 0 1-3.4 0l-.85-.85a2.4 2.4 0 0 1 0-3.4Z")}<path d="M5.25 14.5 14.5 5.25a2.4 2.4 0 0 1 3.4 0l.85.85a2.4 2.4 0 0 1 0 3.4L9.5 18.75a2.4 2.4 0 0 1-3.4 0l-.85-.85a2.4 2.4 0 0 1 0-3.4Z"/><path d="m12.75 7.25 1.5 1.5M10 10l1.5 1.5M7.25 12.75l1.5 1.5"/>`,
    solid: `${sSoft("M5.25 14.5 14.5 5.25a2.4 2.4 0 0 1 3.4 0l.85.85a2.4 2.4 0 0 1 0 3.4L9.5 18.75a2.4 2.4 0 0 1-3.4 0l-.85-.85a2.4 2.4 0 0 1 0-3.4Z", 0.28)}<path d="M5.25 14.5 14.5 5.25a2.4 2.4 0 0 1 3.4 0l.85.85a2.4 2.4 0 0 1 0 3.4L9.5 18.75a2.4 2.4 0 0 1-3.4 0l-.85-.85a2.4 2.4 0 0 1 0-3.4ZM12.75 7.25l1.5 1.5M10 10l1.5 1.5M7.25 12.75l1.5 1.5" stroke-width="1.75"/>`,
  },
  {
    name: "scale",
    labelKo: "배율",
    category: "design",
    keywords: ["scale", "resize", "zoom", "배율", "크기"],
    linear:
      '<path d="M14.75 4.25h4a1 1 0 0 1 1 1v4M19.25 4.75 13.75 10.25M9.25 19.75h-4a1 1 0 0 1-1-1v-4M4.75 19.25l5.5-5.5"/>',
    solid:
      '<path d="M14.75 4.25h4a1 1 0 0 1 1 1v4M19.25 4.75 13.75 10.25M9.25 19.75h-4a1 1 0 0 1-1-1v-4M4.75 19.25l5.5-5.5" stroke-width="2"/>',
  },
  {
    name: "shapes",
    labelKo: "에셋 · 도형",
    category: "design",
    keywords: ["shapes", "assets", "icons", "art", "에셋", "자산", "도형"],
    linear:
      '<circle cx="16.5" cy="7.5" r="3.75"/><path d="M3.75 16.75C3.75 13.95 4.7 13 7.5 13s3.75.95 3.75 3.75-.95 3.75-3.75 3.75-3.75-.95-3.75-3.75Z"/><path d="M6.4 4.85c.55-.95 1.65-.95 2.2 0l2.45 4.15c.55.9-.1 2.05-1.1 2.05H5.05c-1 0-1.65-1.15-1.1-2.05L6.4 4.85Z"/><path d="M14 14.5l5 5M19 14.5l-5 5"/>',
    duotone: `${dCircle(16.5, 7.5, 3.75)}${dFill("M3.75 16.75C3.75 13.95 4.7 13 7.5 13s3.75.95 3.75 3.75-.95 3.75-3.75 3.75-3.75-.95-3.75-3.75Z")}<circle cx="16.5" cy="7.5" r="3.75"/><path d="M3.75 16.75C3.75 13.95 4.7 13 7.5 13s3.75.95 3.75 3.75-.95 3.75-3.75 3.75-3.75-.95-3.75-3.75Z"/><path d="M6.4 4.85c.55-.95 1.65-.95 2.2 0l2.45 4.15c.55.9-.1 2.05-1.1 2.05H5.05c-1 0-1.65-1.15-1.1-2.05L6.4 4.85Z"/><path d="M14 14.5l5 5M19 14.5l-5 5"/>`,
    solid: `<circle cx="16.5" cy="7.5" r="3.9" fill="currentColor" stroke="none"/>${sFill("M3.75 16.75C3.75 13.95 4.7 13 7.5 13s3.75.95 3.75 3.75-.95 3.75-3.75 3.75-3.75-.95-3.75-3.75Z")}${sSoft("M6.4 4.85c.55-.95 1.65-.95 2.2 0l2.45 4.15c.55.9-.1 2.05-1.1 2.05H5.05c-1 0-1.65-1.15-1.1-2.05L6.4 4.85Z", 0.45)}<path d="M14.25 14.75l4.5 4.5M18.75 14.75l-4.5 4.5" stroke-width="2"/>`,
  },
  {
    name: "atom",
    labelKo: "원자 · 리액트",
    category: "design",
    keywords: ["atom", "react", "science", "원자", "리액트"],
    linear: `<ellipse cx="12" cy="12" rx="9" ry="3.75" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.75" transform="rotate(150 12 12)"/>${dot(12, 12, 1.5)}`,
    duotone: `${dCircle(12, 12, 4.5)}<ellipse cx="12" cy="12" rx="9" ry="3.75" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.75" transform="rotate(150 12 12)"/>${dot(12, 12, 1.5)}`,
    solid: `<ellipse cx="12" cy="12" rx="9" ry="3.75" transform="rotate(30 12 12)" stroke-width="1.9"/><ellipse cx="12" cy="12" rx="9" ry="3.75" transform="rotate(150 12 12)" stroke-width="1.9"/>${dot(12, 12, 2.2)}`,
  },
  {
    name: "shield",
    labelKo: "방패 · 보안",
    category: "design",
    keywords: ["shield", "security", "angular", "보안", "보호", "앵귤러"],
    linear: `<path d="${SHIELD_BODY}"/>`,
    duotone: `${dFill(SHIELD_BODY)}<path d="${SHIELD_BODY}"/>`,
    solid: sFill(SHIELD_BODY),
  },

  // ---------- 7. 사용자 · 보안 · 시스템 (8) ----------
  {
    name: "settings",
    labelKo: "설정",
    category: "system",
    keywords: ["settings", "gear", "cog", "preferences", "설정", "환경설정"],
    linear: `<path d="${GEAR_PATH}"/><circle cx="12" cy="12" r="2.85"/>`,
    duotone: `${dFill(GEAR_PATH)}<path d="${GEAR_PATH}"/><circle cx="12" cy="12" r="2.85"/>`,
    solid: sFill(`${GEAR_PATH}M12 8.85a3.15 3.15 0 1 0 0 6.3 3.15 3.15 0 0 0 0-6.3Z`),
  },
  {
    name: "user",
    labelKo: "사용자",
    category: "system",
    keywords: ["user", "person", "profile", "avatar", "사용자", "프로필", "아바타"],
    linear:
      '<circle cx="12" cy="7.75" r="3.75"/><path d="M5 19.25c0-3.25 3.1-5 7-5s7 1.75 7 5c0 .7-.55 1.25-1.25 1.25H6.25C5.55 20.5 5 19.95 5 19.25Z"/>',
    duotone: `${dCircle(12, 7.75, 3.75)}${dFill("M5 19.25c0-3.25 3.1-5 7-5s7 1.75 7 5c0 .7-.55 1.25-1.25 1.25H6.25C5.55 20.5 5 19.95 5 19.25Z")}<circle cx="12" cy="7.75" r="3.75"/><path d="M5 19.25c0-3.25 3.1-5 7-5s7 1.75 7 5c0 .7-.55 1.25-1.25 1.25H6.25C5.55 20.5 5 19.95 5 19.25Z"/>`,
    solid: `<circle cx="12" cy="7.75" r="4" fill="currentColor" stroke="none"/>${sFill("M4.75 19.25c0-3.45 3.2-5.25 7.25-5.25s7.25 1.8 7.25 5.25c0 .75-.6 1.25-1.35 1.25H6.1c-.75 0-1.35-.5-1.35-1.25Z")}`,
  },
  {
    name: "users",
    labelKo: "팀 · 구성원",
    category: "system",
    keywords: ["users", "team", "group", "members", "팀", "구성원"],
    linear:
      '<circle cx="9.25" cy="8" r="3.25"/><path d="M3.5 19.25c0-2.9 2.55-4.5 5.75-4.5s5.75 1.6 5.75 4.5c0 .65-.5 1.25-1.15 1.25H4.65c-.65 0-1.15-.6-1.15-1.25Z"/><path d="M15.75 5.5a2.75 2.75 0 0 1 0 5.5M17 15.1c2.1.45 3.5 1.75 3.5 4.15 0 .65-.5 1.25-1.15 1.25h-1.6"/>',
    duotone: `${dCircle(9.25, 8, 3.25)}${dFill("M3.5 19.25c0-2.9 2.55-4.5 5.75-4.5s5.75 1.6 5.75 4.5c0 .65-.5 1.25-1.15 1.25H4.65c-.65 0-1.15-.6-1.15-1.25Z")}<circle cx="9.25" cy="8" r="3.25"/><path d="M3.5 19.25c0-2.9 2.55-4.5 5.75-4.5s5.75 1.6 5.75 4.5c0 .65-.5 1.25-1.15 1.25H4.65c-.65 0-1.15-.6-1.15-1.25Z"/><path d="M15.75 5.5a2.75 2.75 0 0 1 0 5.5M17 15.1c2.1.45 3.5 1.75 3.5 4.15 0 .65-.5 1.25-1.15 1.25h-1.6"/>`,
    solid: `${sSoft("M15.75 5.4a2.9 2.9 0 1 1 0 5.8 2.9 2.9 0 0 1 0-5.8Zm1.2 9.45c2.25.4 3.8 1.85 3.8 4.4 0 .7-.55 1.25-1.25 1.25h-2.85c.18-.4.28-.85.28-1.3 0-1.75-.55-3.25-1.65-4.25.55-.1 1.1-.15 1.67-.1Z", 0.4)}<circle cx="9.25" cy="8" r="3.45" fill="currentColor" stroke="none"/>${sFill("M3.25 19.25c0-3.1 2.7-4.75 6-4.75s6 1.65 6 4.75c0 .7-.55 1.25-1.25 1.25H4.5c-.7 0-1.25-.55-1.25-1.25Z")}`,
  },
  {
    name: "lock",
    labelKo: "잠금",
    category: "system",
    keywords: ["lock", "password", "private", "잠금", "비밀번호", "비공개"],
    linear: `<path d="${LOCK_BODY}"/><path d="M8.25 10V7.75a3.75 3.75 0 0 1 7.5 0V10M12 14.5v2"/>`,
    duotone: `${dFill(LOCK_BODY)}<path d="${LOCK_BODY}"/><path d="M8.25 10V7.75a3.75 3.75 0 0 1 7.5 0V10M12 14.5v2"/>`,
    solid: `<path d="M8.25 10.25V7.75a3.75 3.75 0 0 1 7.5 0v2.5" stroke-width="1.9"/>${sFill(`${LOCK_BODY}M12 13.75a.85.85 0 0 0-.85.85v1.8a.85.85 0 0 0 1.7 0v-1.8a.85.85 0 0 0-.85-.85Z`)}`,
  },
  {
    name: "eye",
    labelKo: "보기",
    category: "system",
    keywords: ["eye", "show", "visible", "preview", "보기", "미리보기"],
    linear:
      '<path d="M2.75 12c1.85-3.85 5.15-6.25 9.25-6.25S19.4 8.15 21.25 12c-1.85 3.85-5.15 6.25-9.25 6.25S4.6 15.85 2.75 12Z"/><circle cx="12" cy="12" r="2.75"/>',
    duotone: `${dFill("M2.75 12c1.85-3.85 5.15-6.25 9.25-6.25S19.4 8.15 21.25 12c-1.85 3.85-5.15 6.25-9.25 6.25S4.6 15.85 2.75 12Z")}<path d="M2.75 12c1.85-3.85 5.15-6.25 9.25-6.25S19.4 8.15 21.25 12c-1.85 3.85-5.15 6.25-9.25 6.25S4.6 15.85 2.75 12Z"/><circle cx="12" cy="12" r="2.75"/>`,
    solid: sFill(
      "M2.75 12c1.85-3.85 5.15-6.25 9.25-6.25S19.4 8.15 21.25 12c-1.85 3.85-5.15 6.25-9.25 6.25S4.6 15.85 2.75 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    ),
  },
  {
    name: "eye-off",
    labelKo: "숨기기",
    category: "system",
    keywords: ["eye-off", "hide", "hidden", "password", "숨기기", "가리기"],
    linear:
      '<path d="M4.25 4.25 19.75 19.75"/><path d="M10.35 5.9A9.7 9.7 0 0 1 12 5.75c4.1 0 7.4 2.4 9.25 6.25a11.5 11.5 0 0 1-3.1 4.05M14.3 18.05A9.7 9.7 0 0 1 12 18.25c-4.1 0-7.4-2.4-9.25-6.25a11.7 11.7 0 0 1 3.7-4.45"/><path d="M9.9 10.2a2.75 2.75 0 0 0 3.9 3.9"/>',
    solid:
      '<path d="M4.25 4.25 19.75 19.75M10.35 5.9A9.7 9.7 0 0 1 12 5.75c4.1 0 7.4 2.4 9.25 6.25a11.5 11.5 0 0 1-3.1 4.05M14.3 18.05A9.7 9.7 0 0 1 12 18.25c-4.1 0-7.4-2.4-9.25-6.25a11.7 11.7 0 0 1 3.7-4.45M9.9 10.2a2.75 2.75 0 0 0 3.9 3.9" stroke-width="1.9"/>',
  },
  {
    name: "keyboard",
    labelKo: "키보드",
    category: "system",
    keywords: ["keyboard", "shortcut", "a11y", "키보드", "단축키"],
    linear: `<path d="${KEYBOARD_BODY}"/><path d="M8.5 15.25h7"/>${dot(7, 9.75, 0.95)}${dot(10.3, 9.75, 0.95)}${dot(13.7, 9.75, 0.95)}${dot(17, 9.75, 0.95)}`,
    duotone: `${dFill(KEYBOARD_BODY)}<path d="${KEYBOARD_BODY}"/><path d="M8.5 15.25h7"/>${dot(7, 9.75, 0.95)}${dot(10.3, 9.75, 0.95)}${dot(13.7, 9.75, 0.95)}${dot(17, 9.75, 0.95)}`,
    solid: sFill(
      `${KEYBOARD_BODY}M7 8.75a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3.3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3.4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3.3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-8.5 5.75a.75.75 0 0 0 0 1.5h7a.75.75 0 0 0 0-1.5h-7Z`,
    ),
  },
  {
    name: "accessibility",
    labelKo: "접근성",
    category: "system",
    keywords: ["accessibility", "a11y", "universal", "접근성"],
    linear: `<circle cx="12" cy="12" r="9.25"/>${dot(12, 7.6, 1.15)}<path d="M7.75 10.6c2.6.55 5.9.55 8.5 0M12 11.15v2.6m0 0-2.1 3.35M12 13.75l2.1 3.35"/>`,
    duotone: `${dCircle(12, 12, 9.25)}<circle cx="12" cy="12" r="9.25"/>${dot(12, 7.6, 1.15)}<path d="M7.75 10.6c2.6.55 5.9.55 8.5 0M12 11.15v2.6m0 0-2.1 3.35M12 13.75l2.1 3.35"/>`,
    solid: `${sSoft("M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Z", 0.24)}${dot(12, 7.6, 1.35)}<path d="M7.75 10.6c2.6.55 5.9.55 8.5 0M12 11.15v2.6m0 0-2.1 3.35M12 13.75l2.1 3.35" stroke-width="1.85"/>`,
  },
] as const satisfies readonly IconDefinition[];

/** 지원하는 아이콘 이름 유니온 타입. */
export type IconName = (typeof ICONS)[number]["name"];

/** 아이콘 이름 목록(80종). */
export const ICON_NAMES: readonly IconName[] = ICONS.map((icon) => icon.name);

/** 이름으로 아이콘 정의를 바로 찾는 사전. */
export const ICON_MAP: Readonly<Record<IconName, IconDefinition<IconName>>> = Object.fromEntries(
  ICONS.map((icon) => [icon.name, icon]),
) as unknown as Readonly<Record<IconName, IconDefinition<IconName>>>;

export interface RenderIconOptions {
  /** 표현. 기본값은 `linear`다. */
  variant?: IconVariant;
  /** 크기(px 숫자나 CSS 길이 문자열). 생략하면 바깥 CSS 크기를 따른다. */
  size?: number | string;
  /** 선 굵기. 기본값은 `1.5`다. */
  strokeWidth?: number;
  /** 바깥 `<svg>`에 더할 클래스. */
  className?: string;
  /** 단독 의미 아이콘일 때 붙일 접근성 이름. 생략하면 `aria-hidden="true"`를 붙인다. */
  label?: string;
}

function escapeAttr(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

/** 이름으로 아이콘 정의를 가져온다. */
export function getIcon(name: IconName): IconDefinition<IconName> {
  return ICON_MAP[name];
}

/** 분류별 아이콘 목록을 돌려준다. 분류를 생략하면 전체 80종이다. */
export function listIcons(category?: IconCategory): readonly IconDefinition<IconName>[] {
  return category ? ICONS.filter((icon) => icon.category === category) : ICONS;
}

/** 아이콘의 안쪽 SVG 문자열만 돌려준다. */
export function iconBody(name: IconName, variant: IconVariant = "linear"): string {
  const icon = ICON_MAP[name];
  if (variant === "duotone") return icon.duotone ?? icon.linear;
  if (variant === "solid") return icon.solid ?? icon.linear;
  return icon.linear;
}

/** 완성된 `<svg>…</svg>` 문자열을 만든다. */
export function renderIconSvg(name: IconName, options?: RenderIconOptions): string {
  const icon = ICON_MAP[name];
  const variant = options?.variant ?? "linear";
  const strokeWidth = options?.strokeWidth ?? 1.5;
  const body = iconBody(name, variant);
  const attrs: string[] = [
    'xmlns="http://www.w3.org/2000/svg"',
    'viewBox="0 0 24 24"',
    'fill="none"',
    'stroke="currentColor"',
    `stroke-width="${strokeWidth}"`,
    'stroke-linecap="round"',
    'stroke-linejoin="round"',
  ];

  if (options?.size !== undefined) {
    const size = escapeAttr(String(options.size));
    attrs.push(`width="${size}"`, `height="${size}"`);
  }
  if (options?.className) attrs.push(`class="${escapeAttr(options.className)}"`);
  if ("flipRtl" in icon && icon.flipRtl) attrs.push('data-flip-rtl=""');
  if (options?.label) {
    attrs.push('role="img"', `aria-label="${escapeAttr(options.label)}"`);
  } else {
    attrs.push('aria-hidden="true"', 'focusable="false"');
  }

  return `<svg ${attrs.join(" ")}>${body}</svg>`;
}

/** `<img>`나 CSS `mask`에 바로 넣을 수 있는 data URI를 만든다. */
export function iconDataUri(name: IconName, options?: RenderIconOptions): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderIconSvg(name, options))}`;
}

/**
 * `@haekii-studio/ui/core/icons`의 `configureIcons()`에 바로 넘길 수 있는 10종 묶음을 만든다.
 * 컴포넌트 기본 내장 아이콘 전체를 원하는 표현(`linear` · `duotone` · `solid`)으로 통일할 때 쓴다.
 */
export function iconsForCore(variant: IconVariant = "linear") {
  return {
    calendar: renderIconSvg("calendar", { variant }),
    close: renderIconSvg("close", { variant }),
    check: renderIconSvg("check", { variant }),
    "chevron-down": renderIconSvg("chevron-down", { variant }),
    "chevron-left": renderIconSvg("chevron-left", { variant }),
    "chevron-right": renderIconSvg("chevron-right", { variant }),
    info: renderIconSvg("info", { variant }),
    success: renderIconSvg("check-circle", { variant }),
    warning: renderIconSvg("warning", { variant }),
    danger: renderIconSvg("alert-circle", { variant }),
  } as const;
}
