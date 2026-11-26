// Calibrated Kenya map geometry & precomputed dot-matrix spans
export const KENYA_GEO_VIEWBOX = {
  minLng: 33.909821,
  maxLat: 5.033421,
  maxLng: 41.906896,
  minLat: -4.679658,
  width: 457.63434,
  height: 580.54065,
};

export function latLngToMapCoords(lat, lng) {
  const { minLng, maxLat, maxLng, minLat, width, height } = KENYA_GEO_VIEWBOX;
  const x = ((lng - minLng) / (maxLng - minLng)) * width;
  const y = ((maxLat - lat) / (maxLat - minLat)) * height;
  return {
    x: Math.round(x * 100) / 100,
    y: Math.round(y * 100) / 100,
  };
}

// Precomputed whole-circle dot-matrix grid inside Kenya's 47-county silhouette (step 7.4px)
export const KENYA_DOT_STEP = 7.4;

export const KENYA_DOT_SPANS = [
  [0, 10, 13], [1, 10, 14], [2, 8, 14], [3, 7, 14], [4, 6, 14], [5, 5, 14],
  [6, 4, 15], [7, 3, 15], [8, 2, 24], [9, 1, 25], [9, 52, 53], [10, 1, 27],
  [10, 49, 54], [11, 2, 28], [11, 47, 56], [11, 58, 61], [12, 2, 29], [12, 46, 60],
  [13, 4, 31], [13, 45, 59], [14, 4, 36], [14, 45, 59], [15, 4, 58], [16, 4, 57],
  [17, 4, 56], [18, 5, 55], [19, 5, 54], [20, 7, 54], [21, 7, 54], [22, 8, 54],
  [23, 8, 54], [24, 8, 54], [25, 8, 54], [26, 8, 54], [27, 9, 54], [28, 8, 54],
  [29, 8, 54], [30, 7, 54], [31, 7, 54], [32, 7, 54], [33, 5, 54], [34, 4, 54],
  [35, 4, 54], [36, 3, 54], [37, 2, 54], [38, 1, 54], [39, 1, 54], [40, 1, 54],
  [41, 0, 54], [42, 0, 54], [43, 1, 54], [44, 0, 54], [45, 0, 54], [46, 0, 54],
  [47, 0, 54], [48, 0, 54], [49, 0, 29], [49, 31, 55], [50, 2, 55], [51, 4, 56],
  [52, 6, 57], [53, 8, 57], [54, 9, 58], [55, 11, 58], [56, 13, 57], [57, 15, 53],
  [58, 17, 53], [58, 55, 55], [59, 18, 51], [59, 54, 54], [60, 20, 52], [61, 22, 51],
  [62, 24, 48], [63, 25, 47], [64, 27, 47], [65, 29, 47], [66, 29, 47], [67, 29, 47],
  [68, 29, 46], [69, 30, 45], [70, 30, 45], [71, 31, 45], [72, 33, 44], [73, 34, 44],
  [74, 36, 43], [75, 37, 43], [76, 39, 42], [77, 40, 40],
];

/**
 * Builds a single SVG path string containing crisp, uncut circles for Kenya's dot-matrix silhouette.
 */
export function buildKenyaDotPath(radius = 2.05) {
  const halfStep = KENYA_DOT_STEP * 0.5;
  const d = radius * 2;
  const parts = [];
  for (let i = 0; i < KENYA_DOT_SPANS.length; i++) {
    const [row, startCol, endCol] = KENYA_DOT_SPANS[i];
    const cy = Math.round((row * KENYA_DOT_STEP + halfStep) * 100) / 100;
    for (let col = startCol; col <= endCol; col++) {
      const cx = Math.round((col * KENYA_DOT_STEP + halfStep) * 100) / 100;
      const startX = Math.round((cx - radius) * 100) / 100;
      parts.push(`M${startX} ${cy}a${radius} ${radius} 0 1 0 ${d} 0a${radius} ${radius} 0 1 0 -${d} 0`);
    }
  }
  return parts.join('');
}

export const DEFAULT_KENYA_DOT_PATH = buildKenyaDotPath(2.05);
