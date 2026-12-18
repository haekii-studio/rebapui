# Den Git 브랜치 · PR · CI · RC 릴리스 가이드

`lean-sdlc` 스킬의 Git 브랜치 · PR · RC 릴리스 전략 공통 기준을 `haekii-studio/den` 모노레포(`web/`, `server/`, `deploy/`)에 적용하는 저장소 규칙입니다.

## 1. 브랜치 · PR 전략 (GitHub Flow)

별도 장기 `develop` 브랜치를 두지 않고 **`main` 단일 중심**으로 운영합니다.

- **`main` 불변 조건**: 언제든 `server`와 `web`의 `pnpm check`가 통과하고 `deploy/docker-compose.yml`로 빌드·기동할 수 있는 상태를 유지합니다.
- **토픽 브랜치 분기**: 모든 변경은 최신 `main`에서 짧은 브랜치를 생성해 작업합니다.
  - 기능: `feat/<이슈번호>-<슬러그>` (예: `feat/1-feed-home`)
  - 결함 수정: `fix/<이슈번호>-<슬러그>`
  - 문서: `docs/<슬러그>`
  - 정비 · CI · 의존성: `chore/<슬러그>`
- **PR 머지 방식**: `.github/workflows/check.yml` CI 통과 후 **Squash and Merge**를 기본으로 합치고(PR 1건 = `main` 커밋 1건), 머지된 토픽 브랜치는 삭제합니다.
- **이슈 연결**: PR 본문에 `Closes #<번호>`를 적어 머지와 동시에 이슈를 닫습니다. 사용자 후속 확인이 남아 있으면 `Refs #<번호>`를 사용합니다.
- **예외 핫픽스**: 평소에는 릴리스 브랜치를 두지 않으며, `main`에 다음 마이너용 파괴적 변경이 이미 들어간 상태에서 직전 배포 버전의 긴급 수정이 필요할 때만 해당 태그에서 `release/vX.Y`를 임시 생성합니다.

## 2. CI 자동 검증 (`.github/workflows/check.yml`)

`main`으로 향하는 모든 PR과 `main` 푸시에서 아래 두 독립 잡이 자동 실행됩니다.

| 잡 | 작업 경로 | 실행 명령 | 검증 범위 |
| --- | --- | --- | --- |
| `server-check` | `server/` | `pnpm check` | `tsc --noEmit`, ESLint, Vitest(도메인 정책 · MCP 가드 · 아키텍처 경계 AST 검사), `tsc -p tsconfig.build.json` |
| `web-check` | `web/` | `pnpm check` | `tsc --noEmit`, ESLint, Vite 프로덕션 · PWA 빌드 |

## 3. SemVer 태그 · RC 릴리스 전략

별도 릴리스 브랜치 대신 **`main` 커밋에 `v` 접두사 SemVer 태그**를 붙여 배포합니다.

| 단계 | 태그 예시 | GitHub Release | 컨테이너 태그 (`den-app`) | 용도 |
| --- | --- | --- | --- | --- |
| **출시 후보 (RC)** | `v0.2.0-rc.1`, `v0.2.0-rc.2` | Pre-release | `:0.2.0-rc.1`, `:rc` (**`:latest` 미갱신**) | 셀프호스팅 실전 검증. 결함 발견 시 `main`에 `fix/` PR 머지 후 `rc.(N+1)` 태그 발행 |
| **정식 릴리스** | `v0.2.0`, `v0.2.1` | Latest Release | `:0.2.0`, `:0.2`, **`:latest`** | 검증 완료 후 정식 배포 및 PR 기록 기반 릴리스 노트 발행 |

### 릴리스 보호 규칙

1. **`:latest` 채널 보호**: `-rc.N` 태그는 절대 컨테이너 `:latest` 태그를 덮어쓰지 않습니다.
2. **RC 간 DB 마이그레이션 불변**: 한 번이라도 `-rc.1` 태그로 배포된 `server/drizzle/NNNN_*.sql` 파일은 수정하지 않고 새 순번 SQL 파일을 추가합니다(`server/src/shared/persistence/migrate.ts`의 SHA-256 체크섬 검증 보호).
3. **오픈소스 청결성 검수**: 릴리스 및 공개 전환 전 사내 기밀, 실제 키·토큰·비밀번호, 개인 실명, 로컬 절대 경로가 코드·문서·시드에 포함되지 않았는지 확인합니다.
4. **승인 원칙**: 릴리스 태그 푸시와 외부 레지스트리 배포는 사용자 승인 하에 실행합니다.
