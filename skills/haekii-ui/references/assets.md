# 그림 자산 (`@haekii-studio/ui`) 레퍼런스

`@haekii-studio/ui`는 번들 크기를 지키기 위해 서브패스 단위로만 가져옵니다.

## 1. Soft Squircle 아이콘 80종 (`@haekii-studio/ui/assets/icons`)

외부 아이콘 라이브러리(`lucide-react`·`heroicons` 등)를 별도 설치하지 않고 아래 내장 80종과 경량 서브패스를 우선 사용합니다.

규격: `viewBox="0 0 24 24"`, `stroke-width="1.5"`, `currentColor` 추종, 내부 `id` 없음, 방향성 아이콘 `data-flip-rtl` 자동 부여.
표현 3종: `linear`(기본) · `duotone`(보조 면 16%) · `solid`(채움 + evenodd 음각).

```tsx
// React — 경량 <Icon> 서브패스 (번들 분리)
import { Icon } from "@haekii-studio/ui-react/icons";

<Button start={<Icon name="plus" />}>새 문서</Button>;
<Icon name="search" variant="duotone" size={20} strokeWidth={1.75} />;
<Icon name="alert-circle" label="오류" />;
```

```html
<!-- Angular — @haekii-studio/ui-angular/icons 의 HkuiIcon 디렉티브 -->
<button hkuiButton><svg hkuiIcon="plus"></svg> 새 문서</button>
<svg hkuiIcon="search" variant="duotone" [size]="20"></svg>
<svg hkuiIcon="alert-circle" label="오류"></svg>
```

```ts
// 바닐라 · 웹 컴포넌트 · 전역 기본 아이콘 교체
import { iconsForCore, renderIconSvg } from "@haekii-studio/ui/assets/icons";
import { configureIcons } from "@haekii-studio/ui/core/icons";

// 1) 컴포넌트 내장 아이콘 전체를 duotone으로 일괄 전환
configureIcons(iconsForCore("duotone"));

// 2) 개별 아이콘 SVG 문자열 렌더링
const svg = renderIconSvg("calendar", { variant: "duotone", size: 20 });
```

주요 내보내기: `ICONS`, `ICON_NAMES`, `ICON_MAP`, `ICON_CATEGORIES`, `ICON_VARIANTS`, `getIcon`, `listIcons`, `iconBody`, `renderIconSvg`, `iconDataUri`, `iconsForCore`.

### 전체 80종 이름표

- **arrows (13)**: `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`, `arrow-up`, `arrow-down`, `arrow-left`, `arrow-right`, `arrows-horizontal`, `external-link`, `refresh`, `maximize`, `minimize`
- **actions (17)**: `plus`, `plus-circle`, `minus`, `close`, `check`, `search`, `edit`, `trash`, `copy`, `download`, `upload`, `share`, `filter`, `sliders`, `shuffle`, `more-horizontal`, `more-vertical`
- **status (10)**: `info`, `check-circle`, `warning`, `alert-circle`, `help-circle`, `bell`, `clock`, `history`, `star`, `sparkles`
- **navigation (12)**: `home`, `menu`, `grid`, `list`, `layers`, `sidebar`, `inbox`, `bookmark`, `rocket`, `compass`, `link`, `tag`
- **content (10)**: `calendar`, `document`, `folder`, `book`, `image`, `mail`, `message`, `paperclip`, `code`, `text`
- **design (10)**: `sun`, `moon`, `monitor`, `palette`, `wand`, `ruler`, `scale`, `shapes`, `atom`, `shield`
- **system (8)**: `settings`, `user`, `users`, `lock`, `eye`, `eye-off`, `keyboard`, `accessibility`

## 2. 빈 상태 일러스트 45장 (`@haekii-studio/ui/assets/empty-state`)

투명 배경 WebP(640×427, 3:2) — **3개 스타일 × 5개 상태 × 3종 = 45장**. 번들러가 필요한 파일만 개별 임포트합니다.

- **스타일 (`EMPTY_STATE_STYLES`) 및 테마 권장 매칭**:
  - `drawing` (**`modern` 테마 권장**): 검은 펜 선 + 코발트 포인트 1곳. 다크 모드에서 CSS 자동 반전되며 `drawingRecolorMatrix(inkHex, accentHex)` / `renderDrawingRecolorFilterSvg(id, inkHex, accentHex)`로 브랜드 색 재착색 가능.
  - `modern-3d` (**`soft` 테마 권장**): 매트 포슬린·샌드우드·코발트 포인트의 스튜디오 3D 디오라마.
  - `pixel-8bit` (**`retro` 테마 권장**): 큼직한 도트 블록 (`image-rendering: pixelated` 권장).
- **상태 (`EMPTY_STATE_KINDS`) × 변형 (`01` · `02` · `03`)**:
  - `empty`: 빈 화면 (`창고·선반`, `온실·화분`, `가판대·트레이`)
  - `search`: 검색 결과 없음 (`서류함·돋보기`, `망원경·지도`, `빈 책장·사다리`)
  - `not-found`: 404 (`빈 우편함·길`, `초원의 열린 문`, `빈 간이역 플랫폼`)
  - `error`: 50X (`열린 배전함·공구`, `점검 중인 풍차`, `멈춘 배송 트럭`)
  - `unselected`: 분할 보기 미선택 (`알림함·편지`, `회의록·마이크`, `공지사항·확성기`)

```tsx
import art from "@haekii-studio/ui/assets/empty-state/drawing/unselected-01.webp";
import { EmptyState } from "@haekii-studio/ui-react";

<EmptyState
  illustration={
    <div data-art="drawing">
      <img src={art} alt="" />
    </div>
  }
  title="항목을 선택해 주세요"
  description="왼쪽 목록에서 문서를 고르면 상세 내용이 열립니다."
/>;
```

주요 내보내기: `EMPTY_STATE_STYLES`, `EMPTY_STATE_KINDS`, `EMPTY_STATE_VARIANTS`, `EMPTY_STATE_ASSETS`, `emptyStateAssetRelativePath`, `emptyStateAssetSpecifier`, `pickEmptyStateVariant`, `drawingRecolorMatrix`, `renderDrawingRecolorFilterSvg`.

## 3. 기본 아바타 프리셋 36종 (`@haekii-studio/ui/assets/avatars`)

외부 이미지 요청 없이 결정적(시드 기반 FNV-1a) SVG(`viewBox="0 0 128 128"`)를 생성합니다.

- **스타일 3종 × 각 12종**:
  - `aura` (`aura-01` ~ `aura-12`): 오로라 그라데이션 + 표정
  - `pastel` (`pastel-01` ~ `pastel-12`): 파스텔 말랑 도형 + 표정
  - `tile` (`tile-01` ~ `tile-12`): 단색 컬러 표정 타일

```ts
import { avatarPresetDataUri, pickAvatar } from "@haekii-studio/ui/assets/avatars";

const src = avatarPresetDataUri({ style: "aura", seed: user.email });
const { id, name, svg, dataUri } = pickAvatar(user.id, "pastel");
```

주요 내보내기: `AVATAR_PRESET_STYLES`, `AURA_PRESETS`, `PASTEL_PRESETS`, `TILE_PRESETS`, `listAvatarPresets`, `renderAvatarPresetSvg`, `pickAvatar`, `avatarPresetDataUri`, `hashSeed`.
