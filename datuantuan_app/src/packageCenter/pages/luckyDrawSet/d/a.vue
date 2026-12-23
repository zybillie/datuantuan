<template>
    <view>
        <v class="aiy">
            <v class="b4s">
                <text class="baf">抽奖规则</text>
            </v>
            <v class="ctr">
                <v @tap.native="setDataBooleanChange($event, { path: 'showDrawTypePanel' })" class="item" data-path="showDrawTypePanel">
                    <text class="lj">抽奖玩法</text>
                    <v class="dd" v-if="LUCKY_DRAWING_METHODS_MAP[drawMethod]">
                        <text class="lk">{{ LUCKY_DRAWING_METHODS_MAP[drawMethod].label }}</text>
                    </v>
                    <v class="d"></v>
                </v>
                <v class="item">
                    <text class="lj">抽奖名称</text>
                    <v class="dd">
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="cx1"
                            data-maxlength="17"
                            data-maxlength-message="最多可以输入17个字符"
                            data-path="lotteryName"
                            placeholder="请输入抽奖名称"
                            :value="lotteryName"
                        />
                    </v>
                </v>
                <v @tap.native="Ej($event, { path: 'showParticipateTypePanel' })" class="item" data-path="showParticipateTypePanel">
                    <text class="lj">抽奖资格</text>
                    <v class="dd" v-if="LUCKY_DRAWING_JOIN_TYPE_MAP[participateUserType]">
                        <text :class="'lk ' + (onlySpecifyType ? 'c87' : '')">
                            <block v-if="participateUserType === LUCKY_DRAWING_JOIN_TYPE.partCustomer && LUCKY_DRAWING_JOIN_TIME_TYPE_MAP[participateUserTimeType]">
                                {{ LUCKY_DRAWING_JOIN_TIME_TYPE_MAP[participateUserTimeType].value }}
                            </block>
                            {{ LUCKY_DRAWING_JOIN_TYPE_MAP[participateUserType].label }}
                        </text>
                    </v>
                    <v class="c" v-else>请选择抽奖资格</v>
                    <v class="d"></v>
                </v>
                <v
                    @tap.native="setDataBooleanChange($event, { path: 'showDrawPercentTypePanel' })"
                    :class="'item ' + (winRateType === WIN_RATE_TYPE.EQUAL ? 'hm8' : '')"
                    data-path="showDrawPercentTypePanel"
                >
                    <text class="lj">中奖率</text>
                    <v class="dd">
                        <text class="lk">{{ LUCKY_DRAWING_WIN_RATE_TYPE_MAP[winRateType].label }}</text>
                    </v>
                    <v class="d"></v>
                </v>
                <v class="hm9" v-if="winRateType === WIN_RATE_TYPE.EQUAL">
                    <v class="buj dzf o5">
                        <v class="hm5 hm7">设置总中奖率</v>
                        <v class="buj dzf o5 dly hm6">
                            <input @blur="D9" @input="L" class="dq6" data-path="totalWinRateDecimal" placeholder="请输入" type="digit" :value="totalWinRateDecimal" />
                            %
                        </v>
                    </v>
                    <v class="asj" v-if="totalWinRateDecimal">每{{ denominator }}人抽奖将有{{ molecular }}人中奖，奖品随机</v>
                </v>
                <v class="item">
                    <text class="lj">截止时间</text>
                    <v class="dd">
                        <g3
                            @change="handleStandardBlur($event, { path: 'expiredAtStr' })"
                            customTextColor="#58595b"
                            data-path="expiredAtStr"
                            :showText="expiredAtStr ? '' : '请输入抽奖截止时间'"
                            :value="expiredAtStr"
                        ></g3>
                    </v>
                    <v class="d"></v>
                </v>
            </v>
        </v>
        <v class="aiy">
            <v class="b4s g3v">
                <text class="baf">中奖加权规则</text>
            </v>
            <v class="b7f">
                <v class="ai2">
                    <v @tap.native="Ea($event, { type: '1' })" class="left" data-type="1">
                        <m :select="lotteryWeightedRuleCode === 1"></m>
                    </v>
                    <v class="blz">
                        <picker @change="Eb" class="hm_" :range="ruleDayOptions" rangeKey="label" :value="daysConsumptionAmount.ruleDayIndex">
                            <v class="bzn">
                                {{ ruleDayOptions[daysConsumptionAmount.ruleDayIndex].label }}
                                <v class="d"></v>
                            </v>
                        </picker>
                        消费金额满
                        <v class="hm-">
                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                class="g5"
                                cursorSpacing="50"
                                data-path="daysConsumptionAmount.consumptionAmountYuan"
                                placeholder="请输入"
                                type="digit"
                                :value="daysConsumptionAmount.consumptionAmountYuan"
                            />
                        </v>
                        元的团员中奖率提升
                        <text class="ll">5</text>
                        倍
                    </v>
                </v>
            </v>
        </v>
        <v class="ha">
            <v class="pg">
                <v @tap.native="Ed" class="btn">下一步</v>
            </v>
            <t></t>
        </v>
        <wp
            @close="
                setDataBooleanChange($event, {
                    options: 'participateTypeOptions',
                    path: 'showParticipateTypePanel',
                    rangeTypePath: 'participateUserTimeType',
                    typePath: 'participateUserType'
                })
            "
            @confirm="
                handleTypeSelect($event, {
                    options: 'participateTypeOptions',
                    path: 'showParticipateTypePanel',
                    rangeTypePath: 'participateUserTimeType',
                    typePath: 'participateUserType'
                })
            "
            data-options="participateTypeOptions"
            data-path="showParticipateTypePanel"
            data-range-type-path="participateUserTimeType"
            data-type-path="participateUserType"
            :options="participateTypeOptions"
            :show="showParticipateTypePanel"
            title="抽奖资格"
            :type="participateUserType"
        ></wp>
        <wp
            @close="setDataBooleanChange($event, { path: 'showDrawTypePanel', typePath: 'drawMethod' })"
            @confirm="handleTypeSelect($event, { path: 'showDrawTypePanel', typePath: 'drawMethod' })"
            data-path="showDrawTypePanel"
            data-type-path="drawMethod"
            :options="drawTypeOptions"
            :show="showDrawTypePanel"
            title="开奖方式"
            :type="drawMethod"
        ></wp>
        <wp
            @close="setDataBooleanChange($event, { path: 'showDrawPercentTypePanel', typePath: 'winRateType' })"
            @confirm="handleTypeSelect($event, { path: 'showDrawPercentTypePanel', typePath: 'winRateType' })"
            data-path="showDrawPercentTypePanel"
            data-type-path="winRateType"
            :options="drawPercentOptions"
            :show="showDrawPercentTypePanel"
            title="中奖率"
            :type="winRateType"
        ></wp>
        <wp
            @close="setDataBooleanChange($event, { path: 'showShareChanceTypePanel', typePath: 'shareChanceType' })"
            @confirm="handleTypeSelect($event, { path: 'showShareChanceTypePanel', typePath: 'shareChanceType' })"
            data-path="showShareChanceTypePanel"
            data-type-path="shareChanceType"
            :options="shareChanceTypeOptions"
            :show="showShareChanceTypePanel"
            title="分享得抽奖次数"
            :type="shareChanceType"
        ></wp>
    </view>
</template>

<script>
import __wtu_imp_t from '../../../../e/b4/a/a';
import m from '../../../../e/b4/c/a';
import g3 from '../../../$/ct';
import wp from './b/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var t = require('../../../../@babel/runtime/w');
var a = require('../../../../c');
require('../../../../n/bh/a');
var s = require('../../../c');
(0, a.p)({
    b: [a.s, a.a, s.bM],
    p: {
        lotteryInfo: [
            3,
            {},
            function (e) {
                this.s(t({}, e));
            }
        ],
        onlySpecifyType: [2, false]
    },
    d: {
        LUCKY_DRAWING_PLAYING_STYLE_MAP: s.bB,
        LUCKY_DRAWING_METHODS_MAP: s.bu,
        LUCKY_DRAWING_JOIN_TYPE: s.bs,
        LUCKY_DRAWING_JOIN_TIME_TYPE_MAP: s.bv,
        LUCKY_DRAWING_JOIN_TYPE_MAP: s.bC,
        LUCKY_DRAWING_SHARE_CHANCE: s.bD,
        WIN_RATE_TYPE: s.bE,
        LUCKY_DRAWING_SHARE_CHANCE_MAP: s.bF,
        LUCKY_DRAWING_WIN_RATE_TYPE_MAP: s.bN,
        participateTypeOptions: [s.bs.subscriber, s.bs.partCustomer, s.bs.specify, s.bs.anyone].map((e) =>
            t(
                {
                    value: e
                },
                s.bC[e]
            )
        ),
        shareChanceTypeOptions: [s.bD.once, s.bD.none].map((e) =>
            t(
                {
                    value: e
                },
                s.bF[e]
            )
        ),
        totalWinRateDecimal: '',
        participateUserTimeType: s.bO.week,
        playStyle: s.bA.shaking,
        participateUserType: s.bs.subscriber,
        lotteryName: '',
        expiredAtStr: '',
        shareChanceType: s.bD.none,
        showParticipateTypePanel: false,
        showShareChanceTypePanel: false,
        showDrawPercentTypePanel: false,
        showDrawTypePanel: false,
        molecular: 0,
        denominator: 100,
        winRateType: s.bE.SINGLE,
        drawMethod: 1,
        lotteryWeightedRuleCode: '',
        daysConsumptionAmount: {
            ruleDayIndex: 3,
            consumptionAmountYuan: ''
        },
        ruleDayOptions: s.bP,
        ruleDayIndex: 1,
        drawTypeOptions: [
            {
                value: 1,
                label: '实时开奖',
                desc: '用户抽奖后立即出中奖结果'
            },
            {
                value: 2,
                label: '非实时开奖',
                desc: '用户抽奖后获得抽奖码，活动结束后公布中奖的抽奖号码，中奖用户凭抽奖码兑奖'
            }
        ],
        drawPercentOptions: [
            {
                value: s.bE.SINGLE,
                label: '每个奖品单独设置中奖率',
                desc: '系统将根据设置的概率自动将奖品分成1-5等奖'
            },
            {
                value: s.bE.EQUAL,
                label: '所有奖品中奖率相同',
                desc: '需设置总中奖率'
            }
        ],
        viewController: {
            shareChanceType: {
                visible: true,
                editable: true,
                disabledMsg: ''
            }
        }
    },
    saveLock: false,
    m: {
        handleTypeSelect(t) {
            var { typePath: s, type: i, index: r, rangeValue: o, rangeId: n, options: l, rangeTypePath: h } = (0, a.g)(t);
            this.s(Object.assign(e({}, s, i), l && void 0 !== n ? e(e({}, l + '[' + r + '].rangeValue', o), '' + h, n) : {}));
            if ('participateUserType' === s) {
                this.Ef('shareChanceType');
            }
        },
        Ea(e) {
            var { type: t } = (0, a.g)(e);
            var s = parseInt(t, 10);
            this.s({
                lotteryWeightedRuleCode: s === this.lotteryWeightedRuleCode ? '' : s
            });
        },
        Eb(e) {
            var { value: t } = (0, a.g)(e);
            this.s({
                'daysConsumptionAmount.ruleDayIndex': t
            });
        },
        Ec() {
            if (this.Eg('shareChanceType')) {
                this.s({
                    showShareChanceTypePanel: true
                });
            }
        },
        Ed() {
            if (this.validate() && !this.saveLock) {
                this.saveLock = true;
                this.$showLoading();
                var e = s.bG.viewToSource(
                    t(
                        {
                            lotteryId: this.lotteryInfo.lotteryId
                        },
                        this
                    )
                );
                this.Ee(e)
                    .then((t) => {
                        e.lotteryId = t;
                        this.t('ruleSetted', {
                            lotteryInfo: s.bG.sourceToView(e)
                        });
                        this.$hideLoading();
                        this.saveLock = false;
                    })
                    .catch((e) => {
                        this.$hideLoading();
                        this.$showToast({
                            title: e.errorMsg || '网络繁忙，请稍后重试~'
                        });
                        this.saveLock = false;
                    });
            }
        },
        validate() {
            var { playStyle: e, participateUserType: t, expiredAtStr: s, lotteryWeightedRuleCode: i, daysConsumptionAmount: r, lotteryName: o } = this;
            var n = new a.bN();
            n.add('required', o, '请输入抽奖名称');
            n.add('maxLength', o, 17, '抽奖名称不能超过17个字符');
            this.gl(n, e);
            this.gm(n, t);
            this.gn(n, s);
            n.add('required', 1 !== i || +r.consumptionAmountYuan, '消费金额不可为空');
            var l = n.validate();
            if (l) {
                this.$showToast({
                    title: l
                });
            }
            return !l;
        },
        Ee: (0, a._)(function (e) {
            return (0, a.f)(
                this.$baseRequest({
                    url: '/api/ktt_gameplay/lottery/bis/save',
                    $c: true,
                    $s: true,
                    $e: true,
                    data: e
                }),
                function (e) {
                    if (!(0, a.k)(e || {}, 'result.lotteryId')) {
                        throw new Error();
                    }
                    return e.result.lotteryId;
                }
            );
        }),
        Ef(t) {
            var a = this.viewController[t];
            var i = e({}, 'viewController.' + t, a);
            switch (t) {
                case 'shareChanceType':
                    var { participateUserType: r } = this;
                    r === s.bs.specify
                        ? ((a.editable = false), (a.disabledMsg = '抽奖资格为指定微信群内成员时，不可设置分享得抽奖次数'), (i.shareChanceType = s.bD.none))
                        : ((a.editable = true), (a.disabledMsg = ''));
            }
            this.s(i);
        },
        Eg(e, t) {
            if (void 0 === t) {
                t = false;
            }
            var a = this.viewController[e];
            return (
                !a ||
                (!t &&
                    a.disabledMsg &&
                    this.$showToast({
                        title: a.disabledMsg
                    }),
                a.editable)
            );
        },
        Eh(e) {
            var { prop: t, noToast: s } = (0, a.g)(e);
            return this.Eg(t, s);
        },
        Ei() {
            this.$showModal({
                content: '最多有多少人次参与抽奖',
                showCancel: false,
                confirmText: '知道了',
                isInPage: true
            });
        },
        D9(e) {
            this.handleStandardBlur(e);
            var { totalWinRateDecimal: t } = this;
            var a = Math.max(0, +t);
            var s = 100;
            if (a > 0) {
                for (; a < 1; ) {
                    a *= 10;
                    s *= 10;
                }
            }
            this.s({
                molecular: a,
                denominator: s
            });
        },
        Ej(e) {
            var { onlySpecifyType: t } = this;
            t
                ? this.$showToast({
                      title: '其他类型活动只允许生效一个'
                  })
                : this.setDataBooleanChange(e);
        }
    }
});
</script>
<style>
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
}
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
.aiy .ctr .item .dd {
    flex-grow: 1;
    text-align: right;
}
.aiy .ctr .item .dd .lk {
    color: #58595b;
}
.aiy .ctr .item .dd .lk.c87 {
    color: #9c9c9c;
}
.aiy .ctr .item .c {
    flex-grow: 1;
    text-align: right;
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
.ha {
    background-color: #fff;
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
.d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e46.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.c {
    color: #9c9c9c;
}
.g3v {
    margin-top: 24rpx;
}
.buj {
    display: flex;
}
.dzf {
    justify-content: space-between;
}
.o5 {
    align-items: center;
}
.hm5 {
    font-size: 26rpx;
}
.hm6 {
    font-size: 30rpx;
}
.hm7 {
    color: #58595b;
}
.dq6 {
    color: #ff6722;
}
.aiy .ctr .hm8 {
    height: 88rpx;
    min-height: auto;
    padding-bottom: 24rpx;
    padding-top: 34rpx;
}
.hm9 {
    padding: 0 32rpx 24rpx;
}
.hm9 .dly {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    height: 66rpx;
    padding: 0 16rpx;
    width: 302rpx;
}
.hm9 .asj {
    color: #9c9c9c;
    font-size: 24rpx;
    padding: 16rpx 0 8rpx;
    text-align: right;
}
.cx1 {
    color: #58595b;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
}
.b7f {
    background-color: #fff;
    margin-top: 24rpx;
}
.b7f .ai2 {
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 68rpx;
    padding: 26rpx 36rpx 13rpx 0;
}
.b7f .ai2 .left {
    flex-shrink: 0;
    padding: 14rpx 24rpx 0 32rpx;
}
.b7f .ai2 .blz {
    flex: 1;
}
.b7f .ai2 .hm_ {
    display: inline-block;
}
.b7f .ai2 .bzn {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 66rpx;
    justify-content: space-between;
    line-height: 1;
    margin-right: 16rpx;
    padding: 0 16rpx;
    width: 182rpx;
}
.b7f .ai2 .hm- {
    align-items: center;
    display: inline-block;
    height: 30rpx;
    justify-content: center;
    margin: 0 16rpx;
    position: relative;
    width: 198rpx;
}
.b7f .ai2 .g5 {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    height: 66rpx;
    left: 0;
    line-height: 66rpx;
    padding-left: 16rpx;
    position: absolute;
    top: -16rpx;
    width: 182rpx;
}
.b7f .ai2 .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e46.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 24rpx;
    margin-left: 16rpx;
    transform: rotate(90deg);
    width: 24rpx;
}
.b7f .ai2 .ll {
    color: #ff6722;
}
</style>
