# 0040. 컴포넌트 문서를 조작판 작업대 대신 예시 절 나열 갤러리로 바꾼다

- 날짜: 2026-12-09
- 상태: 채택
- 관련 결정: [0024](0024-adapter-packages-and-sandbox.md) · [0036](0036-component-sandbox-page-workbench.md) · [0039](0039-inline-workbench-and-mobile-bottom-sheets.md)(이 중 컴포넌트 문서의 작업대 결정을 대체하고, 커스터마이징 화면과 좁은 화면의 바텀 시트 결정은 그대로 둔다)

## 배경

[0039](0039-inline-workbench-and-mobile-bottom-sheets.md)에서는 컴포넌트 문서 한가운데에 조작판 작업대(`Sandbox`)를 두고 프리셋과 옵션을 눌러 보게 했다. 하지만 실제로 문서를 읽을 때는 옵션을 일일이 눌러 보기보다 한 화면을 스크롤하며 컴포넌트가 지원하는 스타일·색·크기·재질·상태·활용 패턴을 한눈에 훑고, 필요한 예시의 코드만 바로 펼쳐 복사하는 흐름이 더 자연스럽다.

또 조작판 작업대는 세 구현을 모두 iframe 하나씩에 띄워 `postMessage`로 값을 주고받았는데, 문서 안에 예시 절 여러 개를 나란히 놓을 때도 모두 iframe으로 띄우면 페이지당 iframe이 수십 개까지 늘어나고, 웹 컴포넌트·React처럼 문서 자체와 같은 런타임으로 동작하는 구현은 iframe 경계 없이 문서 DOM에 바로 그리는 편이 가볍다.

## 결정

### 1. 컴포넌트 문서의 고정 절 순서

모든 컴포넌트 문서는 다음 순서로 절을 나열한다. 각 컴포넌트가 가진 축만 해당 절로 펼치고, 없는 절은 생략한다.

1. **기본**: 기본값 예시 1개(떠 있는 컴포넌트는 문서 진입 시 자동으로 열리지 않고 버튼 클릭으로 열어 본다).
2. **변형 축**: `variant`(스타일) → `color`(색) → `size`(크기) → 컴포넌트 고유 축(선언 순: `placement`, `backdrop`, `orientation`, `shape`, `value`) → `material`(재질).
   - 공통 축(`variant`, `color`, `size`, `material`)에는 `공통` 표지를, 고유 축에는 `고유` 표지를 `h2[data-scope]`로 붙인다.
   - `material` 절에는 `tint`·`frost`·`glass` 차이가 드러나도록 은은한 색 배경을 깔고, opt-in 대상(`button`, `card`)과 떠 있는 면의 차이를 한 줄 설명으로 덧붙인다.
3. **상태**: `loading`, `disabled`, `invalid`, `readOnly`, `checked`, `indeterminate` 등 컴포넌트가 지원하는 상태(있는 컴포넌트만).
4. **활용**: 앞 아이콘, 아이콘만, 화살표 표시, 링크, 전체 너비, 미디어·푸터 카드, 비모달 바텀 시트, 동작 버튼 토스트 등 대표 조합(있는 컴포넌트만).
5. **쓰임 → 접근성 → API**: 기존 문서 절을 그대로 이어 붙인다.

### 2. 예시 무대와 코드 보기

- **예시 카드**: 각 절은 `<section aria-labelledby>` 아래에 `.example-card`(예시 무대 + 접혀 있는 `<details>` 코드 보기)를 둔다. 콤보박스·드롭다운 메뉴처럼 아래로 펼쳐지는 면이 잘리지 않도록 카드에 `overflow: hidden`을 두지 않는다.
- **컬러 스킴 반전**: 문서 머리의 구현 탭 막대 오른쪽에 `[예시만 반대 컬러 스킴으로 보기]` 버튼을 두어 페이지 전체 테마를 바꾸지 않고 모든 예시 무대만 라이트/다크 반대로 확인할 수 있게 한다.
- **정적 코드 블록**: 코드는 빌드 시점(`astro:components`의 `<Code>`)에 Shiki로 강조해 `<details>` 안에 접어 둔다.

### 3. 구현별 렌더링 방식

- **Web Components**: 클라이언트 스크립트가 문서 DOM에 `<rbui-*>` 요소를 직접 그린다.
- **React**: 절마다 `<ReactExample client:only="react" />` 아일랜드를 두되, `data-site-impl="react"`일 때만 실제 DOM을 마운트한다(다른 탭에서는 `null`).
- **Angular**: `apps/preview-angular` 앱의 정적 HTML을 절마다 `<iframe>`으로 띄우되, `data-site-impl="angular"`이고 `IntersectionObserver`로 화면 근처(`rootMargin: 200px`)에 들어온 절만 지연 로드한다.
- 한 문서에 여러 절과 여러 구현이 공존하므로 팝오버·드로어·다이얼로그·바텀 시트·콤보박스의 DOM `id`는 모두 `구현-절id-순번` 접두사로 구분한다.

## 기각한 대안

- **조작판 작업대와 예시 나열을 함께 두는 안**: 페이지 상단이 다시 길어지고 같은 예시가 두 번 중복된다.
- **웹 컴포넌트와 React까지 절마다 iframe으로 띄우는 안**: 컴포넌트당 5~8개 iframe이 생겨 초기 로드와 스크롤 비용이 커진다.
- **React 아일랜드를 탭과 무관하게 처음부터 마운트하는 안**: 기본 탭(Web Components)에서도 보이지 않는 React 트리와 이벤트 리스너가 불필요하게 살아 있게 된다.

## 결과

- 문서 목차(`TOC`)가 `기본`, `스타일`, `색`, `크기`, `상태`, `활용`, `쓰임`, `접근성`, `API`를 바로 가리켜 원하는 변형으로 곧장 이동할 수 있다.
- 웹 컴포넌트·React 예시용 iframe 페이지(`pages/preview/wc.astro`, `pages/preview/react.astro`)와 조작판 UI(`sandbox.astro`)를 제거해 사이트 구조가 단순해졌다.
- 기존의 `entries/*/sandbox.ts`·`code.ts`는 예시 절 생성(`buildExamples`), 개요 타일(`tileHtml`), 커스터마이징 변형 표(`variantTable`)의 단일 원천으로 계속 사용한다.
