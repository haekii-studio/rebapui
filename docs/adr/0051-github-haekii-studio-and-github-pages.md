# 0051. 저장소·자동 운영을 GitHub `haekii-studio/rebapui`로, 확인 사이트를 GitHub Pages(`rbui.haekii.org`)로 옮긴다

- 날짜: 2026-12-12
- 상태: 채택
- 관련 결정: [0012](0012-astro-ssg-docs-and-previews.md)(정적 Astro 확인 사이트) · [0022](0022-npm-package-names.md)(`@rebapui` 패키지 이름 유지)

## 배경

지금까지 `rebapui`는 자체 호스팅 Gitea 저장소와 홈 서버의 nginx·Gitea Actions 실행기에 묶여 있었다. 개인 서버 운영 부담이 디자인 시스템 저장소 관리와 얽혀 있었고, 외부 기여자나 공개 배포 흐름에서도 표준 GitHub 생태계와 거리가 있었다.

새 GitHub 조직 `Haekii Studio`(`haekii-studio`)와 도메인 `haekii.org`를 마련하면서, 프로젝트 이름과 패키지 스코프(`@rebapui/*`, `.rbui-*`, `--rbui-*`, `<rbui-*>`)는 그대로 유지하되 저장소·자동 운영·사이트 호스팅을 전부 GitHub로 일원화하기로 했다.

## 결정

1. **저장소와 이슈 트래커를 GitHub 공개 저장소 `haekii-studio/rebapui`로 옮긴다.**
   - 기존 Gitea 히스토리는 저장소 바깥의 `git bundle` 파일로 백업한 뒤 새 `git init`으로 깨끗하게 시작한다.
   - 옛 참고용 사이트 `apps/docs`와 Gitea 전용 도구(`.gitea/`, `scripts/gitea.mjs`)를 제거하고, 이슈·PR 관리는 `gh` CLI 기준으로 통일한다.
   - 내부 워크스페이스 앱 이름은 `@haekii/app-site`, `@haekii/app-preview-angular`로 정리하고, 공개 패키지 이름(`@rebapui/*`)과 접두사(`rbui`)는 그대로 유지한다.
2. **자동 운영 워크플로 4종을 모두 GitHub Actions(`.github/workflows/`)로 옮긴다.**
   - `check.yml`, `weekly-audit.yml`, `weekly-maintenance.yml`, `monthly-standards.yml`을 `ubuntu-latest` 기본 실행기와 `GITHUB_TOKEN` + `gh` CLI 기준으로 전환한다.
   - Gemini CLI를 쓰는 두 워크플로는 `GEMINI_API_KEY` 비밀 값이 아직 없을 때 오류 대신 안내를 남기고 건너뛰도록 둔다.
3. **확인 사이트(`apps/site`) 배포를 홈 서버에서 GitHub Pages(`https://rbui.haekii.org`)로 바꾼다.**
   - 수동 서버 배포 스크립트(`scripts/deploy-site.mjs`)를 제거하고, `main` 푸시 시 자동 배포하는 `.github/workflows/deploy-pages.yml`을 둔다.
   - `apps/site/public/CNAME`(`rbui.haekii.org`)과 `astro.config.mjs`의 `site` 설정으로 커스텀 도메인 루트(`/`) 경로를 그대로 유지한다.

## 기각한 대안

- **프로젝트 이름·접두사(`@rebapui/*`, `.rbui-*`)까지 함께 변경**: 이미 32개 컴포넌트·3개 구현·50편의 ADR에 일관되게 자리 잡은 식별자를 전면 치환하는 비용 대비 실익이 적어 `rebapui` 이름을 유지한다.
- **GitHub Pages 기본 서브패스(`haekii-studio.github.io/rebapui/`) 사용**: 루트 기준 링크와 Angular 미리보기 iframe 경로에 모두 `/rebapui/` 접두 처리를 얹어야 한다. `rbui.haekii.org` 커스텀 도메인을 연결하면 루트 `/` 경로를 그대로 쓸 수 있어 기각.
- **홈 서버 배포와 Gitea 실행기 병행 유지**: 서버 관리 지점이 둘로 쪼개져 이전 취지에 어긋나므로 저장소 안의 홈 서버 배포·Gitea 구성은 완전히 제거한다.

## 결과

- 저장소·CI·자동 운영·문서 사이트 배포가 GitHub 한곳으로 통합되어 별도 서버나 실행기 관리가 필요 없어진다.
- 기존 결정 기록(`docs/adr/0001~0050`)은 설계 맥락 보존을 위해 그대로 유지한다.
