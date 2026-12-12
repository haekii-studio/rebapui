import type { ComponentGuide } from "../../model/types";

// 얼럿 다이얼로그의 쓰임 안내.
export const ALERT_DIALOG_GUIDE: ComponentGuide = {
  slug: "alert-dialog",
  name: "얼럿 다이얼로그(Alert Dialog)",
  summary:
    "삭제처럼 되돌리기 어려운 동작 앞에서 꼭 답을 받을 때 씁니다. 백드롭을 눌러서는 닫히지 않아 실수로 넘어가지 않습니다.",
  whenToUse: [
    "삭제·초기화처럼 되돌릴 수 없는 동작을 실행하기 직전",
    "저장하지 않은 내용을 버리고 나갈지 물을 때",
  ],
  whenNotToUse: [
    "되돌릴 수 있는 동작일 때. 바로 실행하고 실행 취소를 줍니다.",
    "입력을 받아야 할 때. 모달 다이얼로그를 씁니다.",
    "처리 결과를 알리기만 할 때. 답을 받을 필요가 없으면 창으로 막지 않습니다.",
  ],
  alternatives: [
    { name: "모달 다이얼로그", reason: "짧은 입력을 받을 때" },
    { name: "버튼", reason: "되돌릴 수 있으면 확인 없이 바로 실행할 때" },
  ],
  accessibility: [
    "alertdialog 역할이라 스크린 리더가 열자마자 질문과 설명을 함께 읽습니다.",
    "취소 버튼을 앞에 둡니다. 열 때 처음 초점이 취소에 가서, 바로 Enter를 눌러도 지워지지 않습니다.",
    "버튼 글자는 '확인' 대신 '삭제'처럼 일어날 일을 적습니다.",
  ],
  keyboard: [
    { keys: "Tab", action: "창 안에서만 초점이 돕니다" },
    { keys: "Esc", action: "아무것도 하지 않고 창을 닫습니다" },
  ],
};
