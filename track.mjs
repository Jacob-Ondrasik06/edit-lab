// Frame, x, y in the original 1280 by 720 proxy.
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const release = (x) => 1 - (1 - clamp(x)) ** 3;

// Extend the measured interval with a short illustrative run-in and run-out.
export function pose(k) {
  if (!Number.isInteger(k) || k < 0 || k > 59)
    throw new RangeError("Choose frame 0 through 59");
  const i = Math.min(points.length - 2, Math.max(0, Math.floor((k - 6) / 2)));
  const [a, x, y] = points[i],
    [b, u, v] = points[i + 1];
  const mix = (k - a) / (b - a);
  return {
    x: Math.round(x + (u - x) * mix),
    y: Math.round(y + (v - y) * mix),
    radius: Math.round(
      56 + 19 * (1 - release((k - 6) / 7)) + 6 * ease((k - 31) / 6),
    ),
    alpha:
      k >= 7 && k < 37 ? release((k - 6) / 5) * (1 - ease((k - 30) / 7)) : 0,
    rotation: k * 1.3,
    measured: k >= 6 && k <= 40,
  };
}
export const points = [
  [6, 90, 445],
  [8, 116, 449],
  [10, 144, 454],
  [12, 172, 458],
  [14, 196, 462],
  [16, 225, 466],
  [18, 257, 470],
  [20, 287, 473],
  [22, 321, 475],
  [24, 355, 478],
  [26, 388, 481],
  [28, 421, 484],
  [30, 457, 488],
  [32, 497, 490],
  [34, 537, 491],
  [36, 577, 494],
  [38, 613, 496],
  [40, 652, 498],
];
