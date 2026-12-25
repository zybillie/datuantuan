import type { DatabaseClient } from '../db/database.js';
import { getSetting, getSettingInt } from '../middleware/platform-rbac.js';

export interface CommissionInput {
  order_amount_fen: number; // 订单商品金额（折前）
  cost_amount_fen?: number; // 成本
  qty?: number;
  resell_mode?: 'none' | 'copy' | 'share';
  commission_type?: 'fixed' | 'free_pricing';
  commission_rate_bp?: number; // 基础佣金比例（万分比）
  commission_fixed_fen?: number; // 每件固定佣金
  resell_price_fen?: number; // 自由定价：帮卖售价（单价）
  supply_cost_fen?: number; // 自由定价：供货成本价（单价）
  min_price_fen?: number;
  exclusive_commission_rate_bp?: number;
  exclusive_commission_fen?: number;
  referral_rate_bp?: number;
  has_referrer?: boolean;
  coupon_amount_fen?: number;
  full_reduction_fen?: number; // 团满减 / 商家满减
  member_discount_bp?: number; // 会员折扣（万分比，10000 = 无折扣）
  commission_base_mode?: 'paid' | 'original';
}

export interface CommissionResult {
  order_amount_fen: number;
  paid_amount_fen: number;
  commission_base_fen: number;
  commission_base_mode: string;
  commission_rate_bp: number;
  base_commission_fen: number;
  exclusive_commission_fen: number;
  gross_commission_fen: number;
  full_reduction_fen: number;
  resell_full_reduction_share_fen: number;
  supply_full_reduction_share_fen: number;
  resell_income_fen: number;
  supply_income_fen: number;
  referral_commission_fen: number;
  income_ratio_bp: number;
}

/** 顾客实付 = (订单金额 − 优惠券 − 商家满减) × 会员折扣 */
export function calcPaidAmount(orderAmount: number, coupon: number, fullReduction: number, memberDiscountBp: number): number {
  const bp = memberDiscountBp > 0 ? memberDiscountBp : 10000;
  return Math.max(0, Math.round(((orderAmount - coupon - fullReduction) * bp) / 10000));
}

export function computeCommission(input: CommissionInput, defaultBaseMode = 'paid'): CommissionResult {
  const orderAmount = Math.max(0, Math.round(input.order_amount_fen || 0));
  const qty = Math.max(1, Math.round(input.qty || 1));
  const coupon = Math.max(0, Math.round(input.coupon_amount_fen || 0));
  const fullReduction = Math.max(0, Math.round(input.full_reduction_fen || 0));
  const memberBp = input.member_discount_bp && input.member_discount_bp > 0 ? input.member_discount_bp : 10000;
  const cost = Math.max(0, Math.round(input.cost_amount_fen || 0));
  const mode = input.commission_base_mode || (defaultBaseMode === 'original' ? 'original' : 'paid');
  const paid = calcPaidAmount(orderAmount, coupon, fullReduction, memberBp);
  // 非满减营销（券/会员折扣）后的实付：团满减部分不在此处扣减，由共担公式单独处理
  const paidExcludingFullReduction = calcPaidAmount(orderAmount, coupon, 0, memberBp);

  const isFree = input.commission_type === 'free_pricing' && input.resell_mode !== 'share';
  let base = 0;
  let rateBp = Math.max(0, Math.round(input.commission_rate_bp || 0));
  let commissionBase = orderAmount;
  if (isFree) {
    const resellPrice = Math.round(input.resell_price_fen || 0);
    const supplyCost = Math.round(input.supply_cost_fen || 0);
    base = Math.max(0, (resellPrice - supplyCost) * qty);
    rateBp = orderAmount > 0 ? Math.round((base * 10000) / orderAmount) : 0;
  } else {
    if (mode === 'paid') {
      // 券与会员折扣按实付折算；团满减仍按折前佣金再走共担
      commissionBase = paidExcludingFullReduction;
    }
    if (input.commission_fixed_fen && input.commission_fixed_fen > 0) {
      base = Math.round(input.commission_fixed_fen) * qty;
      if (mode === 'paid' && orderAmount > 0) base = Math.round((base * commissionBase) / orderAmount);
      rateBp = orderAmount > 0 ? Math.round((base * 10000) / orderAmount) : 0;
    } else {
      base = Math.round((commissionBase * rateBp) / 10000);
    }
  }

  const exclusive =
    Math.round((orderAmount * Math.max(0, input.exclusive_commission_rate_bp || 0)) / 10000) +
    Math.max(0, Math.round(input.exclusive_commission_fen || 0));
  const gross = base + exclusive;
  const effectiveRateBp = orderAmount > 0 ? Math.round((gross * 10000) / orderAmount) : rateBp;
  const incomeRatioBp = Math.max(0, 10000 - effectiveRateBp);

  // 团满减按比例共担：帮卖收入 = 佣金 − 满减 × 佣金比例；供货收入 = 售价 − 成本 − 佣金 − 满减 × 收入比例
  const resellShare = Math.round((fullReduction * effectiveRateBp) / 10000);
  const supplyShare = fullReduction - resellShare;
  const resellIncome = Math.max(0, gross - resellShare);
  const supplyIncome = Math.max(0, orderAmount - cost - gross - supplyShare);
  const referral = input.has_referrer ? Math.round((orderAmount * Math.max(0, input.referral_rate_bp || 0)) / 10000) : 0;

  return {
    order_amount_fen: orderAmount,
    paid_amount_fen: paid,
    commission_base_fen: commissionBase,
    commission_base_mode: isFree ? 'free_pricing' : mode,
    commission_rate_bp: effectiveRateBp,
    base_commission_fen: base,
    exclusive_commission_fen: exclusive,
    gross_commission_fen: gross,
    full_reduction_fen: fullReduction,
    resell_full_reduction_share_fen: resellShare,
    supply_full_reduction_share_fen: supplyShare,
    resell_income_fen: resellIncome,
    supply_income_fen: supplyIncome,
    referral_commission_fen: referral,
    income_ratio_bp: incomeRatioBp,
  };
}

export function walletBalance(db: DatabaseClient, userId: number): number {
  return Number(
    db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen), 0) AS b FROM wallet_ledgers WHERE user_id = ?', [userId])?.b ?? 0,
  );
}

export function appendLedger(
  db: DatabaseClient,
  userId: number,
  bizType: string,
  bizId: string,
  amountFen: number,
  remark: string,
): number {
  const bal = walletBalance(db, userId) + amountFen;
  db.run(
    'INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark) VALUES (?, ?, ?, ?, ?, ?)',
    [userId, bizType, bizId, amountFen, bal, remark],
  );
  return bal;
}

export function channelFee(db: DatabaseClient, amountFen: number): number {
  return Math.round((amountFen * getSettingInt(db, 'channel_fee_rate_bp', 60)) / 10000);
}

export function platformCommission(db: DatabaseClient, amountFen: number): number {
  return Math.round((amountFen * getSettingInt(db, 'platform_commission_rate_bp', 0)) / 10000);
}

export function baseModeSetting(db: DatabaseClient): string {
  return getSetting(db, 'commission_base_mode', 'paid');
}

export function nowStr(): string {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

export function addDays(base: string, days: number): string {
  const d = base ? new Date(base.replace(' ', 'T') + 'Z') : new Date();
  return new Date(d.getTime() + days * 86400000).toISOString().slice(0, 19).replace('T', ' ');
}
