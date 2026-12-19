import type { LayoutGroupId, LayoutSlug } from "@/shared/config/layouts";

/** 플레이그라운드에서 전환해 확인하는 레이아웃 장면 한 가지. */
interface LayoutScene {
  readonly id: string;
  readonly label: string;
  readonly summary: string;
}

/** 열 구성·스크롤 모델처럼 여러 축을 조합해 확인하는 레이아웃 옵션 컨트롤 한 가지. */
interface LayoutControl {
  readonly id: string;
  readonly label: string;
  readonly default: string;
  /** 다른 컨트롤의 특정 값일 때만 노출할 조건. */
  readonly when?: { readonly control: string; readonly values: readonly string[] };
  readonly options: readonly { readonly value: string; readonly label: string }[];
}

interface LayoutAlternative {
  readonly name: string;
  readonly reason: string;
}

interface LayoutResponsiveRule {
  readonly area: string;
  readonly desktop: string;
  readonly mobile: string;
}

interface LayoutVisualRule {
  readonly kind: "do" | "avoid";
  readonly title: string;
  readonly detail: string;
}

interface LayoutCode {
  readonly wc: string;
  readonly react: string;
  readonly angular: string;
}

/**
 * Layouts 갈래의 순수 공간 구조 항목(ADR 0059).
 * 컴포넌트·장식·색 채움 없이 선과 슬롯만으로 성립하므로 컴포넌트 목록 필드를 두지 않는다.
 */
export interface LayoutEntry {
  readonly slug: LayoutSlug;
  readonly previewHref: string;
  readonly group: LayoutGroupId;
  readonly label: string;
  readonly name: string;
  readonly summary: string;
  readonly scenes: readonly LayoutScene[];
  /** 다축 조합 옵션 컨트롤. 있으면 왼쪽 보조 패널의 옵션 탭에 표시한다. */
  readonly controls?: readonly LayoutControl[];
  readonly whenToUse: readonly string[];
  readonly whenNotToUse: readonly string[];
  readonly alternatives: readonly LayoutAlternative[];
  readonly responsiveRules: readonly LayoutResponsiveRule[];
  readonly visualRules: readonly LayoutVisualRule[];
  readonly code: LayoutCode;
}
