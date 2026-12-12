# 컴포넌트 속성과 토큰을 Web Awesome 체계로 맞춘다

## 맥락

컴포넌트가 스무 개를 넘기면서 속성 이름과 값이 컴포넌트마다 따로 자랐다. 위계·색조 두 축(ADR 0014)은 버튼에만 있었고, 크기는 대부분 `sm`·`md`·`lg` 세 단계였다. 성공·경고 색은 없었다. 간격·글자 크기·그림자·움직임 시간은 토큰 없이 컴포넌트마다 값을 직접 적었다. 입력·셀렉트·콤보박스의 높이처럼 여러 컴포넌트가 맞춰야 하는 값도 흩어져 있었다.

Web Awesome 3.15.0 패키지의 컴포넌트 78개 속성 명세(`custom-elements.json`)와 문서를 분석했다. 그 결과 색(`variant`)·칠하는 방식(`appearance`)·크기(`size`)·알약(`pill`)이 여러 컴포넌트에 같은 이름과 값으로 쓰이고, 색 토큰 한 벌이 그 체계를 받치고 있었다. 설계 초기라 크게 바꿔도 되는 시점이므로 이 체계를 그대로 따르기로 했다.

## 결정

1. **사용자가 쓰는 속성 이름과 값을 Web Awesome에 맞춘다.** 세 구현(웹 컴포넌트·React·Angular)이 같은 이름을 쓴다.
   - 모양: `variant`(`neutral` · `brand` · `success` · `warning` · `danger`), `appearance`(`accent` · `filled` · `outlined` · `filled-outlined` · `plain`), `size`(`xs` · `s` · `m` · `l` · `xl`, 기본 `m`), `pill`.
   - 상태: `disabled` · `loading` · `readonly` · `required`.
   - 장식: 글자 앞뒤 `start` · `end` 자리.
   - 폼: `label` · `hint` · `name` · `value` · `placeholder` · `with-clear`.
   - 띄우는 면: `open` · `placement` · `distance` · `without-arrow` · `light-dismiss`.
   - 방향: `orientation`(`horizontal` · `vertical`).
   - 이름 규칙: 없던 부분을 더하면 `with-`, 기본 부분을 빼면 `without-`를 붙인다.
   - 모든 컴포넌트가 모든 속성을 갖지는 않는다. 공용 이름을 쓰되 자기 성격에 맞는 것만 받는다.
   - 기본값도 Web Awesome을 따른다. 버튼의 기본은 `neutral` + `accent`다.
   - `full-width`는 없애고 CSS `width`로 맞춘다. `icon-only`는 없애고 아이콘만 넣으면 정사각으로 그린다.
2. **CSS에서는 정체를 클래스로, 설정을 data 속성으로 건다.** 예: `.rbui-button[data-appearance="outlined"]`. 사용자는 클래스를 직접 쓰지 않고 세 구현의 컴포넌트를 쓰므로, CSS 거는 방식은 안쪽 구현이다. data 속성은 한 축에 값이 하나라 두 값이 겹칠 수 없다. 축 전체를 선택할 수 있고(`[data-variant]`), 라이브러리가 붙이는 상태(`data-state` 등)와 문법이 같다.
3. **색 토큰을 Web Awesome 짜임으로 바꾼다.**
   - `ref`: 색상마다 명도 11단계 팔레트(`95` ~ `05`). 번호는 계속 실제 명도와 맞춘다.
   - 변형 색: `brand` · `neutral` · `success` · `warning` · `danger`를 팔레트의 색상에 연결한다.
   - `sys` 역할 토큰: 변형 색마다 면(`fill`) · 선(`border`) · 위 글자(`on`) × 조용(`quiet`) · 보통(`normal`) · 강함(`loud`) 9칸. 바탕면(`surface-raised` · `default` · `lowered` · `border`), 글자(`text-normal` · `quiet` · `link`), 가림막, 그림자, 초점, 눌림·호버에 섞는 색을 함께 둔다.
   - 컴포넌트 CSS는 색 이름 없는 9칸만 쓰고, `variant` 값이 그 9칸을 해당 색 묶음으로 바꿔 끼운다.
   - 라이트·다크는 지금처럼 `light-dark()` 한 줄로 두 값을 묶는다.
4. **색 밖의 토큰 묶음도 Web Awesome을 따른다.** 간격(`space-*`과 배율), 모서리·선 굵기(`border-radius-*` · `border-width-*`과 배율), 글자(`font-size-*` · `font-family-*`), 그림자(`shadow-*`), 움직임(`transition-*`), 초점 고리(`focus-ring-*`), 폼 컨트롤 묶음(`form-control-*`)을 `sys`에 두고 컴포넌트에 직접 적은 값을 이 토큰으로 바꾼다.
5. **우리 고유 칸 셋은 남긴다.** 전체 배율 `scale`은 묶음별 배율(`space-scale` 등)을 한꺼번에 움직이는 상위 칸으로 둔다. 테마 입체감 `depth`(ADR 0020)와 곡선 모양 `corner-shape`(ADR 0019)는 그대로 둔다.
6. 이 결정은 ADR 0014 전체와 ADR 0015 결정 1(공통 외형 이름)·3(크기 세 단계)을 대체한다. ADR 0019의 `ref` 색 이름 규칙 중 역할 이름(`neutral` · `primary` · `focus`) 부분도 대체한다. 번호를 실제 명도와 맞추는 규칙은 유지한다.

## 검토한 대안

- **CSS 축을 클래스로 건다(`rbui-filled rbui-brand rbui-size-s`)**: Web Awesome 네이티브 스타일과 같은 모양이고 짧다. 그러나 사용자가 클래스를 직접 쓰지 않아 짧다는 이점이 작다. 한 축에 두 값이 같이 붙는 것을 CSS가 막지 못한다. 사용자가 준 클래스와 섞이고, 축 전체를 고르려면 값을 모두 나열해야 해 기각.
- **지금 토큰 짜임에 성공·경고만 더한다**: 작업은 작다. 그러나 컴포넌트마다 색 바꿔 끼우기 코드가 남고, `variant` 다섯 색이 모든 컴포넌트에서 같은 방식으로 움직이지 않아 기각.
- **색만 Web Awesome으로 바꾸고 간격·글자·그림자·움직임은 직접 적는다**: 비어 있는 칸을 채우는 일이라 부딪히는 결정이 없다. 그런데 남겨 두면 같은 값이 여러 곳에 흩어진 문제가 이어져 기각.
- **다크 모드도 Web Awesome처럼 `.wa-dark` 클래스로 바꿔 끼운다**: `light-dark()` 한 줄 방식(ADR 0018)이 값 목록을 한 벌로 유지하므로, 따라갈 이유가 없어 기각.
