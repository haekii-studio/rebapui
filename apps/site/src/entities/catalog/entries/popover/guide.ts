import type { ComponentGuide } from "../../model/types";

// 팝오버의 쓰임 안내.
export const POPOVER_GUIDE: ComponentGuide = {
  slug: "popover",
  name: "팝오버(Popover)",
  summary:
    "현재 화면을 떠나지 않고 부가 정보나 간단한 설정을 버튼 옆에 띄울 때 씁니다. 바깥을 누르거나 Esc로 닫히고 뒤 화면은 그대로 쓸 수 있습니다.",
  whenToUse: [
    "보기 옵션·필터 몇 개처럼 간단한 설정을 버튼 옆에서 바로 바꿀 때",
    "자리를 차지하지 않고 부가 설명을 잠깐 보여 줄 때",
  ],
  whenNotToUse: [
    "반드시 답을 받아야 하는 결정일 때. 얼럿 다이얼로그를 씁니다.",
    "긴 입력 폼이나 넉넉한 내용일 때. 드로어를 씁니다.",
  ],
  alternatives: [
    { name: "드로어", reason: "내용이 많아 넉넉한 패널이 필요할 때" },
    { name: "셀렉트", reason: "목록에서 값 하나만 고르면 될 때" },
  ],
  accessibility: [
    "여는 버튼과 면의 연결·펼침 상태·바깥 누르기와 Esc 닫기를 브라우저가 맡습니다.",
    "면에는 무엇을 담았는지 이름을 꼭 줍니다.",
    "닫히면 초점이 여는 버튼으로 돌아갑니다.",
  ],
  keyboard: [
    { keys: "Enter · Space", action: "여는 버튼에서 면을 열고 닫습니다" },
    { keys: "Esc", action: "면을 닫습니다" },
  ],
};
