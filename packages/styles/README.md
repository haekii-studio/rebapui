# @haekii-studio/ui-styles

**Haekii UI** 디자인 시스템의 일반 CSS 패키지입니다. 프레임워크나 Tailwind 없이 표준 CSS만으로 디자인 토큰, 테마, 컴포넌트 스타일을 제공합니다. Tailwind v4와 같은 레이어 순서(`theme`, `base`, `components`, `utilities`)를 써서 함께 사용해도 우선순위가 자연스럽게 맞습니다.

- 문서 · 확인 사이트: <https://ui.haekii.org>
- 저장소: <https://github.com/haekii-studio/ui>

## 설치

```sh
pnpm add @haekii-studio/ui-styles
```

또는 HTML에서 CDN으로 바로 불러올 수 있습니다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@haekii-studio/ui-styles/dist/hkui.css" />
```

## 사용법

전역 스타일 진입점에서 기본 CSS를 불러오고, 추가 테마가 필요하면 테마 파일을 함께 불러옵니다.

```css
@import "@haekii-studio/ui-styles/css";
@import "@haekii-studio/ui-styles/themes/slate.css";
```

자세한 토큰 구조와 테마 적용 방법은 [설치 안내](https://ui.haekii.org/guide/installation/)와 [디자인 토큰 문서](https://ui.haekii.org/tokens/overview/)를 참고하세요.

---

[Haekii Studio](https://github.com/haekii-studio) · MIT License
