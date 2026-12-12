import type { ComponentGuide } from "../../model/types";

// 스피너의 쓰임 안내.
export const SPINNER_GUIDE: ComponentGuide = {
  slug: "spinner",
  name: "스피너(Spinner)",
  summary:
    "끝나는 시점을 알 수 없는 짧은 작업을 기다리는 동안 도는 고리로, 무언가 진행 중임을 알립니다.",
  whenToUse: [
    "저장·불러오기처럼 몇 초 안에 끝나지만 시간을 알 수 없는 작업을 기다릴 때",
    "버튼을 누른 뒤 결과가 오기까지 그 자리에서 기다림을 보일 때",
  ],
  whenNotToUse: [
    "얼마나 남았는지 알 때. 프로그레스 바를 씁니다.",
    "불러올 화면의 모양을 알 때. 스켈레톤으로 자리를 먼저 보입니다.",
    "1초 안에 끝나는 작업일 때. 깜빡임만 남으니 보이지 않습니다.",
  ],
  alternatives: [
    { name: "프로그레스 바", reason: "완료할 양을 알 때" },
    { name: "스켈레톤", reason: "불러올 화면 모양을 미리 보일 수 있을 때" },
  ],
  accessibility: [
    "status 역할과 이름을 붙여 스크린 리더에 무엇을 기다리는지 알립니다.",
    "이름은 '불러오는 중'처럼 뭉뚱그리기보다 '문서 불러오는 중'처럼 대상을 적습니다.",
    "움직임 줄이기 설정에서는 돌지 않고 천천히 깜빡입니다.",
  ],
  keyboard: [],
};
