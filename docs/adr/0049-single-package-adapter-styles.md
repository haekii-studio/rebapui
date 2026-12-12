# 0049. 프레임워크 패키지 하나로 스타일과 테마까지 설치하고 불러온다

- 날짜: 2026-12-11
- 상태: 채택
- 관련 결정: [0022](0022-npm-package-names.md)(패키지 이름 체계) · [0041](0041-optional-theme-presets.md)(옵트인 테마 파일 분리)

## 배경

`@rebapui/web-components`는 번들 파일 하나에 스타일이 들어 있어 단독 설치로 바로 쓸 수 있었지만, `@rebapui/react`와 `@rebapui/angular`는 `@rebapui/styles`를 `peerDependencies`로만 두고 있었다.

이 때문에 리액트나 앵귤러 프로젝트에서는 `@rebapui/styles`를 반드시 따로 설치해야 했고, pnpm처럼 엄격한 의존성 격리를 쓰는 환경에서는 어댑터 패키지 하나만 설치한 뒤 CSS를 바로 불러올 수 없었다.

## 결정

1. **`@rebapui/styles`를 세 구현 패키지의 일반 `dependencies`로 옮긴다.** `@rebapui/react`, `@rebapui/angular`, `@rebapui/web-components` 중 하나만 설치해도 스타일 패키지가 함께 설치된다.
2. **각 구현 패키지가 기본 CSS와 옵트인 테마 진입점을 직접 내보낸다.** 세 패키지 모두 `./styles.css`와 `./themes/*.css` 서브패스를 제공하고, `sideEffects`에 `["*.css"]`를 명시해 번들러 트리셰이킹에서 CSS import가 지워지지 않게 한다.
3. **`@rebapui/styles` 단독 설치 경로는 그대로 둔다.** 공식 구현이 없는 환경이나 HTML·CSS만 쓰는 프로젝트는 계속 `@rebapui/styles`만 설치해 쓸 수 있다.

## 기각한 대안

- **`peerDependencies` 유지 + 문서 안내 강화**: 설치 명령이 항상 두 패키지로 길어지고, 처음 쓰는 사람이 스타일 패키지를 빠뜨리기 쉽다. 패키지 관리자(pnpm·npm)가 동일 버전의 `@rebapui/styles`를 자동으로 중복 제거하므로 일반 의존성으로 두어도 부담이 적어 기각.
- **어댑터 JS 안에서 CSS를 자동 import**: SSR·CSS 레이어 순서(Tailwind v4와 조합 시) 제어와 옵트인 테마 선택이 번들러마다 달라지고 예측하기 어려워진다. 명시적인 CSS import 한 줄을 유지하되 패키지 이름만 통일하는 편이 안전해 기각.

## 결과

- 리액트는 `@rebapui/react`, 앵귤러는 `@rebapui/angular`, 웹 컴포넌트는 `@rebapui/web-components` 하나만 설치하면 컴포넌트와 스타일·테마를 모두 쓸 수 있다.
- 옵트인 테마가 추가되면 세 구현 패키지의 `src/themes/` 재내보내기 파일도 함께 추가한다.
