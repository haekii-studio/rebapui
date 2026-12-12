# 재질을 테마 설정값과 컴포넌트 개별 덮어쓰기 속성으로 둔다

## 맥락

CSS 재작성 전에는 재질(`solid` · `tint` · `frost` · `glass`)을 루트 독립 축(`data-rbui-material`, 기본 `frost`)으로 두고 떠 있는 면은 그림자 대신 1px 테두리만 쓰기로 했었다(ADR 0010 · 0013 · 0019). 그 뒤 토큰 구조가 바뀌어 보는 사람의 환경 설정(`color-scheme` · `scale`)과 만드는 사람의 테마 설정값(`--rbui-thm-*`: `depth` · `noise` 등)이 분리됐고(ADR 0033 · 0034), 그림자 유무는 `depth`(`raised` · `flat`)가 맡게 됐다(ADR 0020). 또한 웹 컴포넌트 래퍼(`<rbui-card>` 등)는 `display: contents`라 바깥 태그에 임의의 `data-rbui-material`을 달아도 안쪽 실제 면에 닿지 않고, 계약 생성기를 거치면 속성 이름이 `rbuiMaterial`이 되는 문제가 있었다.

## 결정

1. **기본 재질은 테마 설정값 `--rbui-thm-material`에 둔다.**
   - 값은 `solid`(기본) · `tint`(반투명만) · `frost`(은은한 배경 흐림) · `glass`(강한 배경 흐림과 채도 보강) 네 단계다.
   - 커스터마이징(`/customize/`)의 효과 묶음에서 입체감·노이즈와 함께 고르고 내 테마 CSS에 저장한다(짧은 주소 쿼리 키 추가, 값 목록 검증 포함).
   - 그림자 유무는 재질이 건드리지 않고 기존 `depth`(`raised` · `flat`)가 그대로 결정한다. 판판한 테마(`flat`)에서 반투명 재질을 쓸 때도 경계가 사라지지 않도록 `surface-border` 테두리를 유지한다.
2. **테마 재질을 자동으로 따르는 것은 떠 있는 면뿐이고, 개별 덮어쓰기는 공식 속성 `material`(`data-material`)로 연다.**
   - **테마 자동 추종(떠 있는 면)**: 모달 다이얼로그 · 얼럿 다이얼로그 · 드로어 · 팝오버 · 드롭다운 메뉴 · 콤보박스 펼친 목록 · 셀렉트 펼친 목록(`::picker(select)`) · 토스트(`neutral` 기본 면). 조상 스타일 쿼리(`@container style(--rbui-sys-material: …)`)로 읽는다. 반전 단색으로 짧은 글자를 띄우는 툴팁은 가독성을 위해 제외한다.
   - **기본 `solid` 고정 + 개별 opt-in**: 바닥에 놓인 카드(`card`)와 버튼(`button`)은 테마 재질과 무관하게 기본이 `solid`이며, 사진·지도 위처럼 필요한 곳에서만 `material`(`data-material="solid | tint | frost | glass"`) 속성으로 **그 요소 한 면만** 덮어쓴다(안쪽 자식으로 상속되지 않게 요소 선택자로만 칠한다). 면이 없는 `plain` 스타일과 진한 단색이 본질인 `accent` 스타일, 글자 입력 가독성이 핵심인 폼 입력 칸(`text-field` · `select` 상자 · `combobox` 입력 상자), 극소형 선택 요소(`checkbox` · `radio-group` · `switch`)는 재질을 적용하지 않는다.
   - 떠 있는 면 컴포넌트에도 `material` 속성을 열어 필요하면 테마 재질과 다르게(`material="solid"` 등) 한 요소만 고정할 수 있게 한다.
3. **접근성과 미지원 환경에서는 모두 `solid`로 그린다.**
   - `@media (prefers-reduced-transparency: reduce)`, `@media (prefers-contrast: more)`, `@media (forced-colors: active)`, `@supports not (backdrop-filter: blur(1px))`에서는 테마 값과 개별 `data-material` 모두 불투명 면과 `backdrop-filter: none`으로 되돌린다.
   - `backdrop-filter`가 중첩되면 안쪽 요소가 바깥 배경 대신 부모 면만 흐리므로, 재질을 적용한 면 안에 다시 재질 요소를 중첩하지 않는 것을 가이드에 명시한다.

이 결정은 ADR 0010 전체, ADR 0013 결정 1, ADR 0015 결정 4, ADR 0019의 재질 독립 축 부분을 대체한다(ADR 0013 결정 2의 옛 `data-rbui-radius` · `data-rbui-pointer`는 ADR 0017 재작성 이후 폐기됐다).

## 대가

- 반투명 재질(`tint` · `frost` · `glass`)은 뒤에 놓인 사진·배경에 따라 실제 글자 대비가 달라지므로 명도 번호만으로 대비를 100% 보장할 수 없다. 최소 배경 불투명도 하한을 두고 본문 입력 칸에는 적용하지 않아 위험을 제한한다.
- React의 포털 기반 떠 있는 면(드롭다운 메뉴·콤보박스 목록·토스트)이 문서 `body`로 나가면 부분 영역(`[data-rbui-theme]`)의 재질을 물려받지 못할 수 있으므로, 영역 테마 안에서는 가장 가까운 테마 컨테이너를 포털 대상으로 삼거나 테마 속성을 이어 주어야 한다.

## 검토한 대안

- **테마 설정값 없이 `data-rbui-material` 독립 축으로만 두기**: `/customize/`에서 내보낸 테마 CSS에 재질이 담기지 않고 `depth` · `noise`와 소속이 갈려 기각.
- **개별 덮어쓰기도 `data-rbui-material`로 두기**: `display: contents` 웹 컴포넌트에서 안쪽 면으로 전달되지 않고 계약 속성명이 `rbuiMaterial`이 되어 기각.
