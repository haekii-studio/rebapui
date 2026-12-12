// 컴포넌트 분류. Apple Human Interface Guidelines의 컴포넌트 분류를 따르고, 한국어 이름은 Apple이 낸
// HIG 한국어판의 표기를 쓴다(ADR 0025). 사이드바·개요가 이 순서대로 묶어 보인다.
// 플랫폼 기능을 다루는 "시스템 경험"은 웹 디자인 시스템에 해당하지 않아 두지 않는다.
// 새 컴포넌트는 먼저 이 중 하나로 분류를 정한다. 설명은 우리 말로 새로 썼다.
export const CATEGORIES = [
  {
    id: "menus-and-actions",
    label: "Menus and actions",
    labelKo: "메뉴 및 동작",
    description: "누르면 바로 일이 일어나는 조작과, 그런 조작을 모아 둔 메뉴",
  },
  {
    id: "selection-and-input",
    label: "Selection and input",
    labelKo: "선택 및 입력",
    description: "정해진 값 중에서 고르거나 값을 직접 적는 조작",
  },
  {
    id: "presentation",
    label: "Presentation",
    labelKo: "표시 방식",
    description: "지금 화면 위나 옆에 잠시 띄워 내용을 보여 주는 면",
  },
  {
    id: "status",
    label: "Status",
    labelKo: "상태",
    description: "진행 정도나 값의 수준을 알리는 표시",
  },
  {
    id: "navigation-and-search",
    label: "Navigation and search",
    labelKo: "탐색 및 검색",
    description: "지금 위치를 알리고 다른 화면이나 내용으로 찾아가는 길",
  },
  {
    id: "layout-and-organization",
    label: "Layout and organization",
    labelKo: "레이아웃 및 구성",
    description: "면을 나누고 여러 항목을 묶어 정리하는 방법",
  },
  {
    id: "content",
    label: "Content",
    labelKo: "콘텐츠",
    description: "글·이미지·차트처럼 보여 줄 내용 자체를 담는 면",
  },
] as const satisfies readonly {
  id: string;
  label: string;
  labelKo: string;
  description: string;
}[];

export type CategoryId = (typeof CATEGORIES)[number]["id"];
