# @haekii-studio/ui-assets

**Haekii UI** 디자인 시스템의 선택 그림 자산 패키지입니다. 자체 Soft Squircle SVG 아이콘, 빈 상태 일러스트(WebP), 기본 아바타 프리셋(SVG)을 서브패스별로 나누어 제공하므로 필요한 묶음만 골라 불러올 수 있습니다.

- 에셋 미리보기 · 문서: <https://ui.haekii.org/assets/overview/>
- 저장소: <https://github.com/haekii-studio/ui>

## 설치

```sh
pnpm add @haekii-studio/ui-assets
```

## 사용법

```ts
import { renderIconSvg } from "@haekii-studio/ui-assets/icons";
import { avatarPresetDataUri } from "@haekii-studio/ui-assets/avatars";
import emptyArt from "@haekii-studio/ui-assets/empty-state/drawing/search-01.webp";
```

전체 아이콘·아바타·일러스트 목록과 복사 도구는 [에셋 문서](https://ui.haekii.org/assets/overview/)에서 확인할 수 있습니다.

---

[Haekii Studio](https://github.com/haekii-studio) · MIT License
