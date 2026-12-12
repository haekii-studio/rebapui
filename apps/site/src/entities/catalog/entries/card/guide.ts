import type { ComponentGuide } from "../../model/types";

// 카드의 쓰임 안내.
export const CARD_GUIDE: ComponentGuide = {
  slug: "card",
  name: "카드(Card)",
  summary:
    "그림·제목·요약처럼 하나의 대상에 대한 내용을 한 면으로 묶습니다. 여러 개를 격자로 늘어놓아 고르게 할 때 좋습니다.",
  whenToUse: [
    "프로젝트·문서처럼 같은 모양의 대상을 여러 개 늘어놓고 하나를 고르게 할 때",
    "대상 하나를 그림과 짧은 요약으로 소개하고 자세한 화면으로 이어 줄 때",
  ],
  whenNotToUse: [
    "줄마다 값을 비교해야 할 때. 표를 씁니다.",
    "본문 속에서 참고·주의 내용을 알릴 때. 콜아웃을 씁니다.",
    "카드 안에 링크·버튼을 여러 개 둘 때. 누르는 카드는 동작을 하나만 둡니다.",
  ],
  alternatives: [
    { name: "콜아웃", reason: "본문 흐름 안에서 참고·주의 내용을 알릴 때" },
    { name: "표", reason: "여러 대상의 같은 값을 줄마다 비교할 때" },
  ],
  accessibility: [
    "누르는 카드는 제목 안의 링크·버튼 하나만 초점을 받고, 그 글이 카드의 이름이 됩니다.",
    "초점 고리는 카드 테두리에 그려 어디가 눌리는지 보입니다.",
    "그림이 꾸밈이면 alt를 비우고, 내용이면 그 내용을 alt로 적습니다.",
  ],
  keyboard: [
    { keys: "Tab", action: "누르는 카드의 링크로 초점을 옮깁니다" },
    { keys: "Enter", action: "카드 링크를 엽니다" },
  ],
};
