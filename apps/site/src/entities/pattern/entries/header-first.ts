import type { PatternEntry } from "../model/types";

export const HEADER_FIRST_PATTERN: PatternEntry = {
  slug: "layouts/header-first",
  previewHref: "/patterns/preview/layouts/header-first/",
  group: "layouts",
  label: "헤더 우선",
  name: "헤더 우선 레이아웃(Header-First)",
  summary:
    "상단 전역 헤더 아래에 단일·좌측·우측·3단 본문과 푸터를 조합하고, 실선·소프트 페이드·톤 분리·인셋·리퀴드 글래스 경계 연출을 독립적으로 갈아 끼우는 앱 셸 레시피입니다.",
  scenes: [
    {
      id: "recipe",
      label: "2축 조합",
      summary:
        "왼쪽 보조 패널의 옵션 탭에서 구조(열 분할 · 우측 패널 성격 · 푸터)와 경계 연출(실선 · 소프트 페이드 · 톤 분리 · 인셋 · 리퀴드 글래스)을 자유롭게 조합하고 본문을 스크롤해 보세요.",
    },
  ],
  recipeControls: [
    {
      id: "columns",
      label: "구조",
      default: "three-col",
      options: [
        { value: "single", label: "단일 본문" },
        { value: "left-main", label: "좌측 + 본문" },
        { value: "main-right", label: "본문 + 우측" },
        { value: "three-col", label: "3단 (좌·본문·우)" },
      ],
    },
    {
      id: "right",
      label: "우측 패널",
      default: "rail",
      when: { control: "columns", values: ["main-right", "three-col"] },
      options: [
        { value: "rail", label: "보조 (좁음)" },
        { value: "wide", label: "작업 (넓음 · 리사이즈)" },
      ],
    },
    {
      id: "footer",
      label: "푸터",
      default: "off",
      options: [
        { value: "off", label: "없음" },
        { value: "on", label: "표시" },
      ],
    },
    {
      id: "edge",
      label: "경계 연출",
      default: "fade",
      options: [
        { value: "hairline", label: "실선" },
        { value: "fade", label: "소프트 페이드" },
        { value: "tonal", label: "톤 분리" },
        { value: "inset", label: "인셋 시트" },
        { value: "glass", label: "리퀴드 글래스" },
      ],
    },
  ],
  whenToUse: [
    "상단 전역 메뉴·브랜드·계정 영역이 모든 화면에서 최상단에 고정되어야 하는 서비스·문서·워크스페이스",
    "단일 본문부터 좌측 탐색, 우측 목차(TOC) 또는 넓은 작업 패널(AI·프리뷰·인스펙터), 3단 분할까지 하나의 외곽 프레임으로 통일할 때",
    "경계선 대신 소프트 페이드나 리퀴드 글래스 플로팅 헤더처럼 브랜드 질감을 살려야 할 때",
  ],
  whenNotToUse: [
    "상단 전역 바 없이 좌측 사이드바가 최상단부터 끝까지 세로 공간을 독점해야 하는 업무 앱(사이드바 우선 레이아웃 권장)",
    "로그인·결제처럼 탐색 헤더가 오히려 이탈을 부르는 단일 집중 화면",
  ],
  alternatives: [
    {
      name: "사이드바 우선 레이아웃",
      reason:
        "상단 전역 헤더를 없애고 좌측 사이드바를 최상단까지 올려 본문 세로 공간을 넓힐 때 씁니다.",
    },
  ],
  responsiveRules: [
    {
      area: "상단 헤더",
      desktop:
        "좌측 브랜드 · 중앙 탐색 메뉴 · 우측 액션 3구획 고정(리퀴드 글래스는 투명 외곽 위 중앙 캡슐)",
      mobile:
        "좌측 메뉴 버튼 + 브랜드, 우측 보조 패널·계정 버튼으로 압축하고 필요 시 2단 가로 스크롤 탐색",
    },
    {
      area: "좌측 사이드바",
      desktop: "헤더 아래 고정 트랙(`15rem`)으로 독립 스크롤",
      mobile: "화면에서 숨기고 상단 메뉴 버튼으로 여는 좌측 오버레이 드로어로 전환",
    },
    {
      area: "우측 패널",
      desktop:
        "보조형은 좁은 레일(`14.5rem`), 작업형은 우측 벽 밀착 넓이(`24rem` · 드래그 리사이즈)",
      mobile: "화면에서 숨기고 헤더 우측 패널 버튼으로 여는 우측 오버레이 드로어로 전환",
    },
  ],
  visualRules: [
    {
      kind: "do",
      title: "구조(열 분할)와 경계 연출을 분리해 설계합니다",
      detail:
        "같은 3단 골격이라도 데이터 속성에 따라 실선·소프트 페이드·톤 분리·인셋·리퀴드 글래스 중 하나만 일관되게 입힙니다.",
    },
    {
      kind: "do",
      title: "소프트 페이드 헤더는 border 대신 짧은 그라데이션을 씁니다",
      detail:
        "헤더 아래 1.5~2rem 높이의 바탕색→투명 그라데이션을 깔아 스크롤된 본문이 자연스럽게 헤더 밑으로 사라지게 합니다.",
    },
    {
      kind: "do",
      title: "리퀴드 글래스 헤더는 바깥을 투명하게 열어 둡니다",
      detail:
        "헤더 전체에 불투명 배경을 깔면 유리 질감이 죽습니다. 바깥은 비우고 중앙 메뉴 캡슐과 액션 묶음만 유리 재질로 띄웁니다.",
    },
    {
      kind: "avoid",
      title: "한 화면에 실선·톤 분리·그림자 인셋을 섞어 쓰지 않습니다",
      detail:
        "영역 경계 언어가 섞이면 위계가 흐려지므로 앱 전체에서 한 가지 경계 규칙을 유지합니다.",
    },
  ],
  components: ["sidebar-navigation", "drawer", "button", "avatar", "badge"],
  code: {
    wc: `<!-- 구조(data-columns · data-right)와 경계 연출(data-edge)을 분리한 헤더 우선 앱 셸 -->
<div class="hf-shell" data-columns="three-col" data-right="rail" data-edge="fade">
  <header class="hf-header">
    <div class="hf-header-start">
      <button
        type="button"
        class="hkui-button hf-mobile-only"
        data-variant="plain"
        data-size="s"
        data-icon-only
        command="show-modal"
        commandfor="hf-left-drawer"
        aria-label="메뉴 열기"
      >
        <svg aria-hidden="true">…</svg>
      </button>
      <a class="hf-brand" href="/">Workspace</a>
    </div>

    <nav class="hf-nav" aria-label="전역 탐색">
      <a href="/overview" aria-current="page">개요</a>
      <a href="/docs">문서</a>
      <a href="/components">컴포넌트</a>
      <a href="/patterns">패턴</a>
    </nav>

    <div class="hf-header-end">
      <button type="button" class="hkui-button" data-variant="plain" data-size="s">설정</button>
    </div>
  </header>

  <aside class="hf-left">
    <nav class="hkui-sidebar-navigation" aria-label="사이드바 메뉴"><!-- 메뉴 --></nav>
  </aside>

  <main class="hf-main">
    <!-- 본문 콘텐츠 -->
  </main>

  <aside class="hf-right" aria-label="보조 패널">
    <!-- 보조 목차(rail) 또는 넓은 작업 패널(wide) -->
  </aside>

  <footer class="hf-footer"><!-- 선택 푸터 --></footer>
</div>

<style>
  .hf-shell {
    --hf-header-h: 3.5rem;
    --hf-left-w: 15rem;
    --hf-right-w: 14.5rem;
    display: grid;
    grid-template-rows: var(--hf-header-h) minmax(0, 1fr) auto;
    min-height: 100dvh;
  }

  /* 소프트 페이드: 헤더 아래 경계선 대신 바탕색 그라데이션 페이드 */
  .hf-shell[data-edge="fade"] .hf-header::after {
    content: "";
    position: absolute;
    inset: 100% 0 auto;
    height: 1.75rem;
    background: linear-gradient(var(--hkui-sys-color-surface-default), transparent);
    pointer-events: none;
  }

  /* 소프트 페이드: 사이드바 경계선 위아래 끝을 투명하게 녹임 */
  .hf-shell[data-edge="fade"] .hf-left {
    border-inline-end: 1px solid transparent;
    border-image: linear-gradient(
      to bottom,
      transparent,
      var(--hkui-sys-color-surface-border) 4rem,
      var(--hkui-sys-color-surface-border) calc(100% - 4rem),
      transparent
    ) 1;
  }

  /* 리퀴드 글래스: 외곽 헤더는 투명, 중앙 메뉴만 유리 캡슐로 띄움 */
  .hf-shell[data-edge="glass"] .hf-header {
    background: transparent;
    pointer-events: none;
  }

  .hf-shell[data-edge="glass"] .hf-nav {
    pointer-events: auto;
    border-radius: var(--hkui-sys-radius-pill);
    background: color-mix(in oklch, var(--hkui-sys-color-surface-default) 72%, transparent);
    backdrop-filter: blur(18px) saturate(1.7);
    border: 1px solid color-mix(in oklch, var(--hkui-sys-color-surface-border) 80%, transparent);
    box-shadow: var(--hkui-sys-shadow-m);
  }
</style>`,
    react: `import { useRef } from "react";
import { Button, Drawer, SidebarNavigation } from "@haekii-studio/ui-react";
import { Menu } from "lucide-react";

type Columns = "single" | "left-main" | "main-right" | "three-col";
type Edge = "hairline" | "fade" | "tonal" | "inset" | "glass";

interface HeaderFirstShellProps {
  columns?: Columns;
  rightMode?: "rail" | "wide";
  edge?: Edge;
  left?: React.ReactNode;
  right?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export function HeaderFirstShell({
  columns = "three-col",
  rightMode = "rail",
  edge = "fade",
  left,
  right,
  footer,
  children,
}: HeaderFirstShellProps) {
  const leftDrawer = useRef<HTMLDialogElement>(null);

  return (
    <div className="hf-shell" data-columns={columns} data-right={rightMode} data-edge={edge}>
      <header className="hf-header">
        <div className="hf-header-start">
          {left && (
            <Button
              variant="plain"
              size="s"
              iconOnly
              aria-label="메뉴 열기"
              onClick={() => leftDrawer.current?.showModal()}
            >
              <Menu size={16} aria-hidden="true" />
            </Button>
          )}
          <a className="hf-brand" href="/">Workspace</a>
        </div>
        <nav className="hf-nav" aria-label="전역 탐색">
          <a href="/overview" aria-current="page">개요</a>
          <a href="/docs">문서</a>
          <a href="/patterns">패턴</a>
        </nav>
        <div className="hf-header-end">{/* 계정 · 알림 */}</div>
      </header>

      {left && (
        <>
          <aside className="hf-left">{left}</aside>
          <Drawer ref={leftDrawer} placement="start" label="주요 메뉴">
            {left}
          </Drawer>
        </>
      )}

      <main className="hf-main">{children}</main>
      {right && <aside className="hf-right">{right}</aside>}
      {footer && <footer className="hf-footer">{footer}</footer>}
    </div>
  );
}`,
    angular: `<div class="hf-shell" [attr.data-columns]="columns()" [attr.data-right]="rightMode()" [attr.data-edge]="edge()">
  <header class="hf-header">
    <div class="hf-header-start">
      <button hkuiButton variant="plain" size="s" iconOnly aria-label="메뉴 열기" (click)="leftDrawer.showModal()">
        <svg aria-hidden="true">…</svg>
      </button>
      <a class="hf-brand" routerLink="/">Workspace</a>
    </div>
    <nav class="hf-nav" aria-label="전역 탐색">
      <a routerLink="/overview" aria-current="page">개요</a>
      <a routerLink="/docs">문서</a>
      <a routerLink="/patterns">패턴</a>
    </nav>
    <div class="hf-header-end"><!-- 계정 · 알림 --></div>
  </header>

  <aside class="hf-left"><ng-content select="[shellLeft]" /></aside>
  <main class="hf-main"><ng-content /></main>
  <aside class="hf-right"><ng-content select="[shellRight]" /></aside>

  <dialog #leftDrawer hkuiDrawer placement="start" aria-label="주요 메뉴">
    <!-- 모바일 메뉴 -->
  </dialog>
</div>`,
  },
};
