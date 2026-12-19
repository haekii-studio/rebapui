# 0059. 확인 사이트에 `Layouts` 갈래와 3층 순수 선 와이어프레임 경계를 둔다

- 날짜: 2026-12-19
- 상태: 채택
- 관련 결정: [0016](0016-macro-layout-css-grid.md), [0025](0025-component-categories-follow-apple-hig.md), [0056](0056-patterns-section-and-viewer.md), [0058](0058-fullscreen-pattern-playground.md)
- 대체: [0056](0056-patterns-section-and-viewer.md) (`Patterns` 갈래로 앱 셸·구획·페이지를 한 번에 묶던 구조)
- 유지: [0058](0058-fullscreen-pattern-playground.md) (전체 화면 `100dvh` 플레이그라운드와 독립 `iframe` 데스크톱·모바일 검증 구조)

## 맥락

[0056](0056-patterns-section-and-viewer.md)과 [0058](0058-fullscreen-pattern-playground.md)에서 `Patterns` 플레이그라운드를 운영해 보니 두 가지 경계가 섞였다.

1. **공간 뼈대와 부품 조립이 한 갈래에 뒤섞였다.** 뷰포트 1차 분할이나 크롬 영역 배치를 검증하려 할 때 실제 컴포넌트와 색·재질이 함께 들어오면 시선이 장식에 분산되어 순수한 공간 분할과 반응형 전환을 판단하기 어렵다.
2. **어디까지를 레이아웃으로 다루고 어디서 끊을지 기준이 필요했다.** 화면 바깥 틀부터 안쪽 본문 뷰까지는 선과 빈 상자만으로 설계할 수 있지만, 버튼 내부 정렬이나 특정 업무 흐름은 컴포넌트와 도메인 패턴의 책임이다.

## 결정

1. **확인 사이트(`apps/site`) 상단 갈래를 `Docs · Layouts · Components`로 구성한다.**
   - `Layouts`(`/layouts/`)는 `Docs`와 `Components` 사이에 둔다.
   - 기존 `/patterns/` 주소는 `/layouts/`로 리다이렉트한다. 도메인 시나리오 중심의 `Patterns` 갈래는 `Layouts`와 `Components` 경계가 자리 잡은 뒤 별도로 연다.
2. **`Layouts`의 판별 기준을 "선과 빈 상자(슬롯)만으로 성립하는가"로 고정한다.**
   - 버튼·글자·아바타·배경 채움·둥근 모서리·그림자를 모두 제거하고 순수 단색 1px 실선·점선과 빈 슬롯만으로 구조·비율·스크롤·데스크톱↔모바일 전환을 검증한다.
   - 컴포넌트 내부 정렬은 `Components`에, 재질·색·장식은 `Docs`(토큰·재질)와 테마 편집에, 특정 도메인 흐름·완성 화면은 추후 `Patterns`에 둔다.
3. **`Layouts`는 거시에서 미시로 3층으로 나눈다.**
   - **1층 · 매크로 (`macro`)**: 뷰포트 1차 분할 (`단일`, `헤더 우선`, `사이드바 우선`).
   - **2층 · 크롬 영역 (`region`)**: 1층이 잘라 준 틀 안쪽의 슬롯 분할 (`헤더`, `사이드바`, `보조 패널`).
   - **3층 · 본문 뷰 (`view`)**: `MAIN` 안쪽 데이터 배치 뼈대 (`페이지 상단 · 툴바`, `목록 뷰`, `목록-상세`, `상세 · 문서 · 설정`).
4. **FSD 슬라이스 이름을 `layout`으로 통일한다.**
   - `shared/config/layouts.ts`, `entities/layout/`, `widgets/layout-playground/`, `widgets/layout-preview/`, `views/layouts-detail/`, `pages/layouts/`를 둔다.
   - `LayoutEntry`에는 컴포넌트 목록을 두지 않아 타입 단계에서 컴포넌트 무의존 원칙을 지킨다.

## 기각한 대안

- **`Patterns` 이름 아래에 순수 선 와이어프레임과 완성 화면을 함께 유지**: 레이아웃 검증 단계에서 컴포넌트·스킨 논의가 계속 섞이고, 상단 메뉴 순서(`Docs → Components → Patterns`)도 거시 구조에서 부품으로 내려가는 학습 흐름과 어긋나 기각.
- **레이아웃 안에 컴포넌트 내부 배치(마이크로)까지 포함**: 버튼·카드 내부 정렬이 `Components` 문서와 이중 관리되므로 3층 본문 뷰에서 명확히 끊기로 결정.

## 결과

- 확인 사이트 상단이 `Docs`(원칙·토큰) → `Layouts`(빈 상자 설계도) → `Components`(부품) 순으로 역할이 선명해진다.
- `Layouts` 플레이그라운드에서 좌측 2단 패널(목록·옵션/코드/가이드, 너비 조절 가능)과 우측 빗금 무대의 독립 `iframe`(데스크톱·모바일 390px)으로 1~3층 레이아웃을 순수 선으로 검증할 수 있다.
