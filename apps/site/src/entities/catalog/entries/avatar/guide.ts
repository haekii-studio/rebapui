import type { ComponentGuide } from "../../model/types";

// 아바타의 쓰임 안내.
export const AVATAR_GUIDE: ComponentGuide = {
  slug: "avatar",
  name: "아바타(Avatar)",
  summary:
    "담당자·작성자·참여자처럼 사람이나 팀을 사진이나 이니셜로 작게 보여, 누구의 일인지 한눈에 알아보게 합니다.",
  whenToUse: [
    "목록이나 댓글에서 작성자·담당자를 이름과 함께 보일 때",
    "문서나 일정에 함께하는 사람을 여러 명 겹쳐 짧게 보일 때",
  ],
  whenNotToUse: [
    "사람이 아닌 상태나 개수를 알릴 때. 배지를 씁니다.",
    "사진 자체가 내용인 큰 그림을 보일 때. 카드의 미디어 자리를 씁니다.",
  ],
  alternatives: [
    { name: "배지", reason: "상태나 개수를 짧게 알릴 때" },
    { name: "카드", reason: "사진과 설명을 한 면으로 크게 보일 때" },
  ],
  accessibility: [
    "사진에는 사람 이름을 대체 글로 줍니다. 옆에 이름이 함께 보이면 꾸밈으로 두어 두 번 읽히지 않게 합니다.",
    "사진을 불러오지 못하면 이니셜로 바뀌고, 이때도 이름이 그대로 읽힙니다.",
    "여러 사람을 겹친 묶음에는 무엇의 묶음인지 이름을 줍니다.",
  ],
  keyboard: [],
};
