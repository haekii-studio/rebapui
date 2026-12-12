import type { ComponentGuide } from "../../model/types";

// 토스트의 쓰임 안내.
export const TOAST_GUIDE: ComponentGuide = {
  slug: "toast",
  name: "토스트(Toast)",
  summary:
    "저장·삭제처럼 방금 한 동작의 결과를 화면 구석에 잠깐 띄웠다가 스스로 사라지게 알립니다.",
  whenToUse: [
    "저장·복사·삭제처럼 방금 한 동작이 끝났음을 알릴 때",
    "삭제 뒤 되돌리기처럼 결과에 바로 이어 할 동작을 하나 줄 때",
    "백그라운드 작업이 실패해 바로잡아야 할 때",
  ],
  whenNotToUse: [
    "꼭 답을 받아야 할 때. 얼럿 다이얼로그를 씁니다.",
    "계속 보여야 하는 안내일 때. 본문 안에 둡니다.",
    "입력 칸 하나의 오류일 때. 그 칸 바로 아래에 적습니다.",
  ],
  alternatives: [
    { name: "얼럿 다이얼로그", reason: "되돌리기 어려운 동작 앞에서 답을 받을 때" },
    { name: "스피너", reason: "결과가 아니라 기다리는 중임을 알릴 때" },
  ],
  accessibility: [
    "알림판이 처음부터 aria-live 영역이라, 스크린 리더가 하던 일을 끊지 않고 새 토스트를 읽습니다. 실패 토스트는 바로 읽힙니다.",
    "마우스를 올리거나 초점이 들어가 있는 동안에는 스스로 닫히지 않습니다.",
    "되돌리기 같은 동작은 토스트가 사라진 뒤에도 다른 길로 할 수 있게 둡니다.",
  ],
  keyboard: [
    { keys: "Tab", action: "토스트 안의 동작·닫기 버튼으로 갑니다" },
    { keys: "Enter · Space", action: "동작을 하거나 토스트를 닫습니다" },
  ],
};
