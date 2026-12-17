import type { ComponentGuide } from "../../model/types";

export const CHAT_MESSAGE_GUIDE: ComponentGuide = {
  slug: "chat-message",
  name: "채팅 메시지(Chat Message)",
  summary:
    "대화 한 턴을 발화 주체에 맞춰 배치합니다. 기본(plain)은 사용자를 부드러운 중립 말풍선으로 오른쪽에, 어시스턴트 응답은 테두리 없는 산문으로 캔버스에 놓습니다.",
  whenToUse: [
    "AI 비서나 상담·팀 대화 화면에서 사용자와 응답자의 발화를 구분해 보여 줄 때",
    "응답 본문에 제목·목록·코드·표 같은 마크다운 산문과 작업 로그·복사 동작을 함께 담을 때",
  ],
  whenNotToUse: [
    "게시글이나 카드형 피드 항목을 배치할 때. 카드를 씁니다.",
    "주의·안내 박스를 문서 중간에 띄울 때. 콜아웃을 씁니다.",
  ],
  alternatives: [
    { name: "작업 로그", reason: "응답 머리말에 접이식 도구·처리 단계를 묶어 넣을 때" },
    { name: "카드", reason: "대화 흐름이 아닌 독립 콘텐츠 블록을 격자로 놓을 때" },
  ],
  accessibility: [
    "메시지는 article 요소로 두고, 시각적 이름표가 없을 때도 aria-label로 발화 주체를 밝힙니다.",
    "호버 동작(actions)은 키보드 초점(:focus-within)과 터치 기기에서도 접근할 수 있게 표시됩니다.",
  ],
  keyboard: [],
};
