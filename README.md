# rebapui

**rebapui**(레바푸이)는 [Haekii Studio](https://github.com/haekii-studio)에서 만드는 프레임워크 중립 디자인 시스템입니다. 생김새는 Tailwind 없이 동작하는 표준 CSS 한 벌로 정하고, 웹 컴포넌트·React·Angular 세 구현이 같은 `.rbui-*` 클래스와 data/ARIA 속성을 씁니다. Tailwind v4 프로젝트에서는 같은 레이어 이름(`theme`, `base`, `components`, `utilities`)으로 자연스럽게 호환됩니다.

- 문서 · 확인 사이트: <https://rbui.haekii.org>
- 저장소: <https://github.com/haekii-studio/rebapui>

## 구성

| 경로                      | npm 패키지                | 역할                                                                                      |
| ------------------------- | ------------------------- | ----------------------------------------------------------------------------------------- |
| `packages/styles`         | `@rebapui/styles`         | 일반 CSS 토큰·테마·컴포넌트 스타일. 배포본은 `dist/rbui.css` 한 파일                      |
| `packages/core`           | `@rebapui/core`           | 프레임워크에 묶이지 않는 코어. Zag.js 상태 기계 프리셋·기본 아이콘 레지스트리·순수 도우미 |
| `packages/assets`         | `@rebapui/assets`         | 선택 그림 자산. Soft Squircle 아이콘 80종·빈 상태 일러스트 WebP 45장·기본 아바타 SVG 36종 |
| `packages/web-components` | `@rebapui/web-components` | 웹 컴포넌트(`<rbui-*>`, Lit·Shadow DOM 없음). 배포본은 CDN 번들 `rbui.js`                 |
| `packages/react`          | `@rebapui/react`          | React 어댑터. `@rebapui/core`·Zag.js로 웹 컴포넌트와 같은 마크업을 만듦                   |
| `packages/angular`        | `@rebapui/angular`        | Angular 어댑터. 원래 요소에 붙는 디렉티브로 `@rebapui/core`·Zag.js 동작을 붙임            |
| `apps/site`               | —                         | 만든 것을 보여 주는 Astro SSG 확인 사이트 (`https://rbui.haekii.org`)                     |
| `apps/preview-angular`    | —                         | 확인 사이트가 iframe으로 띄우는 Angular 견본 앱                                           |

웹 컴포넌트·React·Angular 세 구현은 같은 `.rbui-*` 클래스와 data/ARIA 속성을 만들고(ADR 0024), 상호작용 상태는 `@rebapui/core`의 Zag.js 상태 기계 하나를 함께 씁니다(ADR 0043). 아이콘·일러스트·아바타 자산은 필요한 쪽만 `@rebapui/assets`에서 서브패스로 골라 불러옵니다(ADR 0042 · 0050).

## 실행

```sh
pnpm install
pnpm dev        # http://localhost:5176
pnpm check      # lint · format · build · knip · typecheck · test
```

## 상태

모든 컴포넌트는 `확인 전(unreviewed)` 상태에서 시작합니다. 확인 사이트에서 직접 검토한 항목만 `확인됨(verified)`으로 올리고, 이후 CSS나 어댑터를 고치면 `다시 확인 중(reviewing)`으로 내려 다시 확인받습니다.

## 만든 곳

<a href="https://github.com/haekii-studio">
  <img src="apps/site/public/haekii-studio.webp" alt="Haekii Studio" width="96" />
</a>

[Haekii Studio](https://github.com/haekii-studio) · MIT License
