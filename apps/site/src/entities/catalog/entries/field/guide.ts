import type { ComponentGuide } from "../../model/types";

// 폼 필드의 쓰임 안내.
export const FIELD_GUIDE: ComponentGuide = {
  slug: "field",
  name: "폼 필드(Field)",
  summary:
    "라벨·입력 칸·도움말·오류 문구를 한 묶음으로 놓고, 라벨의 for와 aria-describedby·aria-invalid를 저절로 이어 줍니다.",
  whenToUse: [
    "계정 설정·프로젝트 만들기처럼 이름 붙은 입력 칸을 여러 개 받는 폼을 만들 때",
    "입력 칸 아래에 도움말이나 오류 문구를 붙여 칸과 함께 읽히게 할 때",
    "라벨을 왼쪽 열에 두는 넓은 설정 화면에서 칸들의 줄을 맞출 때",
  ],
  whenNotToUse: [
    "검색 칸처럼 보이는 라벨 없이 aria-label만으로 충분한 단독 칸일 때. 입력 칸만 둡니다.",
    "체크박스·라디오처럼 글자와 한 줄에 놓는 선택 요소일 때. 그 컴포넌트의 label 감싸기를 씁니다.",
  ],
  alternatives: [
    { name: "텍스트 필드", reason: "라벨을 다른 곳에 두거나 aria-label로만 이름을 줄 때" },
    { name: "라디오 그룹", reason: "여러 선택지를 하나의 제목 아래 묶을 때" },
  ],
  accessibility: [
    "라벨은 label for로 입력 칸과 이어져, 라벨을 눌러도 칸에 초점이 갑니다.",
    "도움말과 오류 문구는 입력 칸의 aria-describedby로 이어져 칸에 들어가면 함께 읽힙니다.",
    '오류 문구는 나타날 때 읽히도록 role="alert"으로 두고, 입력 칸에 aria-invalid를 줍니다.',
    "필수 칸은 입력 칸의 required로 알리고, 라벨 옆 *는 같은 내용을 두 번 읽지 않도록 숨깁니다.",
  ],
  keyboard: [{ keys: "Tab", action: "필드 안의 입력 칸으로 초점을 옮깁니다" }],
};
