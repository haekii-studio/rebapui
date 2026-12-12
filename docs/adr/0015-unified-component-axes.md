# 전 컴포넌트 공통 축 체계 (4층 분류 · radius 통합 · size 3단계)

## 맥락

버튼에서 `variant`(표현 양식)와 `tone`(색조)을 분리하고 나니, 나머지 컴포넌트에서도 `shape`와 `radius`의 중복(`button`·`toggle-button`·`switch`), `badge`의 8종 혼합 변형, `button`만 `xs`를 따로 갖는 크기 불일치, 재질 적용 가능 범위의 기준 부재가 드러났다. 컴포넌트를 하나씩 늘리기 전에 전 컴포넌트가 공유하는 공통 어휘와 적용 경계를 한 번에 통일할 필요가 있다.

## 결정

1. **모든 컴포넌트의 속성과 상태를 4개 층으로 분류한다.**
   - **공통 외형**: `variant`(표현 양식: `fill` · `soft` · `outline` · `ghost`), `tone`(색조: `default` · `neutral` · `destructive` · `success` · `warning` · `info`), `radius`(둥글기: `none` · `sm` · `default` · `lg` · `squircle` · `full`), `size`(크기: `sm` · `default` · `lg`).
   - **공통 환경·표면**: `material`(`solid` · `tint` · `frost` · `glass`), `pointer`(`auto` · `fine` · `coarse`).
   - **공통 상호작용 상태**: `disabled`, `invalid`(폼 계열).
   - **컴포넌트 고유 상태·속성**: 각 컴포넌트만의 동작(`loading`, `iconOnly`, `pressed`, `checked`, `indeterminate`, `open`, `readOnly` 등).
   - 모든 컴포넌트가 모든 값을 다 지원하는 것이 아니라, **공통 축 이름을 공유하되 자기 성격에 맞는 부분 집합만 지원**한다.

2. **`shape` 축을 폐기하고 `radius` (`data-rbui-radius`) 단일 축으로 통합한다.**
   - `none`(0px) · `sm` · `default` · `lg` · `squircle`(초타원) · `full`(알약/원형) 6단계를 `scale.css`의 `[data-rbui-radius]`에서 일괄 계산한다.
   - `button` · `toggle-button` · `switch`의 `data-shape="pill"`을 `data-rbui-radius="full"`로 통합한다.

3. **조작 요소 `size`는 `sm` · `default` · `lg` 3단계로 통일한다.**
   - `button`의 `xs`를 제거해 `text-field` · `select` · `toggle-button`과 같은 3단계 체계를 맞춘다. (고정 크기 컨트롤인 `checkbox` · `radio-group` · `switch` · `label` · `textarea` · `badge`는 크기를 고정한다.)

4. **재질(`material`) 적용 범위를 면적과 가독성 기준으로 제한한다.**
   - **전역 추종**: 떠 있는 오버레이 면(`select` 팝업 등).
   - **선택 적용(솔리드 기본, opt-in)**: 면이 있는 요소(`button`의 `fill`·`soft`·`outline`, `badge`). 면이 없는 `ghost`에서는 적용하지 않는다.
   - **미지원**: 면이 없는 `label`, 텍스트 가독성이 핵심인 `text-field`·`textarea`, 16~36px 극소형 컨트롤인 `checkbox`·`radio-group`·`switch`.

5. **`badge`도 `variant` (`soft` · `fill` · `outline`) × `tone` (6종)으로 재편한다.**
   - 기존 8종 혼합 변형(`default` · `secondary` · `outline` · `muted` · `destructive` · `label` · `link` · `ghost`)을 표현 양식 3종 × 시맨틱 색조 6종 + `radius`(`full`이 기존 `label` 대체)로 정리한다.

이 결정은 ADR 0014의 버튼 2축 규칙을 전 컴포넌트로 확장하며, `data-shape` 속성과 버튼 `xs` 크기를 대체한다.

## 검토한 대안

- **`shape`와 `radius`를 계속 별도 축으로 유지**: 알약 모양(`pill`)과 둥글기(`sm`~`squircle`)가 같은 `border-radius`를 다루면서 두 곳에서 충돌해 기각.
- **모든 컴포넌트에 `material`을 일괄 허용**: 입력칸의 텍스트 가독성이 떨어지고 16px 체크박스에서는 흐림이 보이지 않아 기각.
- **버튼에만 `xs` 크기 유지**: 컴포넌트마다 크기 단계 개수가 달라져 일관성이 떨어지므로 3단계(`sm` · `default` · `lg`)로 통일.
