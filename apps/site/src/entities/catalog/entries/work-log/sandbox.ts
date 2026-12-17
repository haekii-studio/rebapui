import contract, { type Contract } from "@haekii-studio/ui/contract";
import { SIZE_LABEL } from "../../model/labels";
import { contractControls, type SandboxSpec } from "../../model/sandbox";

export interface WorkLogValues {
  status: Contract["workLog"]["status"];
  size: Contract["workLog"]["size"];
  open: boolean;
}

export const WORK_LOG_DATA: Record<
  WorkLogValues["status"],
  {
    summary: string;
    items: readonly { label: string; status: WorkLogValues["status"]; meta: string }[];
  }
> = {
  done: {
    summary: "도구 3건 실행 · 1.2초",
    items: [
      { label: 'search_docs("분기 일정")', status: "done", meta: "180ms" },
      { label: 'get_document("roadmap-q2")', status: "done", meta: "95ms" },
      { label: "summarize_milestones()", status: "done", meta: "890ms" },
    ],
  },
  running: {
    summary: "도구 실행 중 (2건)…",
    items: [
      { label: 'search_docs("분기 일정")', status: "done", meta: "180ms" },
      { label: 'get_document("roadmap-q2")', status: "running", meta: "진행 중" },
    ],
  },
  warning: {
    summary: "도구 2건 실행 · 1건 확인 필요",
    items: [
      { label: 'search_docs("정책")', status: "done", meta: "140ms" },
      { label: 'propose_update("policy")', status: "warning", meta: "승인 대기" },
    ],
  },
  danger: {
    summary: "도구 실행 중 오류 1건",
    items: [
      { label: 'search_docs("정책")', status: "done", meta: "140ms" },
      { label: 'fetch_external("webhook")', status: "danger", meta: "시간 초과" },
    ],
  },
};

export const WORK_LOG_SANDBOX: SandboxSpec = {
  slug: "work-log",
  stageWidth: "fill",
  controls: [
    ...contractControls(contract.workLog, {
      status: {
        label: "상태",
        values: { done: "완료", running: "실행 중", warning: "경고", danger: "오류" },
      },
      size: SIZE_LABEL,
    }),
    { kind: "flag", name: "open", label: "펼쳐 두기", group: "상태" },
  ],
  scenes: [
    { id: "base", label: "기본", spread: null, values: { open: true } },
    { id: "statuses", label: "상태 비교", spread: "status", values: { open: true } },
    { id: "sizes", label: "크기", spread: "size", values: { open: true } },
  ],
};
