# Assets 갈래와 범용 아이콘 묶음을 제거하고 사이트는 Solar 아이콘을 쓴다

- 대체: [0050-soft-squircle-icons-and-assets-section.md](0050-soft-squircle-icons-and-assets-section.md) (범용 아이콘 80종·어댑터 아이콘 컴포넌트·Assets 사이트 갈래)
- 복원: [0029-site-icons-solar.md](0029-site-icons-solar.md) (확인 사이트와 Angular 견본 앱의 Solar 선 스타일 아이콘)
- 유지: [0042-assets-package.md](0042-assets-package.md) · [0054-consolidate-three-packages.md](0054-consolidate-three-packages.md) (`@haekii-studio/ui/assets/avatars`, `@haekii-studio/ui/assets/empty-state`, `@haekii-studio/ui/core/icons`)

## 맥락

[0050](0050-soft-squircle-icons-and-assets-section.md)에서 자체 Soft Squircle 아이콘 80종(`@haekii-studio/ui/assets/icons`, `@haekii-studio/ui-react/icons`, `@haekii-studio/ui-angular/icons`)과 확인 사이트 상단의 `Assets` 갈래(`/assets/*`)를 도입했다.

실제 제품과 에이전트 작업 흐름에 맞춰 다시 점검해 보니 다음 문제가 분명했다.

1. **범용 아이콘 세트는 유지 비용 대비 효용이 낮다.** 실제 앱에는 80종을 훌쩍 넘는 도메인 아이콘이 필요해 결국 Lucide·Solar·Phosphor·Tabler 같은 검증된 외부 아이콘 라이브러리를 함께 쓰게 된다. 자체 아이콘 묶음을 계속 늘리고 검수하는 일은 디자인 시스템 본업(토큰·컴포넌트·패턴)에서 힘을 분산시킨다.
2. **자산 문서가 컴포넌트와 떨어져 있다.** 범용 아이콘을 빼면 남는 내장 그림 자산은 아바타 프리셋(`@haekii-studio/ui/assets/avatars`)과 빈 상태 일러스트(`@haekii-studio/ui/assets/empty-state`) 두 가지뿐이다. 둘 다 각 컴포넌트 전용 자산이므로 별도 상단 갈래(`Assets`)로 떼어 두기보다 아바타·빈 상태 컴포넌트 문서 안에서 바로 탐색·복사하는 편이 자연스럽다.
3. **컴포넌트 자체 최소 아이콘은 여전히 필요하다.** 날짜 선택기의 달력, 콜아웃의 상태, 토스트의 닫기, 셀렉트·콤보박스의 화살표처럼 컴포넌트가 기본으로 그려야 하는 10개 자리는 외부 아이콘 설치 없이 즉시 동작해야 한다.

## 결정

1. **범용 아이콘 묶음 제거**: 다음 서브패스와 구현·테스트를 패키지에서 제거한다.
   - `@haekii-studio/ui/assets/icons` (`packages/ui/src/assets/icons.ts`)
   - `@haekii-studio/ui-react/icons` (`packages/react/src/icons/`)
   - `@haekii-studio/ui-angular/icons` (`packages/angular/icons/`)
2. **컴포넌트 자체 최소 아이콘 유지**: `@haekii-studio/ui/core/icons`(`ICON_SLOTS` 10종, `configureIcons()`, `resetIcons()`)는 그대로 유지한다. 앱은 별도 아이콘을 설치하지 않아도 모든 컴포넌트가 기본 동작하고, 원하면 앱 진입점에서 `configureIcons()`로 사용 중인 외부 아이콘 라이브러리의 SVG로 일괄 교체한다.
3. **확인 사이트와 Angular 견본 앱은 Solar 아이콘 사용**: [0029](0029-site-icons-solar.md) 기준으로 돌아가 `@iconify-json/solar`의 선 스타일(`-linear`)을 빌드 때 SVG로 펼쳐 넣는다. Solar는 CC BY 4.0 라이선스이므로 소개 문서(`/guide/introduction/`)의 "함께 쓰는 자료"에 출처를 밝힌다. 구현 로고는 기존처럼 `@iconify-json/simple-icons`(CC0)를 쓴다.
4. **확인 사이트 `Assets` 갈래 제거 및 컴포넌트 문서 통합**:
   - 상단 헤더와 라우트에서 `Assets`(`/assets/*`)와 구 리다이렉트(`/guide/assets/`)를 제거한다. 상단 갈래는 `Docs · Components · Patterns · Customize` 네 갈래로 정리한다.
   - 아바타 프리셋(`@haekii-studio/ui/assets/avatars`)의 시드 미리보기·클릭 복사 기능은 `/components/avatar/`에, 빈 상태 일러스트(`@haekii-studio/ui/assets/empty-state`)의 드로잉 재착색 체험·필터·import 복사 기능은 `/components/empty-state/`에 통합한다.
5. **에이전트 스킬의 아이콘 안내 전환**: `skills/haekii-ui`에서 자체 아이콘 묶음 강제를 제거하고, 앱 환경에 맞는 인기 외부 아이콘 라이브러리(Lucide, Solar/Iconify, Phosphor, Tabler) 선택 기준과 `configureIcons()` 연동 방식을 안내한다.

## 검토한 대안

- **자체 아이콘 80종을 유지하되 사이트 메뉴만 숨기기**: 패키지에 죽은 코드와 유지보수 부담이 남고, React/Angular 서브패스 표면도 불필요하게 커진다. 기각.
- **컴포넌트 자체 내장 10종까지 모두 제거하고 외부 아이콘 주입 필수화**: 설치 직후 날짜 선택기·콜아웃·토스트가 깨지거나 빈 칸으로 보여 "패키지 하나로 바로 시작" 원칙을 해친다. 기각.
- **아바타 프리셋·빈 상태 일러스트까지 모두 제거**: 두 자산은 Haekii UI 컴포넌트의 완성도와 테마 궁합(`drawing`·`modern-3d`·`pixel-8bit`, 결정적 시드 아바타)을 직접 올려 주며, 서브패스 트리셰이킹으로 쓰지 않는 앱의 번들 크기에 영향이 없다. 유지한다.
