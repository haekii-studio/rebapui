# 컴포넌트 이름을 통용 UI 패턴 이름으로

## 맥락

컴포넌트 이름이 React 쪽 기반 라이브러리의 이름(dialog, menu, toggle-group 등)을 따르고 있었다. 같은 레시피를 Angular 어댑터도 쓰고, 나중에 이 저장소의 검증 결과로 UI/UX 지식을 다시 쓸 계획이라 특정 라이브러리에 묶이지 않는 이름이 필요하다.

## 결정

대응 이름이 분명한 11종을 널리 통용되는 패턴 이름으로 바꾼다: dialog→modal-dialog, menu→dropdown-menu, toggle-group→segmented-control, toggle→toggle-button, command→command-palette, preview-card→hover-card, progress→progress-bar, input→text-field, collapsible→collapsible-panel, alert→alert-banner, otp-field→otp-input. 레시피 파일, 어댑터 파일, 검증 앱 slug는 같은 이름을 쓴다.

대응 이름이 분명하지 않은 10종(sheet, table, navigation-menu, menubar, autocomplete, field, input-group, separator, scroll-area, responsive-overlay)은 이름을 보류한다. 패키지 범위 `@goraebap/*`는 유지한다. ui-angular는 레시피 import만 맞추고, Angular 쪽 파일명·클래스명은 Angular 단계에서 바꾼다.

## 검토한 대안

- **라이브러리 이름 유지**: 바꾸는 비용은 없지만 Angular 어댑터와 문서가 React 라이브러리 용어를 따라야 해서 기각.
- **21종을 한 번에 변경**: 대응 이름이 불분명한 항목까지 억지로 정하면 다시 바꿀 가능성이 커서 기각.
