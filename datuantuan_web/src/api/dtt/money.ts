/** 后端金额单位为分，前端展示为元（保留 2 位小数）。 */

export function fenToYuan(fen: unknown): number {
  const n = Number(fen)
  if (!Number.isFinite(n)) return 0
  return Math.round(n) / 100
}

export function fenToYuanText(fen: unknown): string {
  return fenToYuan(fen).toFixed(2)
}

export function yuanToFen(yuan: unknown): number {
  const n = Number(yuan)
  if (!Number.isFinite(n)) return 0
  return Math.round(n * 100)
}
