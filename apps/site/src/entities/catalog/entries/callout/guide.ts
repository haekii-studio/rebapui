import type { ComponentGuide } from "../../model/types";

// 콜아웃의 쓰임 안내.
export const CALLOUT_GUIDE: ComponentGuide = {
  slug: "callout",
  name: "콜아웃(Callout)",
  summary:
    "본문을 읽는 흐름 안에서 꼭 알아 둘 참고·주의 내용을 색 있는 상자로 묶어 눈에 띄게 합니다.",
  whenToUse: [
    "설정 화면이나 문서 본문에서 놓치면 안 되는 참고·주의 내용을 알릴 때",
    "제목·설명·목록처럼 여러 줄 내용을 한 덩어리로 묶어 보여 줄 때",
  ],
  whenNotToUse: [
    "방금 한 동작의 결과를 잠깐 알릴 때. 토스트를 씁니다.",
    "사용자가 꼭 답해야 다음으로 넘어갈 때. 얼럿 다이얼로그를 씁니다.",
    "본문 곳곳에 여러 개를 겹쳐 둘 때. 강조가 흐려지므로 한 화면에 한두 개만 둡니다.",
  ],
  alternatives: [
    { name: "토스트", reason: "동작의 결과를 잠깐 알리고 사라지게 할 때" },
    { name: "얼럿 다이얼로그", reason: "되돌리기 어려운 동작 앞에서 답을 받아야 할 때" },
  ],
  accessibility: [
    "읽기 흐름 그대로 읽힙니다. 색과 아이콘만으로 성격을 알리지 말고 제목 글로도 밝힙니다.",
    "아이콘은 꾸밈이라 aria-hidden으로 둡니다.",
    "화면에 새로 나타나 바로 알려야 하는 내용은 콜아웃 대신 토스트를 씁니다.",
  ],
  keyboard: [],
};
