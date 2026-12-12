# 이슈 트래커: GitHub

이 저장소의 이슈와 PR은 GitHub([haekii-studio/rebapui](https://github.com/haekii-studio/rebapui))에서 관리합니다. 모든 이슈·PR 작업은 `gh` CLI로 수행합니다.

로컬에서는 `gh auth login`으로 인증된 계정을 사용하고, GitHub Actions에서는 기본 제공되는 `GITHUB_TOKEN`을 사용합니다. 토큰 값은 출력하거나 저장소 파일·문서·커밋에 남기지 않습니다. 이 저장소는 공개 저장소입니다.

## 사용법

- **이슈 만들기**: `gh issue create --title "..." --body "..." --label "..."` (긴 본문은 `--body-file <경로>`)
- **이슈 읽기**: `gh issue view <번호>` (`--json number,title,body,labels,state` 지원)
- **이슈 목록**: `gh issue list --state open --label "..."` (`--state closed|all`)
- **댓글 달기**: `gh issue comment <번호> --body "..."`
- **라벨 붙이기 · 닫기**: `gh issue edit <번호> --add-label "..."` / `gh issue close <번호> --comment "..."`
- **PR 목록 · 생성**: `gh pr list` / `gh pr create --title "..." --head <브랜치> --base main --draft`

## PR을 요청 창구로 보기

**PR을 요청 창구로 봄: no.**
