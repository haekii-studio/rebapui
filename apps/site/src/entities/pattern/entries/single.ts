import type { PatternEntry } from "../model/types";

export const SINGLE_PATTERN: PatternEntry = {
  slug: "macro-layout/single",
  previewHref: "/patterns/preview/macro-layout/single/",
  group: "macro-layout",
  label: "단일",
  name: "단일 (Single)",
  summary:
    "전역 헤더나 사이드바 없이 화면 전체를 하나의 영역으로 쓰는 1차 구조입니다. 전체 캔버스, 중앙 집중 컨테이너, 좌우 2분할의 세 가지 변형과 모바일 1열 전환을 확인합니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 배치 방식(전체·중앙·좌우 분할)과 컨테이너 폭을 바꿔 데스크톱과 모바일 구조를 확인합니다.",
    },
  ],
  recipeControls: [
    {
      id: "align",
      label: "배치",
      default: "center",
      options: [
        { value: "full", label: "전체 캔버스" },
        { value: "center", label: "중앙 집중" },
        { value: "split", label: "좌우 분할" },
      ],
    },
    {
      id: "maxWidth",
      label: "컨테이너 폭",
      default: "medium",
      when: { control: "align", values: ["center"] },
      options: [
        { value: "narrow", label: "좁음 · 420px" },
        { value: "medium", label: "보통 · 720px" },
        { value: "wide", label: "넓음 · 1080px" },
      ],
    },
    {
      id: "scroll",
      label: "스크롤",
      default: "page",
      options: [
        { value: "page", label: "페이지 스크롤" },
        { value: "fixed", label: "뷰포트 고정 · 100dvh" },
      ],
    },
  ],
  whenToUse: [
    "로그인·초대 수락·결제 완료처럼 전역 탐색이 없는 단일 집중 흐름",
    "지도·편집기·발표 무대처럼 뷰포트 전체를 하나의 작업 캔버스로 써야 할 때",
    "안내 영역과 입력 영역을 50:50으로 나란히 보여 주는 진입 화면",
  ],
  whenNotToUse: [
    "상단 전역 메뉴를 모든 화면에서 고정해 이동해야 하는 서비스나 문서(헤더 우선 권장)",
    "여러 리소스 사이를 수시로 오가는 업무용 앱(사이드바 우선 권장)",
  ],
  alternatives: [
    {
      name: "헤더 우선 (Header-First)",
      reason: "전역 탐색 바를 상단에 두고 본문 열과 푸터를 나눠야 할 때 씁니다.",
    },
    {
      name: "사이드바 우선 (Sidebar-First)",
      reason: "좌측 세로 탐색을 화면 끝까지 고정해 여러 업무 화면을 오갈 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "전체 캔버스",
      desktop: "뷰포트 100% 폭을 단일 트랙으로 사용합니다.",
      mobile: "동일한 1열 전체 폭을 유지하고 스크롤 모델만 따릅니다.",
    },
    {
      area: "중앙 집중 컨테이너",
      desktop: "좌우 여백 트랙 사이에 지정한 최대 폭 컨테이너를 중앙 배치합니다.",
      mobile: "좌우 여백 가이드를 걷고 화면 폭 전체를 1열로 사용합니다.",
    },
    {
      area: "좌우 2분할",
      desktop: "세로 실선 하나를 기준으로 좌우 50%씩 두 패널을 배치합니다.",
      mobile: "보조 패널(PANEL A)을 숨기고 주 영역(PANEL B)만 1열 전체 폭으로 표시합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "중앙 집중 폭은 브레이크포인트 없이 고유 크기로 잡습니다",
      detail:
        "좌우 가변 트랙과 최대 폭 트랙을 함께 선언하면 화면 폭이 줄어도 자연스럽게 수축합니다.",
    },
    {
      kind: "do",
      title: "뷰포트 고정 모드는 문서 넘침을 막습니다",
      detail: "고정 캔버스는 바깥 높이를 100dvh로 묶고 넘침을 숨겨 이중 스크롤바를 방지합니다.",
    },
    {
      kind: "do",
      title: "좌우 분할선은 한쪽 패널만 책임집니다",
      detail:
        "양쪽 패널에 선을 긋지 않고 첫 패널의 끝쪽 실선 하나만 두어 두께가 겹치지 않게 합니다.",
    },
    {
      kind: "avoid",
      title: "탐색이 없는 화면에 장식용 빈 헤더를 남기지 않습니다",
      detail: "단일 구조의 목적은 시선 분산 제거이므로 불필요한 상단·측면 트랙을 만들지 않습니다.",
    },
  ],
  components: [],
  code: {
    wc: `<div class="sg-shell" data-align="center" data-max-width="medium" data-scroll="page">
  <div class="sg-gutter" aria-hidden="true"></div>
  <main class="sg-main"><!-- 단일 본문 --></main>
  <div class="sg-gutter" aria-hidden="true"></div>
</div>

<style>
  .sg-shell {
    --sg-max-w: 720px;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-height: 100dvh;
  }

  .sg-shell[data-scroll="fixed"] {
    height: 100dvh;
    overflow: hidden;
  }

  .sg-gutter {
    display: none;
  }

  @media (min-width: 52rem) {
    .sg-shell[data-align="center"] {
      grid-template-columns: minmax(0, 1fr) minmax(0, var(--sg-max-w)) minmax(0, 1fr);
    }

    .sg-shell[data-align="center"] .sg-gutter {
      display: block;
    }

    .sg-shell[data-align="split"] {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
  }
</style>`,
    react: `type Align = "full" | "center" | "split";
type MaxWidth = "narrow" | "medium" | "wide";
type Scroll = "page" | "fixed";

interface SingleLayoutProps {
  align?: Align;
  maxWidth?: MaxWidth;
  scroll?: Scroll;
  aside?: React.ReactNode;
  children: React.ReactNode;
}

export function SingleLayout({
  align = "center",
  maxWidth = "medium",
  scroll = "page",
  aside,
  children,
}: SingleLayoutProps) {
  return (
    <div
      className="sg-shell"
      data-align={align}
      data-max-width={maxWidth}
      data-scroll={scroll}
    >
      {align === "center" && <div className="sg-gutter" aria-hidden="true" />}
      {align === "split" && <section className="sg-panel-a">{aside}</section>}
      <main className="sg-main">{children}</main>
      {align === "center" && <div className="sg-gutter" aria-hidden="true" />}
    </div>
  );
}`,
    angular: `<div
  class="sg-shell"
  [attr.data-align]="align()"
  [attr.data-max-width]="maxWidth()"
  [attr.data-scroll]="scroll()"
>
  @if (align() === 'center') {
    <div class="sg-gutter" aria-hidden="true"></div>
  }
  @if (align() === 'split') {
    <section class="sg-panel-a"><ng-content select="[shellAside]" /></section>
  }
  <main class="sg-main"><ng-content /></main>
  @if (align() === 'center') {
    <div class="sg-gutter" aria-hidden="true"></div>
  }
</div>`,
  },
};
