# 사이트 아이콘은 Solar 선 스타일 한 벌을 쓴다

## 맥락

확인 사이트와 Angular 견본 앱은 처음부터 lucide 아이콘을 썼지만, 어느 결정기록에서도 아이콘 묶음을 고른 적이 없었다. 사이트에서 쓰는 아이콘은 24가지이고, 모두 iconify 데이터(`@iconify-json/*`)를 빌드 때 SVG로 펼쳐 넣는다.

## 결정

1. 사이트와 견본 무대의 아이콘은 Solar(480 Design)의 선 스타일(`-linear`) 한 벌을 쓴다. 데이터는 `@iconify-json/solar`에서 가져온다.
2. 코드에는 스타일 꼬리를 뺀 기본 이름(`magnifier`, `close`)을 적고, 그리는 곳(`shared/ui/icon.astro`, `shared/lib/icon-svg.ts`, Angular 견본 앱의 `icon()`)에서 `-linear`를 붙인다. 스타일을 바꿀 때 그리는 곳만 고친다.
3. Solar는 CC BY 4.0이라 출처를 밝힌다. 소개 문서의 "함께 쓰는 자료"에 이름·만든 곳·라이선스를 적는다.
4. 구현 로고는 지금처럼 Simple Icons(CC0)를 쓴다. Solar에는 브랜드 로고가 없다.
5. 디자인 시스템 패키지(`@rebapui/*`)는 아이콘을 싣지 않는다. 쓰는 쪽이 아이콘을 고른다.

## 검토한 대안

- **lucide 유지**: 바꿀 것이 없고 라이선스(ISC)에 출처 표시 의무가 없다. 그러나 만든 사람이 원하는 모양이 Solar여서 기각.
