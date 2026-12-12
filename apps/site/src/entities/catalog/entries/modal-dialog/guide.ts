import type { ComponentGuide } from "../../model/types";

// 모달 다이얼로그의 쓰임 안내.
export const MODAL_DIALOG_GUIDE: ComponentGuide = {
  slug: "modal-dialog",
  name: "모달 다이얼로그(Modal Dialog)",
  summary:
    "이름 바꾸기처럼 하던 일을 잠시 멈추고 짧은 입력을 받을 때 씁니다. 화면 가운데 떠서 초점을 창 안에 둡니다.",
  whenToUse: [
    "입력 칸 몇 개로 끝나는 짧은 작업을 지금 화면을 떠나지 않고 받을 때",
    "다음으로 넘어가기 전에 꼭 보고 넘어가야 할 내용을 보일 때",
  ],
  whenNotToUse: [
    "삭제처럼 되돌리기 어려운 동작을 확인할 때. 얼럿 다이얼로그를 씁니다.",
    "필터나 상세처럼 내용이 많을 때. 드로어나 새 페이지를 씁니다.",
    "본문을 함께 보며 조작해야 할 때. 열린 동안 뒤 화면을 쓸 수 없습니다.",
  ],
  alternatives: [
    { name: "얼럿 다이얼로그", reason: "되돌리기 어려운 동작 앞에서 꼭 답을 받을 때" },
    { name: "드로어", reason: "내용이 많아 넉넉한 패널이 필요할 때" },
    { name: "팝오버", reason: "간단한 설정을 버튼 옆에 잠깐 띄울 때" },
  ],
  accessibility: [
    "모달 dialog로 열어 초점을 창 안에 가두고 뒤 화면을 비활성으로 만듭니다.",
    "창에 이름을 꼭 주고, 취소나 닫기 버튼도 함께 둡니다.",
    "닫으면 초점이 여는 버튼으로 돌아갑니다.",
  ],
  keyboard: [
    { keys: "Tab", action: "창 안에서만 초점이 돕니다" },
    { keys: "Esc", action: "창을 닫고 여는 버튼으로 초점을 돌립니다" },
  ],
};
