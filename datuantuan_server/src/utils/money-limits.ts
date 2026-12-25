/** 金额 / 数量 / 比例入参的统一安全整数与业务上限 */

/** 单笔金额上限：100 万元 = 1 亿分（提现金额上限同此） */
export const MAX_ORDER_AMOUNT_FEN = 100_000_000;
/** 单笔数量上限 */
export const MAX_ORDER_QTY = 100_000;
/** 比例（万分比）上限：100% */
export const MAX_RATE_BP = 10000;

/** 正安全整数金额且不超过单笔上限 */
export function isPositiveAmountFen(v: unknown): v is number {
  return typeof v === 'number' && Number.isSafeInteger(v) && v > 0 && v <= MAX_ORDER_AMOUNT_FEN;
}

/** 非负安全整数金额且不超过单笔上限 */
export function isNonNegativeAmountFen(v: unknown): v is number {
  return typeof v === 'number' && Number.isSafeInteger(v) && v >= 0 && v <= MAX_ORDER_AMOUNT_FEN;
}

/** 正安全整数数量且不超过数量上限 */
export function isPositiveQty(v: unknown): v is number {
  return typeof v === 'number' && Number.isSafeInteger(v) && v > 0 && v <= MAX_ORDER_QTY;
}

/** 比例须为 [0, 10000] 内的安全整数 */
export function isValidRateBp(v: unknown): v is number {
  return typeof v === 'number' && Number.isSafeInteger(v) && v >= 0 && v <= MAX_RATE_BP;
}

/**
 * 校验 body 中所有以 _rate_bp 结尾的字段（显式传入且非 undefined 时）：
 * 必须为 [0, 10000] 内的安全整数。返回错误文案或 null。
 */
export function checkRateBpFields(b: Record<string, unknown>): string | null {
  for (const [k, v] of Object.entries(b)) {
    if (!k.endsWith('_rate_bp') || v === undefined) continue;
    if (!isValidRateBp(v)) return k + ' 须为 0 到 10000 之间的整数（万分比）';
  }
  return null;
}

/**
 * 校验 body 中指定的分数字段（显式传入且非 undefined / null 时）：
 * 必须为非负安全整数且不超过 MAX_ORDER_AMOUNT_FEN。
 */
export function checkFenFields(b: Record<string, unknown>, keys: string[]): string | null {
  for (const k of keys) {
    const v = b[k];
    if (v === undefined || v === null) continue;
    if (!isNonNegativeAmountFen(v)) return k + ' 须为不超过 ' + MAX_ORDER_AMOUNT_FEN + ' 的非负整数（单位：分）';
  }
  return null;
}

/** 校验 body 中所有以 _fen 结尾的字段（同上规则） */
export function checkAllFenFields(b: Record<string, unknown>): string | null {
  return checkFenFields(b, Object.keys(b).filter((k) => k.endsWith('_fen')));
}
