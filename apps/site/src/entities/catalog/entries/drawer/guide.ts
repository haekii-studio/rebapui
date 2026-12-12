import type { ComponentGuide } from "../../model/types";

// 드로어의 쓰임 안내.
export const DRAWER_GUIDE: ComponentGuide = {
  slug: "drawer",
  name: "드로어(Drawer)",
  summary:
    "필터나 상세 내용처럼 넉넉한 패널을 화면 가장자리에서 밀어 보여 줄 때 씁니다. 모달로 열려 초점을 패널 안에 둡니다.",
  whenToUse: [
    "필터·설정·상세 정보처럼 내용이 많아 화면 일부를 잠시 내줘야 할 때",
    "좁은 화면에서 사이드 메뉴를 펼쳐 보여 줄 때",
  ],
  whenNotToUse: [
    "예/아니오처럼 짧은 확인일 때. 얼럿 다이얼로그를 씁니다.",
    "본문을 함께 조작해야 할 때. 열린 동안 뒤 화면을 쓸 수 없습니다.",
  ],
  alternatives: [
    { name: "팝오버", reason: "간단한 설정을 버튼 옆에 잠깐 띄울 때" },
    { name: "모달 다이얼로그", reason: "짧은 입력이나 확인을 받을 때" },
  ],
  accessibility: [
    "모달 dialog로 열어 초점을 패널 안에 가두고 뒤 화면을 비활성으로 만듭니다.",
    "패널에 이름을 꼭 주고, 닫기 버튼도 함께 둡니다.",
    "글 방향을 따르므로 오른쪽에서 왼쪽으로 읽는 문서에서는 나오는 쪽이 자동으로 바뀝니다.",
  ],
  keyboard: [
    { keys: "Tab", action: "패널 안에서만 초점이 돕니다" },
    { keys: "Esc", action: "패널을 닫고 여는 버튼으로 초점을 돌립니다" },
  ],
};
