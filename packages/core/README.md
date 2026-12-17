# @haekii-studio/ui-core

**Haekii UI** 디자인 시스템의 프레임워크 중립 코어 패키지입니다. 웹 컴포넌트·React·Angular 세 구현이 공통으로 쓰는 Zag.js 상태 기계 프리셋, 기본 아이콘 레지스트리(`configureIcons`·`resetIcons`), 날짜·이니셜·제스처 순수 도우미를 서브패스로 제공합니다.

- 문서 · 확인 사이트: <https://ui.haekii.org>
- 저장소: <https://github.com/haekii-studio/ui>

## 설치

`@haekii-studio/ui-react`, `@haekii-studio/ui-angular`를 쓰면 함께 설치됩니다. 전역 아이콘 교체나 순수 도우미를 직접 불러올 때 사용할 수 있습니다.

```sh
pnpm add @haekii-studio/ui-core
```

## 전역 아이콘 교체 예시

```ts
import { configureIcons } from "@haekii-studio/ui-core/icons";

configureIcons(
  {
    close: "<svg ...>...</svg>",
  },
  { variant: "duotone" },
);
```

---

[Haekii Studio](https://github.com/haekii-studio) · MIT License
