import type { PatternGroupId, PatternSlug } from "@/shared/config/patterns";

/** 플레이그라운드 상단에서 바로 전환해 확인하는 패턴 변형(장면) 한 가지. */
interface PatternScene {
  readonly id: string;
  readonly label: string;
  readonly summary: string;
}

/** 구조 × 경계 연출처럼 여러 축을 조합해 확인하는 레시피 컨트롤 한 가지. */
interface PatternRecipeControl {
  readonly id: string;
  readonly label: string;
  readonly default: string;
  /** 다른 컨트롤의 특정 값일 때만 노출할 조건. */
  readonly when?: { readonly control: string; readonly values: readonly string[] };
  readonly options: readonly { readonly value: string; readonly label: string }[];
}

interface PatternAlternative {
  readonly name: string;
  readonly reason: string;
}

interface PatternResponsiveRule {
  readonly area: string;
  readonly desktop: string;
  readonly mobile: string;
}

interface PatternVisualRule {
  readonly kind: "do" | "avoid";
  readonly title: string;
  readonly detail: string;
}

interface PatternCode {
  readonly wc: string;
  readonly react: string;
  readonly angular: string;
}

export interface PatternEntry {
  readonly slug: PatternSlug;
  readonly previewHref: string;
  readonly group: PatternGroupId;
  readonly label: string;
  readonly name: string;
  readonly summary: string;
  readonly scenes: readonly PatternScene[];
  /** 다축 조합 레시피 컨트롤. 있으면 플레이그라운드 상단에 조합 바를 띄운다. */
  readonly recipeControls?: readonly PatternRecipeControl[];
  readonly whenToUse: readonly string[];
  readonly whenNotToUse: readonly string[];
  readonly alternatives: readonly PatternAlternative[];
  readonly responsiveRules: readonly PatternResponsiveRule[];
  readonly visualRules: readonly PatternVisualRule[];
  /** 이 패턴에 쓰인 컴포넌트 슬러그(/components/<slug>/ 링크 생성용). */
  readonly components: readonly string[];
  readonly code: PatternCode;
}
