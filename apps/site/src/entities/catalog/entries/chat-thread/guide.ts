import type { ComponentGuide } from "../../model/types";

export const CHAT_THREAD_GUIDE: ComponentGuide = {
  slug: "chat-thread",
  name: "채팅 스레드(Chat Thread)",
  summary:
    "대화 흐름과 입력기를 중앙 읽기 폭에 맞춰 배치하고, 빈 대화 상태에서는 인사말과 입력기를 화면 가운데에 모읍니다.",
  whenToUse: [
    "AI 비서·팀 대화처럼 스크롤되는 메시지 목록 아래에 입력기를 고정해 둘 때",
    "새 대화 진입 시 빈 화면 인사말과 입력기를 중앙에 배치하고 첫 전송 후 목록 화면으로 전환할 때",
  ],
  whenNotToUse: [
    "일반 게시판 댓글이나 피드 타임라인처럼 입력기 고정이 필요 없을 때. 일반 카드 목록을 씁니다.",
    "단순 한 줄 알림을 보여 줄 때. 콜아웃이나 토스트를 씁니다.",
  ],
  alternatives: [
    { name: "채팅 메시지", reason: "스레드 안에 놓는 개별 대화 턴을 그릴 때" },
    { name: "채팅 입력기", reason: "스레드 하단·빈 화면에 놓는 입력 칸을 구성할 때" },
  ],
  accessibility: [
    "스레드 영역에 aria-label로 대화 이름을 줍니다.",
    '메시지 스트림은 aria-live="polite"로 새 응답이 추가될 때 보조 기술에 알립니다.',
  ],
  keyboard: [],
};
