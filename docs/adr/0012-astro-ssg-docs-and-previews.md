# Astro SSG 문서·검증 사이트와 3종 프리뷰 · 독립 프로토타이핑 번들

## 맥락

ADR 0011에서 디자인 시스템을 일반 CSS(`.rbui-*`, `--rbui-*`)로 전환하면서, 프레임워크 없이 순수 HTML/CSS/JS로 쓰는 경로와 React·Angular 어댑터가 같은 CSS를 공유하게 되었다. 기존 `apps/react`는 React SPA 검증 앱이어서 검색 노출·정적 호스팅에 불리하고, 순수 HTML 환경에서 Tailwind 없이 스타일이 유지되는지 검증하거나 향후 독립 Angular 프리뷰를 한 문서 페이지에서 나란히 보기 어려웠다.

## 결정

1. **SSG 문서·검증 호스트로 Astro(`apps/docs`)를 도입하고 기존 `apps/react`를 대체한다.**
   - Astro는 정적 사이트 생성(SSG) 호스트 역할에 집중한다. ADR 0011에서 기각한 "Astro 아일랜드로 Angular를 직접 혼합하는 방식"은 쓰지 않는다.
   - `apps/docs`는 FSD v2.1 구조를 따르되 Astro 공식 패턴(`src/pages/`는 라우트 진입점 `.astro`만 두고 실제 화면 슬라이스는 `src/views/`로 분리, `.astro` → `.tsx` 단방향 경계, `<head>` 인라인 설정 선적용)을 적용한다. 상세 규칙은 `docs/guides/astro-fsd.md`에 둔다.
   - 랜딩 페이지(`/`)는 순수 CSS 층 → 프레임워크 어댑터 → 앱 외관으로 쌓이는 구조를 한 섹션으로 보여 주고, 문서 페이지는 상단 헤더·사이드바·본문 틀로 구성한다. 조작 요소는 디자인 시스템에 컴포넌트가 추가될 때마다 `.rbui-*` / `@goraebap/ui-react`로 점진 교체한다.

2. **컴포넌트 상세 페이지에 3종 프리뷰(Pure HTML · React · Angular)를 단일 가이드 아래 배치한다.**
   - 컴포넌트마다 `guide.ts`는 1벌만 관리하고 빌드 시점에 정적 HTML로 렌더링한다.
   - **Pure HTML**: `demo.html` 1파일을 `<iframe srcdoc>` 실행(호스트 Tailwind와 완전 격리)과 코드 보기에 함께 쓴다.
   - **React**: `demo.tsx`를 Astro 내 React 아일랜드로 직접 렌더링한다.
   - **Angular**: ADR 0003 원칙을 유지해 향후 공식 Angular 빌드의 독립 프리뷰 앱을 `<iframe>`으로 연결한다. Pure HTML과 Angular 프레임 모두 동일한 `postMessage` 규약(`rbui:ready`, `rbui:resize`, `rbui:prefs`)으로 테마·색 모드·재질·모서리·입력 방식을 동기화한다.

3. **`packages/design-system`에서 프레임워크 없는 프로토타이핑용 산출물을 빌드한다.**
   - 단일 표준 CSS(`dist/rbui.css`), 선택용 리셋(`dist/rbui-reset.css`), 이벤트 위임 기반 경량 JS(`dist/rbui.js`), 에이전트용 마크업 치트시트(`dist/llms.txt`)를 빌드한다.
   - `apps/docs` 빌드 시 같은 산출물을 정적 루트(`/rbui.css`, `/rbui-reset.css`, `/rbui.js`, `/llms.txt`)로 제공하며, Pure HTML `<iframe srcdoc>`도 이를 직접 불러와 독립 번들의 실시간 검증을 겸한다.

이 결정은 ADR 0011의 Astro 기각 범위(아일랜드 혼합)를 유지하면서 SSG 호스트 역할을 분리해 구체화하며, 기존 `apps/react`는 `apps/docs`로 전환한다.

## 검토한 대안

- **기존 `apps/react`(Vite SPA) 유지**: 정적 문서 생성과 빌드 타임 코드 하이라이팅, 랜딩 페이지 SEO에 불리하고 Pure HTML·Angular 프리뷰 통합 구조가 번거로워 기각.
- **Astro 아일랜드로 React와 Angular를 직접 동시 마운트**: Angular 공식 빌드 체인과 어긋나고 유지 비용이 크며 ADR 0003과 충돌해 기각(ADR 0011 기각 사유 유지).
- **`apps/react`와 `apps/docs` 병행 유지**: `guide.ts`·`REVIEW`·시연 파일이 이중으로 관리되어 드리프트가 생기므로 기각.
- **Pure HTML 프리뷰를 호스트 DOM에 직접 삽입**: 호스트의 Tailwind 유틸리티와 레이어가 섞여 "Tailwind 없는 순수 HTML 환경" 검증 목적을 잃으므로 기각.
