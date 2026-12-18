# 실전 패턴 · 커스텀 테마 · 도그푸딩 가이드

## 1. 앱 전용 커스텀 테마 만들기

제품마다 고유한 분위기를 주되 대비·접근성·다크 모드는 `@haekii-studio/ui`에 맡깁니다.
아래처럼 `--hkui-thm-*` 전체를 선언한 테마 파일을 앱에 두고 `data-hkui-theme="<app-theme>"`를 적용합니다.

```css
@import "@haekii-studio/ui/styles.css";

@layer theme {
  :root[data-hkui-theme="workspace"],
  [data-hkui-theme="workspace"] {
    /* 색: 차분한 중립 + 절제된 포인트 */
    --hkui-thm-brand-hue: 255;
    --hkui-thm-brand-chroma: 0.08;
    --hkui-thm-neutral-hue: 260;
    --hkui-thm-neutral-chroma: 0.004;
    --hkui-thm-success-hue: 150;
    --hkui-thm-warning-hue: 75;
    --hkui-thm-danger-hue: 27;
    --hkui-thm-status-chroma: 0.15;
    --hkui-thm-focus-hue: 245;

    /* 곡선 · 밀도: 데스크톱 워크스페이스용 촘촘한 배율 + 스쿼클 카드 */
    --hkui-thm-radius-box: 0.875rem;
    --hkui-thm-radius-field: 0.5rem;
    --hkui-thm-radius-selector: 0.25rem;
    --hkui-thm-corner-box: squircle;
    --hkui-thm-corner-field: round;
    --hkui-thm-corner-selector: round;
    --hkui-thm-scale-field: 0.85;
    --hkui-thm-scale-selector: 0.9;
    --hkui-thm-scale-space: 0.85;
    --hkui-thm-border-width: 1px;
    --hkui-thm-border-strength: 22%;
    --hkui-thm-shadow-strength: 35%;

    /* 재질 · 질감 */
    --hkui-thm-depth: raised;
    --hkui-thm-material: frost;
    --hkui-thm-noise: off;

    /* 글꼴 */
    --hkui-thm-font-sans: "Pretendard Variable", Pretendard, system-ui, -apple-system, sans-serif;
    --hkui-thm-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    --hkui-thm-font-heading: initial;
    --hkui-thm-font-latin: initial;
  }
}
```

## 2. 컴포넌트 · 패턴(레시피) · 스노우플레이크 경계와 화면 배치 규율

화면을 조립할 때는 **Components(공통 부품) → Patterns/Recipes(레이아웃·블록·페이지 조합) → Snowflakes(특정 화면 1회성 UI)** 경계를 지키고, 아래 시각 규율을 기본값으로 따릅니다.

1. **레이아웃 우선 분할**: 업무용 플랫폼은 `sidebar-first`(좌측 사이드바 + 우측 본문, 모바일은 오버레이 `Drawer`)로 먼저 1차 분할하고, 구분선은 사이드바 끝쪽 `1px` 선 하나만 둡니다.
2. **헤더·툴바 시선 위계**:
   - 페이지 헤더 우측의 강조(`variant="accent"`) 대표 버튼은 **화면당 최대 1개**만 둡니다.
   - 툴바의 검색·필터·정렬 컨트롤은 본문보다 한 단계 작은 `size="s"`로 눌러 시선 경쟁을 줄입니다.
   - 헤더·툴바·표 사이에 수평선을 겹쳐 긋지 않습니다(여백 분리, 고밀도 헤어라인 스트립, 또는 바닥선 통합 언더라인 탭 중 하나를 선택).
   - 일괄 선택 바는 기존 툴바와 **동일 높이**로 인플레이스 치환해 표가 위아래로 밀리지 않게 합니다.
3. **목록·표·모바일 전환**:
   - 이미 테두리와 머리 줄을 가진 `Table`은 패딩 있는 `Card` 안에 또 가두지 않습니다.
   - 빈 목록은 표 머리 줄만 남기지 않고 `EmptyState`로 이유와 다음 행동을 안내합니다.
   - 모바일에서는 툴바의 세부 필터를 `BottomSheet`로 접고, 표는 카드형 목록으로 전환합니다.
4. **아직 독립 컴포넌트가 없는 패턴의 조합과 승격**:
   데스크톱·업무용 앱에서 자주 필요하지만 아직 독립 컴포넌트가 없는 패턴은 아래처럼 **기존 시스템 토큰 + 컴포넌트 조합**으로 얇은 앱 로컬 컴포넌트를 만들고, 여러 제품에서 재사용이 확인되면 `Haekii UI` 정식 패턴이나 컴포넌트로 승격합니다.

| 필요한 패턴              | 권장 조합 (앱 로컬)                                                                                 | 승격 기준                                                      |
| ------------------------ | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 분할 패널 (`split-pane`) | CSS Grid + `--hkui-sys-color-surface-lowered` 캔버스 + `--hkui-sys-color-surface-default` 인셋 패널 | 드래그 리사이즈·접기 키보드 접근성이 2개 이상 앱에서 반복될 때 |
| 단계 표시기 (`stepper`)  | `<ol>` + `Badge` / `Divider` + `--hkui-sys-color-success-*`                                         | 결재·온보딩 다단계 진행 표시가 공통 규격으로 굳을 때           |
| 커맨드 팔레트 (`⌘K`)     | `ModalDialog` (`material="frost"`) + `TextField` + 키보드 목록                                      | 전역 단축키 검색·명령 실행이 공통 패턴이 될 때                 |

## 3. 앱 개발과 동시 개선(도그푸딩) 워크플로

실제 앱을 만들면서 `Haekii UI`의 시각 완성도와 컴포넌트 결함을 가장 빠르게 고치는 흐름입니다.

1. **로컬 링크 연동**: 앱의 `package.json`에서 임시로 `link:../Haekii UI/packages/ui`(및 사용 중인 어댑터/에셋)를 연결하거나 `pnpm.overrides`로 로컬 `Haekii UI` 빌드를 바라보게 합니다.
2. **원인 위치 판별**:
   - 여백·테두리 명도·호버 피드백·다크 모드 대비 등 **모양 결함** → `Haekii UI/packages/ui/src/styles/`에서 직접 개선 (임시 `!important` 패치 금지).
   - 키보드 탐색·포커스·ARIA 등 **동작 결함** → `Haekii UI/packages/ui` 또는 해당 어댑터에서 수정.
   - **도메인 특화 UI**(결재선 카드, 조직 전환기 등) → `Haekii UI`에 넣지 않고 앱 로컬 컴포넌트에 유지하되 색상·간격은 `--hkui-sys-*` 토큰만 사용.
3. **검증 및 환류**: `Haekii UI` 수정 후 `pnpm check`를 통과시키고, 확인 사이트(`apps/site`, `pnpm dev`)에서 라이트·다크·`modern`·`retro`·`soft` 조합을 육안 확인합니다. 즉시 수정이 어려운 요구는 `haekii-studio/ui` 이슈로 등록해 추적합니다.
