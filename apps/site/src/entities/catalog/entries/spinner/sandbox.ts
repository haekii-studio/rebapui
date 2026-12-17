// 스피너 작업대. 크기는 디자인 시스템 계약(CSS 머리말)에서 조작을 만들고, 여기서는 이름표와 프리셋만 적는다.
import contract, { type Contract } from "@haekii-studio/ui-styles/contract";
import { SIZE_LABEL } from "../../model/labels";
import { contractControls, type SandboxSpec } from "../../model/sandbox";

/** 스피너 예시 하나의 값. 조작 이름과 같다. */
export interface SpinnerValues {
  size: Contract["spinner"]["size"];
  label: string;
}

export const SPINNER_SANDBOX: SandboxSpec = {
  slug: "spinner",
  controls: [
    ...contractControls(contract.spinner, {
      size: SIZE_LABEL,
    }),
    { kind: "text", name: "label", label: "이름", default: "문서 불러오는 중" },
  ],
  scenes: [
    { id: "base", label: "기본", spread: null, values: {} },
    { id: "sizes", label: "크기 비교", spread: "size", values: {} },
  ],
};
