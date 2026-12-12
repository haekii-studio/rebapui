# 0052. npm 공개 패키지 스코프를 `@rebap-ui/*`로 전환하고 6개 패키지 배포 구성을 통일한다

- 날짜: 2026-12-12
- 상태: 채택
- 관련 결정: [0022](0022-npm-package-names.md)(npm 스코프를 `@rebap-ui`로 대체) · [0049](0049-single-package-adapter-styles.md)(프레임워크 패키지 단독 설치) · [0051](0051-github-haekii-studio-and-github-pages.md)(Haekii Studio GitHub 이전 및 확인 사이트 기준)

## 배경

[0022](0022-npm-package-names.md)에서는 npm 조직 `rebapui` 아래 `@rebapui/*` 스코프로 패키지를 배포하기로 정했으나, 첫 공개 배포를 앞두고 [Haekii Studio](https://github.com/haekii-studio)의 공개 패키지 조직 이름을 `rebap-ui`로 새로 구성했다. 아울러 웹 컴포넌트·스타일·코어·에셋과 함께 React·Angular 어댑터도 첫 공개 배포에 함께 포함하기로 정했다.

첫 공개 배포 전에 패키지 스코프를 `@rebap-ui/*`로 통일하고, 모든 공개 패키지의 빌드 산출물과 `package.json` 메타데이터(`author`·`homepage`·`repository`·`bugs`), 패키지별 `README.md`를 일관되게 갖춰 두어야 배포 직후부터 문서·CDN·npm 패키지 페이지가 어긋나지 않는다.

## 결정

1. **공개 npm 패키지 스코프를 `@rebapui/*`에서 `@rebap-ui/*`로 전환한다.**
   - npm 조직 `rebap-ui` 아래에 `@rebap-ui/styles`, `@rebap-ui/core`, `@rebap-ui/assets`, `@rebap-ui/web-components`, `@rebap-ui/react`, `@rebap-ui/angular` 여섯 패키지를 공개 배포한다.
   - 워크스페이스 의존성, 소스·테스트 `import`, 확인 사이트 문서와 CDN 주소, CI 필터를 모두 `@rebap-ui/*`로 맞춘다.
2. **프로젝트 이름과 외부 식별자는 그대로 유지한다.**
   - 프로젝트 이름(`rebapui`), GitHub 저장소(`haekii-studio/rebapui`), 확인 사이트 주소(`https://rbui.haekii.org`), CSS·토큰·웹 컴포넌트 접두사(`.rbui-*`, `--rbui-*`, `<rbui-*>`)는 바꾸지 않는다.
3. **여섯 공개 패키지의 빌드·메타데이터 구성을 통일한다.**
   - 공통 메타데이터: `author`("Haekii Studio"), `homepage`("https://rbui.haekii.org"), `repository`(`git+https://github.com/haekii-studio/rebapui.git` + `directory: "packages/<폴더>"`), `bugs`("https://github.com/haekii-studio/rebapui/issues").
   - `@rebap-ui/react`는 `tsc -p tsconfig.build.json`으로 ESM `.js`·`.d.ts`를 생성해 `publishConfig.exports`로 내보내고, `@rebap-ui/angular`는 `@angular/build:library`(`compilationMode: "partial"`)로 Angular Package Format(APF)을 빌드해 `publishConfig.directory`로 배포한다.
   - 각 패키지 폴더에 `README.md`와 MIT `LICENSE`를 함께 둔다.

## 기각한 대안

- **기존 `@rebapui/*` 스코프 유지**: 새로 구성한 npm 조직 `rebap-ui`와 이름이 어긋나 기각.
- **프로젝트 이름·저장소·CSS 접두사까지 `rebap-ui`로 전면 개명**: 저장소 주소, 사이트, 기존 결정 기록, 모든 CSS·토큰·커스텀 요소 식별자를 불필요하게 깨뜨리므로 npm 스코프만 전환한다.
- **`@rebap-ui/react`·`@rebap-ui/angular`를 `private`로 남긴 채 부분 배포**: 확인 사이트 설치 안내가 세 구현을 동등하게 안내하고 있어, 첫 공개 배포부터 세 구현을 함께 제공한다.

## 결과

- 첫 npm 공개 배포부터 여섯 패키지 모두 `@rebap-ui/*` 스코프와 Haekii Studio 메타데이터·README를 갖춘 상태로 제공된다.
- [0022](0022-npm-package-names.md)의 패키지 분리 구조와 폴더 명명 원칙은 유지하되, npm 스코프 부분은 이 결정으로 대체된다.
- 이미 커밋된 결정 기록(`0001~0051`)은 불변 원칙에 따라 고치지 않고 그대로 둔다.
