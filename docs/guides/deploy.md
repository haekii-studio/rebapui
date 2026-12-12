# 배포

확인 사이트(`apps/site`)는 GitHub Pages로 배포합니다. 사이트 주소는 <https://rbui.haekii.org>입니다. npm 패키지 배포와 스코프는 ADR 0022 · 0052를 봅니다.

## 사이트 배포 방식

별도 서버나 배포 스크립트 없이 `.github/workflows/deploy-pages.yml`이 빌드와 배포를 맡습니다.

- **자동 배포**: `main` 브랜치에 푸시하면 전체 워크스페이스를 빌드(`pnpm build`, Angular 견본 앱 포함)한 뒤 `apps/site/dist`를 GitHub Pages에 올립니다.
- **수동 실행**: GitHub 저장소의 Actions 탭에서 `Deploy Pages` 워크플로를 직접 실행(`workflow_dispatch`)할 수 있습니다.
- **푸시 원칙**: 원격 푸시(`git push`)는 사용자 요청 시에만 합니다.

## 커스텀 도메인 설정 (`rbui.haekii.org`)

- `apps/site/public/CNAME` 파일에 `rbui.haekii.org`를 두어 매 빌드 결과(`apps/site/dist/CNAME`)에 포함시킵니다.
- `apps/site/astro.config.mjs`의 `site`도 `"https://rbui.haekii.org"`로 맞춥니다.
- 도메인 DNS(`haekii.org`)에는 아래 `CNAME` 레코드를 둡니다.

| 타입    | 이름   | 대상                      |
| ------- | ------ | ------------------------- |
| `CNAME` | `rbui` | `haekii-studio.github.io` |

- GitHub 저장소 설정 → Pages에서 Source를 **GitHub Actions**로 두고, Custom domain에 `rbui.haekii.org`와 **Enforce HTTPS**를 켭니다.

## 되돌리기

문제가 생기면 문제 커밋을 `git revert`해 `main`에 푸시하거나, GitHub Actions의 이전 성공 `Deploy Pages` 실행을 다시 배포합니다.
