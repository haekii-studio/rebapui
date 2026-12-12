# 밀도(기본/촘촘) 설정 제거

## 맥락

검증 앱 보기 설정에 밀도 토글이 있었고, `data-density="compact"`에 반응하는 `compact:` 변형이 표 레시피 한 곳(줄 높이 48px → 40px)에서만 쓰였다.

## 결정

밀도는 이 디자인 시스템의 관리 대상이 아니다. 보기 설정의 밀도 항목, `@custom-variant compact`, 표 레시피의 `compact:` 변형을 지운다. 표 줄은 48px 하나로 둔다. 버튼 레시피의 `compact` 크기 이름은 밀도 설정과 무관해 그대로 두고, `packages/ui-react/src/compact/` 어댑터 폴더를 유지할지는 따로 정한다.
