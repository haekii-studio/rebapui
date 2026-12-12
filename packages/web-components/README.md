# @rebap-ui/web-components

**rebapui** 디자인 시스템의 웹 컴포넌트(`<rbui-*>`) 패키지입니다. Shadow DOM을 쓰지 않고 표준 HTML 요소를 그대로 그려 페이지 CSS와 폼 동작이 자연스럽게 이어지며, `rbui.js` 한 파일에 디자인 시스템 스타일까지 포함되어 있습니다.

- 문서 · 확인 사이트: <https://rbui.haekii.org/guide/web-components/getting-started/>
- 저장소: <https://github.com/haekii-studio/rebapui>

## 설치

```sh
pnpm add @rebap-ui/web-components
```

또는 빌드 도구 없이 CDN 스크립트 한 줄로 바로 사용할 수 있습니다.

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@rebap-ui/web-components/dist/rbui.js"
></script>
<rbui-button color="brand">저장</rbui-button>
```

## 프로젝트에서 사용법

```ts
import "@rebap-ui/web-components/rbui.js";
```

스타일시트나 추가 테마를 CSS에서 먼저 불러오고 싶을 때는 같은 패키지에서 바로 가져올 수 있습니다.

```css
@import "@rebap-ui/web-components/styles.css";
@import "@rebap-ui/web-components/themes/slate.css";
```

자세한 사용법과 `llms.txt` 안내는 [웹 컴포넌트 문서](https://rbui.haekii.org/guide/web-components/getting-started/)를 참고하세요.

---

[Haekii Studio](https://github.com/haekii-studio) · MIT License
