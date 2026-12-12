import type { ComponentGuide } from "../../model/types";

// 프로그레스 바의 쓰임 안내.
export const PROGRESS_BAR_GUIDE: ComponentGuide = {
  slug: "progress-bar",
  name: "프로그레스 바(Progress Bar)",
  summary: "파일 올리기·내보내기처럼 완료할 양을 아는 작업이 얼마나 진행됐는지 막대로 보입니다.",
  whenToUse: [
    "올리기·내보내기·가져오기처럼 몇 초 이상 걸리고 진행률을 셀 수 있을 때",
    "여러 단계를 차례로 처리하며 지금 몇 번째인지 보일 때",
  ],
  whenNotToUse: [
    "짧고 양을 모르는 작업일 때. 스피너를 씁니다.",
    "저장 공간처럼 진행이 아니라 값의 수준을 보일 때. 게이지를 씁니다.",
  ],
  alternatives: [
    { name: "스피너", reason: "짧고 양을 모르는 작업일 때" },
    { name: "스켈레톤", reason: "화면을 불러오는 동안 자리를 보일 때" },
  ],
  accessibility: [
    "브라우저 기본 progress라 진행률을 스크린 리더가 그대로 읽습니다.",
    "무엇이 진행 중인지 이름을 꼭 줍니다.",
    "양을 모를 때 오가는 움직임은 움직임 줄이기 설정에서 멈춥니다.",
  ],
  keyboard: [],
};
