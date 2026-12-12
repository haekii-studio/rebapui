# npm 패키지 이름: @rebapui 범위 아래 styles와 web-components

## 맥락

웹 컴포넌트를 CDN으로 쓰게 하려면 jsDelivr·unpkg가 읽는 npm에 배포해야 한다. 저장소는 Gitea에 있어 공개 CDN이 직접 가져가지 못한다. 저장소 안에서만 쓰던 `@goraebap/design-system`·`@goraebap/elements`라는 이름은 한 번 배포하면 바꾸기 어렵다. 또 React(Base UI)·Angular(CDK·Angular Aria) 어댑터가 뒤따를 때 세 패키지가 공통으로 기대는 것은 CSS뿐이라(ADR 0021), CSS는 웹 컴포넌트와 따로 받을 수 있어야 한다.

## 결정

npm 조직 `rebapui` 아래에 갈래별 패키지를 둔다.

| 패키지                    | 폴더                      | 내용                                                      |
| ------------------------- | ------------------------- | --------------------------------------------------------- |
| `@rebapui/styles`         | `packages/styles`         | 일반 CSS. 배포본은 `dist/rbui.css` 한 파일                |
| `@rebapui/web-components` | `packages/web-components` | `<rbui-*>` 웹 컴포넌트. 첫 배포는 CDN 단일 번들 `rbui.js` |
| `@rebapui/react` (이후)   | —                         | React 어댑터                                              |
| `@rebapui/angular` (이후) | —                         | Angular 어댑터                                            |

폴더 이름은 패키지 이름과 맞춘다. 이 결정 전의 결정기록에 나오는 `packages/design-system`·`packages/elements`는 각각 `packages/styles`·`packages/web-components`를 가리킨다. 웹 컴포넌트의 번들러용 진입점(Lit·Zag를 바깥 의존성으로 두는 형태)은 쓰는 사람이 생길 때 같은 패키지에 입구로 더한다.

## 검토한 대안

- **GitHub 미러로 jsDelivr에 연결**: 저장소 전체를 공개하고 빌드 결과를 커밋해야 해서 기각.
- **CSS를 웹 컴포넌트 패키지 안에만 넣기**: React·Angular 사용자가 CSS를 받으려고 Lit와 Zag까지 설치하게 되어 기각.
- **`@rebapui/design-system`**: 디자인 시스템은 rebapui 전체를 가리키는데 CSS 갈래 하나에 그 이름을 붙이면 전체와 부분이 같은 이름이 되어 기각.
- **`@rebapui/css`**: 뜻은 맞지만 `web-components`와 나란히 두면 하나는 파일 형식, 하나는 기술을 이름으로 삼아 기준이 섞여 기각.
- **`@rebapui/elements`**: HTML 요소와 웹 컴포넌트 중 무엇인지 이름만으로 알기 어려워 기각.
- **웹 컴포넌트 CDN판과 번들러판을 별도 패키지로**: 소스와 버전이 둘로 갈라져 기각하고, 한 패키지 안의 입구로 나눈다.
