import type { ComponentGuide } from "../../model/types";

// 구분선의 쓰임 안내.
export const DIVIDER_GUIDE: ComponentGuide = {
  slug: "divider",
  name: "구분선(Divider)",
  summary:
    "목록의 묶음이나 화면의 영역 사이에 가는 선을 그어, 어디서 내용이 바뀌는지 알아보기 쉽게 합니다.",
  whenToUse: [
    "설정 목록이나 메뉴처럼 여러 묶음이 이어질 때 묶음 사이를 나눌 때",
    "도구 막대의 버튼 묶음 사이를 세로로 나눌 때",
    "로그인 방법처럼 두 가지 길을 '또는' 같은 짧은 글로 나눌 때",
    "단락 성격이나 분위기를 가볍게 바꾸고 싶을 때 파선·점선·물결선으로 표정을 줄 때",
  ],
  whenNotToUse: [
    "여백만으로 묶음이 충분히 드러날 때. 선이 많으면 화면이 복잡해집니다.",
    "내용 전체를 하나의 면으로 묶어야 할 때. 카드를 씁니다.",
  ],
  alternatives: [{ name: "카드", reason: "묶음 전체를 한 면으로 감싸야 할 때" }],
  accessibility: [
    "내용 묶음을 나누는 선은 스크린 리더가 경계로 알립니다.",
    "꾸밈으로만 긋는 선은 꾸밈 선으로 두어 읽히지 않게 합니다.",
    "세로선은 방향을 함께 알립니다.",
  ],
  keyboard: [],
};
