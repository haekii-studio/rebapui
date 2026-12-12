# Tailwind 종속 제거: 일반 CSS 디자인 시스템과 새 출발

## 맥락

지금까지 `packages/design-system`은 `tailwind-variants`와 Tailwind v4 전용 문법(`@apply`, `@theme`, `@utility`, `@custom-variant`)에 기대어 43개 컴포넌트 레시피를 관리했다. 그러다 보니 Tailwind를 쓰지 않는 일반 CSS 프로젝트나 Angular 앱에서는 디자인 시스템을 그대로 가져오기 어려웠고, 어댑터도 `tailwind-merge`에 의존했다. 게다가 초기 단계에서 한꺼번에 만든 43개 컴포넌트는 대부분 미검토 상태여서 구조를 바꾸는 비용이 컸다.

## 결정

1. **일반 CSS로 전환하고 레이어 이름으로 Tailwind와 호환한다.**
   - `packages/design-system/src/css/`는 표준 CSS만 쓴다. Tailwind 전용 문법은 선택용 연결 파일(`css/tailwind.css`)에만 두고 기본 진입점(`index.css`)에는 넣지 않는다.
   - `index.css` 첫 줄에 Tailwind v4와 같은 `@layer theme, base, components, utilities;`를 선언해 토큰(`theme`), 컴포넌트 자체 리셋(`base`), 컴포넌트 스타일(`components`), 재질 유틸리티(`utilities`)를 배치한다. 이렇게 하면 Tailwind 프로젝트에서 import 순서와 무관하게 `Preflight(base) < rebapui 컴포넌트(components) < 호출 측 유틸리티(utilities)` 우선순위가 맞는다.
   - 모든 클래스는 `.rbui-<slug>`, 토큰 변수는 `--rbui-*`, 루트 설정 속성은 `data-rbui-*`(테마·재질·모서리·입력 방식), 컴포넌트 변형은 `data-variant`·`data-size`·`data-shape`로 통일한다.
   - 상태 선택자는 네이티브와 표준 ARIA(`:disabled`, `[aria-disabled="true"]`, `:checked`, `[aria-checked]`, `[aria-pressed]`, `[aria-invalid="true"]`, `[aria-expanded]`, `[aria-selected]`)를 우선 사용해 React와 Angular 어댑터가 같은 CSS를 공유하게 한다.
   - 리셋은 컴포넌트가 자기 요소만 초기화(`base.css`)하고, 페이지 전체 리셋은 선택 파일(`reset.css`)로 분리한다.
   - 다크 모드는 `prefers-color-scheme`을 기본으로 따르고, 루트의 `.dark`(강제 다크)와 `.light`(강제 라이트)로 수동 전환한다.
2. **기존 레시피·어댑터·시연을 모두 지우고 핵심 10개부터 다시 만든다.**
   - 기준 커밋 `ee04bb2`를 되돌릴 지점으로 두고 기존 43개 레시피, `tailwind-variants`·`tailwind-merge` 의존성, 기존 어댑터와 카탈로그 항목을 모두 제거한다.
   - 폼과 기본 조작의 뼈대가 되는 10개(`button`, `toggle-button`, `label`, `text-field`, `textarea`, `checkbox`, `radio-group`, `switch`, `select`, `badge`)부터 새로 작성한다.
   - 컴포넌트 이름 기준은 `docs/guides/components.md`로 옮겨 저장소 안에서 관리한다(UI Pattern Atlas 표기 기준).

이 결정은 다음 기존 ADR의 일부를 대체한다.

- **ADR 0001**: 컴포넌트 이름 기준을 `docs/guides/components.md`로 옮겨 관리한다.
- **ADR 0004 · 0010**: Tailwind `@utility` 기반 재질 유틸리티와 `--material-*` 변수 이름을 일반 CSS `.rbui-material`·`.rbui-material-backdrop`·`.rbui-surface-edge`와 `--rbui-*` 토큰으로 대체한다. 네 단계 재질 개념과 솔리드 폴백 동작은 유지한다.
- **ADR 0009**: Tailwind `h-control-*` 전용 규칙을 일반 CSS `--rbui-control-*` 토큰과 선택용 `tailwind.css` 연결로 대체한다. 입력 방식에 따른 크기 단계 전환 동작은 유지한다.

## 검토한 대안

- **`tailwind-variants` 유지**: 구현 속도는 빠르지만 Tailwind가 없는 프로젝트에서 쓸 수 없고, 스타일 수정 때마다 번들 의존성이 따라와 기각.
- **Tailwind 문법(`@apply`)으로 CSS 작성**: 겉보기엔 CSS 파일이지만 빌드 시 Tailwind 엔진이 반드시 필요해 프레임워크·도구 중립 목표에 어긋나므로 기각.
- **Astro로 React·Angular 한 화면 비교**: 검증 앱에 새 프레임워크를 추가하는 부담이 크고, ADR 0003(React 먼저 검증) 원칙과도 맞지 않아 기각.
- **기존 43개를 남기고 단계적으로 교체**: 구형 Tailwind 레시피와 신형 일반 CSS가 한 저장소에 섞여 토큰 이름·다크 모드·재질 규칙이 이중으로 유지되고 검증 앱도 복잡해져 기각.
