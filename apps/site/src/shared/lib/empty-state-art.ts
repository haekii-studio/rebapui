// @haekii-studio/ui-assets의 빈 상태 일러스트 45장을 사이트 번들러가 내보낸 주소로 푼다.
// 그림 파일은 이 목록에서 실제로 쓰는 것만 빌드 결과에 실린다(eager로 주소 글자만 묶는다).
import {
  emptyStateAssetRelativePath,
  type EmptyStateAsset,
} from "@haekii-studio/ui-assets/empty-state";

const ROOT = "/node_modules/@haekii-studio/ui-assets/assets/empty-state/";
const URLS = import.meta.glob<string>(
  "/node_modules/@haekii-studio/ui-assets/assets/empty-state/*/*.webp",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

/** 패키지 안 상대 경로("drawing/empty-01.webp")의 사이트 주소. 없는 그림이면 빌드를 멈춘다. */
export function emptyStateArtUrl(path: string): string {
  const url = URLS[`${ROOT}${path}`];
  if (!url) throw new Error(`빈 상태 일러스트가 없습니다: ${path}`);
  return url;
}

/** 목록 항목 하나의 사이트 주소. */
export const emptyStateAssetUrl = (asset: Pick<EmptyStateAsset, "style" | "kind" | "variant">) =>
  emptyStateArtUrl(emptyStateAssetRelativePath(asset.style, asset.kind, asset.variant));
