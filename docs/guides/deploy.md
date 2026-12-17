# 배포

확인 사이트(`apps/site`)는 GitHub Pages(`https://ui.haekii.org`)로, 공개 패키지 3종(`@haekii-studio/ui`, `@haekii-studio/ui-react`, `@haekii-studio/ui-angular`)은 npm으로 배포합니다. 패키지 이름·스코프·통합 기준은 ADR 0022 · 0052 · 0053 · 0054를 봅니다.

## 사이트 배포 방식 (GitHub Pages)

별도 서버나 배포 스크립트 없이 `.github/workflows/deploy-pages.yml`이 빌드와 배포를 맡습니다.

- **자동 배포**: `main` 브랜치에 푸시하면 전체 워크스페이스를 빌드(`pnpm build`, Angular 견본 앱 포함)한 뒤 `apps/site/dist`를 GitHub Pages에 올립니다.
- **수동 실행**: GitHub 저장소의 Actions 탭에서 `Deploy Pages` 워크플로를 직접 실행(`workflow_dispatch`)할 수 있습니다.
- **푸시 원칙**: 원격 푸시(`git push`)는 사용자 요청 시에만 합니다.

### 커스텀 도메인 설정 (`ui.haekii.org`)

- `apps/site/public/CNAME` 파일에 `ui.haekii.org`를 두어 매 빌드 결과(`apps/site/dist/CNAME`)에 포함시킵니다.
- `apps/site/astro.config.mjs`의 `site`도 `"https://ui.haekii.org"`로 맞춥니다.
- 도메인 DNS(`haekii.org`)에는 아래 `CNAME` 레코드를 둡니다.

| 타입    | 이름 | 대상                      |
| ------- | ---- | ------------------------- |
| `CNAME` | `ui` | `haekii-studio.github.io` |

- GitHub 저장소 설정 → Pages에서 Source를 **GitHub Actions**로 두고, Custom domain에 `ui.haekii.org`와 **Enforce HTTPS**를 켭니다.

### 사이트 되돌리기

문제가 생기면 문제 커밋을 `git revert`해 `main`에 푸시하거나, GitHub Actions의 이전 성공 `Deploy Pages` 실행을 다시 배포합니다.

## npm 패키지 배포 (`@haekii-studio/ui`, `ui-react`, `ui-angular`)

공개 대상 패키지(`packages/*`)는 `.github/workflows/publish.yml`이 **npm Trusted Publishing(GitHub Actions OIDC)**과 Provenance를 사용해 장기 토큰 없이 배포합니다.

### 최초 1회 Trusted Publisher 연결

각 패키지의 npm 설정 페이지(**Settings → Publishing access → Trusted Publishers → GitHub Actions**)에 아래 값을 한 번만 등록해 둡니다.

| 항목                 | 값              |
| -------------------- | --------------- |
| Organization or user | `haekii-studio` |
| Repository           | `ui`            |
| Workflow filename    | `publish.yml`   |
| Environment name     | _(비워 둠)_     |

### 새 버전 배포 절차

1. 변경한 패키지의 `packages/*/package.json` `version`을 올리고 `pnpm check`를 통과시킨 뒤 `main`에 커밋·푸시합니다.
2. 버전 태그(`v0.1.1` 등)를 만들고 푸시하거나, Actions 탭에서 `Publish Packages` 워크플로를 실행합니다(`dry_run`으로 사전 점검 가능).
3. 워크플로가 `pnpm check`(브라우저 테스트 포함)를 통과한 뒤 `pnpm -r publish --access public --provenance --no-git-checks`로 버전이 올라간 패키지만 의존 순서대로 npm에 배포합니다. (이미 배포된 버전의 패키지는 자동으로 건너뜁니다.)
4. 필요하면 `gh release create v<버전>`으로 GitHub Release를 함께 남깁니다.
