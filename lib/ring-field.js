// Smooth 3D noise. Sampling a moving slice keeps neighboring strokes in motion together.
const hash = new Uint8Array(512);
let seed = 739;
for (let i = 0; i < 256; i++) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  hash[i] = hash[i + 256] = seed >>> 24;
}

function corner(i, j, k, x, y, z) {
  const weight = 0.6 - x * x - y * y - z * z;
  if (weight <= 0) return 0;
  const h = hash[(i & 255) + hash[(j & 255) + hash[k & 255]]] % 12;
  const a = h < 8 ? x : y;
  const b = h < 4 ? y : z;
  const slope = (h & 1 ? -a : a) + (h & 2 ? -b : b);
  const squared = weight * weight;
  return squared * squared * slope;
}

// Skew space into tetrahedra and interpolate gradients at the four closest corners.
export function noise(x, y, z) {
  const skew = (x + y + z) / 3;
  const i = Math.floor(x + skew), j = Math.floor(y + skew), k = Math.floor(z + skew);
  const shift = (i + j + k) / 6;
  x += shift - i;
  y += shift - j;
  z += shift - k;
  const a = +(x >= y) + +(x >= z);
  const b = +(y > x) + +(y >= z);
  const c = 3 - a - b;
  const u = +(a === 2), v = +(b === 2), w = +(c === 2);
  const p = +(a > 0), q = +(b > 0), r = +(c > 0);
  return 32 * (
    corner(i, j, k, x, y, z) +
    corner(i + u, j + v, k + w, x - u + 1/6, y - v + 1/6, z - w + 1/6) +
    corner(i + p, j + q, k + r, x - p + 1/3, y - q + 1/3, z - r + 1/3) +
    corner(i + 1, j + 1, k + 1, x - 0.5, y - 0.5, z - 0.5)
  );
}

// Poisson disk sampling in surface coordinates, with extra room for edge motion.
export function scatter(width, height) {
  const spacing = 0.01655;
  const cell = spacing / Math.SQRT2;
  const columns = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const grid = new Array(columns * rows);
  let state = 91;
  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  }

  candidates: for (let n = 0; n < grid.length * 12; n++) {
    const x = random() * width;
    const y = random() * height;
    const col = Math.floor(x / cell), row = Math.floor(y / cell);
    for (let j = Math.max(0, row - 2); j <= Math.min(rows - 1, row + 2); j++) {
      for (let i = Math.max(0, col - 2); i <= Math.min(columns - 1, col + 2); i++) {
        const point = grid[j * columns + i];
        if (point && (x - point.x) ** 2 + (y - point.y) ** 2 < spacing ** 2) {
          continue candidates;
        }
      }
    }
    grid[row * columns + col] = { x, y, size: 0 };
  }
  const points = grid.filter(Boolean);
  for (const point of points) {
    point.x -= width / 2;
    point.y -= height / 2;
  }
  return points;
}
