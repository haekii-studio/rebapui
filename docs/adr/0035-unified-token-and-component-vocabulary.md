# 토큰과 컴포넌트의 용어·축을 통일하고 공개 컴포넌트 변수는 두지 않는다

## 맥락

테마 설정값·팔레트·시스템 토큰(ADR 0033·0034)과 컴포넌트 속성(ADR 0027)이 따로 정리되면서 같은 개념을 층마다 다른 이름으로 부르고 있었다.

- 색 종류(`neutral` · `brand` · `success` · `warning` · `danger`)는 토큰과 화면 한국어가 모두 `color`("색")인데 컴포넌트 속성만 `variant`였고, 면·선 조합은 `appearance`("칠하는 방식")라 생태계 관례(`color` + `variant`)와 어긋났다.
- `size`가 테마에서는 곱하는 배수(`size-field`)를, 시스템에서는 어순이 뒤집힌 `field-scale`을, 컴포넌트에서는 고르는 단계(`xs`~`xl`)를 뜻했다. 여백 배수는 `density`라 숫자가 커질 때 여백이 넓어지는 방향과 단어 뜻이 반대였다.
- 모서리는 테마가 `radius-*`·`corner-*`, 시스템이 `border-radius-*`·`corner-shape-*`였고, 테두리 세기만 `border` 대신 `line-strength`를 썼다. `box`·`field`·`selector` 세 묶음이 생긴 뒤에도 옛 `form-control-*` 별칭 9개(미사용 3개, 1:1 별칭 6개)가 남아 있었다.
- `data-pill`과 프로그레스 바의 `data-size`는 단일 CSS 속성 한 줄만 바꿔 테마 축·일반 CSS와 중복됐다. 반면 카드는 `--rbui-card-spacing` 변수 하나만 예외로 열어 두었으나 요소 자체에 선언돼 바깥에서 덮어쓰기가 동작하지 않았다.
- 세그먼트 컨트롤은 트랙이 반투명이라 다크 모드에서 고른 칸과 구분이 약했고, 입체감(`depth`)을 끄면 혼자만 브랜드 색으로 반전돼(ADR 0020) 무채색 기본 테마에서 배경색이 뒤집힌 것처럼 보였다.

## 결정

1. **컴포넌트 공개 CSS 변수 층은 두지 않는다.** 토큰은 `테마 설정값(--rbui-thm-*) → 팔레트(--rbui-pal-*) → 시스템(--rbui-sys-*) → 컴포넌트 내부(--_*)` 네 층만 유지한다. Shadow DOM이 없고 `@layer components` 안에 있으므로 단일 속성 덮어쓰기는 `width`와 마찬가지로 쓰는 쪽 일반 CSS에 맡긴다.
2. **마크업 속성은 여러 값·내부 비율·동작·접근성이 함께 바뀌거나 한 화면 안에서 요소마다 역할·위계를 나누는 축에만 둔다.**
   - `button` · `text-field` · `select` · `combobox`의 `pill`과 `progress-bar`의 `size`는 단일 CSS 속성만 바꾸므로 제거한다.
   - 내부 비율(체크 무늬·점·고리 두께·`em` 여백)이 연동되는 `checkbox` · `radio-group` · `spinner` · `callout`의 `size`는 유지한다.
   - `card`의 `--rbui-card-spacing`은 내부 변수(`--_space`)로 내리고, 미디어·푸터 음수 마진이 함께 맞물리는 여백 단계 `size`(`s` · `m`(기본) · `l`)를 둔다.
3. **색은 `color`, 스타일(면·선 조합)은 `variant`로 이름을 맞춘다.**
   - `data-color`: `neutral` · `brand` · `success` · `warning` · `danger` (한국어 이름표 "색"). 토스트·드롭다운 메뉴 항목의 색 구분도 모두 `color`를 쓴다.
   - `data-variant`: `accent` · `filled` · `outlined` · `filled-outlined` · `plain` (한국어 이름표 "스타일", 값 이름표는 각각 "진한 채움" · "연한 채움" · "테두리" · "연한 채움 + 테두리" · "플레인"). 이전 `variant`(=색)와의 혼선을 막기 위해 병행 별칭은 두지 않고 한 번에 전환한다.
   - 폼 3종(`text-field` · `select` · `combobox`)의 `variant`는 `outlined`(기본) · `filled` 두 가지만 허용한다. `filled`는 불투명 채움 면에 연한 구분선(`surface-border`)을 함께 두어 같은 색의 채움 카드 안에서도 경계가 사라지지 않게 한다.
4. **곱하는 배수는 `scale`, 고르는 단계는 `size`로 분리하고 어순을 `<축>-<묶음>`으로 통일한다.**
   - 테마 설정값: `--rbui-thm-scale-field`, `--rbui-thm-scale-selector`, `--rbui-thm-scale-space`(`density` 대체).
   - 시스템 배수: `--rbui-sys-scale`(전역), `--rbui-sys-scale-field`, `--rbui-sys-scale-selector`, `--rbui-sys-scale-space`, `--rbui-sys-scale-font-size`, `--rbui-sys-scale-shadow`.
   - 컴포넌트 단계: `data-size` (`XS` · `S` · `M` · `L` · `XL`).
5. **모서리·테두리·묶음 이름을 통일한다.**
   - 시스템 모서리 토큰을 테마와 같은 짧은 이름 `--rbui-sys-radius-*`, `--rbui-sys-corner-*`로 맞춘다(묶음 없는 `--rbui-sys-corner-shape`는 `--rbui-sys-corner-box`로 합친다).
   - `--rbui-thm-line-strength`를 `--rbui-thm-border-strength`로 바꿔 테두리 용어를 `border`로 통일한다. 대비상의 대가(60% 미만일 때 비텍스트 3:1 미달)는 ADR 0032 그대로 유지한다.
   - `scale.css`의 `--rbui-sys-form-control-*` 9개를 제거하고 원래 `sys` 토큰을 직접 참조해 묶음 이름을 `box` · `field` · `selector` 셋으로만 유지한다. 컴포넌트에 남아 있던 선 두께·그림자 직접값도 시스템 토큰으로 치환한다(`1.5px` 선은 `0.5px` 테마에서 흐려지지 않도록 `max(1px, calc(var(--rbui-sys-border-width-s) * 1.5))`로 둔다).
   - 커스터마이징(`/customize/`)의 짧은 주소 쿼리 키(`sf` · `ss` · `dn` · `ls`)는 그대로 유지하고 내부 설정명 매핑만 새 토큰으로 바꿔 기존 공유 주소와 저장된 테마가 그대로 열리게 한다.
6. **세그먼트 컨트롤의 트랙을 불투명으로 바꾸고, 평면(`depth: flat`)에서도 색을 반전하지 않는다.**
   - 트랙은 반투명 혼합 대신 불투명 `surface-lowered`와 연한 `surface-border` 테두리를 쓴다.
   - `depth: flat`일 때 고른 칸을 `brand-fill-loud`로 채우지 않고, 다른 컴포넌트와 마찬가지로 `surface-raised` 면을 유지한 채 그림자만 빼고 `neutral-border-loud` 선으로 구분한다.

이 결정은 ADR 0020의 세그먼트 컨트롤 평면 색 반전 부분, ADR 0027 결정 1의 `variant`·`appearance`·`pill`과 결정 4의 `border-radius-*`·`form-control-*` 이름, ADR 0032 결정 1의 설정값 이름, ADR 0033 결정 4의 `density` 이름, ADR 0034 결정 1·2의 시스템 모서리·배수 토큰 이름을 대체한다.

## 대가

- 컴포넌트 공개 변수가 없으므로 `combobox`·`segmented-control`·`switch`처럼 내부 요소가 맞물린 모서리를 컴포넌트 단위로만 테마와 다르게 바꾸려면 안쪽 선택자까지 일반 CSS로 적어야 한다.
- 커스터마이징 "CSS"로 이미 내려받은 외부 테마 파일이 옛 설정값 이름(`size-field` · `density` · `line-strength`)을 담고 있으면 새 이름으로 고쳐야 반영된다.
- `data-color`는 영역에 걸어 하위 색 묶음을 바꾸는 기능도 겸하므로, 외부 라이브러리 마크업이 같은 이름의 `data-color`를 쓰면 값 이름이 겹칠 때 영향을 줄 수 있다(겹치는 값은 다섯 색 이름뿐이다).

## 검토한 대안

- **컴포넌트마다 공개 CSS 변수를 열기(최소 7개~전체 60개)**: Shadow DOM이 없는 구조에서 일반 CSS와 역할이 겹치고 계약·문서 관리 표면만 커져 기각.
- **`variant` 대신 `appearance` 이름을 유지**: 옛 코드와 혼선은 없으나 `color` 도입 후 생태계 표준(`color` + `variant`)과 어긋나 기각.
- **폼 `filled`를 반투명 혼합 면으로 처리**: 솔리드 재질에서도 뒷배경이 비치므로 불투명 면 + 연한 구분선으로 정하고 기각.
