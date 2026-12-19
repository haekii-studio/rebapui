import type { LayoutEntry } from "../model/types";

export const VIEW_LIST_DETAIL_LAYOUT: LayoutEntry = {
  slug: "view/list-detail",
  previewHref: "/layouts/preview/view/list-detail/",
  group: "view",
  label: "목록-상세",
  name: "목록-상세 (List-Detail)",
  summary:
    "목록 맥락을 유지한 채 항목을 빠르게 왕복하는 2단 Split, 우측 오버레이 Drawer, 모바일 단일 화면 푸시 전환을 순수 선으로 확인합니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 Split/Drawer 방식과 목록 폭 비율을 바꾸고, 항목 선택·독립 스크롤·모바일 푸시 전환을 확인합니다.",
    },
  ],
  controls: [
    {
      id: "mode",
      label: "상세 열기 방식",
      default: "split",
      options: [
        { value: "split", label: "2단 분할 · Split" },
        { value: "drawer", label: "오버레이 드로어 · Drawer" },
      ],
    },
    {
      id: "ratio",
      label: "목록 폭 비율",
      default: "balanced",
      when: { control: "mode", values: ["split"] },
      options: [
        { value: "narrow", label: "좁은 목록 · 280px" },
        { value: "balanced", label: "균형 · 360px" },
        { value: "equal", label: "50 : 50 분할" },
      ],
    },
  ],
  whenToUse: [
    "수신함·검토 큐처럼 목록을 눈앞에 둔 채 여러 항목을 연속으로 열어 확인하는 화면",
    "비교 대상의 요약 정보를 유지하면서 상세 정보와 이력을 나란히 볼 때",
    "테이블 전체 폭을 살리다가 필요할 때만 우측 440px 오버레이로 상세를 띄울 때",
  ],
  whenNotToUse: [
    "목록과 상세가 각각 독립된 복잡한 다단 구성을 요구하는 화면(목록 뷰 + 상세 페이지 분리 권장)",
    "긴 서사 문서를 방해 없이 읽어야 하는 화면(상세 · 문서 · 설정 권장)",
  ],
  alternatives: [
    {
      name: "목록 뷰 (List View)",
      reason: "항목 간 열 비교가 핵심이고 상세 패널을 동시에 열 필요가 없을 때 씁니다.",
    },
    {
      name: "상세 · 문서 · 설정 (Detail & Document)",
      reason: "목록을 닫고 단일 객체에 화면 전체를 할애할 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "2단 분할 · Split",
      desktop:
        "바깥 높이를 100dvh로 고정하고 좌측 목록(280px/360px/50%)과 우측 상세가 각자 독립 스크롤합니다.",
      mobile:
        "단일 열 푸시 전환으로 바뀌어 목록에서 항목을 누르면 상세가 100% 폭을 덮고 상단 [<-] LIST로 돌아갑니다.",
    },
    {
      area: "오버레이 드로어 · Drawer",
      desktop:
        "목록이 100% 폭을 쓰고 우측 440px 점선 외곽선 패널이 맥락을 가리지 않게 겹쳐 열립니다.",
      mobile: "겹침 드로어 대신 단일 화면 푸시 전환과 [<-] LIST 복귀 버튼으로 단순화합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "바깥 고정 높이와 내부 min-height: 0을 한 쌍으로 지정합니다",
      detail: "목록과 상세가 서로의 스크롤 위치를 끌어내리지 않고 각자 독립적으로 움직이게 합니다.",
    },
    {
      kind: "do",
      title: "Split 경계는 실선, Drawer 오버레이는 점선으로 구분합니다",
      detail: "공간을 나눠 갖는 트랙과 위에 떠 있는 층을 선 스타일만으로 즉시 판별할 수 있습니다.",
    },
    {
      kind: "do",
      title: "선택 항목은 채움 대신 강한 실선 테두리로 드러냅니다",
      detail: "순수 선 구조에서도 현재 상세 창과 연결된 원본 행을 즉시 찾을 수 있습니다.",
    },
    {
      kind: "avoid",
      title: "좁은 모바일 화면에 두 열을 억지로 구겨 넣지 않습니다",
      detail: "52rem 미만에서는 푸시 내비게이션으로 전환해 양쪽 가독성을 모두 지킵니다.",
    },
  ],
  code: {
    wc: `<section class="vld-shell" data-mode="split" data-ratio="balanced" data-mobile-view="list">
  <div class="vld-list-pane" aria-label="목록 영역"><!-- ITEM 01..08 --></div>
  <div class="vld-detail-pane" aria-label="상세 영역">
    <button type="button" class="vld-back">[&lt;-] LIST</button>
    <!-- SELECTED ITEM DETAIL -->
  </div>
</section>

<style>
  .vld-shell {
    height: 100dvh;
    overflow: hidden;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  .vld-list-pane,
  .vld-detail-pane {
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
  }

  .vld-shell[data-mobile-view="list"] .vld-detail-pane { display: none; }
  .vld-shell[data-mobile-view="detail"] .vld-list-pane { display: none; }

  @media (min-width: 52rem) {
    .vld-back { display: none; }
    .vld-shell[data-mobile-view] :is(.vld-list-pane, .vld-detail-pane) { display: grid; }

    .vld-shell[data-mode="split"][data-ratio="narrow"] {
      grid-template-columns: 280px minmax(0, 1fr);
    }
    .vld-shell[data-mode="split"][data-ratio="balanced"] {
      grid-template-columns: 360px minmax(0, 1fr);
    }
    .vld-shell[data-mode="split"][data-ratio="equal"] {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
    .vld-shell[data-mode="split"] .vld-detail-pane {
      border-inline-start: 1px solid var(--wf-line);
    }

    .vld-shell[data-mode="drawer"] .vld-detail-pane {
      position: fixed;
      inset-block: 0;
      inset-inline-end: 0;
      width: min(440px, 100%);
      border-inline-start: 1px dashed var(--wf-line-strong);
      background: var(--wf-bg);
    }
  }
</style>`,
    react: `type Mode = "split" | "drawer";
type Ratio = "narrow" | "balanced" | "equal";

interface ListDetailLayoutProps {
  mode?: Mode;
  ratio?: Ratio;
  mobileView: "list" | "detail";
  list: React.ReactNode;
  detail: React.ReactNode;
}

export function ListDetailLayout({
  mode = "split",
  ratio = "balanced",
  mobileView,
  list,
  detail,
}: ListDetailLayoutProps) {
  return (
    <section
      className="vld-shell"
      data-mode={mode}
      data-ratio={ratio}
      data-mobile-view={mobileView}
    >
      <div className="vld-list-pane">{list}</div>
      <div className="vld-detail-pane">{detail}</div>
    </section>
  );
}`,
    angular: `<section
  class="vld-shell"
  [attr.data-mode]="mode()"
  [attr.data-ratio]="ratio()"
  [attr.data-mobile-view]="mobileView()"
>
  <div class="vld-list-pane"><ng-content select="[viewList]" /></div>
  <div class="vld-detail-pane"><ng-content select="[viewDetail]" /></div>
</section>`,
  },
};
