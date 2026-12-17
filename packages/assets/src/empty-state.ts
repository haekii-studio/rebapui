/**
 * 빈 상태 일러스트. 보여 줄 내용이 없을 때 빈 상태(.hkui-empty-state)의 그림 자리에 놓는 투명 바탕 WebP다.
 * 세 아트 스타일 × 다섯 상태 × 세 종류, 모두 45장이고 한 장은 640×427(3:2)이다.
 * 이 모듈은 그림 파일을 싣지 않고 목록과 경로만 낸다. 그림은 쓰는 쪽 번들러가 파일 단위로 가져간다.
 *
 * 드로잉(drawing)은 검은 펜 선과 코발트 포인트 한 곳만 쓰므로 다크 모드에서 CSS가 밝게 뒤집고,
 * SVG 필터(drawingRecolorMatrix)로 선과 포인트 두 색을 따로 바꿔 칠할 수 있다.
 *
 * @example
 * ```tsx
 * import art from "@haekii-studio/ui-assets/empty-state/drawing/search-01.webp";
 * import { pickEmptyStateVariant, emptyStateAssetSpecifier } from "@haekii-studio/ui-assets/empty-state";
 *
 * <div class="hkui-empty-state">
 *   <div slot="illustration" data-art="drawing"><img src={art} alt="" /></div>
 *   …
 * </div>
 * ```
 */
import { fnv1a } from "./hash.js";

export const EMPTY_STATE_STYLES = ["drawing", "modern-3d", "pixel-8bit"] as const;
export type EmptyStateArtStyle = (typeof EMPTY_STATE_STYLES)[number];

export const EMPTY_STATE_STYLE_META: Readonly<
  Record<EmptyStateArtStyle, { name: string; description: string; pixelated: boolean }>
> = {
  drawing: {
    name: "드로잉 아트",
    description:
      "검은 펜 선과 코발트 포인트 한 곳으로 그린 라인 아트. 다크 모드에서 밝은 선으로 뒤집히고, 선과 포인트 두 색을 따로 바꿔 칠할 수 있다.",
    pixelated: false,
  },
  "modern-3d": {
    name: "모던 3D",
    description:
      "매트 포슬린과 샌드우드, 코발트 포인트로 빚은 스튜디오 3D 디오라마. 바닥 그림자까지 그림에 들어 있다.",
    pixelated: false,
  },
  "pixel-8bit": {
    name: "8비트 픽셀아트",
    description:
      "적은 색으로 찍은 큼직한 도트 블록. 키워도 픽셀 결이 뭉개지지 않도록 image-rendering: pixelated로 보인다.",
    pixelated: true,
  },
};

export const EMPTY_STATE_KINDS = ["empty", "search", "not-found", "error", "unselected"] as const;
export type EmptyStateKind = (typeof EMPTY_STATE_KINDS)[number];

export const EMPTY_STATE_VARIANTS = [1, 2, 3] as const;
export type EmptyStateVariant = (typeof EMPTY_STATE_VARIANTS)[number];

/** 상태마다의 이름과, 종류 1·2·3에 그린 장면 이름. */
export const EMPTY_STATE_KIND_META: Readonly<
  Record<EmptyStateKind, { title: string; scenes: readonly [string, string, string] }>
> = {
  empty: { title: "빈 화면", scenes: ["창고 · 선반", "온실 · 화분", "가판대 · 트레이"] },
  search: {
    title: "검색 결과 없음",
    scenes: ["서류함 · 돋보기", "망원경 · 지도", "빈 책장 · 사다리"],
  },
  "not-found": {
    title: "찾을 수 없음(404)",
    scenes: ["빈 우편함 · 길", "초원의 열린 문", "빈 간이역 플랫폼"],
  },
  error: {
    title: "서버 오류(50X)",
    scenes: ["열린 배전함 · 공구", "점검 중인 풍차", "멈춘 배송 트럭"],
  },
  unselected: {
    title: "분할 보기 미선택",
    scenes: ["알림함 · 편지", "회의록 · 마이크", "공지사항 · 확성기"],
  },
};

export interface EmptyStateAsset {
  readonly style: EmptyStateArtStyle;
  readonly kind: EmptyStateKind;
  readonly variant: EmptyStateVariant;
  /** 패키지의 assets/empty-state/ 아래 경로(예: "drawing/empty-01.webp") */
  readonly file: string;
  /** 번들러가 읽는 가져오기 지정자(예: `@haekii-studio/ui-assets/empty-state/drawing/empty-01.webp`) */
  readonly specifier: string;
  /** 그림 속 장면 이름 */
  readonly scene: string;
}

/** 패키지의 assets/empty-state/ 아래 경로. */
export function emptyStateAssetRelativePath(
  style: EmptyStateArtStyle,
  kind: EmptyStateKind,
  variant: EmptyStateVariant,
): string {
  return `${style}/${kind}-0${variant}.webp`;
}

/** 번들러가 그림 파일로 읽는 가져오기 지정자. */
export function emptyStateAssetSpecifier(
  style: EmptyStateArtStyle,
  kind: EmptyStateKind,
  variant: EmptyStateVariant,
): string {
  return `@haekii-studio/ui-assets/empty-state/${emptyStateAssetRelativePath(style, kind, variant)}`;
}

/** 45장 전체 목록. 스타일 → 상태 → 종류 순서다. */
export const EMPTY_STATE_ASSETS: readonly EmptyStateAsset[] = EMPTY_STATE_STYLES.flatMap((style) =>
  EMPTY_STATE_KINDS.flatMap((kind) =>
    EMPTY_STATE_VARIANTS.map((variant) => ({
      style,
      kind,
      variant,
      file: emptyStateAssetRelativePath(style, kind, variant),
      specifier: emptyStateAssetSpecifier(style, kind, variant),
      scene: EMPTY_STATE_KIND_META[kind].scenes[variant - 1],
    })),
  ),
);

/** 시드로 종류 1·2·3 중 하나를 고른다. 같은 화면(시드)은 열 때마다 같은 그림이 된다. */
export function pickEmptyStateVariant(seed: string): EmptyStateVariant {
  return EMPTY_STATE_VARIANTS[fnv1a(seed) % EMPTY_STATE_VARIANTS.length];
}

/** 드로잉 원화의 코발트 포인트에서 파랑(B)과 빨강(R)의 차이. 검은 선은 0이다. */
const ACCENT_SPREAD = 0.6;

function parseHex(hex: string): [number, number, number] {
  const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(hex.trim());
  if (!match) throw new Error(`#rgb나 #rrggbb 색이 아닙니다: ${hex}`);
  const digits =
    match[1].length === 3 ? [...match[1]].map((digit) => digit + digit).join("") : match[1];
  return [0, 2, 4].map((start) => parseInt(digits.slice(start, start + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
}

const formatNumber = (value: number) => {
  const rounded = Math.round(value * 10000) / 10000;
  return Object.is(rounded, -0) ? "0" : String(rounded);
};

/**
 * 드로잉 그림의 두 색을 바꾸는 feColorMatrix 값(4줄 × 5칸, 20개 수).
 * 검은 선은 inkHex로, 코발트 포인트는 accentHex로 옮기고 그 사이는 B − R 차이에 비례해 섞는다.
 * 알파 줄은 0 0 0 1 0이라 투명 바탕과 선 가장자리의 반투명이 그대로 남는다.
 * 필터는 color-interpolation-filters="sRGB"로 걸어야 원화의 sRGB 값으로 계산된다.
 */
export function drawingRecolorMatrix(inkHex: string, accentHex: string): string {
  const ink = parseHex(inkHex);
  const accent = parseHex(accentHex);
  const rows = ink.map((base, channel) => {
    const slope = (accent[channel] - base) / ACCENT_SPREAD;
    return [-slope, 0, slope, 0, base];
  });
  rows.push([0, 0, 0, 1, 0]);
  return rows.map((row) => row.map(formatNumber).join(" ")).join(" ");
}

/**
 * 드로잉 재착색 필터를 담은 숨은 SVG 마크업. 문서에 한 번 넣고 그림에 filter: url(#id)를 건다.
 *
 *   document.body.insertAdjacentHTML("beforeend", renderDrawingRecolorFilterSvg("brand-ink", "#1f2937", "#d9480f"));
 *   img { filter: url(#brand-ink); }
 */
export function renderDrawingRecolorFilterSvg(
  id: string,
  inkHex: string,
  accentHex: string,
): string {
  const safeId = id.replace(/[^\w-]/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden"><filter id="${safeId}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${drawingRecolorMatrix(inkHex, accentHex)}" /></filter></svg>`;
}
