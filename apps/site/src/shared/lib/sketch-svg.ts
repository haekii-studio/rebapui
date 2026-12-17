// 해키스튜디오 문서 다이어그램 공통 한손 스케치(드로잉) SVG 경로 도우미.
// 매 빌드마다 같은 좌표가 나오도록 시드 기반의 결정적 편차를 써서, 기계적인 직선 대신
// 한 번에 그은 펜 스케치의 자연스러운 곡률과 여유를 만든다.

const round = (n: number) => Math.round(n * 10) / 10;

/** 시드에서 -1..1 범위의 결정적 숫자를 뽑는다. */
function jitter(seed: number, step: number): number {
  const x = Math.sin(seed * 127.1 + step * 311.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

/**
 * 한손으로 둥글게 그은 사각형 외곽선 경로.
 * 네 변이 살짝 휘고 모서리가 부드럽게 이어져 깔끔한 핸드 드로잉 카드를 만든다.
 */
export function sketchBox(x: number, y: number, w: number, h: number, r = 12, seed = 1): string {
  const rad = Math.min(r, w / 2, h / 2);
  const bowX = Math.min(2.2, Math.max(1.0, w * 0.008));
  const bowY = Math.min(2.0, Math.max(0.9, h * 0.012));

  const tMidY = y + jitter(seed, 1) * bowY - 0.6;
  const rMidX = x + w + jitter(seed, 2) * bowX + 0.5;
  const bMidY = y + h + jitter(seed, 3) * bowY + 0.6;
  const lMidX = x + jitter(seed, 4) * bowX - 0.5;

  const x0 = x;
  const x1 = x + w;
  const y0 = y;
  const y1 = y + h;

  return [
    `M ${round(x0 + rad)} ${round(y0 + jitter(seed, 5) * 0.4)}`,
    `Q ${round(x0 + w / 2)} ${round(tMidY)} ${round(x1 - rad)} ${round(y0 + jitter(seed, 6) * 0.5)}`,
    `Q ${round(x1 + 0.4)} ${round(y0 + 0.4)} ${round(x1 + jitter(seed, 7) * 0.4)} ${round(y0 + rad)}`,
    `Q ${round(rMidX)} ${round(y0 + h / 2)} ${round(x1 + jitter(seed, 8) * 0.5)} ${round(y1 - rad)}`,
    `Q ${round(x1 - 0.3)} ${round(y1 + 0.4)} ${round(x1 - rad)} ${round(y1 + jitter(seed, 9) * 0.4)}`,
    `Q ${round(x0 + w / 2)} ${round(bMidY)} ${round(x0 + rad)} ${round(y1 + jitter(seed, 10) * 0.5)}`,
    `Q ${round(x0 - 0.4)} ${round(y1 - 0.3)} ${round(x0 + jitter(seed, 11) * 0.4)} ${round(y1 - rad)}`,
    `Q ${round(lMidX)} ${round(y0 + h / 2)} ${round(x0 + jitter(seed, 12) * 0.4)} ${round(y0 + rad)}`,
    `Q ${round(x0 + 0.3)} ${round(y0 - 0.3)} ${round(x0 + rad)} ${round(y0 + jitter(seed, 5) * 0.4)} Z`,
  ].join(" ");
}

/** 한손으로 살짝 휘어 그은 연결선·화살표 경로. bend가 양수면 진행 방향 왼쪽으로 휜다. */
export function sketchCurve(x1: number, y1: number, x2: number, y2: number, bend = 0): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  return `M ${round(x1)} ${round(y1)} Q ${round(mx + nx * bend)} ${round(my + ny * bend)} ${round(x2)} ${round(y2)}`;
}

/** 한손으로 살짝 휘게 그은 구분선·눈금선. */
export function sketchLine(x1: number, y1: number, x2: number, y2: number, seed = 1): string {
  return sketchCurve(x1, y1, x2, y2, jitter(seed, 1) * 1.4);
}

/** 부드러운 한손 꺾쇠 괄호(수평 범위 표시용). depth가 음수면 위로, 양수면 아래로 꺾인다. */
export function sketchBracket(x1: number, x2: number, y: number, depth: number): string {
  const tipY = y + depth;
  const r = Math.min(7, Math.abs(depth), Math.abs(x2 - x1) / 4);
  const dir = Math.sign(depth) || 1;
  const mx = (x1 + x2) / 2;
  return [
    `M ${round(x1)} ${round(y)}`,
    `Q ${round(x1 - 0.6)} ${round(tipY)} ${round(x1 + r)} ${round(tipY)}`,
    `Q ${round(mx)} ${round(tipY + dir * 1.6)} ${round(x2 - r)} ${round(tipY)}`,
    `Q ${round(x2 + 0.6)} ${round(tipY)} ${round(x2)} ${round(y)}`,
  ].join(" ");
}
