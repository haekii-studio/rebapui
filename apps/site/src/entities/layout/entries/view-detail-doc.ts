import type { LayoutEntry } from "../model/types";

export const VIEW_DETAIL_DOC_LAYOUT: LayoutEntry = {
  slug: "view/detail-doc",
  previewHref: "/layouts/preview/view/detail-doc/",
  group: "view",
  label: "상세 · 문서 · 설정",
  name: "상세 · 문서 · 설정 (Detail & Document)",
  summary:
    "단일 객체 집중(2단 본문+속성), 서사 몰입 문서(좁은 중앙 열), 설정 2단 폼(좌 제목·우 입력 + 하단 저장 바)과 모바일 1열 전환을 순수 선으로 확인합니다.",
  scenes: [
    {
      id: "recipe",
      label: "구조 조합",
      summary:
        "왼쪽 옵션 탭에서 본문 구조와 하단 저장 바 여부를 전환하고, 데스크톱·모바일 배치 순서를 확인합니다.",
    },
  ],
  controls: [
    {
      id: "kind",
      label: "본문 구조",
      default: "object-detail",
      options: [
        { value: "object-detail", label: "객체 상세 · 2단" },
        { value: "document", label: "문서 서사 · 단일 열" },
        { value: "settings-form", label: "설정 2단 폼" },
      ],
    },
    {
      id: "stickyFooter",
      label: "하단 저장 바",
      default: "on",
      when: { control: "kind", values: ["settings-form"] },
      options: [
        { value: "on", label: "표시 · sticky" },
        { value: "off", label: "없음" },
      ],
    },
  ],
  whenToUse: [
    "설명·하위 항목·활동 기록과 키-값 속성을 나란히 확인하는 작업·이슈 상세(객체 상세)",
    "읽기 호흡을 해치지 않는 680px 단일 열이 필요한 가이드·명세·문서(문서 서사)",
    "섹션 제목과 입력 슬롯을 가로 구분선으로 짝지어 정리하는 환경설정(설정 2단 폼)",
  ],
  whenNotToUse: [
    "수십 개 항목을 연속 비교하거나 필터링해야 하는 화면(목록 뷰 권장)",
    "목록을 화면에 계속 띄운 채 항목을 빠르게 오가야 하는 화면(목록-상세 권장)",
  ],
  alternatives: [
    {
      name: "목록-상세 (List-Detail)",
      reason: "개별 상세로 들어갈 때마다 목록 컨텍스트를 잃으면 작업 속도가 떨어질 때 씁니다.",
    },
    {
      name: "단일 (Single)",
      reason: "전역 크롬 없이 로그인·온보딩·단독 캔버스 하나만 띄울 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "객체 상세 · 2단",
      desktop: "좌측 가변 본문(minmax(0, 1fr))과 우측 속성 열(280px)을 실선으로 나눕니다.",
      mobile:
        "1열로 쌓으면서 PROPERTIES 요약 블록을 본문 위로 먼저 올려 핵심 상태를 즉시 보입니다.",
    },
    {
      area: "문서 서사 · 단일 열",
      desktop: "최대 680px 열을 가운데 두고 양옆에 점선 여백 가이드를 표시합니다.",
      mobile: "점선 여백 가이드를 숨기고 전체 폭을 읽기 열로 씁니다.",
    },
    {
      area: "설정 2단 폼 · 저장 바",
      desktop:
        "최대 920px 안에서 좌측 설명(260px)과 우측 입력을 가로 짝으로 두고 하단 56px 저장 바를 고정합니다.",
      mobile: "각 섹션을 제목 위 · 입력 아래의 1열로 접고, 하단 저장 바는 폭 100%로 유지합니다.",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "본문과 속성은 역할이 다른 정보로 선을 그어 나눕니다",
      detail:
        "긴 서술·이력은 넓은 열에, 짧은 키-값 상태는 280px 고정 열에 모아 시선 분산을 막습니다.",
    },
    {
      kind: "do",
      title: "문서 폭은 680px 근처로 제한합니다",
      detail: "한 줄 길이가 지나치게 길어지지 않게 중앙 열과 여백 가이드를 함께 설계합니다.",
    },
    {
      kind: "do",
      title: "설정 섹션 사이는 가로 실선 하나로만 끊습니다",
      detail: "섹션마다 테두리 상자를 덧씌우지 않고 가로선과 2단 여백으로 구획을 드러냅니다.",
    },
    {
      kind: "avoid",
      title: "변경 사항 저장 바를 긴 폼 맨 끝에만 숨기지 않습니다",
      detail: "즉시 저장 흐름이 아니라면 하단 sticky 56px 바로 변경 상태를 항상 확인하게 합니다.",
    },
  ],
  code: {
    wc: `<section class="vdd-shell" data-kind="object-detail" data-sticky-footer="on">
  <!-- object-detail -->
  <div class="vdd-obj-grid">
    <div class="vdd-obj-main"><!-- DESCRIPTION / TIMELINE / ACTIVITY --></div>
    <aside class="vdd-obj-props"><!-- 280px PROPERTIES --></aside>
  </div>

  <!-- document -->
  <div class="vdd-doc-wrap">
    <article class="vdd-doc-col"><!-- max-width: 680px --></article>
  </div>

  <!-- settings-form -->
  <div class="vdd-settings-wrap">
    <div class="vdd-settings-row">
      <div class="vdd-settings-label"><!-- 260px --></div>
      <div class="vdd-settings-fields"><!-- minmax(0, 1fr) --></div>
    </div>
  </div>
  <footer class="vdd-sticky-footer"><!-- 56px · UNSAVED CHANGES --></footer>
</section>

<style>
  .vdd-obj-grid { display: grid; grid-template-columns: minmax(0, 1fr); }
  .vdd-obj-props { order: -1; border-bottom: 1px solid var(--wf-line); }

  .vdd-doc-wrap { display: grid; grid-template-columns: minmax(0, 1fr); }
  .vdd-settings-wrap { max-width: 920px; width: 100%; margin-inline: auto; }
  .vdd-settings-row { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; border-bottom: 1px solid var(--wf-line); }
  .vdd-sticky-footer { position: sticky; bottom: 0; height: 56px; border-top: 1px solid var(--wf-line); background: var(--wf-bg); }

  @media (min-width: 52rem) {
    .vdd-obj-grid { grid-template-columns: minmax(0, 1fr) 280px; }
    .vdd-obj-props { order: 0; border-bottom: 0; border-inline-start: 1px solid var(--wf-line); }
    .vdd-doc-wrap { grid-template-columns: minmax(0, 1fr) minmax(0, 680px) minmax(0, 1fr); }
    .vdd-settings-row { grid-template-columns: 260px minmax(0, 1fr); gap: 2rem; }
  }
</style>`,
    react: `type DetailKind = "object-detail" | "document" | "settings-form";

interface DetailDocLayoutProps {
  kind?: DetailKind;
  stickyFooter?: boolean;
  properties?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export function DetailDocLayout({
  kind = "object-detail",
  stickyFooter = true,
  properties,
  footer,
  children,
}: DetailDocLayoutProps) {
  return (
    <section
      className="vdd-shell"
      data-kind={kind}
      data-sticky-footer={stickyFooter ? "on" : "off"}
    >
      {kind === "object-detail" && (
        <div className="vdd-obj-grid">
          <div className="vdd-obj-main">{children}</div>
          <aside className="vdd-obj-props">{properties}</aside>
        </div>
      )}
      {kind === "document" && (
        <div className="vdd-doc-wrap">
          <div className="vdd-gutter" aria-hidden="true" />
          <article className="vdd-doc-col">{children}</article>
          <div className="vdd-gutter" aria-hidden="true" />
        </div>
      )}
      {kind === "settings-form" && (
        <>
          <div className="vdd-settings-wrap">{children}</div>
          {stickyFooter && footer && <footer className="vdd-sticky-footer">{footer}</footer>}
        </>
      )}
    </section>
  );
}`,
    angular: `<section
  class="vdd-shell"
  [attr.data-kind]="kind()"
  [attr.data-sticky-footer]="stickyFooter() ? 'on' : 'off'"
>
  @switch (kind()) {
    @case ('object-detail') {
      <div class="vdd-obj-grid">
        <div class="vdd-obj-main"><ng-content /></div>
        <aside class="vdd-obj-props"><ng-content select="[viewProps]" /></aside>
      </div>
    }
    @case ('document') {
      <div class="vdd-doc-wrap">
        <div class="vdd-gutter" aria-hidden="true"></div>
        <article class="vdd-doc-col"><ng-content /></article>
        <div class="vdd-gutter" aria-hidden="true"></div>
      </div>
    }
    @case ('settings-form') {
      <div class="vdd-settings-wrap"><ng-content /></div>
      @if (stickyFooter()) {
        <footer class="vdd-sticky-footer"><ng-content select="[viewFooter]" /></footer>
      }
    }
  }
</section>`,
  },
};
