# 0053. 디자인 시스템을 `Haekii UI`(`@haekii-studio/ui-*`, `hkui` 접두사)로 리브랜딩하고 저장소·도메인·로고를 통일한다

- 날짜: 2026-12-17
- 상태: 채택
- 관련 결정: [0022](0022-npm-package-names.md)(npm 패키지 구조) · [0051](0051-github-haekii-studio-and-github-pages.md)(저장소·확인 사이트 도메인 부분을 이 결정으로 대체) · [0052](0052-npm-scope-rebap-ui.md)(npm 스코프 및 외부 식별자 유지 부분을 이 결정으로 대체)

## 배경

[0051](0051-github-haekii-studio-and-github-pages.md)과 [0052](0052-npm-scope-rebap-ui.md)에서는 기존 작업 이름 `rebapui`와 접두사 `rbui`, npm 스코프 `@rebap-ui/*`를 유지한 채 Haekii Studio 아래로 이전·배포했다. 그러나 스튜디오 브랜드([Haekii Studio](https://github.com/haekii-studio))와 디자인 시스템 이름·저장소·도메인·패키지 스코프·로고가 서로 달라, 처음 접하는 사용자가 스튜디오 공식 디자인 시스템으로 한눈에 인식하기 어렵고 향후 스튜디오 산하 다른 `@haekii-studio/*` 패키지와 체계를 맞추기도 애매했다.

첫 공개 배포 직후(v0.1.1)로 외부 사용자가 거의 없는 시점에 브랜드·저장소·도메인·패키지·코드 접두사·로고를 한 번에 통일하는 편이 장기 유지 비용을 가장 크게 줄인다.

## 결정

1. **표기명·저장소·확인 사이트 도메인을 `Haekii UI` 기준으로 통일한다.**
   - 표기명: **Haekii UI** (Haekii Studio의 프레임워크 중립 디자인 시스템)
   - GitHub 저장소: `haekii-studio/ui` (기존 `haekii-studio/rebapui`)
   - 확인 사이트 도메인: `https://ui.haekii.org` (기존 `https://rbui.haekii.org`)
   - 에이전트 스킬 디렉터리·이름: `skills/haekii-ui/` (`haekii-ui`)
2. **공개 npm 패키지 6종을 `@haekii-studio/ui-*` 스코프와 접두사로 전환한다.**
   - npm 조직 `haekii-studio`를 향후 스튜디오 공용 스코프로 함께 쓸 수 있도록 디자인 시스템 패키지에는 `ui-` 접두사를 붙인다.
   - `@haekii-studio/ui-styles`, `@haekii-studio/ui-core`, `@haekii-studio/ui-assets`, `@haekii-studio/ui-web-components`, `@haekii-studio/ui-react`, `@haekii-studio/ui-angular`
   - CDN 단일 번들 파일 이름은 `dist/hkui.css`, `dist/hkui.js`로 맞춘다.
3. **CSS·토큰·웹 컴포넌트·Angular 접두사를 `hkui`로 통일한다.**
   - CSS 클래스: `.hkui-*`, `.hkui-cloak`
   - CSS 토큰: `--hkui-thm-*`, `--hkui-pal-*`, `--hkui-sys-*`
   - 전역 HTML 속성: `data-hkui-theme`, `data-hkui-color-scheme`, `data-hkui-scale`, `data-hkui-pointer`
   - 웹 컴포넌트 태그·파일: `<hkui-*>`, `packages/web-components/src/*/hkui-*.ts`, 바탕 클래스 `HkuiElement`
   - Angular 디렉티브·서비스: `Hkui*` (`[hkuiButton]`, `HkuiToastService` 등)
   - 커스텀 이벤트·iframe 메시지: `hkui:*`
   - `@haekii-studio/*`의 다른 비-UI 제품과 CSS·커스텀 요소 충돌을 막기 위해 `hk` 대신 `hkui`를 쓴다.
4. **해키스튜디오 여우 로고를 디자인 시스템 브랜드 자산으로 사용한다.**
   - 원본 풀 로고(`apps/site/public/haekii-studio.webp`)는 스튜디오 크레딧 자산으로 유지하고, 여우 심볼을 컬러 SVG로 분리해 헤더·파비콘·PWA 아이콘·홈 워드마크(`apps/site/public/brand/haekii-ui-*`)에 사용한다.
   - 헤더와 파비콘의 여우 심볼은 `currentColor` 단색 마스크 대신 브랜드 고유 색상(레드·크림) 컬러 SVG 그대로 노출한다.

## 기각한 대안

- **코드 접두사 `rbui` 현행 유지**: 패키지(`@haekii-studio/ui-*`)·사이트(`ui.haekii.org`)와 실제 마크업(`.rbui-*`, `<rbui-*>`)의 이름이 영구적으로 어긋나고, 외부 사용자가 늘기 전인 지금이 마지막 정리 적기이므로 기각.
- **짧은 접두사 `hk` 사용**: 향후 Haekii Studio가 UI 외 다른 웹 패키지·앱을 `@haekii-studio/*`로 낼 때 CSS 변수·커스텀 요소 이름 공간이 겹칠 수 있어 `hkui`를 선택.
- **헤더 심볼을 `currentColor` 단색 마스크로 변환**: 여우 마스코트의 레드·크림 색 정체성이 사라지고, 라이트·다크 배경 모두에서 컬러 심볼의 시인성이 충분하므로 기각.

## 결과

- 저장소·도메인·npm 패키지·CSS/토큰·웹 컴포넌트·Angular 디렉티브·문서·스킬·로고가 모두 `Haekii UI` / `hkui` 체계로 일관된다.
- 외부 설정(DNS `ui.haekii.org` CNAME, GitHub 저장소 이름 변경 및 Pages 도메인 전환, npm `haekii-studio` 조직 및 OIDC Trusted Publishing 연결)은 이 결정에 맞춰 연계한다.
- 이미 커밋된 결정 기록(`0001~0052`)은 불변 원칙에 따라 고치지 않고 그대로 둔다.
