import type { PatternGroupId, PatternSlug } from "@/shared/config/patterns";

/** 패턴 뷰어에서 장면 탭으로 전환해 비교하는 변형 한 가지. */
interface PatternScene {
  readonly id: string;
  readonly label: string;
  readonly summary: string;
  readonly desktopCaption: string;
  readonly mobileCaption: string;
  /** 비핵심 영역을 빗금 박스로 비운 구조 배치도(데스크톱). */
  readonly wireframeDesktop: string;
  /** 비핵심 영역을 빗금 박스로 비운 구조 배치도(모바일). */
  readonly wireframeMobile: string;
  /** 디자인 시스템 컴포넌트로 조립한 실제 화면(데스크톱). */
  readonly liveDesktop: string;
  /** 디자인 시스템 컴포넌트로 조립한 실제 화면(모바일). */
  readonly liveMobile: string;
  /** 일괄 선택 전환처럼 뷰어 안에서 상태 토글을 체험할 수 있는 장면의 선택 상태 마크업. */
  readonly interactiveToggle?: {
    readonly offLabel: string;
    readonly onLabel: string;
    readonly liveDesktopOn: string;
    readonly liveMobileOn: string;
  };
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
  readonly group: PatternGroupId;
  readonly label: string;
  readonly name: string;
  readonly summary: string;
  /** 개요 페이지 카드 상단에 놓는 작은 구조 썸네일 마크업. */
  readonly cardWireframe: string;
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
