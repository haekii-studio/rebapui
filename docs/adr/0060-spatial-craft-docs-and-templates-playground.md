# 0060. 화면 설계 규율은 `Docs`에 두고 플레이그라운드는 실전 화면 `Templates`로 전환한다

- 날짜: 2026-12-19
- 상태: 채택
- 관련 결정: [0016](0016-macro-layout-css-grid.md), [0024](0024-framework-agnostic-css-core-and-adapters.md), [0058](0058-fullscreen-pattern-playground.md), [0059](0059-layouts-section-and-wireframe-tiers.md)
- 대체: [0059](0059-layouts-section-and-wireframe-tiers.md) (`Layouts` 갈래와 순수 선 빈 상자 와이어프레임 10종)
- 유지: [0058](0058-fullscreen-pattern-playground.md) (좌측 2단 조절 패널과 독립 `iframe` 데스크톱·모바일 검증 플레이그라운드 구조)

## 맥락

[0059](0059-layouts-section-and-wireframe-tiers.md)에서 1~3층 순수 선 와이어프레임 10종을 `Layouts` 갈래로 구현해 직접 확인한 결과 두 가지 한계가 뚜렷했다.

1. **빈 상자 10종은 사람과 AI 에이전트 모두에게 실전 효용이 약하다.** AI가 UI를 무너뜨리는 원인은 1차 분할을 몰라서가 아니라 여백 비례(바깥 패딩 ≥ 안쪽 간격), 바 대비 컨트롤 높이 비율(55~65%), 경계 수단 절제, 데이터 성격에 따른 뷰·툴바 선택, 모바일 전환 규칙을 놓치는 데 있다.
2. **플레이그라운드의 강점은 실제 컴포넌트·테마 조합을 눈으로 검증할 때 살아난다.** 빈 선 대신 `@haekii-studio/ui` 컴포넌트와 `--hkui-sys-*` 토큰으로 조립한 로그인·데이터 테이블·업무 워크스페이스·목록-상세·설정 화면을 모던·레트로·소프트 테마와 데스크톱·모바일에서 바로 비교할 수 있어야 실질적인 정답지가 된다.

## 결정

1. **화면 설계 규율은 `Docs`의 `화면 설계` 묶음으로 옮긴다.**
   - `/guide/layout-spacing/` (여백과 비례): 근접성 불등식, 바와 컨트롤 호흡 비율, 읽기 폭, Primary 1개 원칙.
   - `/guide/layout-structure/` (구조 선택과 경계): 데이터 성격 → 화면 뼈대 매트릭스, 툴바 공간 예산 3패턴, 경계 수단 절제와 단일 소유 원칙.
   - `/guide/layout-responsive/` (반응형과 모바일 전환): 데스크톱 → 모바일 1:1 변형 매핑표, 터치·안전 영역, 에이전트 자가 점검 체크리스트.
   - 모든 다이어그램은 한손 스케치(`DocDiagram` · `sketch-svg.ts`)로 통일한다.
2. **플레이그라운드 갈래는 `Templates`(`/templates/`)로 전환한다.**
   - 상단 탐색은 사이트 공통 헤더(`SiteShell`)를 그대로 유지하고 `Docs · Templates` 순서로 노출한다(`Components`·`Customize`는 당분간 숨김 유지).
   - 기존 `/layouts/`·`/patterns/` 주소는 `/templates/`로 리다이렉트한다.
   - 업종별 분류 대신 모든 제품에 반복되는 **화면 유형(Screen Archetypes)**으로 묶는다: 인증(`auth`) · 목록·표(`data`) · 워크스페이스(`workspace`) · 설정(`settings`).
   - 모든 템플릿은 실제 `@haekii-studio/ui` 컴포넌트와 `--hkui-sys-*` 토큰, 범용 도메인 예시(프로젝트·문서·과제·계정)로 조립하고, 좌측 보조 패널은 `가이드 · 옵션 · 코드` 순으로 배치한다.
3. **FSD 슬라이스 이름을 `template`으로 통일한다.**
   - `shared/config/templates.ts`, `entities/template/`, `widgets/template-playground/`, `widgets/template-preview/`, `views/templates-detail/`, `pages/templates/`를 둔다.

## 기각한 대안

- **순수 선 `Layouts`와 실전 `Templates`를 별도 상단 갈래로 동시에 유지**: 빈 상자 플레이그라운드가 유지 비용만 늘리고 실전 템플릿과 역할이 겹쳐, 원칙은 `Docs`로 끌어올리고 플레이그라운드는 `Templates` 하나로 집중하기로 결정.
- **업종(쇼핑·병원·금융 등) 기준 도메인 분류**: 끝없이 파편화되고 특정 제품 색채가 스며들어 범용 디자인 시스템 기준에 맞지 않아 화면 유형 기준을 채택.

## 결과

- `Docs`에서 AI와 사람이 바로 적용할 수 있는 수치·구조·반응형 규율을 읽고, `Templates` 플레이그라운드에서 그 규율이 실제 컴포넌트·테마·모바일에 어떻게 적용되는지 즉시 검증하고 코드를 가져갈 수 있다.
