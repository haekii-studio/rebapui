// 내 테마 목록. 커스터마이징에서 만든 조합을 이름 붙여 이 브라우저에 남긴다.
// 조합은 주소 쿼리 문자열 그대로 담아, 공유 주소와 같은 형식으로 다시 연다.

export interface SavedTheme {
  id: string;
  name: string;
  /** toQuery()로 만든 쿼리 문자열. */
  query: string;
}

const LIBRARY_KEY = "hkui-customize-themes";

export function loadThemes(): SavedTheme[] {
  try {
    const list = JSON.parse(localStorage.getItem(LIBRARY_KEY) ?? "[]") as unknown;
    return Array.isArray(list)
      ? list.filter(
          (item): item is SavedTheme =>
            typeof item?.id === "string" &&
            typeof item?.name === "string" &&
            typeof item?.query === "string",
        )
      : [];
  } catch {
    return [];
  }
}

export function saveThemes(themes: SavedTheme[]) {
  try {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(themes));
  } catch {
    // 저장하지 못해도 이번 화면에는 목록이 남는다.
  }
}

/** 겹치지 않는 새 이름(내 테마 1, 내 테마 2 …). */
export function nextName(themes: SavedTheme[]) {
  let index = themes.length + 1;
  while (themes.some((theme) => theme.name === `내 테마 ${index}`)) index += 1;
  return `내 테마 ${index}`;
}

export const newId = () => `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** 테마 CSS의 data-hkui-theme 값. 영문·숫자만 남기고, 남는 것이 없으면 my다. */
export function themeSlug(name: string) {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "my";
}
