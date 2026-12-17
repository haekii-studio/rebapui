import type { ComponentGuide } from "../../model/types";

export const WORK_LOG_GUIDE: ComponentGuide = {
  slug: "work-log",
  name: "작업 로그(Work Log)",
  summary:
    "도구 호출이나 백그라운드 처리 단계를 한 줄 요약으로 접어 두고, 필요할 때만 단계 목록과 상세 결과를 펼쳐 보여 줍니다.",
  whenToUse: [
    "AI 응답에서 여러 도구·검색 호출 내역을 본문 흐름을 해치지 않고 한 줄로 접어 둘 때",
    "진행 중인 작업 단계(running)와 완료·경고·오류 상태를 간결하게 표시할 때",
  ],
  whenNotToUse: [
    "진행률(%)이 명확한 파일 업로드 등을 보여 줄 때. 프로그레스 바를 씁니다.",
    "사용자가 반드시 읽어야 하는 오류 안내일 때. 콜아웃을 씁니다.",
  ],
  alternatives: [
    { name: "스피너", reason: "단계 목록 없이 단순 대기 상태만 알릴 때" },
    { name: "콜아웃", reason: "접지 않고 본문에 바로 드러내야 하는 경고·오류일 때" },
  ],
  accessibility: [
    "네이티브 details/summary 요소를 사용해 Enter·Space 키로 열고 닫히며 확장 상태가 자동 전달됩니다.",
    "실행 중(running) 회전 고리는 움직임 줄이기 설정에서 회전을 멈춥니다.",
  ],
  keyboard: [{ keys: "Enter / Space", action: "요약 줄에서 단계 목록을 펼치거나 접습니다" }],
};
