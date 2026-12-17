/**
 * 이름에서 아바타 이니셜을 뽑는다. 한글 이름은 앞 두 글자, 그 밖의 이름은 단어마다 첫 글자를 두 개까지 대문자로 잇는다.
 * 예: "김지현" → "김지", "Alex Morgan" → "AM", "design team" → "DT".
 */
export function avatarInitials(name: string | undefined): string {
  const words = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  if (/^[\p{Script=Hangul}]/u.test(words[0])) return [...words.join("")].slice(0, 2).join("");
  return words
    .slice(0, 2)
    .map((word) => [...word][0].toLocaleUpperCase())
    .join("");
}
