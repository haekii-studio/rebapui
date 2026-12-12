# @rebap-ui/angular

**rebapui** 디자인 시스템의 Angular 어댑터 패키지입니다. 원래 HTML 요소에 붙는 독립형(standalone) 디렉티브와 컴포넌트로 `.rbui-*` 마크업과 접근성 동작을 제공하며, 스타일과 테마도 이 패키지 하나로 함께 설치·불러오기할 수 있습니다.

- 문서 · 확인 사이트: <https://rbui.haekii.org/guide/angular/>
- 저장소: <https://github.com/haekii-studio/rebapui>

## 설치

```sh
pnpm add @rebap-ui/angular
```

## 사용법

전역 스타일시트(`styles.css`)에서 스타일을 불러옵니다.

```css
@import "@rebap-ui/angular/styles.css";
/* 추가 테마가 필요할 때 */
@import "@rebap-ui/angular/themes/slate.css";
```

컴포넌트에서 필요한 디렉티브를 가져와 표준 HTML 요소에 붙입니다.

```ts
import { Component } from "@angular/core";
import { RbuiButton } from "@rebap-ui/angular";

@Component({
  selector: "app-example",
  imports: [RbuiButton],
  template: `<button rbuiButton color="brand">저장</button>`,
})
export class ExampleComponent {}
```

전체 컴포넌트 API와 인터랙티브 예시는 [확인 사이트](https://rbui.haekii.org/components/overview/)에서 볼 수 있습니다.

---

[Haekii Studio](https://github.com/haekii-studio) · MIT License
