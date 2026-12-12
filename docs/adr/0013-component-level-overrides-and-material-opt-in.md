# 컴포넌트 단위 오버라이드와 재질 2그룹 규칙

## 맥락

ADR 0010은 재질을 네 단계(`solid`·`tint`·`frost`·`glass`)로 나누고, 떠 있는 면은 앱 전역 단계를 따르며 카드는 직접 지정할 때만 재질을 적용하도록 정했다. 하지만 이미지·지도·캔버스 위에 떠 있는 버튼처럼 조작 요소에도 개별 재질이 필요한 경우가 있고, 컴포넌트 단위로 둥글기(`--rbui-radius`·초타원)나 입력 크기(`data-rbui-pointer`)를 전역 설정과 다르게 덮어쓰려 해도 `:root` 전용 선택자 때문에 개별 오버라이드가 동작하지 않았다.

## 결정

1. **재질(`data-rbui-material`)은 두 그룹으로 일관되게 나눈다.**
   - **떠 있는 면(Floating Surface)**: 셀렉트 팝업·메뉴·팝오버·대화상자·토스트 등은 속성을 생략하면 루트(`<html>`)의 `data-rbui-material`을 자동으로 따르고, 요소에 직접 지정하면 그 면만 덮어쓴다.
   - **바닥에 놓인 면·조작 요소(Grounded Surface / Control)**: 버튼·토글 버튼·입력칸·카드·배지 등은 속성을 생략하면 항상 솔리드(`surface-edge` 등)로 고정된다. 요소에 직접 `data-rbui-material="tint" | "frost" | "glass"` 또는 `"auto"`(전역 단계 추종 opt-in)를 명시했을 때만 재질을 적용한다.
   - `prefers-reduced-transparency: reduce`와 `backdrop-filter` 미지원 환경의 솔리드 폴백은 두 그룹 모두 동일하게 유지한다.

2. **둥글기(`data-rbui-radius`)와 입력 크기(`data-rbui-pointer`)는 전역 상속을 기본으로 하되 컴포넌트 단위 오버라이드를 허용한다.**
   - `scale.css`의 `--rbui-radius-*` 파생 계산과 `--rbui-control-*` 단계를 `:root`뿐 아니라 요소의 `data-rbui-radius="sm" | "default" | "lg" | "squircle"` 및 `data-rbui-pointer="fine" | "coarse"`에서도 재계산한다.
   - `base.css`의 `squircle` 규칙은 자손뿐 아니라 속성 자신에도 적용하며, `squircle` 이외의 `data-rbui-radius`가 명시되면 `corner-shape: round`로 복원한다.

이 결정은 ADR 0010의 "카드에만 선택적 재질 허용" 규칙을 바닥 조작 요소 전반의 opt-in 규칙으로 확장한다.

## 검토한 대안

- **모든 조작 요소가 전역 `data-rbui-material`을 자동 추종**: 앱 루트를 `glass`로 바꿀 때 본문 안의 일반 버튼·입력칸까지 반투명해져 가독성과 대비가 무너지므로 기각.
- **버튼은 영구히 솔리드만 허용**: 이미지·영상·지도 위에 띄우는 버튼마다 일회성 커스텀 CSS를 따로 짜야 해 토큰 일관성이 깨지므로 기각.
- **인라인 `style="--rbui-radius: ..."`만 안내**: `:root`에서 계산된 `--rbui-radius-md` 등이 자손에서 재계산되지 않아 실제 모서리가 바뀌지 않으므로 `data-rbui-radius` 속성으로 해결.
