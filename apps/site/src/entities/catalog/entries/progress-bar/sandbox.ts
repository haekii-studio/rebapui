// 프로그레스 바 작업대. 진행률과 프리셋만 적는다.
import type { SandboxSpec } from "../../model/sandbox";

/** 프로그레스 바 예시 하나의 값. 조작 이름과 같다. progress가 "unknown"이면 양을 모르는 막대다. */
export interface ProgressBarValues {
  progress: "25" | "60" | "100" | "unknown";
}

/** 예시 값을 progress의 value로 바꾼다. 양을 모르면 비운다. */
export const progressValue = (progress: ProgressBarValues["progress"]) =>
  progress === "unknown" ? undefined : Number(progress);

export const PROGRESS_BAR_SANDBOX: SandboxSpec = {
  slug: "progress-bar",
  controls: [
    {
      kind: "enum",
      name: "progress",
      label: "진행",
      prop: "value",
      default: "60",
      options: [
        { value: "25", label: "25%" },
        { value: "60", label: "60%" },
        { value: "100", label: "100%" },
        { value: "unknown", label: "모름" },
      ],
    },
  ],
  scenes: [
    { id: "base", label: "진행 중", spread: null, values: {} },
    { id: "unknown", label: "양을 모를 때", spread: null, values: { progress: "unknown" } },
  ],
};
