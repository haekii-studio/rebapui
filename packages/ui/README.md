# `@haekii-studio/ui`

Haekii UI 디자인 시스템의 공통 기반(CSS·토큰·테마·Zag.js 코어·아이콘·일러스트·아바타 자산)과 웹 컴포넌트(`<hkui-*>`, Shadow DOM 없음) 패키지입니다.

## CDN으로 바로 쓰기

```html
<!-- 웹 컴포넌트 + 디자인 시스템 CSS 한 줄 -->
<script type="module" src="https://cdn.jsdelivr.net/npm/@haekii-studio/ui/dist/hkui.js"></script>

<!-- CSS만 단독으로 쓰거나 첫 화면 깜빡임을 막고 싶을 때 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@haekii-studio/ui/dist/hkui.css" />
```

## npm으로 설치해 쓰기

```bash
pnpm add @haekii-studio/ui
```

```ts
// 웹 컴포넌트 등록 + CSS 자동 적용
import "@haekii-studio/ui/hkui.js";

// 스타일·테마 단독 불러오기
// @import "@haekii-studio/ui/styles.css";
// @import "@haekii-studio/ui/themes/slate.css";

// 아이콘·아바타·빈 상태 일러스트 자산 (쓰는 것만 트리셰이킹)
import { renderIconSvg } from "@haekii-studio/ui/assets/icons";
import { avatarPresetDataUri } from "@haekii-studio/ui/assets/avatars";
import art from "@haekii-studio/ui/assets/empty-state/drawing/search-01.webp";
```

문서와 예시는 [ui.haekii.org](https://ui.haekii.org)에서 확인할 수 있습니다.
