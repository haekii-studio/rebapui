# 버튼 외형을 표현 양식(variant)과 색조(tone) 두 축으로 분리

## 맥락

초기 버튼은 `default` · `secondary` · `outline` · `ghost` · `destructive` · `link`를 단일 `variant` 축에 함께 두었다. 그러다 보니 "면과 선을 어떻게 그릴 것인가(채움·연한 채움·외곽선·투명)"와 "어떤 성격의 색을 쓸 것인가(기본·위험)"가 한 축에 섞여 있었고, `destructive`는 꽉 찬 빨간 버튼 1종만 만들 수 있었으며, `default`(진한 채움)와 `secondary`(연한 채움)의 관계도 색 반전처럼 오해되기 쉬웠다. `link` 역시 버튼의 역할(동작 실행)과 링크의 역할(경로 이동)을 흐렸다.

## 결정

Radix Themes(`solid·soft·outline·ghost` × `color`), Chakra UI v3(`solid·subtle·outline·ghost` × `colorPalette`), Adobe Spectrum 2(`fill·outline` × `variant`), Material Design 3(`filled·tonal·outlined·text`), Shopify Polaris(`variant` × `tone`)의 공통 합의에 따라 버튼의 외형 축을 다음과 같이 분리한다.

1. **표현 양식(`variant` / `data-variant`)**: 시각적 무게 4단계로 고정한다.
   - `fill`(기본, 꽉 채운 면) · `soft`(연한 채움) · `outline`(투명 바탕 + 1px 선) · `ghost`(투명 바탕, 호버 시 면 표시).
   - 재질 축(`data-rbui-material="solid | tint | frost | glass"`)과의 이름 충돌을 피하기 위해 채움 양식은 `solid` 대신 `fill`을 쓴다.
2. **의미 색조(`tone` / `data-tone`)**: 동작의 성격에 따른 색 역할을 분리한다.
   - `default`(기본) · `destructive`(삭제 등 파괴적 동작)로 시작하며, 네 표현 양식(`fill`·`soft`·`outline`·`ghost`) 모두와 직교 조합된다.
   - 추후 브랜드 강조 색이 추가되면 같은 `tone` 축에 확장한다.
3. **크기와 비율 분리**: `size`는 높이 척도 4단계(`xs` · `sm` · `default` · `lg`)만 두고, 1:1 정사각 아이콘 버튼은 `iconOnly` / `data-icon-only`로 분리한다.
4. **버튼에서 `link` 변형 제거**: 경로 이동은 `<a>` 요소(향후 별도 `link` 컴포넌트)가 맡고, 가벼운 동작은 `ghost`가 맡는다.

## 검토한 대안

- **단일 `variant` 축 유지 (`default` · `secondary` · `outline` · `ghost` · `destructive`)**: shadcn 관례에 익숙하지만 빨간 외곽선·빨간 고스트 삭제 버튼처럼 실전에서 잦은 조합을 표현할 수 없고, 면 양식과 색 의도가 뒤섞여 기각.
- **채움 양식 이름을 `solid`로 사용**: `data-variant="solid" data-rbui-material="glass"`처럼 재질의 `solid`와 용어가 충돌해 기각.
- **툴바 전용 프리셋(`view` · `view-active` · `tool` · `create`)을 버튼 `variant`에 포함**: 특정 화면의 툴바 모양과 활성 상태가 범용 버튼 API에 섞이므로 기각.
