---
name: haekii-ui
description: "앱에서 @haekii-studio/ui-* 디자인 시스템(CSS 토큰·테마·재질, 웹 컴포넌트·React·Angular 36종, 내장 아이콘 80종·빈 상태 일러스트 45장·아바타 36종)을 도입·조합하거나 커스텀 테마를 설계할 때 사용한다."
audience: dev
autonomy: advisory
tier: product
activation:
  package_dependencies:
    - "@haekii-studio/ui"
    - "@haekii-studio/ui-react"
    - "@haekii-studio/ui-angular"
---

# Haekii UI 사용 가이드

`@haekii-studio/ui-*`는 Tailwind 없이 동작하는 표준 CSS 토큰·컴포넌트 스타일 한 벌 위에 **웹 컴포넌트(`<hkui-*>`) · React · Angular** 세 구현을 동일한 마크업 규약(`.hkui-*` + `data-*` / ARIA)으로 제공하는 디자인 시스템입니다.

- 문서 · 확인 사이트: <https://ui.haekii.org>
- 저장소: <https://github.com/haekii-studio/ui>

## 1. 패키지 구성과 진입 임포트

| 패키지                      | 역할                                                                       | 기본 임포트                                                                                                                                                                     |
| --------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@haekii-studio/ui`         | 공통 기반(OKLCH CSS·테마·Zag.js 코어·아이콘/일러스트/아바타) + 웹 컴포넌트 | `import "@haekii-studio/ui/hkui.js";`<br>`@import "@haekii-studio/ui/styles.css";`<br>`@haekii-studio/ui/core/icons`, `@haekii-studio/ui/assets/{icons,avatars,empty-state}`    |
| `@haekii-studio/ui-react`   | React 19 어댑터 (네이티브 DOM + Zag.js, WC 래핑 없음)                      | `import { Button } from "@haekii-studio/ui-react";`<br>`import { Icon } from "@haekii-studio/ui-react/icons";`<br>`@import "@haekii-studio/ui-react/styles.css";`               |
| `@haekii-studio/ui-angular` | Angular 22 디렉티브 어댑터 (`HkuiButton` 등)                               | `import { HkuiButton } from "@haekii-studio/ui-angular";`<br>`import { HkuiIcon } from "@haekii-studio/ui-angular/icons";`<br>`@import "@haekii-studio/ui-angular/styles.css";` |

> 주의: `@haekii-studio/ui`의 CSS 엔트리는 `@haekii-studio/ui/styles.css`입니다. React/Angular 패키지에서도 `@haekii-studio/ui-react/styles.css`, `@haekii-studio/ui-angular/styles.css`로 동일 스타일을 불러올 수 있습니다.

## 2. 핵심 구현 원칙

1. **토큰 우선 커스터마이징**: 브랜드 색·곡선·밀도·테두리·그림자·재질은 `--hkui-thm-*` 테마 변수와 `data-hkui-*` 속성으로 조정합니다. 컴포넌트 내부 클래스에 임의의 인라인 스타일이나 하드코딩 색을 덮어쓰지 않습니다.
2. **Tailwind v4 호환**: `@haekii-studio/ui`는 `theme`, `base`, `components`, `utilities` 캐스케이드 레이어를 사용하므로 Tailwind v4 유틸리티 레이어와 안전하게 공존합니다.
3. **세 구현의 동일 DOM 계약**: 웹 컴포넌트·React·Angular 모두 동일한 `.hkui-<slug>` 클래스, `data-variant`, `data-color`, `data-size`, `data-material` 속성을 사용합니다.
4. **내장 자산 우선 · 서브패스 임포트**: 내장 아이콘 80종·빈 상태 일러스트 45장·아바타 36종을 우선 사용하고, `lucide-react`·`heroicons` 등 외부 아이콘 라이브러리를 임의로 추가하지 않습니다. 번들을 가볍게 유지하기 위해 배럴 없이 `@haekii-studio/ui/assets/{icons,empty-state,avatars}`, `@haekii-studio/ui/assets/empty-state/<style>/<kind>-0<n>.webp`, `@haekii-studio/ui-react/icons`, `@haekii-studio/ui-angular/icons` 서브패스로만 불러옵니다.
5. **컴포넌트 조합 우선**: 새 UI가 필요할 때는 먼저 36종 기본 컴포넌트 조합으로 해결하고, 시스템 공통 부품이 부족하거나 시각 결함이 보이면 앱 임시 패치로 굳히기 전에 `Haekii UI`에 피드백·개선으로 환류합니다.

## 3. 빠른 도입 체크리스트

1. 앱 엔트리에 `@haekii-studio/ui/styles.css`를 1회 임포트합니다(기본 테마 `modern` 포함). 라운드 없는 각진 스타일은 `@haekii-studio/ui/themes/retro.css`(`data-hkui-theme="retro"`), 말랑하고 여유로운 유리 스타일은 `@haekii-studio/ui/themes/soft.css`(`data-hkui-theme="soft"`)를 추가로 불러옵니다.
2. 프레임워크에 맞는 어댑터 패키지 1개(`@haekii-studio/ui-react` | `@haekii-studio/ui-angular` | `@haekii-studio/ui`)를 설치합니다.
3. 앱 전역 아이콘 스타일을 통일하려면 초기화 시 `configureIcons(iconsForCore("duotone"))` 등을 1회 호출합니다.
4. 아이콘·빈 상태 일러스트·아바타를 배치하기 전에는 반드시 [references/assets.md](references/assets.md)에서 내장 자산 목록과 사용법을 먼저 확인합니다.
5. 상세 스펙은 아래 레퍼런스 문서를 필요한 항목만 선택해 읽습니다.

## 4. 상세 레퍼런스

| 문서                                                                | 언제 읽는가                                                                                                                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [tokens-and-themes.md](references/tokens-and-themes.md)             | OKLCH 테마 변수(`--hkui-thm-*`), 시스템 토큰(`--hkui-sys-*`), `modern`/`retro`/`soft` 테마, `frost`/`glass` 재질·`noise`, `data-hkui-*` 속성 제어 |
| [components.md](references/components.md)                           | 36종 컴포넌트 전체 카탈로그, `<hkui-*>` / React / Angular 매핑, 공통 `variant`·`color`·`size`·슬롯 규약                                           |
| [assets.md](references/assets.md)                                   | Soft Squircle 아이콘 80종 이름표, 빈 상태 일러스트 45장(`drawing`/`modern-3d`/`pixel-8bit` + 재착색 필터), 아바타 프리셋 36종                     |
| [dogfooding-and-patterns.md](references/dogfooding-and-patterns.md) | 커스텀 앱 테마 작성법, 로컬 `Haekii UI` 연결 도그푸딩, 앱 전용 래퍼 경계, 누락 컴포넌트 대응 패턴                                                 |
