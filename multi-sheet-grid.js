/**
 * MIT Open-Source True-to-Size Tattoo Stencil A4 / US Letter Multi-Sheet (1x1 to 5x5) Tiling Calculator
 */
export function calculateStencilSheetGrid({ widthCm, heightCm, paper = "A4", overlapMm = 10, marginMm = 8 }) {
  const specs = paper === "Letter" ? { wMm: 215.9, hMm: 279.4 } : { wMm: 210, hMm: 297 };
  const usableW = specs.wMm - marginMm * 2 - overlapMm;
  const usableH = specs.hMm - marginMm * 2 - overlapMm;
  const cols = Math.min(5, Math.max(1, Math.ceil((widthCm * 10) / usableW)));
  const rows = Math.min(5, Math.max(1, Math.ceil((heightCm * 10) / usableH)));
  return { cols, rows, totalSheets: cols * rows, gridLabel: cols + "x" + rows };
}
