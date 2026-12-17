# 0054. 공개 npm 패키지를 사용 갈래에 맞춰 3개(`@haekii-studio/ui`, `ui-react`, `ui-angular`)로 통합한다

- 날짜: 2026-12-17
- 상태: 채택
- 관련 결정: [0022](0022-npm-package-names.md)(npm 패키지 분할 부분을 이 결정으로 대체) · [0042](0042-assets-package.md)(그림 자산 별도 패키지 분리 부분을 이 결정으로 대체, 서브패스 구조와 자산 명세는 유지) · [0043](0043-unified-zag-and-core-package.md)(코어 별도 패키지 분리 부분을 이 결정으로 대체, Zag.js 통합 원칙은 유지) · [0049](0049-single-package-adapter-styles.md)(프레임워크 어댑터 단일 설치 원칙 확장) · [0053](0053-rebrand-haekii-ui.md)(6종 패키지 목록을 3종으로 축소)

## 배경

[0022](0022-npm-package-names.md)·[0042](0042-assets-package.md)·[0043](0043-unified-zag-and-core-package.md)에서는 외부 사용자가 필요하지 않은 에셋·코어를 내려받지 않도록 공개 패키지를 6개(`@haekii-studio/ui-styles`, `ui-core`, `ui-assets`, `ui-web-components`, `ui-react`, `ui-angular`)로 나눠 두었다.

그러나 실제 사용 흐름과 운영 관점에서 보면 과도한 분리 비용이 생긴다.

- 실제 사용 갈래는 **CDN / 웹 컴포넌트**, **React**, **Angular** 세 가지뿐인데 npm 최초 배포·Trusted Publishing 설정·버전 관리·문서 설치 안내를 6곳으로 나눠 유지해야 한다.
- 팀·스튜디오 실사용에서는 아이콘·빈 상태 일러스트·아바타 에셋을 기본으로 함께 쓰며, [0049](0049-single-package-adapter-styles.md) 이후 React·Angular도 이미 스타일과 코어를 자동 의존으로 끌어오고 있다.
- 웹 컴포넌트 CDN 번들(`dist/hkui.js`)은 빌드 시 `lit`과 `@zag-js/vanilla`를 내장하므로, 스타일·코어·에셋·웹 컴포넌트를 하나로 합쳐도 React·Angular 앱에 불필요한 런타임 의존성이 늘어나지 않는다.

`@haekii-studio/ui-*` 스코프로 npm 첫 배포를 하기 직전인 지금이 패키지 경계를 실사용 중심으로 단순화하기에 가장 좋은 시점이다.

## 결정

1. **공개 npm 패키지를 3개로 통합하고 첫 배포 버전을 `0.1.0`으로 맞춘다.**

   | 패키지                      | 폴더               | 역할                                                                         |
   | --------------------------- | ------------------ | ---------------------------------------------------------------------------- |
   | `@haekii-studio/ui`         | `packages/ui`      | 공통 기반 + CDN·웹 컴포넌트(`styles` + `core` + `assets` + `web-components`) |
   | `@haekii-studio/ui-react`   | `packages/react`   | React 19 어댑터 (`@haekii-studio/ui` 의존, 스타일·테마 재내보내기)           |
   | `@haekii-studio/ui-angular` | `packages/angular` | Angular 22 어댑터 (`@haekii-studio/ui` 의존, 스타일·테마 재내보내기)         |

2. **`@haekii-studio/ui`는 역할별 서브패스로 내보내 트리셰이킹과 CDN 효율을 유지한다.**
   - CDN / 웹 컴포넌트: `.`(기본/번들), `./hkui.js`, `./api.json`, `./llms.txt`, `./custom-elements.json` (`jsdelivr`/`unpkg`: `dist/hkui.js`)
   - 스타일·테마·계약: `./styles.css`(`dist/hkui.css`), `./themes/*.css`, `./contract` (`style`: `dist/hkui.css`)
   - 코어(Zag.js 상태 기계·도우미): `./core/combobox`, `./core/dropdown-menu`, `./core/tooltip`, `./core/tabs`, `./core/toast`, `./core/popover`, `./core/date`, `./core/initials`, `./core/sheet-gestures`, `./core/icon-only`, `./core/icons`
   - 에셋(아이콘·아바타·빈 상태): `./assets/icons`, `./assets/avatars`, `./assets/empty-state`, `./assets/empty-state/*`
   - `sideEffects`를 `["./src/wc/**/*.ts", "./dist/hkui.js", "**/*.css"]`로 제한해 `core/*`와 `assets/*`는 번들러에서 그대로 트리셰이킹되게 유지한다.
3. **CDN 주소가 단일 패키지로 통일된다.**
   - 웹 컴포넌트 올인원: `https://cdn.jsdelivr.net/npm/@haekii-studio/ui@<ver>/dist/hkui.js`
   - CSS 단독 / 깜빡임 방지: `https://cdn.jsdelivr.net/npm/@haekii-studio/ui@<ver>/dist/hkui.css`
   - jsDelivr는 파일 단위로 내려주므로 에셋 파일이 패키지에 함께 있어도 CDN 전송량은 늘어나지 않는다.
4. **React와 Angular는 별도 패키지로 유지한다.**
   - `@haekii-studio/ui-react`와 `@haekii-studio/ui-angular`는 `@haekii-studio/ui` 하나에만 의존하며, 각 프레임워크의 `peerDependencies`와 빌드 포맷(`tsc` / `ng-packagr` APF)을 독립적으로 유지한다.

## 기각한 대안

- **현행 6개 패키지 유지**: npm 패키지·Trusted Publisher·문서·워크스페이스 관리 포인트가 2배로 남고, React·Angular에서 에셋을 쓰려면 별도 패키지를 또 설치해야 해 기각.
- **단일 패키지(`@haekii-studio/ui` 1개)로 React·Angular까지 전부 통합**: Angular의 `ng-packagr`가 자체 `package.json`과 Ivy 번들을 생성해야 하고, React 19와 Angular 22의 `peerDependencies`·`@zag-js/react`·`@zag-js/vanilla`가 한 패키지에 섞여 빌드·의존성 충돌 관리 비용이 오히려 커지므로 기각.

## 결과

- npm 배포·Trusted Publisher 관리 대상이 6개에서 3개로 줄어든다.
- React·Angular 프로젝트의 `node_modules` 디스크에는 `hkui.js`(약 0.8 MB)와 빈 상태 WebP(약 1.1 MB)가 함께 설치되지만, 서브패스 내보내기와 `sideEffects` 제한 덕분에 프로덕션 번들 크기는 기존과 동일하다.
- `packages/styles`, `packages/core`, `packages/assets`, `packages/web-components`는 `packages/ui` 아래 `src/styles`, `src/core`, `src/assets`, `src/wc`, `assets/`로 통합된다.
