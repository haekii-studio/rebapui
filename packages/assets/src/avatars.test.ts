import { describe, expect, it } from "vitest";
import {
  AURA_PRESETS,
  AVATAR_PRESET_STYLES,
  avatarPresetDataUri,
  hashSeed,
  listAvatarPresets,
  PASTEL_PRESETS,
  pickAvatar,
  renderAvatarPresetSvg,
  TILE_PRESETS,
} from "./avatars";

describe("아바타 프리셋", () => {
  it("세 스타일 × 12종, 모두 36종이고 id가 겹치지 않는다", () => {
    expect(AVATAR_PRESET_STYLES).toEqual(["aura", "pastel", "tile"]);
    for (const list of [AURA_PRESETS, PASTEL_PRESETS, TILE_PRESETS]) expect(list).toHaveLength(12);
    const all = AVATAR_PRESET_STYLES.flatMap((style) => listAvatarPresets(style));
    expect(all).toHaveLength(36);
    expect(new Set(all.map((item) => item.id)).size).toBe(36);
    expect(listAvatarPresets("pastel")[3]).toEqual({
      id: "pastel-04",
      name: PASTEL_PRESETS[3].name,
      style: "pastel",
      index: 3,
    });
  });

  it("시드 해시(FNV-1a)와 시드로 고른 그림은 늘 같다", () => {
    expect(hashSeed("")).toBe(2166136261);
    expect(hashSeed("a")).toBe(0xe40c292c);
    expect(hashSeed("project-42")).toBe(hashSeed("project-42"));
    const first = pickAvatar("member-17", "tile");
    expect(pickAvatar("member-17", "tile")).toEqual(first);
    expect(first.style).toBe("tile");
    expect(first.index).toBe(hashSeed("member-17") % 12);
    expect(first.id).toBe(TILE_PRESETS[first.index].id);
    expect(first.dataUri).toBe(avatarPresetDataUri({ style: "tile", seed: "member-17" }));
    expect(pickAvatar("member-17").style).toBe("aura");
  });

  it("음수나 개수를 넘는 순서는 목록 안으로 돌려 넣는다", () => {
    expect(renderAvatarPresetSvg("pastel", -1)).toBe(renderAvatarPresetSvg("pastel", 11));
    expect(renderAvatarPresetSvg("tile", 12)).toBe(renderAvatarPresetSvg("tile", 0));
    expect(renderAvatarPresetSvg("aura", 25)).toBe(renderAvatarPresetSvg("aura", 1));
  });

  it("오로라 그라데이션 id는 프리셋마다 달라 한 문서에서 겹치지 않는다", () => {
    const ids = AURA_PRESETS.flatMap((_, index) =>
      [...renderAvatarPresetSvg("aura", index).matchAll(/<radialGradient id="([^"]+)"/g)].map(
        (match) => match[1],
      ),
    );
    expect(ids).toHaveLength(36);
    expect(new Set(ids).size).toBe(36);
    const first = renderAvatarPresetSvg("aura", 0);
    expect(first).toContain('id="aura-01-g1"');
    expect(first).toContain('fill="url(#aura-01-g3)"');
    expect(first).not.toMatch(/id="g\d"/);
  });

  it("data URI는 인코딩한 SVG다", () => {
    const uri = avatarPresetDataUri({ style: "pastel", index: 2 });
    expect(uri.startsWith("data:image/svg+xml;charset=utf-8,")).toBe(true);
    const svg = decodeURIComponent(uri.slice(uri.indexOf(",") + 1));
    expect(svg).toBe(renderAvatarPresetSvg("pastel", 2));
    expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">')).toBe(
      true,
    );
    expect(avatarPresetDataUri({})).toBe(avatarPresetDataUri({ seed: "  " }));
  });
});
