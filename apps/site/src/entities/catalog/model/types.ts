// 컴포넌트 문서 한 장을 이루는 데이터. 쓰임 글은 사람이 쓰고, 값 목록과 속성 표는 원천에서 읽는다.

/** 세 구현. 최소 기준은 웹 컴포넌트이고 React·Angular는 같은 디자인을 따로 구현한다. */
export type Impl = "wc" | "react" | "angular";

/** 사람이 쓰는 쓰임 안내. */
export interface ComponentGuide {
  slug: string;
  name: string;
  summary: string;
  whenToUse: string[];
  whenNotToUse: string[];
  alternatives: { name: string; reason: string }[];
  accessibility: string[];
  keyboard: { keys: string; action: string }[];
}
