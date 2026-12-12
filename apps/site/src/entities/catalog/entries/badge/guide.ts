import type { ComponentGuide } from "../../model/types";

// 배지의 쓰임 안내.
export const BADGE_GUIDE: ComponentGuide = {
  slug: "badge",
  name: "배지(Badge)",
  summary:
    "진행 상태나 분류, 읽지 않은 개수처럼 한눈에 알아야 할 정보를 짧은 글이나 숫자로 작게 붙여 보입니다.",
  whenToUse: [
    "목록·표의 한 줄에 진행 상태나 분류를 짧게 붙일 때",
    "메뉴나 탭 옆에 새 항목·읽지 않은 항목의 개수를 알릴 때",
  ],
  whenNotToUse: [
    "누르면 동작하거나 다른 화면으로 가야 할 때. 버튼이나 링크를 씁니다.",
    "여러 단어로 설명해야 할 때. 콜아웃을 씁니다.",
    "한 줄에 여러 개를 늘어놓을 때. 강조가 흐려지므로 꼭 필요한 하나만 둡니다.",
  ],
  alternatives: [
    { name: "버튼", reason: "누르면 동작해야 할 때" },
    { name: "콜아웃", reason: "제목과 설명을 함께 알려야 할 때" },
  ],
  accessibility: [
    "읽기 흐름 그대로 읽힙니다. 색만으로 상태를 알리지 말고 글자로도 밝힙니다.",
    "숫자만 적은 배지는 무엇의 개수인지 옆 글이나 접근성 이름으로 함께 알립니다.",
    "아이콘은 꾸밈이라 aria-hidden으로 둡니다.",
  ],
  keyboard: [],
};
