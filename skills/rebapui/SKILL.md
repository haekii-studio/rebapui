---
name: rebapui
description: "앱에서 @rebap-ui/* 디자인 시스템(CSS 토큰, 웹 컴포넌트, React, Angular 어댑터)을 도입하거나 컴포넌트를 조합할 때 사용한다."
audience: dev
autonomy: advisory
tier: product
activation:
  package_dependencies:
    - "@rebap-ui/styles"
    - "@rebap-ui/core"
    - "@rebap-ui/assets"
    - "@rebap-ui/web-components"
    - "@rebap-ui/react"
    - "@rebap-ui/angular"
---

# rebapui 사용 가이드

`@rebap-ui/*`는 Tailwind 없이 동작하는 표준 CSS 한 벌 위에 웹 컴포넌트·React·Angular 세 구현을 제공하는 프레임워크 중립 디자인 시스템입니다.

- 문서 · 확인 사이트: <https://rbui.haekii.org>
- 저장소: <https://github.com/haekii-studio/rebapui>

## 1. 패키지 구성과 선택 기준

| 패키지                     | 역할                                                                           |
| -------------------------- | ------------------------------------------------------------------------------ |
| `@rebap-ui/styles`         | CSS 토큰·테마·컴포넌트 스타일 (`dist/rbui.css` 한 파일). 모든 구현의 필수 기반 |
| `@rebap-ui/core`           | Zag.js 상태 기계 프리셋, 아이콘 레지스트리, 순수 도우미                        |
| `@rebap-ui/assets`         | 선택 그림 자산 (Soft Squircle 아이콘·빈 상태 일러스트·아바타, 서브패스 임포트) |
| `@rebap-ui/web-components` | `<rbui-*>` 웹 컴포넌트 (Lit, Shadow DOM 없음, CDN 번들 `rbui.js` 제공)         |
| `@rebap-ui/react`          | React 어댑터 (`@rebap-ui/core`·Zag.js 기반, 웹 컴포넌트 래핑 없음)             |
| `@rebap-ui/angular`        | Angular 어댑터 (원래 요소에 붙는 디렉티브)                                     |

## 2. 구현 원칙

1. **CSS 우선**: 생김새·간격·색상 커스터마이징은 `@rebap-ui/styles`의 CSS 변수(토큰)와 `.rbui-*` 클래스를 통해 조정합니다. 임의의 인라인 스타일로 컴포넌트 내부 구조를 덮어쓰지 않습니다.
2. **Tailwind v4 호환**: `@rebap-ui/styles`는 `theme`, `base`, `components`, `utilities` 캐스케이드 레이어 이름을 사용하므로 Tailwind v4 프로젝트와 자연스럽게 공존합니다.
3. **세 구현의 동일한 마크업 규약**: 웹 컴포넌트·React·Angular 모두 동일한 `.rbui-<slug>` 클래스와 data/ARIA 속성을 공유합니다.
4. **자산 서브패스 임포트**: `@rebap-ui/assets` 전체를 한 번에 불러오지 않고 필요한 아이콘·일러스트·아바타 서브패스만 선택적으로 임포트합니다.

## 3. 제공 컴포넌트 (32종)

- **동작·선택**: `button`, `segmented-control`, `popover`, `drawer`, `bottom-sheet`, `select`, `combobox`, `dropdown-menu`
- **입력·폼**: `text-field`, `textarea`, `field`, `checkbox`, `switch`, `radio-group`, `date-picker`
- **대화상자·피드백**: `modal-dialog`, `alert-dialog`, `tooltip`, `toast`, `spinner`, `progress-bar`, `skeleton`, `callout`, `empty-state`
- **탐색·표시**: `sidebar-navigation`, `breadcrumb`, `tabs`, `card`, `table`, `badge`, `divider`, `avatar`

## 4. 도입 체크리스트

1. `@rebap-ui/styles`를 앱 엔트리에서 한 번 불러옵니다.
2. 프로젝트 프레임워크에 맞는 어댑터 패키지(`@rebap-ui/react`, `@rebap-ui/angular`, `@rebap-ui/web-components`) 하나를 설치합니다.
3. 컴포넌트별 쓰임(쓸 때·쓰지 않을 때·접근성)과 코드 예시는 <https://rbui.haekii.org>에서 확인합니다.
