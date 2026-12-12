// 툴팁 샌드박스. 고를 속성이 없어 설명 글, 띄워 두기, 쓰임 장면만 적는다.
// 견본은 툴팁이 가장 자주 붙는 아이콘 전용 버튼이다.
import type { SandboxSpec } from "../../model/sandbox";

/** 툴팁 견본 하나의 값. 조작 이름과 같다. */
export interface TooltipValues {
  text: string;
  open: boolean;
}

export const TOOLTIP_SANDBOX: SandboxSpec = {
  slug: "tooltip",
  stageMinHeight: "10rem",
  controls: [
    { kind: "text", name: "text", label: "설명", default: "검색" },
    { kind: "flag", name: "open", label: "띄워 두기", group: "보기" },
  ],
  scenes: [
    { id: "base", label: "올려 보기", spread: null, values: {} },
    { id: "open", label: "띄운 모습", spread: null, values: { open: true } },
    {
      id: "long",
      label: "긴 설명",
      spread: null,
      values: { text: "프로젝트 이름과 문서 내용에서 찾습니다", open: true },
    },
  ],
};
