// 스켈레톤 작업대. 모양은 디자인 시스템 계약(CSS 머리말)에서 조작을 만들고, 여기서는 이름표와 프리셋만 적는다.
import contract, { type Contract } from "@haekii-studio/ui-styles/contract";
import { contractControls, type SandboxSpec } from "../../model/sandbox";

/** 스켈레톤 예시 하나의 값. 조작 이름과 같다. */
export interface SkeletonValues {
  shape: Contract["skeleton"]["shape"];
}

/** 예시 폭. 미리보기 가운데에 놓여도 모양이 보이도록 텍스트와 사각형에 폭을 준다. */
export const skeletonWidth = (shape: SkeletonValues["shape"]) =>
  shape === "circle" ? undefined : "16rem";

export const SKELETON_SANDBOX: SandboxSpec = {
  slug: "skeleton",
  controls: [
    ...contractControls(contract.skeleton, {
      shape: { label: "모양", values: { text: "텍스트", circle: "원형", rect: "사각형" } },
    }),
  ],
  scenes: [
    { id: "base", label: "텍스트", spread: null, values: {} },
    { id: "shapes", label: "모양 비교", spread: "shape", values: {} },
  ],
};
