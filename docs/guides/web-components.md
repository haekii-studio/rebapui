# 웹 컴포넌트 작성 기준

`packages/ui/`의 웹 컴포넌트(`<hkui-*>`)와 테스트를 만들거나 고칠 때 따릅니다. 설계 배경은 `docs/adr/0021-web-components-first-and-separate-adapters.md`에 있습니다.

## 1. 파일 구조와 빌드 흐름

먼저 `docs/guides/components.md`에서 `slug`를 정하고 `src/wc/<slug>/hkui-<slug>.ts`와 같은 폴더의 `hkui-<slug>.test.ts`를 만듭니다. 태그 이름은 `hkui-<slug>`로 맞춥니다.

| 경로                                | 역할                                                            |
| ----------------------------------- | --------------------------------------------------------------- |
| `src/wc/<slug>/hkui-<slug>.ts`      | 태그 구현과 문서 주석                                           |
| `src/wc/<slug>/hkui-<slug>.test.ts` | 브라우저 동작·접근성 테스트                                     |
| `src/wc/index.ts`                   | 모든 태그 클래스 export·등록                                    |
| `src/wc/cdn.ts`                     | 디자인 시스템 CSS를 문서에 넣고 `src/wc/index.ts`를 다시 export |
| `src/wc/shared/hkui-element.ts`     | Shadow DOM 없이 그리는 공통 바탕 클래스(`HkuiElement`)          |
| `src/wc/shared/adopt-styles.ts`     | `document.adoptedStyleSheets`에 스타일시트를 id당 한 번만 추가  |
| `src/wc/shared/zag-controller.ts`   | Zag.js 바닐라 기계의 시작·다시 그리기·멈춤과 속성 입히기 정리   |
| `src/wc/shared/test-utils.ts`       | 테스트 공통 도우미(`mount`, `axeViolations`)                    |

새 태그를 추가할 때는 아래를 함께 갱신합니다.

- `src/wc/index.ts`에 새 태그 클래스를 export합니다.
- 태그가 안쪽에 진짜 요소를 감싸 배치에 끼어들면 안 되는 경우 `packages/ui/src/styles/base/web-components.css`의 `:where(...)` 목록에 태그 이름을 추가합니다. 스크립트보다 먼저 도착해야 등록 순간 간격이 바뀌지 않으므로 디자인 시스템 CSS(`packages/ui/src/styles/`)에 둡니다.
- 새 태그는 `packages/ui/src/styles/utilities/cloak.css`의 목록에도 더합니다. 그래야 가리기(`.hkui-cloak`)가 그 태그의 등록을 기다립니다.

빌드(`pnpm build`)는 `node scripts/build-styles.mjs`(CSS 번들 `dist/hkui.css`·테마) → `node scripts/contract.mjs`(계약 타입 `dist/contract.*`) → `tsc -p tsconfig.build.json`(코어·에셋 빌드) → `vite build`(CDN 단일 번들 `dist/hkui.js`) → `pnpm manifest`(요소 명세 `dist/custom-elements.json`) → `node scripts/llms.mjs`(`dist/api.json`·`dist/llms.txt` 생성) 순서로 실행됩니다.

## 2. 작성 방식 (`src/wc/button/hkui-button.ts` 기준)

- **`HkuiElement` 상속**: 모든 태그는 `HkuiElement`를 상속합니다. `createRenderRoot()`가 `this`를 반환해 Shadow DOM 없이 자기 자신에 그립니다. 덕분에 디자인 시스템 CSS(`.hkui-*`)와 쓰는 쪽 CSS가 그대로 닿고, `id` 연결과 폼 제출도 브라우저 기본 동작 그대로 이어집니다.
- **안쪽 진짜 요소와 클래스**: 템플릿에 의미에 맞는 진짜 HTML 요소(예: `<button>`)를 그리고 `.hkui-*` 클래스와 `data-*`·ARIA 속성만 붙입니다. 생김새는 `packages/ui/src/styles/`가 원천입니다.
- **쓰는 쪽 내용 옮기기(`content`)**: `HkuiElement`가 처음 붙을 때 쓰는 쪽이 넣어 둔 자식 노드를 `this.content`에 떼어 둡니다(문서를 읽는 도중이면 `DOMContentLoaded` 뒤에 실행). 태그는 `firstUpdated()`에서 `this.content`를 안쪽 요소로 옮기거나, `connectedCallback()`에서 자식 노드를 읽어 렌더링 데이터로 바꿉니다.
- **태그 자신이 곧 요소일 때(`keepContent`)**: 태그 자신이 면이나 대상 역할을 해 내용을 그대로 두어야 하면(예: 팝오버) `super.connectedCallback()`을 부르기 전에 `this.keepContent = true`로 두고 클래스와 속성을 자기 자신에 붙입니다.
- **`id` 넘기기**: 외부 요소가 `id`로 안쪽 요소를 가리켜야 하면(예: 드로어의 모달 `dialog`) 첫 연결 때 호스트의 `id`를 안쪽 요소로 옮기고 호스트의 `id` 속성은 제거합니다.
- **태그 타입 선언**: 파일 끝에 `declare global { interface HTMLElementTagNameMap { "hkui-<slug>": Hkui<Name>; } }`를 둡니다.

## 3. 속성

- Lit 데코레이터(`@customElement`, `@property`)를 TypeScript `experimentalDecorators` 방식(`experimentalDecorators: true`, `useDefineForClassFields: false`)으로 씁니다.
- 표준 데코레이터(`accessor`)는 Vite 8이 변환하지 않으므로 쓰지 않습니다.
- 기본값은 클래스 필드 초기값으로 둡니다(예: `disabled = false`).
- 불리언 속성은 `type: Boolean`, 하이픈이 들어간 HTML 속성은 `attribute: "..."`를 지정합니다. 호스트 속성으로 반영돼야 하는 변형·상태 속성은 `reflect: true`를 씁니다.
- 템플릿에서 선택 속성은 값이 없을 때 `nothing`을 넘겨 빈 속성이 남지 않게 하고, 불리언 속성은 `?disabled=${this.disabled}` 형태로 바인딩합니다.

## 4. 동작

- 누르기·초점·폼 제출·키보드 이동·닫기 같은 상호작용은 브라우저 기본 기능과 네이티브 요소를 먼저 씁니다.
- 브라우저 기본 기능만으로 모자라는 경우에만 Zag.js(바닐라 어댑터)를 씁니다.
  - 기계와 세 구현이 함께 쓰는 기본값은 `@haekii-studio/ui/core/<slug>`에서 가져오고, `@zag-js/<기계>`를 직접 의존하지 않습니다. 날짜·이니셜 같은 순수 도우미도 `@haekii-studio/ui`의 것을 씁니다.
  - 기계는 `ZagController`로 돌립니다. 태그 속성은 `props`에 평가한 일반 객체로 넘기고, Lit가 그린 요소에는 `updated()`에서 `spread()`로 속성·이벤트를 입힙니다. `updateProps`에 함수를 넘기거나 `spreadProps`의 정리 함수를 그릴 때마다 부르지 않습니다.
  - 토스트처럼 항목마다 기계가 생기고 사라지면 `ZagMachine`을 항목마다 두고, 그리기 전(`willUpdate`)에 `update()`를, 항목이 빠지면 `stop()`을 부릅니다.
- **기본 요소 하나가 컴포넌트 전부이면 쓰는 쪽이 그 요소를 직접 둡니다(ADR 0023).** 셀렉트는 `<select>`, 콤보박스는 `<input list>` + `<datalist>`를 태그 안에 넣고, 태그는 등록된 뒤 모양과 동작을 얹습니다. 가리기(`.hkui-cloak`)가 풀린 뒤에도 깨진 화면 대신 동작하는 기본 컨트롤이 보입니다. 그 밖의 컴포넌트는 짧은 쓰는 법을 쓰고, 등록 순간의 흔들림은 가리기가 맡습니다.

## 5. 문서 주석 형식

클래스 머리말 JSDoc은 `custom-elements-manifest`를 거쳐 사이트 속성 표(`dist/api.json`)와 `dist/llms.txt`의 원천이 됩니다. 한국어 한다체로 아래 순서에 맞춰 적습니다.

- 첫 줄: `<hkui-<slug>> · <한국어 이름>.`으로 시작하는 한 줄 설명과 역할
- 들여쓴 HTML 사용 예
- `@attr <이름> - <설명>`
- 이벤트가 있으면 `@fires <이름> - <설명>`

속성 값 목록의 원천은 디자인 시스템 CSS(`packages/ui/src/styles/components/<slug>.css`) 머리말의 `속성` 묶음입니다. `scripts/llms.mjs`가 CSS의 `data-<이름>` 줄에서 값과 뜻을 읽어 합치므로, CSS에 정의된 속성은 `@attr`에 값 목록을 중복해 적지 않고 짧은 뜻만 씁니다.

CSS에 없는 태그 고유 속성의 값 목록(예: `type`)은 `@attr` 설명을 `값(기본) · 값 — 뜻` 형태로 적습니다. `scripts/llms.mjs`가 이 형식을 값 목록과 뜻으로 나눠 표에 채웁니다.

## 6. 테스트

- Vitest 브라우저 모드(Playwright Chromium, headless)와 `axe-core`로 실제 브라우저에서 확인합니다(`vitest.config.ts`).
- 테스트 파일에서 `../cdn`을 불러와 디자인 시스템 CSS와 태그를 함께 등록하고, `afterEach`에서 `document.body.replaceChildren()`로 정리합니다.
- `shared/test-utils.ts`의 `mount()`를 씁니다. `mount()`는 마크업을 `<main>` 안에 넣고 내부의 `hkui-*` 태그가 처음 그려질 때까지 기다려, 시험 환경 탓에 `axe`의 `region` 규칙이 걸리지 않게 합니다.
- 태그마다 다음을 확인합니다.
  - 마크업 변환과 쓰는 쪽 내용 유지
  - 속성 반영 및 속성 변경 뒤 다시 그리기
  - 실제 동작(클릭·폼 제출·선택·열고 닫기 등)
  - `axeViolations()` 결과가 비어 있음(열린 상태가 있는 태그는 열린 상태에서도 확인)

## 7. 린트

- 루트 `eslint.config.js`에서 `packages/ui/src/wc/**/*.ts`에 `eslint-plugin-lit`(`flat/recommended`)과 `eslint-plugin-wc`(`flat/best-practice`)을 적용합니다.
- `settings.wc.elementBaseClasses`에 `LitElement`와 `HkuiElement`를 등록해 `HkuiElement` 상속 클래스를 커스텀 엘리먼트로 검사합니다.
- `wc/guard-super-call`은 꺼 두었습니다. 바탕 클래스가 `LitElement`라 생명주기 콜백이 항상 있어 `HTMLElement`를 직접 상속할 때만 필요한 규칙이기 때문입니다.
- 어쩔 수 없이 규칙을 줄 단위로 꺼야 할 때(예: 태그 자신이 면이라 `classList.add`를 쓰는 `wc/no-self-class`)는 `eslint-disable-next-line` 바로 위에 이유를 주석으로 남깁니다.

## 8. 금지 사항

- **Shadow DOM 사용 금지**: `createRenderRoot()`로 Shadow DOM을 만들지 않습니다.
- **태그 안에 컴포넌트 CSS 따로 두기 금지**: `static styles`나 컴포넌트 전용 CSS 파일을 `packages/ui`에 두지 않습니다. 생김새와 태그 자신의 배치 규칙은 모두 `packages/ui/src/styles/`에 둡니다.
- **테마 이름·색 값 넣기 금지**: 태그 코드에 특정 테마 이름이나 색 리터럴을 적지 않습니다.
- **브라우저 기본 동작 다시 짜기 금지**: 네이티브 요소와 표준 속성이 처리해 주는 초점·닫기·키보드 이동·폼 제출을 직접 다시 구현하지 않습니다.
- **표준 `accessor` 데코레이터 금지**: Vite 8이 변환하지 않으므로 `experimentalDecorators` 방식의 `@property`만 씁니다.
- **태그 주석에 내부 문서 참조 금지**: 요소 명세와 `llms.txt`로 추출되는 JSDoc에 저장소 내부 ADR 번호나 내부 경로를 적지 않습니다.
