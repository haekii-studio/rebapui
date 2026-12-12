/** FNV-1a 32비트 해시. 같은 글자는 늘 같은 수가 되어, 시드로 고른 그림이 화면을 다시 열어도 바뀌지 않는다. */
export function fnv1a(seed: string): number {
  let hash = 2166136261 >>> 0;
  for (let index = 0; index < seed.length; index++) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash;
}
