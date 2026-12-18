# 0056. 확인 사이트에 `Patterns` 갈래와 구조·실제 전환 뷰어를 추가한다

- 날짜: 2026-12-18
- 상태: 채택
- 관련 결정: [0016](0016-macro-layout-css-grid.md), [0025](0025-component-categories-follow-apple-hig.md), [0045](0045-single-sandbox-viewer.md)

## 배경

컴포넌트 단위의 모양·상태·접근성을 갖추어도, 실제 화면을 조립할 때 앱 셸(1차 화면 분할), 헤더·툴바 같은 구획 배치, 목록·상세·설정 같은 페이지 평면도와 모바일 전환 규칙이 비어 있으면 사람과 AI 에이전트가 매 화면마다 배치를 즉흥으로 추측하게 된다.

기존 컴포넌트는 [0025](0025-component-categories-follow-apple-hig.md)에 따라 쓰임 기준(Apple HIG 분류)으로 정리되어 있으므로, 그 분류를 아토믹 디자인(`Atom · Molecule · Organism`)으로 다시 쪼개기보다 **컴포넌트 위층에 배치·조합 계층을 별도 갈래로 확장**할 필요가 있다.

## 결정

1. **확인 사이트(`apps/site`) 상단 갈래에 `Patterns`(`/patterns/`)를 추가한다.**
   - `Docs` → `Components` → `Patterns` → `Assets` → `Customize` 순서로 배치한다.
   - 내부 묶음은 책임 범위에 따라 **앱 셸(`shells`) · 구획(`regions`) · 페이지(`pages`)**로 나눈다.
   - 기존 "만든 것만 보여 준다" 원칙에 따라, 구현을 마친 패턴부터 `shared/config/patterns.ts`와 사이드바에 등록한다.
2. **소유권 경계는 `Components → Patterns(Recipes) → Snowflakes` 원칙을 따른다.**
   - **Components**: 도메인과 무관한 핵심 부품(`@haekii-studio/ui-*` 패키지).
   - **Patterns (Recipes)**: 컴포넌트를 조합해 반복해서 쓰는 앱 셸·구획·페이지 조합법과 시각 규율(`apps/site` `Patterns` 갈래 및 `skills/haekii-ui/`).
   - **Snowflakes**: 특정 제품 한 화면에서만 쓰는 일회성 특수 UI. 디자인 시스템 카탈로그에 억지로 넣지 않고 해당 앱 코드 안에 두며, 여러 화면·제품에서 반복 검증되면 패턴이나 컴포넌트로 승격한다.
3. **패턴 문서 전용 뷰어(`widgets/pattern-doc/`)는 구조(빗금) 보기와 실제 화면 보기를 전환한다.**
   - **구조 보기**: 초점이 아닌 영역은 대각선 빗금 박스로 비우고 슬롯 위치·비율·모바일 오버레이 전환만 또렷하게 보여 준다.
   - **실제 화면 보기**: `@haekii-studio/ui` 컴포넌트 마크업과 `--hkui-sys-*` 토큰으로 조립해, 사이트 헤더의 테마·컬러 스킴·배율 설정을 실시간으로 반영한다.
   - **뷰포트 비교**: 데스크톱과 모바일을 나란히 보는 모드를 기본으로 두고, 데스크톱 단독·모바일 단독 전환과 장면(변형) 탭, 구현별(웹 컴포넌트·리액트·앵귤러) 레시피 코드 접기를 함께 제공한다.
4. **FSD 대칭 구조를 유지한다.**
   - `entities/catalog` · `widgets/component-doc`와 대칭으로 `entities/pattern` · `widgets/pattern-doc` · `views/patterns-overview` · `views/patterns-detail` · `pages/patterns/[...slug].astro`를 둔다.
   - 스타일은 `docs/guides/astro-fsd.md` 기준대로 Astro scoped CSS와 `--hkui-sys-*` 시스템 토큰만 사용한다.

## 기각한 대안

- **컴포넌트 자체를 아토믹 디자인(`Atom · Molecule · Organism`)으로 재분류**: `Field`·`Combobox`·`Card` 같은 중간 부품의 경계 논쟁이 반복되고, 쓰임 기준 비교(ADR 0025)를 깨뜨려 기각.
- **상단 갈래 이름을 `Recipes`로 고정**: `Recipe`는 스타일 변형 객체(`slotRecipe`)라는 다른 기술 용어와 겹치고, 모바일 전환·상호작용 규율까지 포괄하기엔 좁아 `Patterns`를 공식 갈래 이름으로 채택(내부 소유권 설명에서는 `Recipes`·`Snowflakes` 어휘를 병행).
- **모든 페이지 평면도를 처음부터 패키지 래퍼 컴포넌트로 추상화**: 제품마다 달라지는 도메인 맥락을 강결합해 과추상화 함정에 빠지므로, 먼저 확인 사이트 패턴 문서와 에이전트 레시피로 검증한 뒤 반복성이 확인된 셸 계약만 패키지로 승격하기로 결정.

## 결과

- 확인 사이트에서 앱 셸·구획·페이지 단위의 배치 구조(빗금)와 실제 테마 적용 모습을 데스크톱·모바일 나란히 검증할 수 있다.
- 첫 파일럿으로 각 계층 대표 항목(`shells/sidebar-first`, `regions/page-header-toolbar`, `pages/index-list`)을 먼저 구현해 틀과 시각 규율을 검증한 뒤 나머지 셸·구획·페이지 패턴으로 확장한다.
