/**
 * 기본 아바타 프리셋. 사진이 없는 사람·팀에 붙일 그림을 외부 이미지 없이 SVG 글자로 만든다.
 * 오로라 그라데이션(aura) · 파스텔 말랑(pastel) · 컬러 표정 타일(tile) 세 스타일이 12종씩, 모두 36종이다.
 * 모든 그림은 viewBox="0 0 128 128"의 정사각이라 아바타의 원형·둥근 사각형 칸에 그대로 맞는다.
 *
 * @example
 * ```ts
 * import { avatarPresetDataUri, pickAvatar } from "@haekii-studio/ui/assets/avatars";
 *
 * // 같은 시드(사용자 id·이메일 등)는 늘 같은 그림이 된다.
 * const src = avatarPresetDataUri({ style: "pastel", seed: user.id });
 * const { name, svg } = pickAvatar(user.id, "tile");
 * ```
 */
import { fnv1a } from "./hash.js";

export const AVATAR_PRESET_STYLES = ["aura", "pastel", "tile"] as const;
export type AvatarPresetStyle = (typeof AVATAR_PRESET_STYLES)[number];

/** 방사형 그라데이션 한 겹: 색, 중심 x·y(%), 반지름(%). */
type Glow = readonly [color: string, cx: number, cy: number, r: number];

export interface AuraRecipe {
  readonly id: string;
  readonly name: string;
  readonly base: string;
  readonly g1: Glow;
  readonly g2: Glow;
  readonly g3: Glow;
  /** 얼굴 묶음을 기울이는 각도(도) */
  readonly rot: number;
  readonly bangs: string;
  readonly face: string;
}

export interface PastelRecipe {
  readonly id: string;
  readonly name: string;
  readonly bg: string;
  readonly fill: string;
  readonly shape: string;
  readonly face: string;
}

export interface TileRecipe {
  readonly id: string;
  readonly name: string;
  readonly bg: string;
  readonly face: string;
}

/** 프리셋 하나의 요약. index는 그 스타일 안의 0부터 세는 순서다. */
export interface AvatarPreset {
  readonly id: string;
  readonly name: string;
  readonly style: AvatarPresetStyle;
  readonly index: number;
}

export const AURA_PRESETS: readonly AuraRecipe[] = [
  {
    id: "aura-01",
    name: "피치 오로라",
    base: "#FFE4C4",
    g1: ["#FF7B6E", 28, 72, 62],
    g2: ["#FFE88A", 76, 30, 56],
    g3: ["#9DE3C4", 82, 82, 48],
    rot: -6,
    bangs: `<path d="M40 9 Q46 28 58 17 Q65 30 78 14 Q86 24 92 10" fill="none" stroke="#16181D" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    face: `<circle cx="54" cy="65" r="3.8" fill="#16181D"/><circle cx="74" cy="63" r="3.8" fill="#16181D"/><path d="M56 76 Q64 87 72 75" fill="none" stroke="#16181D" stroke-width="4.8" stroke-linecap="round"/>`,
  },
  {
    id: "aura-02",
    name: "스카이 윙크",
    base: "#DFF3FF",
    g1: ["#62B8FF", 76, 76, 62],
    g2: ["#B6A4FF", 22, 34, 54],
    g3: ["#FFFFFF", 28, 74, 42],
    rot: 7,
    bangs: `<path d="M36 12 Q47 28 58 14 Q68 29 82 12" fill="none" stroke="#16181D" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    face: `<circle cx="53" cy="66" r="3.8" fill="#16181D"/><path d="M69 65 Q75 59 80 65" fill="none" stroke="#16181D" stroke-width="4.4" stroke-linecap="round"/><path d="M56 77 Q64 86 73 77" fill="none" stroke="#16181D" stroke-width="4.8" stroke-linecap="round"/>`,
  },
  {
    id: "aura-03",
    name: "라벤더 메롱",
    base: "#D9DCFF",
    g1: ["#A67EFF", 76, 44, 60],
    g2: ["#5AD8D0", 26, 78, 60],
    g3: ["#89C4FF", 48, 22, 50],
    rot: -7,
    bangs: `<path d="M44 10 Q50 26 60 15 Q68 27 77 15 Q83 25 90 12" fill="none" stroke="#16181D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    face: `<circle cx="54" cy="63" r="3.8" fill="#16181D"/><circle cx="75" cy="63" r="3.8" fill="#16181D"/><path d="M55 76 Q65 82 75 75" fill="none" stroke="#16181D" stroke-width="4.6" stroke-linecap="round"/><path d="M62 79 Q64 91 71 84 Q73 79 69 77" fill="#FF8FA3" stroke="#16181D" stroke-width="3.6" stroke-linejoin="round"/>`,
  },
  {
    id: "aura-04",
    name: "살구 코지",
    base: "#FFF1D4",
    g1: ["#FF9D5C", 28, 34, 58],
    g2: ["#FFE169", 76, 48, 56],
    g3: ["#CDE8C5", 60, 88, 52],
    rot: 5,
    bangs: `<path d="M46 10 C55 24 66 25 74 12 C80 23 88 22 93 13" fill="none" stroke="#16181D" stroke-width="5.2" stroke-linecap="round"/>`,
    face: `<path d="M48 66 Q54 60 59 66" fill="none" stroke="#16181D" stroke-width="4.4" stroke-linecap="round"/><path d="M69 66 Q75 60 80 66" fill="none" stroke="#16181D" stroke-width="4.4" stroke-linecap="round"/><path d="M59 77 Q64 82 69 77" fill="none" stroke="#16181D" stroke-width="4.6" stroke-linecap="round"/>`,
  },
  {
    id: "aura-05",
    name: "베리 팝",
    base: "#FFE4F3",
    g1: ["#FF74C6", 64, 56, 58],
    g2: ["#C08CFF", 76, 84, 56],
    g3: ["#FFF0FA", 20, 44, 48],
    rot: -5,
    bangs: `<path d="M38 13 Q45 27 56 16 Q64 28 74 14" fill="none" stroke="#16181D" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    face: `<path d="M49 63 L57 65" stroke="#16181D" stroke-width="4.6" stroke-linecap="round"/><path d="M71 65 L79 63" stroke="#16181D" stroke-width="4.6" stroke-linecap="round"/><path d="M58 75 C58 88 71 88 71 75" fill="none" stroke="#16181D" stroke-width="4.8" stroke-linecap="round"/>`,
  },
  {
    id: "aura-06",
    name: "민트 소다",
    base: "#D4FAF0",
    g1: ["#3BD3A5", 74, 72, 60],
    g2: ["#67C6FF", 24, 38, 56],
    g3: ["#C9F29B", 62, 18, 46],
    rot: 4,
    bangs: `<path d="M50 11 C54 24 72 24 79 11" fill="none" stroke="#16181D" stroke-width="5.2" stroke-linecap="round"/><path d="M63 14 C68 23 80 22 86 15" fill="none" stroke="#16181D" stroke-width="4.6" stroke-linecap="round"/>`,
    face: `<circle cx="55" cy="64" r="3.6" fill="#16181D"/><circle cx="73" cy="64" r="3.6" fill="#16181D"/><path d="M56 77 Q65 85 75 76" fill="none" stroke="#16181D" stroke-width="4.8" stroke-linecap="round"/>`,
  },
  {
    id: "aura-07",
    name: "선셋 블러시",
    base: "#FFE6DC",
    g1: ["#FF7E8A", 76, 30, 58],
    g2: ["#FFBE78", 24, 72, 60],
    g3: ["#C79DFF", 78, 84, 52],
    rot: -4,
    bangs: `<path d="M42 12 C48 26 62 24 68 12" fill="none" stroke="#16181D" stroke-width="5.2" stroke-linecap="round"/><path d="M62 15 C69 27 82 26 88 15" fill="none" stroke="#16181D" stroke-width="4.6" stroke-linecap="round"/>`,
    face: `<ellipse cx="44" cy="73" rx="6" ry="3.5" fill="#FF6B81" opacity="0.38"/><ellipse cx="84" cy="73" rx="6" ry="3.5" fill="#FF6B81" opacity="0.38"/><circle cx="53" cy="65" r="3.7" fill="#16181D"/><circle cx="75" cy="65" r="3.7" fill="#16181D"/><path d="M57 76 Q60.5 81 64 77 Q67.5 81 71 76" fill="none" stroke="#16181D" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    id: "aura-08",
    name: "오션 브리즈",
    base: "#DBF2FF",
    g1: ["#3FB7D6", 24, 70, 62],
    g2: ["#7E9EFF", 78, 30, 58],
    g3: ["#9AF0DA", 72, 82, 50],
    rot: 6,
    bangs: `<path d="M43 11 Q50 25 58 14 Q67 26 77 12" fill="none" stroke="#16181D" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    face: `<path d="M48 65 Q53 71 58 65" fill="none" stroke="#16181D" stroke-width="4.4" stroke-linecap="round"/><path d="M70 65 Q75 71 80 65" fill="none" stroke="#16181D" stroke-width="4.4" stroke-linecap="round"/><path d="M58 78 Q64 83 70 78" fill="none" stroke="#16181D" stroke-width="4.6" stroke-linecap="round"/>`,
  },
  {
    id: "aura-09",
    name: "허니 피치",
    base: "#FFF4CC",
    g1: ["#FFD25E", 32, 30, 60],
    g2: ["#FF968A", 76, 70, 58],
    g3: ["#B7E8A8", 24, 80, 48],
    rot: -5,
    bangs: `<path d="M54 11 C58 22 65 24 69 12 M65 13 C72 22 80 23 84 13" fill="none" stroke="#16181D" stroke-width="5" stroke-linecap="round"/>`,
    face: `<path d="M46 61 L55 66 L46 71" fill="none" stroke="#16181D" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M82 61 L73 66 L82 71" fill="none" stroke="#16181D" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M59 77 Q64 83 69 77" fill="none" stroke="#16181D" stroke-width="4.5" stroke-linecap="round"/>`,
  },
  {
    id: "aura-10",
    name: "플럼 글로우",
    base: "#F3E3FF",
    g1: ["#C97AFF", 28, 34, 60],
    g2: ["#FF8FA3", 76, 68, 58],
    g3: ["#FFD98C", 66, 22, 48],
    rot: 5,
    bangs: `<path d="M39 14 Q48 25 58 18 Q67 27 77 18 Q84 24 91 14" fill="none" stroke="#16181D" stroke-width="5" stroke-linecap="round"/>`,
    face: `<ellipse cx="53" cy="64" rx="4.2" ry="5.4" fill="#16181D"/><circle cx="51.6" cy="62" r="1.4" fill="#FFFFFF"/><ellipse cx="75" cy="64" rx="4.2" ry="5.4" fill="#16181D"/><circle cx="73.6" cy="62" r="1.4" fill="#FFFFFF"/><circle cx="64" cy="79" r="4.2" fill="none" stroke="#16181D" stroke-width="4.2"/>`,
  },
  {
    id: "aura-11",
    name: "글래시어 민트",
    base: "#E2F7F6",
    g1: ["#6BDCC9", 74, 34, 58],
    g2: ["#A3B7FF", 26, 72, 60],
    g3: ["#E4D2FF", 76, 82, 50],
    rot: -5,
    bangs: `<path d="M35 16 Q50 24 62 12 M66 12 Q78 24 93 16" fill="none" stroke="#16181D" stroke-width="5" stroke-linecap="round"/>`,
    face: `<path d="M47 64 H58" stroke="#16181D" stroke-width="4.4" stroke-linecap="round"/><circle cx="53" cy="67" r="2.8" fill="#16181D"/><path d="M70 64 H81" stroke="#16181D" stroke-width="4.4" stroke-linecap="round"/><circle cx="75" cy="67" r="2.8" fill="#16181D"/><path d="M58 80 Q66 83 74 77" fill="none" stroke="#16181D" stroke-width="4.5" stroke-linecap="round"/>`,
  },
  {
    id: "aura-12",
    name: "탠저린 썬",
    base: "#FFEED4",
    g1: ["#FF8D4F", 74, 74, 62],
    g2: ["#FF7FA8", 24, 32, 56],
    g3: ["#FFE678", 56, 20, 52],
    rot: 4,
    bangs: `<path d="M48 11 C46 24 62 27 65 16 C67 11 59 11 58 17" fill="none" stroke="#16181D" stroke-width="4.8" stroke-linecap="round"/><path d="M68 12 C73 23 85 23 90 13" fill="none" stroke="#16181D" stroke-width="4.8" stroke-linecap="round"/>`,
    face: `<ellipse cx="43" cy="72" rx="6" ry="3.5" fill="#FF6B6B" opacity="0.35"/><ellipse cx="85" cy="72" rx="6" ry="3.5" fill="#FF6B6B" opacity="0.35"/><circle cx="53" cy="64" r="3.8" fill="#16181D"/><circle cx="75" cy="64" r="3.8" fill="#16181D"/><path d="M54 75 Q64 87 74 75" fill="none" stroke="#16181D" stroke-width="4.8" stroke-linecap="round"/>`,
  },
];

export const PASTEL_PRESETS: readonly PastelRecipe[] = [
  {
    id: "pastel-01",
    name: "민트 말랑유령",
    bg: "#EEF5F0",
    fill: "#B9DEC4",
    shape: `<path d="M27 89 C27 46 39 24 64 24 C89 24 101 46 101 89 C101 99 91 103 83 96 C75 104 68 104 64 96 C60 104 53 104 45 96 C37 103 27 99 27 89 Z"/>`,
    face: `<ellipse cx="43" cy="70" rx="6.5" ry="3.8" fill="#F2A99D" opacity="0.58"/><ellipse cx="85" cy="70" rx="6.5" ry="3.8" fill="#F2A99D" opacity="0.58"/><path d="M44 62 Q50 54 56 62" fill="none" stroke="#1E2523" stroke-width="4.2" stroke-linecap="round"/><path d="M72 62 Q78 54 84 62" fill="none" stroke="#1E2523" stroke-width="4.2" stroke-linecap="round"/><path d="M59 69 Q64 75 69 69" fill="none" stroke="#1E2523" stroke-width="4" stroke-linecap="round"/>`,
  },
  {
    id: "pastel-02",
    name: "피치 하트모찌",
    bg: "#FFF4F3",
    fill: "#F8C4C6",
    shape: `<path d="M64 103 C34 86 22 67 24 47 C26 30 42 23 55 31 C60 34 62 38 64 41 C66 38 68 34 73 31 C86 23 102 30 104 47 C106 67 94 86 64 103 Z"/>`,
    face: `<path d="M44 56 L53 61 L44 66" fill="none" stroke="#241E20" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 56 L75 61 L84 66" fill="none" stroke="#241E20" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M59 67 Q64 73 69 67" fill="none" stroke="#241E20" stroke-width="3.8" stroke-linecap="round"/>`,
  },
  {
    id: "pastel-03",
    name: "버터 만두",
    bg: "#FFF9E8",
    fill: "#FCE28B",
    shape: `<path d="M24 76 C22 46 39 28 64 28 C89 28 106 46 104 76 C103 95 87 101 64 101 C41 101 25 95 24 76 Z"/>`,
    face: `<ellipse cx="42" cy="72" rx="6" ry="3.6" fill="#F4A07B" opacity="0.55"/><ellipse cx="86" cy="72" rx="6" ry="3.6" fill="#F4A07B" opacity="0.55"/><path d="M44 63 Q50 69 56 63" fill="none" stroke="#262118" stroke-width="4" stroke-linecap="round"/><path d="M72 63 Q78 69 84 63" fill="none" stroke="#262118" stroke-width="4" stroke-linecap="round"/><path d="M59 71 Q64 76 69 71" fill="none" stroke="#262118" stroke-width="3.8" stroke-linecap="round"/>`,
  },
  {
    id: "pastel-04",
    name: "라벤더 쿠션",
    bg: "#F5F2FC",
    fill: "#D3C2F3",
    shape: `<path d="M36 30 Q64 38 92 30 Q106 32 103 64 Q106 96 92 98 Q64 90 36 98 Q22 96 25 64 Q22 32 36 30 Z"/>`,
    face: `<circle cx="49" cy="62" r="6" fill="#FFFFFF" stroke="#211D29" stroke-width="3.2"/><circle cx="50" cy="62" r="2.2" fill="#211D29"/><circle cx="79" cy="62" r="6" fill="#FFFFFF" stroke="#211D29" stroke-width="3.2"/><circle cx="78" cy="62" r="2.2" fill="#211D29"/><path d="M59 75 H69" stroke="#211D29" stroke-width="3.8" stroke-linecap="round"/>`,
  },
  {
    id: "pastel-05",
    name: "소다 물방울",
    bg: "#EFF6FB",
    fill: "#B7DAF4",
    shape: `<path d="M64 22 C79 22 102 52 102 74 C102 94 86 104 64 104 C42 104 26 94 26 74 C26 52 49 22 64 22 Z"/>`,
    face: `<circle cx="48" cy="69" r="3.6" fill="#1C242B"/><circle cx="80" cy="69" r="3.6" fill="#1C242B"/><ellipse cx="40" cy="76" rx="5.5" ry="3.2" fill="#F0A9B8" opacity="0.5"/><ellipse cx="88" cy="76" rx="5.5" ry="3.2" fill="#F0A9B8" opacity="0.5"/><path d="M59 76 Q64 81 69 76" fill="none" stroke="#1C242B" stroke-width="3.8" stroke-linecap="round"/>`,
  },
  {
    id: "pastel-06",
    name: "로즈 곰젤리",
    bg: "#FDF1F5",
    fill: "#F3B8CE",
    shape: `<circle cx="38" cy="39" r="14"/><circle cx="90" cy="39" r="14"/><path d="M26 74 C26 44 41 32 64 32 C87 32 102 44 102 74 C102 95 86 102 64 102 C42 102 26 95 26 74 Z"/>`,
    face: `<circle cx="49" cy="66" r="3.6" fill="#261B20"/><circle cx="79" cy="66" r="3.6" fill="#261B20"/><path d="M57 75 Q60.5 80 64 76 Q67.5 80 71 75" fill="none" stroke="#261B20" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    id: "pastel-07",
    name: "살구 구름몽",
    bg: "#FFF5EE",
    fill: "#FBCBA8",
    shape: `<path d="M36 96 C22 96 16 84 22 72 C17 59 27 47 40 48 C45 32 62 27 74 34 C86 29 101 38 100 52 C111 58 112 75 103 85 C103 95 92 98 81 96 Z"/>`,
    face: `<ellipse cx="43" cy="75" rx="6" ry="3.4" fill="#F08B7D" opacity="0.48"/><ellipse cx="85" cy="75" rx="6" ry="3.4" fill="#F08B7D" opacity="0.48"/><path d="M46 66 Q51 71 56 66" fill="none" stroke="#281F1A" stroke-width="3.8" stroke-linecap="round"/><path d="M72 66 Q77 71 82 66" fill="none" stroke="#281F1A" stroke-width="3.8" stroke-linecap="round"/><path d="M60 73 Q64 78 68 73" fill="none" stroke="#281F1A" stroke-width="3.8" stroke-linecap="round"/>`,
  },
  {
    id: "pastel-08",
    name: "세이지 토끼콩",
    bg: "#F2F7EE",
    fill: "#C7E0B4",
    shape: `<ellipse cx="47" cy="36" rx="9" ry="20" transform="rotate(-12 47 36)"/><ellipse cx="81" cy="36" rx="9" ry="20" transform="rotate(12 81 36)"/><path d="M27 77 C27 52 43 40 64 40 C85 40 101 52 101 77 C101 96 86 103 64 103 C42 103 27 96 27 77 Z"/>`,
    face: `<circle cx="49" cy="71" r="3.6" fill="#1E261C"/><path d="M74 71 Q79 65 84 71" fill="none" stroke="#1E261C" stroke-width="3.8" stroke-linecap="round"/><ellipse cx="41" cy="78" rx="5.5" ry="3.2" fill="#F09E94" opacity="0.52"/><ellipse cx="87" cy="78" rx="5.5" ry="3.2" fill="#F09E94" opacity="0.52"/><path d="M59 78 Q64 83 69 78" fill="none" stroke="#1E261C" stroke-width="3.8" stroke-linecap="round"/>`,
  },
  {
    id: "pastel-09",
    name: "레몬 별사탕",
    bg: "#FCF9E8",
    fill: "#F9E784",
    shape: `<path d="M64 19 C71 19 76 34 81 38 C87 41 103 40 106 47 C109 54 97 64 95 70 C94 76 100 91 94 96 C88 101 74 93 64 93 C54 93 40 101 34 96 C28 91 34 76 33 70 C31 64 19 54 22 47 C25 40 41 41 47 38 C52 34 57 19 64 19 Z"/>`,
    face: `<circle cx="51" cy="61" r="3.6" fill="#262214"/><circle cx="77" cy="61" r="3.6" fill="#262214"/><path d="M56 70 H72 C72 80 56 80 56 70 Z" fill="#262214"/>`,
  },
  {
    id: "pastel-10",
    name: "아쿠아 동글펭",
    bg: "#ECF7F7",
    fill: "#A9DFDF",
    shape: `<ellipse cx="26" cy="76" rx="9" ry="15" transform="rotate(24 26 76)"/><ellipse cx="102" cy="76" rx="9" ry="15" transform="rotate(-24 102 76)"/><path d="M30 74 C30 40 43 24 64 24 C85 24 98 40 98 74 C98 96 84 104 64 104 C44 104 30 96 30 74 Z"/>`,
    face: `<circle cx="48" cy="60" r="3.8" fill="#182727"/><circle cx="80" cy="60" r="3.8" fill="#182727"/><path d="M58 67 Q64 73 70 67 Q64 63 58 67 Z" fill="#F5A664"/><ellipse cx="41" cy="68" rx="5" ry="3" fill="#F2A4A0" opacity="0.5"/><ellipse cx="87" cy="68" rx="5" ry="3" fill="#F2A4A0" opacity="0.5"/>`,
  },
  {
    id: "pastel-11",
    name: "라일락 냥떡",
    bg: "#F8F2FC",
    fill: "#DFC3F0",
    shape: `<path d="M31 54 L36 27 Q38 22 44 26 L56 38 Q64 36 72 38 L84 26 Q90 22 92 27 L97 54 C103 65 103 84 95 94 C86 102 42 102 33 94 C25 84 25 65 31 54 Z"/>`,
    face: `<circle cx="49" cy="68" r="3.6" fill="#241C29"/><circle cx="79" cy="68" r="3.6" fill="#241C29"/><ellipse cx="41" cy="75" rx="5.5" ry="3.2" fill="#F09DC2" opacity="0.55"/><ellipse cx="87" cy="75" rx="5.5" ry="3.2" fill="#F09DC2" opacity="0.55"/><path d="M57 76 Q60.5 81 64 77 Q67.5 81 71 76" fill="none" stroke="#241C29" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    id: "pastel-12",
    name: "코랄 꽃잎빵",
    bg: "#FFF3F1",
    fill: "#F9BEB5",
    shape: `<path d="M64 20 C75 20 81 28 79 38 C90 34 102 41 104 52 C106 63 98 71 88 72 C97 80 95 94 85 101 C76 107 66 103 64 94 C62 103 52 107 43 101 C33 94 31 80 40 72 C30 71 22 63 24 52 C26 41 38 34 49 38 C47 28 53 20 64 20 Z"/>`,
    face: `<path d="M46 61 Q51 54 56 61" fill="none" stroke="#2A1D1B" stroke-width="3.8" stroke-linecap="round"/><path d="M72 61 Q77 54 82 61" fill="none" stroke="#2A1D1B" stroke-width="3.8" stroke-linecap="round"/><ellipse cx="42" cy="69" rx="5.5" ry="3.2" fill="#EE7E76" opacity="0.45"/><ellipse cx="86" cy="69" rx="5.5" ry="3.2" fill="#EE7E76" opacity="0.45"/><path d="M59 69 Q64 74 69 69" fill="none" stroke="#2A1D1B" stroke-width="3.8" stroke-linecap="round"/>`,
  },
];

export const TILE_PRESETS: readonly TileRecipe[] = [
  {
    id: "tile-01",
    name: "민트 동글안경",
    bg: "#6CC4B4",
    face: `<path d="M18 57 H29 M99 57 H110 M58 57 H70" stroke="#1A1E24" stroke-width="4.6" stroke-linecap="round"/><circle cx="44" cy="59" r="15" fill="#FFFFFF" stroke="#1A1E24" stroke-width="4.6"/><circle cx="84" cy="59" r="15" fill="#FFFFFF" stroke="#1A1E24" stroke-width="4.6"/><circle cx="48" cy="58" r="4.8" fill="#1A1E24"/><circle cx="88" cy="58" r="4.8" fill="#1A1E24"/><ellipse cx="32" cy="79" rx="6" ry="3.5" fill="#FF9C8D" opacity="0.6"/><ellipse cx="96" cy="79" rx="6" ry="3.5" fill="#FF9C8D" opacity="0.6"/><path d="M55 86 Q65 94 76 84" fill="none" stroke="#1A1E24" stroke-width="4.6" stroke-linecap="round"/>`,
  },
  {
    id: "tile-02",
    name: "코랄 선글라스",
    bg: "#FF866B",
    face: `<path d="M18 53 H110" stroke="#1A1E24" stroke-width="5" stroke-linecap="round"/><path d="M27 53 H59 V62 C59 73 51 77 43 77 C34 77 27 72 27 62 Z" fill="#1A1E24"/><path d="M69 53 H101 V62 C101 73 94 77 85 77 C76 77 69 72 69 62 Z" fill="#1A1E24"/><path d="M35 61 L42 56 M77 61 L84 56" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/><path d="M55 91 Q66 96 76 87" fill="none" stroke="#1A1E24" stroke-width="4.6" stroke-linecap="round"/>`,
  },
  {
    id: "tile-03",
    name: "버터 윙크",
    bg: "#F8CE57",
    face: `<circle cx="45" cy="56" r="5.6" fill="#1A1E24"/><path d="M74 52 Q84 57 74 62" fill="none" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="33" cy="72" rx="6.5" ry="3.8" fill="#FF8C7A" opacity="0.55"/><ellipse cx="94" cy="72" rx="6.5" ry="3.8" fill="#FF8C7A" opacity="0.55"/><path d="M44 80 Q65 96 86 77" fill="none" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round"/>`,
  },
  {
    id: "tile-04",
    name: "라벤더 꿀잠",
    bg: "#A99AE8",
    face: `<path d="M34 62 Q45 70 55 62" fill="none" stroke="#1A1E24" stroke-width="4.6" stroke-linecap="round"/><path d="M71 62 Q82 70 92 62" fill="none" stroke="#1A1E24" stroke-width="4.6" stroke-linecap="round"/><circle cx="63" cy="84" r="5.5" fill="none" stroke="#1A1E24" stroke-width="4.4"/><path d="M84 34 H96 L84 46 H96" fill="none" stroke="#1A1E24" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M98 25 H106 L98 33 H106" fill="none" stroke="#1A1E24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    id: "tile-05",
    name: "스카이 함박웃음",
    bg: "#67BAE8",
    face: `<path d="M35 54 Q45 43 55 54" fill="none" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round"/><path d="M73 54 Q83 43 93 54" fill="none" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round"/><path d="M40 70 H88 C88 94 40 94 40 70 Z" fill="#FFFFFF" stroke="#1A1E24" stroke-width="4.6" stroke-linejoin="round"/>`,
  },
  {
    id: "tile-06",
    name: "라임 메롱",
    bg: "#A0C45C",
    face: `<circle cx="45" cy="54" r="5.6" fill="#1A1E24"/><circle cx="83" cy="54" r="5.6" fill="#1A1E24"/><path d="M41 75 Q64 91 87 75" fill="none" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round"/><path d="M56 82 V91 C56 97 72 97 72 91 V82 Z" fill="#FF7B93" stroke="#1A1E24" stroke-width="4.2" stroke-linejoin="round"/><path d="M64 83 V90" stroke="#1A1E24" stroke-width="2.8" stroke-linecap="round"/>`,
  },
  {
    id: "tile-07",
    name: "피치 냥웃음",
    bg: "#FFA1B3",
    face: `<circle cx="45" cy="56" r="5.4" fill="#1A1E24"/><circle cx="83" cy="56" r="5.4" fill="#1A1E24"/><ellipse cx="32" cy="70" rx="6.5" ry="3.8" fill="#FF6B81" opacity="0.48"/><ellipse cx="96" cy="70" rx="6.5" ry="3.8" fill="#FF6B81" opacity="0.48"/><path d="M50 75 Q57 86 64 77 Q71 86 78 75" fill="none" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    id: "tile-08",
    name: "오션 네모안경",
    bg: "#62A8DC",
    face: `<path d="M18 57 H26 M102 57 H110 M58 57 H70" stroke="#1A1E24" stroke-width="4.6" stroke-linecap="round"/><rect x="26" y="45" width="32" height="25" rx="8" fill="#FFFFFF" stroke="#1A1E24" stroke-width="4.6"/><rect x="70" y="45" width="32" height="25" rx="8" fill="#FFFFFF" stroke="#1A1E24" stroke-width="4.6"/><circle cx="42" cy="58" r="4.8" fill="#1A1E24"/><circle cx="86" cy="58" r="4.8" fill="#1A1E24"/><path d="M54 86 Q64 93 74 86" fill="none" stroke="#1A1E24" stroke-width="4.6" stroke-linecap="round"/>`,
  },
  {
    id: "tile-09",
    name: "살구 반짝눈",
    bg: "#FCA762",
    face: `<circle cx="45" cy="57" r="9.5" fill="#1A1E24"/><circle cx="42" cy="53.5" r="3" fill="#FFFFFF"/><circle cx="48" cy="60.5" r="1.5" fill="#FFFFFF"/><circle cx="83" cy="57" r="9.5" fill="#1A1E24"/><circle cx="80" cy="53.5" r="3" fill="#FFFFFF"/><circle cx="86" cy="60.5" r="1.5" fill="#FFFFFF"/><ellipse cx="30" cy="73" rx="6" ry="3.5" fill="#FF6B6B" opacity="0.45"/><ellipse cx="98" cy="73" rx="6" ry="3.5" fill="#FF6B6B" opacity="0.45"/><path d="M57 78 Q64 86 71 78" fill="none" stroke="#1A1E24" stroke-width="4.6" stroke-linecap="round"/>`,
  },
  {
    id: "tile-10",
    name: "에메랄드 시크",
    bg: "#57C492",
    face: `<path d="M35 55 H57" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round"/><path d="M40 57 C40 65 52 65 52 57 Z" fill="#1A1E24"/><path d="M71 55 H93" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round"/><path d="M76 57 C76 65 88 65 88 57 Z" fill="#1A1E24"/><path d="M54 84 Q66 87 77 80" fill="none" stroke="#1A1E24" stroke-width="4.6" stroke-linecap="round"/>`,
  },
  {
    id: "tile-11",
    name: "로즈 깜짝",
    bg: "#EB88B6",
    face: `<path d="M36 40 Q45 35 54 40" fill="none" stroke="#1A1E24" stroke-width="4" stroke-linecap="round"/><path d="M74 40 Q83 35 92 40" fill="none" stroke="#1A1E24" stroke-width="4" stroke-linecap="round"/><circle cx="45" cy="59" r="11" fill="#FFFFFF" stroke="#1A1E24" stroke-width="4.4"/><circle cx="45" cy="59" r="4.2" fill="#1A1E24"/><circle cx="83" cy="59" r="11" fill="#FFFFFF" stroke="#1A1E24" stroke-width="4.4"/><circle cx="83" cy="59" r="4.2" fill="#1A1E24"/><ellipse cx="64" cy="86" rx="6" ry="7.5" fill="#1A1E24"/>`,
  },
  {
    id: "tile-12",
    name: "인디고 해피",
    bg: "#7E90F2",
    face: `<path d="M36 49 L52 57 L36 65" fill="none" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M92 49 L76 57 L92 65" fill="none" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="32" cy="75" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.58"/><ellipse cx="96" cy="75" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.58"/><path d="M47 78 Q64 93 81 78" fill="none" stroke="#1A1E24" stroke-width="4.8" stroke-linecap="round"/>`,
  },
];

const RECIPES: Record<AvatarPresetStyle, readonly { id: string; name: string }[]> = {
  aura: AURA_PRESETS,
  pastel: PASTEL_PRESETS,
  tile: TILE_PRESETS,
};

const DEFAULT_SEED = "haekii-ui";

/** 음수나 개수를 넘는 순서도 목록 안으로 돌려 넣는다. */
const wrap = (index: number, length: number) => ((Math.trunc(index) % length) + length) % length;

/** 시드 글자를 32비트 수로 바꾼다(FNV-1a). 빈 시드는 같은 기본 시드로 다룬다. */
export function hashSeed(seed: string): number {
  return fnv1a(seed);
}

const seedIndex = (seed: string | undefined) => hashSeed((seed ?? "").trim() || DEFAULT_SEED);

/** 한 스타일의 프리셋 12종 요약. */
export function listAvatarPresets(style: AvatarPresetStyle): readonly AvatarPreset[] {
  return RECIPES[style].map((item, index) => ({ id: item.id, name: item.name, style, index }));
}

/** 스타일과 순서로 SVG 글자를 만든다. 순서는 목록 길이로 돌려 넣는다. */
export function renderAvatarPresetSvg(style: AvatarPresetStyle, index: number): string {
  if (style === "aura") {
    const item = AURA_PRESETS[wrap(index, AURA_PRESETS.length)];
    // 한 문서에 여러 아바타를 인라인 SVG로 넣어도 그라데이션 id가 겹치지 않도록 프리셋 id로 이름을 짓는다.
    const glow = (key: "g1" | "g2" | "g3") => {
      const [color, cx, cy, r] = item[key];
      return `<radialGradient id="${item.id}-${key}" cx="${cx}%" cy="${cy}%" r="${r}%"><stop offset="0%" stop-color="${color}"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
    };
    const layer = (key: "g1" | "g2" | "g3") =>
      `<rect width="128" height="128" fill="url(#${item.id}-${key})"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs>${glow("g1")}${glow("g2")}${glow("g3")}</defs><rect width="128" height="128" fill="${item.base}"/>${layer("g1")}${layer("g2")}${layer("g3")}${item.bangs}<g transform="rotate(${item.rot} 64 70)">${item.face}</g></svg>`;
  }
  if (style === "pastel") {
    const item = PASTEL_PRESETS[wrap(index, PASTEL_PRESETS.length)];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" fill="${item.bg}"/><g fill="${item.fill}">${item.shape}</g>${item.face}</svg>`;
  }
  const item = TILE_PRESETS[wrap(index, TILE_PRESETS.length)];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" fill="${item.bg}"/>${item.face}</svg>`;
}

const toDataUri = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

/**
 * 시드로 프리셋 하나를 고른다. 같은 시드와 스타일은 늘 같은 그림이다.
 * 스타일을 주지 않으면 오로라(aura)다.
 */
export function pickAvatar(
  seed: string,
  style: AvatarPresetStyle = "aura",
): {
  style: AvatarPresetStyle;
  index: number;
  id: string;
  name: string;
  svg: string;
  dataUri: string;
} {
  const recipes = RECIPES[style];
  const index = wrap(seedIndex(seed), recipes.length);
  const svg = renderAvatarPresetSvg(style, index);
  return {
    style,
    index,
    id: recipes[index].id,
    name: recipes[index].name,
    svg,
    dataUri: toDataUri(svg),
  };
}

/**
 * `<img src>`에 바로 넣을 data URI. index를 주면 그 순서를, 아니면 seed로 고른다(둘 다 없으면 기본 시드).
 * 스타일을 주지 않으면 오로라(aura)다.
 */
export function avatarPresetDataUri(options: {
  style?: AvatarPresetStyle;
  seed?: string;
  index?: number;
}): string {
  const style = options.style ?? "aura";
  const index = typeof options.index === "number" ? options.index : seedIndex(options.seed);
  return toDataUri(renderAvatarPresetSvg(style, index));
}
