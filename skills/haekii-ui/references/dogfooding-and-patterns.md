# 실전 패턴 · 커스텀 테마 · 도그푸딩 가이드

## 1. 앱 전용 커스텀 테마 만들기

제품마다 고유한 분위기를 주되 대비·접근성·다크 모드는 `@haekii-studio/ui-styles`에 맡깁니다.
아래처럼 `--hkui-thm-*` 전체를 선언한 테마 파일을 앱에 두고 `data-hkui-theme="<app-theme>"`를 적용합니다.

```css
@import "@haekii-studio/ui-styles/css";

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

## 2. 아직 32종에 없는 패턴을 조합하는 원칙

데스크톱·업무용 앱에서 자주 필요하지만 아직 독립 컴포넌트가 없는 패턴은 아래처럼 **기존 시스템 토큰 + 32종 컴포넌트 조합**으로 얇은 앱 로컬 컴포넌트를 만들고, 여러 제품에서 재사용이 확인되면 `Haekii UI` 정식 컴포넌트로 승격합니다.

| 필요한 패턴               | 권장 조합 (앱 로컬)                                                                                 | 승격 기준                                                      |
| ------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 분할 패널 (`split-pane`)  | CSS Grid + `--hkui-sys-color-surface-lowered` 캔버스 + `--hkui-sys-color-surface-default` 인셋 패널 | 드래그 리사이즈·접기 키보드 접근성이 2개 이상 앱에서 반복될 때 |
| 단계 표시기 (`stepper`)   | `<ol>` + `Badge` / `Divider` + `--hkui-sys-color-success-*`                                         | 결재·온보딩 다단계 진행 표시가 공통 규격으로 굳을 때           |
| 커맨드 팔레트 (`⌘K`)      | `ModalDialog` (`material="frost"`) + `TextField` + 키보드 목록                                      | 전역 단축키 검색·명령 실행이 공통 패턴이 될 때                 |
| 채팅 컴포저 · 메시지 카드 | `Textarea`(`resize="auto"`) + `Button` + `Card` + `Callout`                                         | AI 대화 인터페이스가 공통 제품군이 될 때                       |

## 3. 앱 개발과 동시 개선(도그푸딩) 워크플로

실제 앱을 만들면서 `Haekii UI`의 시각 완성도와 컴포넌트 결함을 가장 빠르게 고치는 흐름입니다.

1. **로컬 링크 연동**: 앱의 `package.json`에서 임시로 `link:../Haekii UI/packages/styles`(및 사용 중인 어댑터/에셋)를 연결하거나 `pnpm.overrides`로 로컬 `Haekii UI` 빌드를 바라보게 합니다.
2. **원인 위치 판별**:
   - 여백·테두리 명도·호버 피드백·다크 모드 대비 등 **모양 결함** → `Haekii UI/packages/styles/src/css/`에서 직접 개선 (임시 `!important` 패치 금지).
   - 키보드 탐색·포커스·ARIA 등 **동작 결함** → `Haekii UI/packages/core` 또는 해당 어댑터에서 수정.
   - **도메인 특화 UI**(결재선 카드, 조직 전환기 등) → `Haekii UI`에 넣지 않고 앱 로컬 컴포넌트에 유지하되 색상·간격은 `--hkui-sys-*` 토큰만 사용.
3. **검증 및 환류**: `Haekii UI` 수정 후 `pnpm check`를 통과시키고, 확인 사이트(`apps/site`, `pnpm dev`)에서 라이트·다크·`slate`·`frost` 조합을 육안 확인합니다. 즉시 수정이 어려운 요구는 `haekii-studio/ui` 이슈로 등록해 추적합니다.
