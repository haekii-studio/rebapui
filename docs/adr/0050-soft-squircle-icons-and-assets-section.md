# 0050. 자체 Soft Squircle 아이콘 체계와 교체 구조, 확인 사이트 Assets 메뉴를 둔다

- 날짜: 2026-12-11
- 상태: 채택
- 관련 결정: [0029](0029-site-icons-solar.md)(사이트 아이콘을 자체 아이콘으로 대체, 브랜드 로고 Simple Icons 규칙만 유지) · [0042](0042-assets-package.md)(`@rebapui/assets` 서브패스 확장 원칙)

## 배경

지금까지 `rebapui`는 외부 아이콘 패키지에 의존하지 않기 위해 컴포넌트 내부 기호를 순수 CSS나 최소 인라인 SVG로만 처리해 왔다. 그 결과 사용자가 아이콘을 따로 설치하지 않아도 동작한다는 장점은 있었지만, 실무에서 바로 부딪히는 빈틈이 네 가지 생겼다.

1. 일부 컴포넌트에 아이콘 슬롯이나 기본 상태 아이콘이 빠져 있었다. 텍스트 필드의 앞·뒤 슬롯(검색·지우기·비밀번호 보기), 콜아웃·토스트의 상태별 기본 아이콘, 드롭다운 메뉴 항목의 아이콘·단축키 자리, 날짜 선택기의 달력 아이콘 교체가 모두 미비했다.
2. 날짜 선택기 달력이나 토스트 닫기 표시처럼 내장된 기호가 코드에 고정되어 있어, 쓰는 쪽이 Solar·Lucide·Heroicons 같은 자기 프로젝트 아이콘 묶음으로 일괄 교체할 경로가 없었다.
3. 확인 사이트와 Angular 견본 앱은 외부 아이콘 묶음(Solar, CC BY 4.0)에 기대고 있어 `rebapui` 고유의 시각 언어와 어긋나고 출처 표기 의무가 따랐다.
4. 빈 상태 일러스트 45장과 기본 아바타 36장 같은 자산이 늘어나는데도 확인 사이트의 헤더에 독립된 메뉴가 없어 문서 한 페이지(`/guide/assets/`) 안에 묻혀 있었다.

## 결정

1. **연속 스퀘어클(Soft Squircle) 조형 규격으로 자체 SVG 아이콘을 직접 제작한다.**
   - `viewBox="0 0 24 24"`, 2px 안전 여백(20×20 영역), 광학 키라인(원 18.5 · 정사각 16~17 · 직사각 20×15)을 지킨다.
   - 직선과 단순 원호 대신 연속 큐빅 베지어 스퀘어클(`C`)과 둥근 꼭짓점(round apex), `stroke-width: 1.5`, `stroke-linecap="round"`, `stroke-linejoin="round"`를 기본 규격으로 삼아 rebapui의 부드러운 모서리 언어와 맞춘다.
   - 색은 `currentColor`로 고정하고 내부 `<defs>`·`id`를 쓰지 않아 라이트·다크·강제 색 모드와 중복 렌더링에 안전하게 만든다.
   - 하나의 아이콘 정의에서 `linear`(기본) · `duotone`(보조 면 `opacity: 0.16`) · `solid`(채움 실루엣 + 배경 음각) 세 표현을 선택할 수 있게 한다. 방향성이 있는 아이콘에는 `flipRtl` 표시를 둔다.
2. **핵심 내장 아이콘과 확장 아이콘 팩을 두 층으로 나눈다.**
   - **`@rebapui/core/icons`**: 컴포넌트가 기본으로 쓰는 10종(`calendar`, `close`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `info`, `success`, `warning`, `danger`)만 초경량 경로로 내장한다. `@rebapui/assets`를 설치하지 않아도 모든 컴포넌트가 즉시 동작한다.
   - **`@rebapui/assets/icons`**: [0042](0042-assets-package.md)의 서브패스 원칙에 따라 1차 핵심 UI 아이콘 80종을 `@rebapui/assets` 안에 둔다. `sideEffects: false`로 쓰는 만큼만 번들에 실린다.
3. **컴포넌트 기본 아이콘은 개별 슬롯과 전역 레지스트리 두 단계로 교체할 수 있게 한다.**
   - 개별 교체: `text-field`(`start`/`end`), `date-picker`(`icon`), `callout`(`icon` · `hideIcon`), `toast`(상태 아이콘 · 닫기), `dropdown-menu`(항목 앞 아이콘 · 뒤 단축키)에 슬롯·속성을 마련해 한 자리만 바꿀 수 있게 한다.
   - 전역 교체: `@rebapui/core/icons`의 `configureIcons(overrides, { variant })`로 앱 진입점에서 한 번만 등록하면 Solar·Lucide 등 원하는 SVG나 `duotone`/`solid` 표현으로 모든 컴포넌트 내장 아이콘이 일괄 전환된다. `resetIcons()`로 기본값 복원을 제공한다.
   - 순수 CSS 사용자도 깨지지 않도록 토스트 닫기(`.rbui-toast-close:empty::before`)와 날짜 선택기 월 이동 화살표(`.rbui-date-picker-nav:empty::before`)는 요소가 비어 있을 때 기존 CSS 기호를 유지한다.
4. **확인 사이트와 Angular 견본 앱은 자체 아이콘으로 전환하고 헤더에 `Assets` 메뉴를 신설한다.**
   - 확인 사이트(`apps/site`)와 Angular 견본 앱(`apps/preview-angular`)의 `@iconify-json/solar` 의존을 제거하고 `@rebapui/assets/icons`를 도그푸딩한다. 브랜드 로고(React·Angular 등)는 [0029](0029-site-icons-solar.md)대로 Simple Icons(CC0)를 유지한다.
   - 확인 사이트 상단 헤더에 네 번째 갈래 `Assets`(`/assets/`)를 두고, 개요·아이콘·아바타·빈 상태 일러스트 페이지를 사이드바 아래로 묶어 앞으로 늘릴 자산을 한곳에서 탐색·복사할 수 있게 한다.

## 기각한 대안

- **래스터 이미지 생성(나노바나나 등) 후 자동 SVG 트레이싱**: 16~24px UI 아이콘에서 선 굵기가 들쭉날쭉하고 노드가 과도하게 늘어나며 `stroke-width` 조절과 픽셀 선명도를 보장할 수 없어 기각.
- **별도 패키지 `@rebapui/icons` 분리**: [0042](0042-assets-package.md)에서 정한 "선택 그림 자산은 `@rebapui/assets` 서브패스로 통합" 원칙과 어긋나고 설치할 패키지 이름과 버전 관리 부담만 늘어나 기각.
- **외부 아이콘 라이브러리(Solar·Lucide)를 핵심 패키지 의존성으로 포함**: 쓰지 않는 쪽까지 수천 개 아이콘이나 라이선스 출처 의무를 떠안고, 다른 아이콘 팩을 쓰는 프로젝트와 중복 번들이 생겨 기각.

## 결과

- 핵심 컴포넌트 패키지는 외부 아이콘 의존성 0건을 유지하면서도 `text-field`, `date-picker`, `callout`, `toast`, `dropdown-menu`가 기본 아이콘과 교체 경로를 모두 갖춘다.
- 확인 사이트에서 Solar(CC BY 4.0) 의존성과 출처 표기 의무가 사라지고, 새 아이콘이나 일러스트·아바타가 늘어날 때마다 `Assets` 메뉴 아래에 같은 규칙으로 추가한다.
- [0029](0029-site-icons-solar.md)의 Solar 선 스타일 결정은 이 결정으로 대체된다.
