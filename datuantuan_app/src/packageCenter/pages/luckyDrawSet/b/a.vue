<template>
    <view>
        <v class="aiy cts">
            <v class="b4s ctp">
                <text class="baf">抽奖效果预览</text>
            </v>
            <v class="ctr">
                <v class="hmm">
                    <v class="t">
                        <v class="h">
                            <a :src="currentUserInfo.avatar"></a>
                        </v>
                        <text class="j">{{ currentUserInfo.nickName }}</text>
                        的幸运抽奖
                    </v>
                    <v class="hmn">
                        <v class="bl_">{{ lotteryInfo.expiredAtStr }} 结束</v>
                        <v class="a-">
                            <v class="hmo" v-for="(item, index) in prizes" :key="index">
                                <a :src="item.prizeLogo" vClass="un"></a>

                                <v class="bd">{{ item.prizeName }}</v>

                                <v class="hmp" v-if="item.prizeLevel">{{ item.prizeLevel }}</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </v>
        <!-- parse <include src="../../../a/f/a.wxml"></include> -->
        <block>
            <v class="aiy ctt">
                <v class="b4s ctp">
                    <text class="baf">奖品</text>
                    <block v-if="showWinCount">
                        <v class="ctq">
                            还剩
                            <text>{{ lotteryInfo.statsData.restPrizeQuantity }}</text>
                            /{{ lotteryInfo.statsData.allPrizeQuantity }} 份
                        </v>
                        <v @tap.native="handleConfirm" class="aa">奖品核销</v>
                    </block>
                </v>
                <v class="ctr">
                    <kf :item="item" :itemClass="'bc ' + (index === 0 ? 'uh' : '')" :showWinCount="showWinCount" v-for="(item, index) in prizeList" :key="index"></kf>
                </v>
            </v>
            <v class="aiy ctu">
                <v class="b4s ctp">
                    <text class="baf">抽奖规则</text>
                </v>
                <v class="ctr">
                    <v class="vy">
                        <text class="lj">开奖方式</text>
                        <text class="lk">{{ LUCKY_DRAWING_METHODS_MAP[lotteryInfo.drawMethod].label }}</text>
                    </v>
                    <v class="vy">
                        <text class="lj">抽奖名称</text>
                        <text class="lk">{{ lotteryInfo.lotteryName || '默认活动名称' }}</text>
                    </v>
                    <v class="vy">
                        <text class="lj">抽奖资格</text>
                        <text class="lk">{{ LUCKY_DRAWING_JOIN_TYPE_MAP[lotteryInfo.participateUserType].label }}</text>
                    </v>
                    <v class="vy">
                        <text class="lj">总中奖率</text>
                        <text class="lk">
                            {{ luckyRate }}%(
                            <block v-if="lotteryInfo.winRateType === WIN_RATE_TYPE.EQUAL">所有奖品中奖率相同</block>
                            <block v-else>每个奖品单独设置中奖率</block>
                            )
                        </text>
                    </v>
                    <v class="vy">
                        <text class="lj">截止时间</text>
                        <text class="lk">{{ lotteryInfo.expiredAtStr }}</text>
                    </v>
                    <v class="vy">
                        <text class="lj">奖品总数</text>
                        <text class="lk">{{ prizeTotalCount }}</text>
                    </v>
                    <v class="vy">
                        <text class="lj">中奖加权规则</text>
                        <text class="lk">
                            <block v-if="lotteryInfo.lotteryWeightedRuleCode === 1">
                                近{{ lotteryInfo.daysConsumptionAmount.timeDiff }}天消费金额满{{ lotteryInfo.daysConsumptionAmount.consumptionAmountYuan }}元的团员中奖率提升{{
                                    lotteryInfo.daysConsumptionAmount.multiple
                                }}倍；
                            </block>
                            <block v-else>无</block>
                        </text>
                    </v>
                </v>
            </v>
        </block>
        <v class="b39">请检查设置内容，确认无误后点击[确认创建]</v>
        <v class="ha">
            <v class="pg">
                <v @tap.native="cG($event, { eventName: 'back' })" class="btn c88" data-event-name="back">返回修改</v>
                <v @tap.native="D0" class="btn">确认创建</v>
            </v>
            <t></t>
        </v>
        <i customWXContentSlot overDialog wxModal id="createConfirmModal">
            <v class="eov">
                <v class="vy">
                    <text class="lj">开奖方式</text>
                    <text class="lk">{{ LUCKY_DRAWING_METHODS_MAP[lotteryInfo.drawMethod].label }}</text>
                </v>
                <v class="vy">
                    <text class="lj">抽奖资格</text>
                    <text class="lk">{{ LUCKY_DRAWING_JOIN_TYPE_MAP[lotteryInfo.participateUserType].label }}</text>
                </v>
                <v class="vy">
                    <text class="lj">总中奖率</text>
                    <text class="lk">
                        {{ luckyRate }}%
                        <block v-if="lotteryInfo.winRateType === WIN_RATE_TYPE.EQUAL">(所有奖品中奖率相同)</block>
                    </text>
                </v>
                <v class="vy">
                    <text class="lj">截止时间</text>
                    <text class="lk">{{ lotteryInfo.expiredAtStr }}</text>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../../../../e/cl/b';
import __wtu_imp_t from '../../../../e/b4/a/a';
import kf from '../../../b/e/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var i = require('../../../c');
var a = require('../../../$/kw');
var r = {
    0: '一',
    1: '二',
    2: '三',
    3: '四',
    4: '五'
};
(0, e.p)({
    b: [a.c, e.dM],
    p: {
        lotteryInfo: [3, {}],
        prizeList: [4, []],
        isModify: [2, false]
    },
    lifetimes: {
        attached() {
            var { prizeList: a, lotteryInfo: o } = this;
            var s = 0;
            var n = a.map((a) => {
                var { prizeType: r, couponDiscountAmountYuan: o, couponMinAmountYuan: n, customPrizeName: c } = a;
                s += +a.totalQuantity;
                var [L, u] = ['', ''];
                if ([i.L.PFPNLC, i.L.CTPNLC].includes(r)) {
                    (L = o + '元无门槛'), (u = (0, e.u)('wx/9366'));
                } else {
                    [i.L.PFPFRC, i.L.CTPFRC].includes(r)
                        ? ((L = n + '减' + o + '元券'), (u = (0, e.u)('wx/9366')))
                        : r === i.L.CUSTOM && ((L = c.slice(0, 6)), (u = (0, e.u)('wx/c589')));
                }
                return t(
                    t({}, a),
                    {},
                    {
                        prizeName: L,
                        prizeLevel: '',
                        prizeLogo: u
                    }
                );
            });
            if (o.winRateType === i.bE.SINGLE) {
                n = n
                    .sort((t, e) => t.winRateDecimal - e.winRateDecimal)
                    .map((e, i) =>
                        t(
                            t({}, e),
                            {},
                            {
                                prizeLevel: r[i] + '等奖'
                            }
                        )
                    );
            }
            var c = n.slice(0, 3).concat([
                {
                    prizeName: '幸运签',
                    prizeLevel: o.winRateType === i.bE.SINGLE ? '谢谢参与' : '',
                    prizeLogo: (0, e.u)('wx/68e2')
                }
            ]);
            this.s({
                prizes: c,
                prizeList: n,
                prizeTotalCount: s,
                luckyRate: (0, i.bI)(n, o.winRateType, o.totalWinRateDecimal)
            });
        }
    },
    d: {
        LUCKY_DRAWING_PLAYING_STYLE: i.bA,
        LUCKY_DRAWING_PLAYING_STYLE_MAP: i.bB,
        LUCKY_DRAWING_JOIN_TYPE: i.bs,
        LUCKY_DRAWING_JOIN_TYPE_MAP: i.bC,
        LUCKY_DRAWING_SHARE_CHANCE: i.bD,
        LUCKY_DRAWING_SHARE_CHANCE_MAP: i.bF,
        LUCKY_DRAWING_METHODS_MAP: i.bu,
        WIN_RATE_TYPE: i.bE,
        prizes: [],
        prizeTotalCount: 0,
        luckyRate: 0
    },
    startLock: false,
    m: {
        D0: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$showModal({
                        id: 'createConfirmModal',
                        title: '确认' + (that.isModify ? '修改' : '创建') + '幸运抽奖吗？',
                        cancelText: '再想想',
                        confirmText: '确认'
                    })
                    .catch(e.e),
                function (e) {
                    if (e && e.confirm) {
                        that.D1();
                    }
                }
            );
        }),
        D1() {
            var that = this;
            if (!this.startLock) {
                this.startLock = true;
                this.$showLoading();
                var {
                    lotteryInfo: { lotteryId: i }
                } = this;
                this.$baseRequest({
                    url: '/api/ktt_gameplay/lottery/bis/start',
                    $c: true,
                    $s: true,
                    $e: true,
                    data: {
                        lotteryId: i
                    }
                })
                    .then(
                        (0, e._)(function () {
                            that.$hideLoading();
                            return (0, e.f)(
                                (0, e.aj)({
                                    title: (that.isModify ? '修改' : '创建') + '成功'
                                }),
                                function () {
                                    that.startLock = false;
                                    (0, e.dz)({
                                        url: e.L.myLuckyLottery,
                                        params: {
                                            lottery_id: i
                                        }
                                    });
                                }
                            );
                        })
                    )
                    .catch((t) => {
                        this.$hideLoading();
                        this.$showToast({
                            title: t.errorMsg || '网络繁忙，请稍后重试~'
                        });
                        this.startLock = false;
                    });
            }
        }
    }
});
</script>
<style>
.aiy .ctr .item {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    min-height: 96rpx;
    padding: 0 32rpx;
}
.aiy .ctr .item:first-child {
    border-top: none;
}
.aiy .ctr .item .lj {
    color: #151516;
    flex-shrink: 0;
}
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
.aiy {
    background-color: #fff;
    line-height: 1;
    margin-top: 24rpx;
}
.aiy:first-child {
    margin-top: 0;
}
.aiy .b4s {
    min-height: 96rpx;
    padding: 0 32rpx;
}
.aiy .b4s:not(.ctp) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.aiy .b4s {
    align-items: center;
    display: flex;
}
.aiy .b4s .baf {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.aiy .b4s .ctq {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 32rpx;
    margin-left: 8rpx;
}
.aiy .b4s .ctq text {
    color: #58595b;
}
.aiy .b4s .aa {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    padding: 0 12rpx;
}
.aiy .ctr {
    padding: 0 32rpx;
}
.cts .ctr,
.ctt .ctr,
.ctu .ctr {
    padding-bottom: 32rpx;
}
.bc {
    margin-top: 16rpx;
}
.bc.uh {
    margin-top: 0;
}
.vy {
    display: flex;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 24rpx;
}
.vy:first-child {
    margin-top: 0;
}
.vy .lj {
    color: #58595b;
    flex-shrink: 0;
    width: 244rpx;
}
.vy .lk {
    color: #151516;
    flex-grow: 1;
}
.b39 {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    padding: 32rpx;
    text-align: center;
}
.eov {
    padding-top: 12rpx;
    text-align: left;
}
.eov .vy .lj {
    width: 150rpx;
}
.hmm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c588.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 654rpx;
    line-height: 1;
    margin: 0 auto;
    position: relative;
    text-align: center;
    width: 400rpx;
}
.hmm .t {
    color: #fff;
    display: flex;
    font-size: 16rpx;
    justify-content: center;
    line-height: 24rpx;
    padding-top: 18rpx;
    width: 100%;
}
.hmm .h {
    border-radius: 4rpx;
    overflow: hidden;
    position: relative;
}
.hmm .h::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.hmm .h,
.hmm .h image {
    height: 24rpx;
    width: 24rpx;
}
.hmm .h image {
    border-radius: 4rpx;
    display: block;
}
.hmm .j {
    margin: 0 6rpx;
}
.hmm .hmn {
    bottom: 104rpx;
    left: 12rpx;
    position: absolute;
    width: 375rpx;
}
.hmm .bl_ {
    color: #dd9879;
    font-size: 12rpx;
    line-height: 1;
    margin-bottom: 12rpx;
}
.hmm .a-,
.hmm .hmo {
    display: flex;
}
.hmm .hmo {
    align-items: center;
    flex: 1;
    flex-direction: column;
    justify-content: center;
}
.hmm .un {
    height: 54rpx;
    margin-bottom: 8rpx;
    width: 54rpx;
}
.hmm .bd {
    color: #873916;
    font-size: 14rpx;
    font-weight: 700;
    margin-bottom: 6rpx;
}
.hmm .hmp {
    color: #dd9879;
    font-size: 12rpx;
}
</style>
