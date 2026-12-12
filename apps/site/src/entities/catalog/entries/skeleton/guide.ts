import type { ComponentGuide } from "../../model/types";

// 스켈레톤의 쓰임 안내.
export const SKELETON_GUIDE: ComponentGuide = {
  slug: "skeleton",
  name: "스켈레톤(Skeleton)",
  summary:
    "목록이나 카드를 불러오는 동안 실제 화면 모양대로 회색 자리를 먼저 놓아, 다 불러왔을 때 화면이 흔들리지 않게 합니다.",
  whenToUse: [
    "불러올 화면의 모양을 미리 알고, 불러오는 데 1초 이상 걸릴 때",
    "목록·카드·프로필처럼 같은 모양이 되풀이되는 내용을 불러올 때",
  ],
  whenNotToUse: [
    "불러올 모양을 모르거나 아주 짧게 끝날 때. 스피너를 씁니다.",
    "올리기처럼 진행률을 셀 수 있을 때. 프로그레스 바를 씁니다.",
  ],
  alternatives: [
    { name: "스피너", reason: "모양을 미리 알 수 없을 때" },
    { name: "프로그레스 바", reason: "진행률을 셀 수 있을 때" },
  ],
  accessibility: [
    "자리 자체는 aria-hidden이라 읽히지 않습니다. 감싼 영역에 aria-busy와 이름을 주어 불러오는 중임을 알립니다.",
    "실제 내용과 같은 크기로 두어, 다 불러왔을 때 화면이 밀리지 않게 합니다.",
    "움직임 줄이기 설정에서는 빛이 지나가지 않습니다.",
  ],
  keyboard: [],
};
