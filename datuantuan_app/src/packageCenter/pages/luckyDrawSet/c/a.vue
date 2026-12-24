<template>
    <view>
        <v class="hi1">
            <v class="q_">
                <v class="efm hms a5d">设置奖品</v>
                <v class="d55 hmu">
                    已设置
                    <text class="hmt">{{ localPrizeList.length }}</text>
                    /5个奖品
                </v>
            </v>
            <v class="dl" v-if="winRateType === WIN_RATE_TYPE.SINGLE">建议奖品价值越高，中奖概率越低；系统将根据设置的概率自动将奖品分成1-5等奖</v>
        </v>
        <v class="a-" v-if="localPrizeList.length">
            <block v-for="(item, index) in localPrizeList" :key="index">
                <v class="hmw" v-if="item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.PFPNLC || item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.CTPNLC">
                    <v class="hmx">
                        <v class="left">
                            <a src="wx/9c42" vClass="hm3"></a>
                            奖品{{ index + 1 }}：无门槛券
                        </v>
                        <v class="right">
                            <v @tap.native="D8($event, { index })" class="dyo" :data-index="index">删除</v>
                        </v>
                    </v>
                    <v class="hmy ctp">
                        <v class="lj">立减金额</v>
                        <v class="dd">
                            <v class="ckq">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    class="hm1"
                                    cursorSpacing="100"
                                    data-max="50"
                                    data-min="0.01"
                                    :data-path="'localPrizeList[' + index + '].couponDiscountAmountYuan'"
                                    data-range-min="0.01"
                                    data-type="price"
                                    placeholder="请输入立减金额"
                                    placeholderClass="c"
                                    type="digit"
                                    :value="item.couponDiscountAmountYuan || null"
                                />
                            </v>
                        </v>
                    </v>
                    <v class="hmy">
                        <v class="lj">使用期限</v>
                        <v class="dd">
                            <v class="ckq hm0">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    cursorSpacing="100"
                                    data-max="30"
                                    data-max-message="使用期限上限为30日"
                                    :data-path="'localPrizeList[' + index + '].couponDurationDays'"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.couponDurationDays || null"
                                />
                                <text class="v6">天内</text>
                            </v>
                        </v>
                    </v>
                    <v class="hmy hmz">
                        <v class="lj">成本来源</v>
                        <v class="dd" v-if="showController.isNormalCoupon({ prizeType: item.prizeType, LUCKY_DRAWING_PRIZE_TYPE: LUCKY_DRAWING_PRIZE_TYPE })">
                            <v
                                @tap.native="D6($event, { path: 'localPrizeList[' + index + '].prizeType' })"
                                class="ali"
                                :data-path="'localPrizeList[' + index + '].prizeType'"
                                v-if="basicFormula.canUseRedPacketBudget"
                            >
                                <m class="r8" :disabled="!basicFormula.remainRedPacketBudgetAmt" :select="item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.PFPNLC"></m>
                                <text class="v6">红包余额(¥{{ basicFormula.remainRedPacketBudgetAmtYuan }})</text>
                            </v>
                            <v
                                @tap.native="handleStandardBlur($event, { path: 'localPrizeList[' + index + '].prizeType', value: LUCKY_DRAWING_PRIZE_TYPE.CTPNLC })"
                                class="ali"
                                :data-path="'localPrizeList[' + index + '].prizeType'"
                                :data-value="LUCKY_DRAWING_PRIZE_TYPE.CTPNLC"
                            >
                                <m class="r8" :select="item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.CTPNLC"></m>
                                <text class="v6">订单扣除</text>
                            </v>
                        </v>
                        <v class="dd" v-else-if="showController.isReductionCoupon({ prizeType: item.prizeType, LUCKY_DRAWING_PRIZE_TYPE: LUCKY_DRAWING_PRIZE_TYPE })">订单扣除</v>
                    </v>
                    <v class="hmy ctp">
                        <v class="lj">奖品数量</v>
                        <v class="dd">
                            <v class="ckq">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    cursorSpacing="100"
                                    data-max="9999"
                                    data-max-message="奖品数量上限为9999"
                                    :data-path="'localPrizeList[' + index + '].totalQuantity'"
                                    placeholder="请输入奖品数量"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.totalQuantity || null"
                                />
                            </v>
                        </v>
                    </v>
                    <v class="hmy" v-if="winRateType === WIN_RATE_TYPE.SINGLE">
                        <v class="lj">中奖概率</v>
                        <v class="dd">
                            <v class="ckq hm0">
                                <input
                                    @blur="D9"
                                    @input="L"
                                    cursorSpacing="100"
                                    :data-index="index"
                                    data-max="100"
                                    :data-path="'localPrizeList[' + index + '].winRateDecimal'"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.winRateDecimal || null"
                                />
                                <text class="v6">%</text>
                            </v>
                            <v class="asj" v-if="item.winRateDecimal">每{{ item.denominator }}人抽奖将有{{ item.molecular }}人中奖</v>
                        </v>
                    </v>
                </v>

                <v class="hmw" v-if="item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.PFPFRC || item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.CTPFRC">
                    <v class="hmx">
                        <v class="left">
                            <a src="wx/9c42" vClass="hm3"></a>
                            奖品{{ index + 1 }}：满减券
                        </v>
                        <v class="right">
                            <v @tap.native="D8($event, { index })" class="dyo" :data-index="index">删除</v>
                        </v>
                    </v>
                    <v class="hmy">
                        <v class="lj">满减金额</v>
                        <v class="dd buj">
                            <v class="ckq hm0">
                                <text class="eo">满</text>
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    class="hm1"
                                    cursorSpacing="100"
                                    :data-path="'localPrizeList[' + index + '].couponMinAmountYuan'"
                                    data-type="price"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="digit"
                                    :value="item.couponMinAmountYuan || null"
                                />
                                <text class="v6">元</text>
                            </v>
                            <v class="ckq hm0 em1">
                                <text class="eo">减</text>
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    class="hm1"
                                    cursorSpacing="100"
                                    :data-max="50"
                                    data-max-message="立减金额应小于等于50"
                                    data-min="0.01"
                                    :data-path="'localPrizeList[' + index + '].couponDiscountAmountYuan'"
                                    data-range-min="0.01"
                                    data-type="price"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="digit"
                                    :value="item.couponDiscountAmountYuan || null"
                                />
                                <text class="v6">元</text>
                            </v>
                        </v>
                    </v>
                    <v class="hmy">
                        <v class="lj">使用期限</v>
                        <v class="dd">
                            <v class="ckq hm0">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    cursorSpacing="100"
                                    data-max="30"
                                    data-max-message="使用期限上限为30日"
                                    :data-path="'localPrizeList[' + index + '].couponDurationDays'"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.couponDurationDays || null"
                                />
                                <text class="v6">天内</text>
                            </v>
                        </v>
                    </v>
                    <v class="hmy hmz">
                        <v class="lj">成本来源</v>
                        <v class="dd" v-if="showController.isNormalCoupon({ prizeType: item.prizeType, LUCKY_DRAWING_PRIZE_TYPE: LUCKY_DRAWING_PRIZE_TYPE })">
                            <v @tap.native="D6" class="ali" v-if="basicFormula.canUseRedPacketBudget">
                                <m class="r8" :disabled="!basicFormula.remainRedPacketBudgetAmt" :select="item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.PFPNLC"></m>
                                <text class="v6">红包余额(¥{{ basicFormula.remainRedPacketBudgetAmtYuan }})</text>
                            </v>
                            <v
                                @tap.native="handleStandardBlur($event, { path: 'localPrizeList[' + index + '].prizeType', value: LUCKY_DRAWING_PRIZE_TYPE.CTPNLC })"
                                class="ali"
                                :data-path="'localPrizeList[' + index + '].prizeType'"
                                :data-value="LUCKY_DRAWING_PRIZE_TYPE.CTPNLC"
                            >
                                <m class="r8" :select="item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.CTPNLC"></m>
                                <text class="v6">订单扣除</text>
                            </v>
                        </v>
                        <v class="dd" v-else-if="showController.isReductionCoupon({ prizeType: item.prizeType, LUCKY_DRAWING_PRIZE_TYPE: LUCKY_DRAWING_PRIZE_TYPE })">订单扣除</v>
                    </v>
                    <v class="hmy ctp">
                        <v class="lj">奖品数量</v>
                        <v class="dd">
                            <v class="ckq">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    cursorSpacing="100"
                                    data-max="9999"
                                    data-max-message="奖品数量上限为9999"
                                    :data-path="'localPrizeList[' + index + '].totalQuantity'"
                                    placeholder="请输入奖品数量"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.totalQuantity || null"
                                />
                            </v>
                        </v>
                    </v>
                    <v class="hmy" v-if="winRateType === WIN_RATE_TYPE.SINGLE">
                        <v class="lj">中奖概率</v>
                        <v class="dd">
                            <v class="ckq hm0">
                                <input
                                    @blur="D9"
                                    @input="L"
                                    cursorSpacing="100"
                                    :data-index="index"
                                    data-max="100"
                                    :data-path="'localPrizeList[' + index + '].winRateDecimal'"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.winRateDecimal || null"
                                />
                                <text class="v6">%</text>
                            </v>
                            <v class="asj" v-if="item.winRateDecimal">每{{ item.denominator }}人抽奖将有{{ item.molecular }}人中奖</v>
                        </v>
                    </v>
                </v>

                <v class="hmw" v-if="item.prizeType === LUCKY_DRAWING_PRIZE_TYPE.CUSTOM">
                    <v class="hmx">
                        <v class="left">
                            <a src="wx/9c42" vClass="hm3"></a>
                            奖品{{ index + 1 }}：自定义奖品
                        </v>
                        <v class="right">
                            <v @tap.native="D8($event, { index })" class="dyo" :data-index="index">删除</v>
                        </v>
                    </v>
                    <v class="hmy ctp">
                        <v class="lj">奖品名称</v>
                        <v class="dd">
                            <v class="ckq">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    cursorSpacing="100"
                                    :data-path="'localPrizeList[' + index + '].customPrizeName'"
                                    maxlength="12"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    :value="item.customPrizeName"
                                />
                            </v>
                        </v>
                    </v>
                    <v class="hmy">
                        <v class="lj">兑换期限</v>
                        <v class="dd">
                            <v class="ckq hm0">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    cursorSpacing="100"
                                    data-max="99"
                                    data-max-message="兑换期限必须小于等于99天"
                                    :data-path="'localPrizeList[' + index + '].redeemDays'"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.redeemDays || null"
                                />
                                <text class="v6">天内</text>
                            </v>
                        </v>
                    </v>
                    <v class="hmy ctp">
                        <v class="lj">奖品数量</v>
                        <v class="dd">
                            <v class="ckq">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    cursorSpacing="100"
                                    data-max="9999"
                                    data-max-message="奖品数量上限为9999"
                                    :data-path="'localPrizeList[' + index + '].totalQuantity'"
                                    placeholder="请输入奖品数量"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.totalQuantity || null"
                                />
                            </v>
                        </v>
                    </v>
                    <v class="hmy ctp">
                        <v class="lj">兑奖微信</v>
                        <v class="dd">
                            <v class="ckq">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    cursorSpacing="100"
                                    :data-path="'localPrizeList[' + index + '].redeemWx'"
                                    placeholder="请输入微信/手机号"
                                    placeholderClass="c"
                                    :value="item.redeemWx"
                                />
                            </v>
                            <v class="lq">(获奖人会添加微信联系您领奖)</v>
                        </v>
                    </v>
                    <v class="hmy hm2">
                        <v class="lj">
                            <text>奖品图片</text>
                            <v class="ak1">(选填)</v>
                        </v>
                        <ee
                            canEdit
                            useDefaultUpload
                            @onGalleryUrlChange="changePrizePics($event, { path: 'localPrizeList[' + index + '].prizePics' })"
                            :data-path="'localPrizeList[' + index + '].prizePics'"
                            :galleryUrl="item.prizePics"
                            :itemBorderRadius="8"
                            :itemHeight="116"
                            :itemWidth="116"
                            :length="1"
                        ></ee>
                    </v>
                    <v class="hmy" v-if="winRateType === WIN_RATE_TYPE.SINGLE">
                        <v class="lj">中奖概率</v>
                        <v class="dd">
                            <v class="ckq hm0">
                                <input
                                    @blur="D9"
                                    @input="L"
                                    cursorSpacing="100"
                                    :data-index="index"
                                    data-max="100"
                                    :data-path="'localPrizeList[' + index + '].winRateDecimal'"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.winRateDecimal || null"
                                />
                                <text class="v6">%</text>
                            </v>
                            <v class="asj" v-if="item.winRateDecimal">每{{ item.denominator }}人抽奖将有{{ item.molecular }}人中奖</v>
                        </v>
                    </v>
                </v>
            </block>
        </v>
        <v class="hm4">
            <v
                @tap.native="D4($event, { type: LUCKY_DRAWING_PRIZE_TYPE.CTPFRC })"
                :class="'a1a ' + (localPrizeList.length >= LUCKY_DRAWING_MAX_PRIZES_NUM ? 'b' : '')"
                :data-type="LUCKY_DRAWING_PRIZE_TYPE.CTPFRC"
            >
                满减券
            </v>
            <v
                @tap.native="D4($event, { type: LUCKY_DRAWING_PRIZE_TYPE.CTPNLC })"
                :class="'a1a ' + (localPrizeList.length >= LUCKY_DRAWING_MAX_PRIZES_NUM ? 'b' : '')"
                :data-type="LUCKY_DRAWING_PRIZE_TYPE.CTPNLC"
            >
                无门槛券
            </v>
            <v
                @tap.native="D4($event, { type: LUCKY_DRAWING_PRIZE_TYPE.CUSTOM })"
                :class="'a1a ' + (localPrizeList.length >= LUCKY_DRAWING_MAX_PRIZES_NUM ? 'b' : '')"
                :data-type="LUCKY_DRAWING_PRIZE_TYPE.CUSTOM"
            >
                自定义奖品
            </v>
        </v>
        <v class="ha">
            <v class="hmq">
                <v class="hmr">
                    <v class="lj">
                        当前中奖率
                        <text class="gq">{{ luckyRate }}</text>
                        <text>%</text>
                    </v>
                </v>
                <v class="pg">
                    <v data-back @tap.native="D_" class="btn c88">上一步</v>
                    <v @tap.native="D_" class="btn lm">下一步</v>
                </v>
            </v>
            <t></t>
        </v>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import __wtu_imp_t from '../../../../e/b4/a/a';
import m from '../../../../e/b4/c/a';
import ee from '../../../../e/bx/a';
import an from '../../../../e/ep/b';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../@babel/runtime/a');
var a = require('../../../../c');
var i = require('../../../c');
var r = {
    normal: i.L.PFPNLC,
    reduction: i.L.CTPFRC,
    custom: i.L.CUSTOM
};
var o = e(
    e(
        e({}, i.L.CTPFRC, {
            prizeType: i.L.CTPFRC,
            couponDiscountAmountYuan: '',
            couponDurationDays: '',
            totalQuantity: ''
        }),
        i.L.CTPNLC,
        {
            prizeType: i.L.CTPNLC,
            couponMinAmountYuan: '',
            couponDiscountAmountYuan: '',
            couponDurationDays: '',
            totalQuantity: ''
        }
    ),
    i.L.CUSTOM,
    {
        prizeType: i.L.CUSTOM,
        customPrizeName: '',
        redeemDays: '',
        redeemWx: '',
        prizePics: [],
        totalQuantity: ''
    }
);
(0, a.p)({
    b: [a.a, i.bK, a.s],
    p: {
        lotteryInfo: [
            3,
            {},
            function (e) {
                this.s(t({}, e));
            }
        ],
        prizeList: [4, []]
    },
    lifetimes: {
        attached() {
            var { prizeList: t } = this;
            this.s({
                localPrizeList: t
            });
            this.D2();
            this.D7();
        }
    },
    d: {
        LUCKY_DRAWING_MAX_PRIZES_NUM: i.bL,
        LUCKY_DRAWING_PRIZE_TYPE: i.L,
        WIN_RATE_TYPE: i.bE,
        prizeListNum: 0,
        prizeTotalCount: 0,
        luckyRate: 0,
        basicFormula: {
            canUseRedPacketBudget: false,
            remainRedPacketBudgetAmt: 0,
            platformCouponMaxAmt: 0
        },
        currentType: 'normal',
        currentIndex: 0,
        prizeSetData: {},
        showPrizeSetDialog: false,
        localPrizeList: [],
        winRateType: void 0,
        totalWinRateDecimal: void 0,
        lotteryId: ''
    },
    m: {
        D2() {
            var { localPrizeList: t, winRateType: e, totalWinRateDecimal: a } = this;
            this.s({
                luckyRate: (0, i.bI)(t, e, a)
            });
        },
        D3(t) {
            var { type: e } = (0, a.g)(t);
            var { prizeListNum: o } = this;
            if (o >= i.bL) {
                return this.$showToast({
                    title: '奖品数量已达' + i.bL + '个上限，请删除后再添加'
                });
            }
            this.s({
                showPrizeSetDialog: true,
                currentType: e,
                prizeSetData: {
                    prizeType: r[e]
                }
            });
        },
        D4(t) {
            var { localPrizeList: e } = this;
            if (!(e.length >= i.bL)) {
                var { type: r } = (0, a.g)(t);
                this.s({
                    localPrizeList: this.localPrizeList.concat(this.D5(r))
                });
                this.D2();
            }
        },
        D5: (e) => t({}, o[e]),
        D6(t) {
            var { path: r } = (0, a.g)(t);
            if (this.basicFormula.remainRedPacketBudgetAmt) {
                this.s(e({}, r, i.L.PFPNLC));
            }
        },
        D7: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/lottery/bis/get_lottery_formula',
                        $c: true,
                        $e: true
                    })
                    .catch(a.e),
                function (e) {
                    if (e && e.result) {
                        var { canUseRedPacketBudget: i, remainRedPacketBudgetAmt: r, platformCouponMaxAmt: o } = e.result;
                        that.s({
                            basicFormula: {
                                canUseRedPacketBudget: i,
                                remainRedPacketBudgetAmt: r,
                                remainRedPacketBudgetAmtYuan: +a.N.price(r, 100),
                                platformCouponMaxAmt: o,
                                platformCouponMaxAmtYuan: +a.N.price(o, 100)
                            }
                        });
                    }
                }
            );
        }),
        D8: (0, a._)(function (t) {
            var that = this;
            return (0, a.f)(
                that
                    .$showModal({
                        title: '确定要删除该奖品吗？',
                        content: '删除后不可撤销，需重新创建',
                        cancelText: '确定',
                        confirmText: '再想想'
                    })
                    .catch(a.e),
                function (i) {
                    if (i && i.cancel) {
                        var { index: r } = (0, a.g)(t);
                        that.s({
                            localPrizeList: that.localPrizeList.filter((t, e) => e !== r)
                        });
                    }
                }
            );
        }),
        changePrizePics(t) {
            var { galleryUrl: i = [], path: r } = (0, a.g)(t);
            i.forEach((t) => (t.showChangeHint = false));
            this.s(e({}, r, i));
        },
        D9(t) {
            this.handleStandardBlur(t);
            var { path: i, index: r } = (0, a.g)(t);
            var o = (0, a.k)(this, i);
            var s = Math.max(0, +o);
            var n = 100;
            if (s > 0) {
                for (; s < 1; ) {
                    s *= 10;
                    n *= 10;
                }
            }
            this.s(e(e({}, 'localPrizeList[' + r + '].molecular', s), 'localPrizeList[' + r + '].denominator', n));
            this.D2();
        },
        D_: (0, a._)(function (t) {
            var e = false;
            var that = this;
            var { back: o } = (0, a.g)(t);
            var { lotteryId: s, localPrizeList: n } = that;
            return (0, a.d)(
                function () {
                    if (!o) {
                        return that.validate()
                            ? (0, a.a8)(
                                  that.$baseRequest({
                                      url: '/api/ktt_gameplay/lottery/bis/batch_add_prize',
                                      $c: true,
                                      $s: true,
                                      data: {
                                          lotteryId: s,
                                          lotteryPrizeList: n.map((t) => i.bH.viewToSource(t))
                                      }
                                  })
                              )
                            : void (e = true);
                    }
                },
                function (t) {
                    if (e) {
                        return t;
                    }
                    if (o || that.validate()) {
                        that.t('prizeSetted', {
                            back: o,
                            prizeList: that.localPrizeList
                        });
                    }
                }
            );
        }),
        validate() {
            var { localPrizeList: t, winRateType: e, luckyRate: r } = this;
            var o = new a.bN();
            this.go(o, t.length);
            if (e === i.bE.SINGLE) {
                o.add(
                    'required',
                    t.every((t) => t.winRateDecimal),
                    '中奖概率不可为空'
                );
            }
            o.add('maxValue', r, 100, '中奖概率不可超过100%');
            var s = o.validate();
            if (s) {
                this.$showToast({
                    title: s
                });
            }
            return !s;
        }
    }
});
</script>
<style>
.pg {
    justify-content: space-between;
}
.pg,
.pg .btn {
    align-items: center;
    display: flex;
}
.pg .btn {
    background-color: #07c160;
    border: 2rpx solid #07c160;
    border-radius: 8rpx;
    color: #fff;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 86rpx;
    margin-left: 24rpx;
}
.pg .btn:first-child {
    margin-left: 0;
}
.pg .btn.b {
    opacity: 0.5;
}
.pg .c88 {
    color: #07c160;
}
.ha,
.pg .c88 {
    background-color: #fff;
}
.ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 10;
}
.ha .pg {
    padding: 24rpx;
}
.c {
    color: #9c9c9c;
}
.hmq,
.hmq .hmr {
    display: flex;
}
.hmq .hmr {
    flex-direction: column;
    flex-shrink: 0;
    justify-content: center;
    padding: 24rpx;
}
.hmq .hmr .lj {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
}
.hmq .hmr .lj text {
    color: #ff6722;
    font-weight: 700;
    vertical-align: initial;
}
.hmq .hmr .lj .gq {
    font-size: 36rpx;
    margin-left: 8rpx;
}
.hmq .hmr .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.hmq .pg {
    flex-grow: 1;
}
.buj,
.dyo {
    display: flex;
}
.dyo {
    align-items: center;
    border: 2rpx solid hsla(0, 0%, 61%, 0.5);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 44rpx;
    justify-content: center;
    width: 82rpx;
}
.efm {
    font-size: 32rpx;
}
.hms {
    color: #151516;
}
.a5d {
    font-weight: 700;
}
.hmt {
    color: #58595b;
}
.hmu {
    color: #9c9c9c;
}
.d55 {
    font-size: 28rpx;
}
.q_ {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.hi1 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 32rpx 28rpx;
}
.hi1 .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 16rpx;
}
.a- {
    background: #fff;
    padding: 16rpx 32rpx 0;
}
.a- .hmw {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 16rpx;
}
.a- .hmx {
    align-items: center;
    height: 100rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.a- .hmx,
.a- .hmy {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.a- .hmy {
    color: #151516;
    font-size: 30rpx;
    margin-left: 24rpx;
    padding: 24rpx 0;
}
.a- .hmy:first-child {
    margin-top: 0;
}
.a- .hmy.ctp .lj {
    line-height: 46rpx;
}
.a- .hmy.ctp .ckq {
    border: none;
    height: 46rpx;
    padding-left: 0;
}
.a- .hmy.hmz {
    padding-bottom: 32rpx;
    padding-top: 32rpx;
}
.a- .hmy.hmz,
.a- .hmy.hmz .lj {
    line-height: 36rpx;
}
.a- .hmy .lj {
    flex-shrink: 0;
    line-height: 66rpx;
    width: 160rpx;
}
.a- .hmy .lj .ak1 {
    color: #58595b;
    font-size: 26rpx;
}
.a- .hmy .dd {
    flex-grow: 1;
}
.a- .hmy .ckq {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 66rpx;
    padding: 0 16rpx;
}
.a- .hmy .ckq.hm0 {
    width: 218rpx;
}
.a- .hmy .ckq.em1 {
    margin-left: 16rpx;
}
.a- .hmy .ckq text {
    color: #58595b;
    flex-shrink: 0;
}
.a- .hmy .ckq .eo {
    margin-right: 12rpx;
}
.a- .hmy .ckq .v6 {
    margin-left: 12rpx;
}
.a- .hmy .ckq .hm1 {
    color: #ff6722;
}
.a- .hmy .ali {
    align-items: center;
    display: flex;
    line-height: 36rpx;
    margin-top: 20rpx;
}
.a- .hmy .ali:first-child {
    margin-top: 0;
}
.a- .hmy .ali .r8 {
    margin-right: 12rpx;
}
.a- .hmy .asj,
.a- .hmy .lq {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.a- .hmy .asj {
    margin-top: 16rpx;
}
.a- .hm2 .lj {
    display: flex;
    flex-direction: column;
    justify-content: center;
    line-height: 1;
}
.a- .hm2 .lj .ak1 {
    margin-top: 12rpx;
}
.a- .left {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
}
.a- .hm3 {
    height: 44rpx;
    margin-right: 12rpx;
    width: 44rpx;
}
.hm4 {
    background-color: #fff;
    justify-content: space-between;
    padding: 32rpx;
}
.a1a,
.hm4 {
    align-items: center;
    display: flex;
}
.a1a {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    font-size: 28rpx;
    height: 72rpx;
    justify-content: center;
    width: 212rpx;
}
.a1a::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/91cd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 24rpx;
    margin-right: 8rpx;
    width: 24rpx;
}
</style>
