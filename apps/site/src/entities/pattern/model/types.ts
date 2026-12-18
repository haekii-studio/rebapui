import type { PatternGroupId, PatternSlug } from "@/shared/config/patterns";

/** 플레이그라운드 상단에서 바로 전환해 확인하는 패턴 변형(장면) 한 가지. */
interface PatternScene {
  readonly id: string;
  readonly label: string;
  readonly summary: string;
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
  readonly whenToUse: readonly string[];
  readonly whenNotToUse: readonly string[];
  readonly alternatives: readonly PatternAlternative[];
  readonly responsiveRules: readonly PatternResponsiveRule[];
  readonly visualRules: readonly PatternVisualRule[];
  /** 이 패턴에 쓰인 컴포넌트 슬러그(/components/<slug>/ 링크 생성용). */
  readonly components: readonly string[];
  readonly code: PatternCode;
}
