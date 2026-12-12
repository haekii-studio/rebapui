import type { ComponentGuide } from "../../model/types";

// 툴팁의 쓰임 안내.
export const TOOLTIP_GUIDE: ComponentGuide = {
  slug: "tooltip",
  name: "툴팁(Tooltip)",
  summary:
    "아이콘 전용 버튼처럼 글자가 없는 요소가 무엇을 하는지, 마우스를 올리거나 초점이 갈 때 짧게 알려 줍니다.",
  whenToUse: [
    "아이콘 전용 버튼의 이름을 보여 줄 때",
    "줄여 쓴 글자나 단축키처럼 한 줄로 덧붙일 설명이 있을 때",
  ],
  whenNotToUse: [
    "꼭 읽어야 하는 안내일 때. 터치 화면에서는 툴팁을 볼 수 없으니 본문에 적습니다.",
    "링크나 버튼처럼 눌러야 하는 내용을 담을 때. 팝오버를 씁니다.",
    "글자가 이미 보이는 버튼에 같은 말을 되풀이할 때",
  ],
  alternatives: [
    { name: "팝오버", reason: "눌러서 열고 안에서 조작할 내용이 있을 때" },
    { name: "버튼", reason: "아이콘 옆에 글자를 함께 보일 자리가 있을 때" },
  ],
  accessibility: [
    "tooltip 역할을 주고, 뜬 동안 여는 요소의 aria-describedby로 이어 스크린 리더가 설명을 함께 읽습니다.",
    "툴팁은 설명일 뿐이라, 아이콘 전용 버튼에는 aria-label로 이름을 따로 줍니다.",
    "초점이 가면 바로 뜨고 Esc로 닫혀, 마우스 없이도 같은 내용을 봅니다.",
  ],
  keyboard: [
    { keys: "Tab", action: "요소에 초점이 가면 툴팁이 뜹니다" },
    { keys: "Esc", action: "툴팁을 닫습니다. 초점은 그대로 둡니다" },
  ],
};
