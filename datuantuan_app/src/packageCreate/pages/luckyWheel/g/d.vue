<template>
    <view>
        <v class="aiy">
            <v class="b4s">
                <text class="t">设置抽奖玩法</text>
            </v>
            <v class="ctr">
                <mm @wheelStyleChange="handleStandardBlur($event, { path: 'wheelStyle' })" data-path="wheelStyle" :wheelStyle="wheelStyle" :wheelStyleList="wheelStyleList"></mm>
            </v>
        </v>
        <v class="aiy hpu">
            <v class="hpv">
                <v class="hpw">
                    <text class="t">设置奖品</text>
                    <v class="dd">
                        已设置
                        <text class="hpx">{{ prizeList.length }}</text>
                        <text class="hpy">/{{ MAX_PRIZES_NUM }}</text>
                        个奖品
                    </v>
                </v>
                <v class="hpz">请设置1-{{ MAX_PRIZES_NUM }}个获得概率不同的奖品，奖品将根据概率自动被分成1-{{ MAX_PRIZES_NUM }}等奖</v>
            </v>
            <v class="cm9" v-if="prizeList.length">
                <v class="hp0" v-for="(item, index) in prizeList" :key="index">
                    <v class="hpv">
                        <v class="hi1">
                            <block v-if="item.prizeType === PRIZE_TYPE.coupon">
                                <a src="/static/packageCreate/pages/luckyWheel/g/wx/ce3a.png" vClass="gp"></a>
                                <v class="j2">奖品{{ index + 1 }}：无门槛券</v>
                            </block>
                            <block v-else-if="item.prizeType === PRIZE_TYPE.full">
                                <a src="/static/packageCreate/pages/luckyWheel/g/wx/654e.png" vClass="gp"></a>
                                <v class="j2">奖品{{ index + 1 }}：满减券</v>
                            </block>
                            <block v-else-if="item.prizeType === PRIZE_TYPE.self">
                                <a src="/static/packageCreate/pages/luckyWheel/g/wx/4f4b.png" vClass="gp"></a>
                                <v class="j2 hp1">奖品{{ index + 1 }}：{{ item.redeemName }}</v>
                                <a
                                    @tap.native="editPrizeName($event, { index, prizeName: item.redeemName, prizeType: item.prizeType })"
                                    :data-index="index"
                                    :data-prize-name="item.redeemName"
                                    :data-prize-type="item.prizeType"
                                    src="/static/packageCreate/pages/luckyWheel/g/wx/f99a.png"
                                    vClass="ap2"
                                ></a>
                            </block>
                            <block v-else-if="item.prizeType === PRIZE_TYPE.goods">
                                <a src="/static/packageCreate/pages/luckyWheel/g/wx/ada8.png" vClass="gp"></a>
                                <v class="j2 hp1">奖品{{ index + 1 }}：实物奖品</v>
                            </block>
                        </v>
                        <v @tap.native="addOrModifyGoodsPrize($event, { index })" class="b34" :data-index="index" v-if="item.prizeType === PRIZE_TYPE.goods">修改</v>
                        <v @tap.native="deletePrize($event, { index })" class="b34" :data-index="index">删除</v>
                    </v>

                    <v @tap.native.stop.prevent="addOrModifyGoodsPrize($event, { index })" class="r5" :data-index="index" v-if="item.prizeType === PRIZE_TYPE.goods">
                        <a :src="item.prizePics[0].url || DEFAULT_GOODS_IMGS" vClass="fj"></a>
                        <v class="adg">
                            <v class="d0">{{ item.redeemName }}</v>
                            <v class="hp2">
                                奖品数量：{{ item.totalQuantity }}
                                <v class="fl"></v>
                                中奖概率：{{ item.winRate }}%
                            </v>
                            <v class="hp2">物流方式：{{ expressText }}</v>
                        </v>
                    </v>

                    <block v-else>
                        <v @tap.native="editInterceptor($event, { index })" class="bc" :data-index="index" v-if="item.prizeType === PRIZE_TYPE.coupon">
                            <v class="dl">
                                <text>立减金额</text>
                                <text class="def">(¥)</text>
                            </v>
                            <input
                                @blur="changeCouponAmount"
                                @input="L"
                                :class="'ash hp4 ' + (item.prizeModelId ? 'hqg' : '')"
                                cursorSpacing="100"
                                :data-path="'prizeList[' + index + '].couponAmountYuan'"
                                :disabled="item.prizeModelId"
                                placeholder="请输入立减金额"
                                placeholderClass="c"
                                type="digit"
                                :value="item.couponAmountYuan"
                            />
                        </v>
                        <v @tap.native="editInterceptor($event, { index })" class="bc" :data-index="index" v-if="item.prizeType === PRIZE_TYPE.full">
                            <v class="dl">
                                <text>立减金额</text>
                                <text class="def">(¥)</text>
                            </v>
                            <v class="hp6">
                                <text>满</text>
                                <input
                                    @blur="changeMinCouponAmount"
                                    @input="L"
                                    :class="'hp7 ' + (item.prizeModelId ? 'hqg' : '')"
                                    cursorSpacing="100"
                                    :data-path="'prizeList[' + index + '].couponMinAmountYuan'"
                                    :disabled="item.prizeModelId"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="digit"
                                    :value="item.couponMinAmountYuan"
                                />
                                <text>元</text>
                            </v>
                            <v class="hp6 bz5">
                                <text>减</text>
                                <input
                                    @blur="changeCouponAmount"
                                    @input="L"
                                    :class="'hp7 ' + (item.prizeModelId ? 'hqg' : '')"
                                    cursorSpacing="100"
                                    :data-path="'prizeList[' + index + '].couponAmountYuan'"
                                    :disabled="item.prizeModelId"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="digit"
                                    :value="item.couponAmountYuan"
                                />
                                <text>元</text>
                            </v>
                        </v>
                        <v class="bc" v-if="item.prizeType === PRIZE_TYPE.goods">
                            <v class="dl">商品编码</v>
                            <v class="ah4 hp3">
                                <input
                                    @blur="handleStandardBlur"
                                    @input="L"
                                    class="ash"
                                    cursorSpacing="100"
                                    :data-maxlength="30"
                                    :data-path="'prizeList[' + index + '].externalSkuId'"
                                    placeholder="用于供应链订单统计和追踪"
                                    placeholderClass="c"
                                    :value="item.externalSkuId"
                                />
                            </v>
                        </v>
                        <v class="bc">
                            <v class="dl">奖品数量</v>
                            <v class="ah4 hp3">
                                <input
                                    @blur="changeTotalQuantity"
                                    @input="L"
                                    :class="'ash ' + (item.prizeModelId && item.totalQuantity ? 'dry' : '')"
                                    cursorSpacing="100"
                                    :data-index="index"
                                    :data-path="'prizeList[' + index + '].totalQuantity'"
                                    :maxlength="4"
                                    placeholder="请输入奖品数量"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.totalQuantity"
                                />
                                <text class="gn" v-if="item.prizeModelId && item.totalQuantity">
                                    (已发{{ item.wonQuantity }}件, 可发放{{ item.totalQuantity - item.wonQuantity || '0' }}件)
                                </text>
                            </v>
                        </v>
                        <v class="bc" :data-index="index">
                            <v class="dl">
                                <text>中奖概率</text>
                                <text class="def">(%)</text>
                            </v>
                            <v class="ah4 hp3">
                                <input
                                    @blur="changeWinRate"
                                    @input="setWinRate"
                                    :class="'ash ' + (item.winRate ? 'hp5' : '')"
                                    cursorSpacing="100"
                                    :data-index="index"
                                    data-item="winRate"
                                    :maxlength="5"
                                    placeholder="请输入获得概率百分比"
                                    placeholderClass="c"
                                    type="digit"
                                    :value="item.winRate"
                                />
                                <text class="gn" v-if="item.winRate">(每{{ item.allRateNumber }}人抽奖将有{{ item.showRateNumber }}人中奖)</text>
                            </v>
                        </v>
                        <v
                            @tap.native="editInterceptor($event, { index })"
                            class="bc"
                            :data-index="index"
                            v-if="item.prizeType === PRIZE_TYPE.coupon || item.prizeType === PRIZE_TYPE.full"
                        >
                            <v class="dl">使用期限</v>
                            <v class="dp">
                                <text>中奖后</text>
                                <input
                                    @blur="changeCouponDurationDays"
                                    @input="L"
                                    :class="'hp8 ' + (item.prizeModelId ? 'hqg' : '')"
                                    cursorSpacing="100"
                                    :data-path="'prizeList[' + index + '].couponDurationDays'"
                                    :disabled="item.prizeModelId"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="number"
                                    :value="item.couponDurationDays"
                                />
                                <text>天内</text>
                            </v>
                        </v>
                        <block v-if="item.prizeType === PRIZE_TYPE.self">
                            <v class="bc">
                                <v class="dl">兑奖期限</v>
                                <v class="dp">
                                    <text>中奖后</text>
                                    <input
                                        @blur="changeRedeemDays"
                                        @input="L"
                                        class="hp8"
                                        cursorSpacing="100"
                                        :data-path="'prizeList[' + index + '].redeemDays'"
                                        placeholder="请输入"
                                        placeholderClass="c"
                                        type="number"
                                        :value="item.redeemDays"
                                    />
                                    <text>天内</text>
                                </v>
                            </v>
                            <v class="bc hp-">
                                <v class="dl">兑奖微信</v>
                                <v class="hqa">
                                    <input
                                        @blur="changeRedeemWxId"
                                        @input="L"
                                        class="dj"
                                        cursorSpacing="100"
                                        :data-index="index"
                                        :data-path="'prizeList[' + index + '].redeemWxId'"
                                        placeholder="请输入微信号或同号手机号"
                                        placeholderClass="c"
                                        :value="item.redeemWxId"
                                    />
                                    <v class="gr">(中奖人将添加此微信联系您领取奖品)</v>
                                </v>
                            </v>
                        </block>
                        <v class="bc hp9" v-if="item.prizeType === PRIZE_TYPE.goods">
                            <v class="dl">物流方式</v>
                            <v @tap.native.stop.prevent="changeLogistics" class="hp_">
                                <text :class="expressText && expressText !== '未设置' ? 'dd' : ''">{{ expressText || '请选择' }}</text>
                                <v class="drz"></v>
                            </v>
                        </v>
                        <v
                            @tap.native="editInterceptor($event, { index })"
                            class="bc hqb"
                            :data-index="index"
                            v-if="item.prizeType === PRIZE_TYPE.self || item.prizeType === PRIZE_TYPE.goods"
                        >
                            <v class="d93">
                                <v class="dl">
                                    <text>奖品图片</text>
                                    <text class="def">(选填)</text>
                                </v>
                                <v class="v6">
                                    <text>{{ item.prizePics.length || 0 }}</text>
                                    /{{ MAX_PRIZE_PIC_NUM }}
                                </v>
                            </v>
                            <ee
                                canEdit
                                noGrayBg
                                useDefaultUpload
                                @onGalleryUrlChange="changePrizePics($event, { index })"
                                :data-index="index"
                                :galleryUrl="item.prizePics"
                                :itemBorderRadius="8"
                                :itemHeight="116"
                                :itemWidth="116"
                                :length="MAX_PRIZE_PIC_NUM"
                            ></ee>
                        </v>
                    </block>
                </v>
            </v>
            <v @tap.native.stop.prevent="showAddPrizePanel" class="ef2" v-if="prizeList.length < MAX_PRIZES_NUM">
                <a src="/static/packageCreate/pages/luckyWheel/g/wx/9441.png" vClass="ax3"></a>
                <text>{{ prizeList.length ? '继续添加' : '添加' }}</text>
            </v>
            <v class="hqc">
                <v @tap.native="setDataBooleanChange($event, { path: 'mustBeLucky' })" class="hqd" data-path="mustBeLucky">
                    <m :select="!mustBeLucky"></m>
                    <text>有不中奖区</text>
                </v>
                <v class="hqe" v-if="!mustBeLucky">
                    <v class="dl">
                        <text>不中奖概率</text>
                        <text class="def">(%)</text>
                    </v>
                    <v class="hqf">{{ unLuckyRate }}</v>
                </v>
            </v>
        </v>
        <wq
            @cancel="setDataBooleanChange($event, { path: 'showSelfSetName' })"
            @setName="setPrizeName($event, { path: 'showSelfSetName' })"
            :curPrizeName="curPrizeName"
            data-path="showSelfSetName"
            :isCustomize="curPrizeType === PRIZE_TYPE.self"
            v-if="showSelfSetName"
        ></wq>
        <wr
            @addPrizeData="addPrizeData($event, { path: 'showSelectPrize' })"
            @close="setDataBooleanChange($event, { path: 'showSelectPrize' })"
            data-path="showSelectPrize"
            :show="showSelectPrize"
        ></wr>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import m from '../../../../e/b4/c/a';
import ee from '../../../../e/bx/a';
import mm from '../f/a';
import wq from './e/a';
import an from '../../../../e/ep/b';
import wr from './c/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var t = require('../../../../@babel/runtime/w');
var a = require('../../../../c');
require('../../../../n/bh/a');
var i = require('../../../$/fr');
var d = require('../../../$/fw');
var s = require('../../../$/fu');
var r = require('../../../c');
(0, a.p)({
    b: [
        a.a,
        a.s,
        {
            data() {
                return {
                    showSelectPrize: false,
                    showSelfSetName: false,
                    curIndex: -1,
                    curPrizeName: '',
                    curPrizeType: null
                };
            },
            methods: {
                showAddPrizePanel() {
                    var { prizeList: e } = this;
                    if (e.length >= r.dk) {
                        this.$showToast('最多可添加' + r.dk + '个奖品');
                    } else {
                        this.setData({
                            showSelectPrize: true
                        });
                    }
                },
                addPrizeData(e) {
                    var { type: i } = (0, a.g)(e);
                    if (i === r.d7.goods) this.addOrModifyGoodsPrize();
                    else if (i === r.d7.self) {
                        this.setData({
                            showSelfSetName: true,
                            curPrizeName: '',
                            curPrizeType: i
                        });
                    } else {
                        var { prizeList: d } = this;
                        this.setData(
                            {
                                prizeList: d.concat(t({}, r.d8[i])),
                                curPrizeType: i
                            },
                            this.pageScrollToBottom
                        );
                    }
                },
                editPrizeName(e) {
                    var { index: t, prizeName: i, prizeType: d } = (0, a.g)(e);
                    this.setData({
                        showSelfSetName: true,
                        curIndex: t,
                        curPrizeName: i,
                        curPrizeType: d
                    });
                },
                setPrizeName(i) {
                    var { prizeName: d, isEdit: s } = (0, a.g)(i);
                    var { prizeList: o, curIndex: l, curPrizeType: u } = this;
                    if (s) {
                        this.setData(e({}, 'prizeList[' + l + '].redeemName', d));
                    } else {
                        var n = t(
                            t({}, r.d8[u]),
                            {},
                            {
                                redeemName: d
                            }
                        );
                        if (u === r.d7.self) {
                            var h = (o || []).find((e) => e.prizeType === r.d7.self && e.redeemWxId);
                            if (h && h.redeemWxId) {
                                n.redeemWxId = h.redeemWxId;
                            }
                        }
                        this.setData(
                            {
                                prizeList: o.concat(n)
                            },
                            this.pageScrollToBottom
                        );
                    }
                },
                deletePrize(e) {
                    var { index: i } = (0, a.g)(e);
                    var { prizeList: d = [] } = this;
                    d.splice(i, 1);
                    this.setData(
                        t(
                            {
                                prizeList: d
                            },
                            this.getLuckyRate(d)
                        )
                    );
                },
                pageScrollToBottom() {
                    uni.createSelectorQuery()
                        .in(uni)
                        .select('#luck-whell-wrap')
                        .boundingClientRect()
                        .exec((e) => {
                            if (e) {
                                uni.pageScrollTo({
                                    scrollTop: e.bottom
                                });
                            }
                        });
                }
            }
        },
        {
            methods: {
                addCouponAmountRule(e, t) {
                    e.add('required', t, '请输入立减金额');
                    e.add('shouldBePrice', t, '请输入正确的立减金额');
                    e.add('minValue', t, 1, '立减金额不能小于1元');
                    e.add('maxValue', t, 10000, '立减金额不能大于10000元');
                },
                addMinCouponAmountRule(e, t, a) {
                    e.add('required', t, '请输入满减券使用门槛');
                    e.add('shouldBePrice', t, '请输入正确的满减券使用门槛');
                    e.add('minValue', t, 1, '满减券的使用门槛不能小于1元');
                    e.add('maxValue', t, 99999, '满减券的使用门槛不能大于99999元');
                    if (a) {
                        e.add('minValue', t, a, '满减券的立减金额需小于使用门槛');
                        e.add('minValue', 100 * parseFloat(a), t, '满减券的立减金额需高于使用门槛的1%');
                    }
                },
                addTotalQuantityRule(e, t, a) {
                    e.add('required', t, '请输入奖品数量');
                    e.add('onlyNumber', t, '奖品数量需为整数');
                    e.add('minValue', t, 1, '奖品数量不能小于1');
                    e.add('maxValue', t, 9999, '奖品数量不能大于9999');
                    if (a) {
                        e.add('minValue', t, a, '奖品数量不能少于已发出的奖品数量');
                    }
                },
                addWinRateRule(e, t, a) {
                    e.add('required', t, '请输入中奖概率');
                    e.add('strictPrice', t, '请输入正确的中奖概率');
                    e.add('moreThan', t, 0, '中奖概率不能小于0');
                    e.add('maxValue', t, 100, '中奖概率不能大于100%');
                    if (a) {
                        e.add('maxValue', a, 100, '总中奖概率不能大于100%');
                    }
                },
                addCouponDurationDaysRule(e, t) {
                    e.add('required', t, '请输入使用期限');
                    e.add('onlyNumber', t, '输入的使用期限应该是整数');
                    e.add('minValue', t, 1, '输入的使用期限不能小于1');
                    e.add('maxValue', t, 30, '输入的使用期限不能大于30');
                },
                addRedeemDaysRule(e, t) {
                    e.add('required', t, '请输入兑换期限');
                    e.add('onlyNumber', t, '输入的兑换期限应该是整数');
                    e.add('minValue', t, 1, '输入的兑换期限不能小于1');
                    e.add('maxValue', t, 99, '输入的兑换期限不能大于99');
                },
                addRedeemWxIdRule(e, t) {
                    e.add('required', t, '请输入兑换微信号');
                },
                addRedeemNameRule(e, t) {
                    e.add('required', t, '请输入实物奖品名称');
                },
                addExpressListRule(e, t) {
                    e.add('required', t, '请选择物流方式');
                },
                addTotalWinRateRule(e, t, a) {
                    e.add('maxValue', t, 100, '总中奖概率不能大于100%');
                    if (a) {
                        e.add('minValue', t, 100, '总中奖概率与不中奖概率不匹配');
                    }
                },
                addPrizesNumRule(e, t) {
                    e.add('minValue', t, 1, '请设置至少1个奖品');
                }
            }
        }
    ],
    p: {
        wheelStyle: [1, i.W.wheel],
        wheelStyleList: [4, []],
        prizeList: [4, []],
        expressList: [4, []]
    },
    d: {
        PRIZE_TYPE: r.d7,
        WHEEL_STYLE: i.W,
        WHEEL_STYLE_MAP: s.W,
        MAX_PRIZES_NUM: r.dk,
        MAX_PRIZE_PIC_NUM: r.dl,
        wheelStyle: i.W.wheel,
        prizeList: [],
        expressList: [],
        expressText: '',
        mustBeLucky: false,
        totalLuckyRate: 0,
        unLuckyRate: 100,
        DEFAULT_GOODS_IMGS: a.ar
    },
    lifetimes: {
        attached() {
            var { wheelStyle: e, prizeList: i, expressList: s } = this;
            this.s(
                t(
                    t(
                        {
                            wheelStyle: e,
                            prizeList: (0, a.dB)(i)
                        },
                        this.getLuckyRate(i)
                    ),
                    {},
                    {
                        expressList: (0, a.dB)(s),
                        expressText: (0, d.g)(s)
                    }
                )
            );
        }
    },
    m: {
        changeCouponAmount(e) {
            this.validateSet(e, this.addCouponAmountRule);
        },
        changeMinCouponAmount(e) {
            this.validateSet(e, this.addMinCouponAmountRule);
        },
        changeTotalQuantity(e) {
            var { index: t } = (0, a.g)(e);
            var { wonQuantity: i = 0 } = this.prizeList[t] || {};
            this.validateSet(e, (e, t) => {
                this.addTotalQuantityRule(e, t, i);
            });
        },
        setWinRate(i) {
            var { index: d, value: s } = (0, a.g)(i);
            var r = {};
            if (s && /^(0|[1-9]\d*)($|\.\d+$)/.test(s)) {
                var o = String(parseFloat(s));
                var l = o.indexOf('.');
                var u = o.slice(l + 1).length;
                if (l < 0) {
                    (r.allRateNumber = 100), (r.showRateNumber = s);
                } else {
                    1 === u
                        ? ((r.allRateNumber = 1000), (r.showRateNumber = parseInt(10 * parseFloat(s))))
                        : 2 === u && ((r.allRateNumber = 10000), (r.showRateNumber = parseInt(100 * parseFloat(s))));
                }
            }
            var { prizeList: n } = this;
            Object.assign(
                n[d],
                t(
                    {
                        winRate: s
                    },
                    r
                )
            );
            this.s(t(e({}, 'prizeList[' + d + ']', n[d]), this.getLuckyRate(n)));
        },
        changeWinRate(e) {
            var { prizeList: t } = this;
            var { totalLuckyRate: a } = this.getLuckyRate(t);
            this.validateSet(
                e,
                (e, t) => {
                    this.addWinRateRule(e, t, a);
                },
                () => this.setWinRate(e)
            );
        },
        changeCouponDurationDays(e) {
            this.validateSet(e, this.addCouponDurationDaysRule);
        },
        changeRedeemDays(e) {
            this.validateSet(e, this.addRedeemDaysRule);
        },
        changeRedeemWxId(e) {
            var { value: t } = (0, a.g)(e);
            var { prizeList: i } = this;
            i.forEach((e) => {
                e.prizeType !== r.d7.self || e.redeemWxId || (e.redeemWxId = t);
            });
            this.validateSet(e, this.addRedeemWxIdRule, () =>
                this.s({
                    prizeList: i
                })
            );
        },
        changePrizePics(t) {
            var { index: i, galleryUrl: d = [] } = (0, a.g)(t);
            d.forEach((e) => (e.showChangeHint = false));
            this.s(e({}, 'prizeList[' + i + '].prizePics', d));
        },
        changeLogistics() {
            var that = this;
            var { expressList: t } = this;
            t.length
                ? this.$showModal({
                      title: '确认要修改物流方式吗？',
                      content: '修改后，该转盘所有实物奖品均使用此物流方式',
                      cancelText: '再想想',
                      confirmText: '确认'
                  }).then(function (t) {
                      var { confirm: a } = void 0 === t ? {} : t;
                      if (a) {
                          that.gotoModifyLogistics();
                      }
                  })
                : this.gotoModifyLogistics();
        },
        editInterceptor(e) {
            var { index: t } = (0, a.g)(e);
            var { prizeModelId: i } = this.prizeList[t] || {};
            if (i) {
                this.$showToast({
                    title: '不可修改'
                });
            }
            return !i;
        },
        gotoModifyLogistics() {
            a.J.cancelEvent(62);
            if (this.cancelSetLogisticsMethod) {
                this.cancelSetLogisticsMethod();
            }
            this.cancelSetLogisticsMethod = a.J.listenOnce(62, (e) => {
                var { expressList: t } = e;
                this.s({
                    expressList: t,
                    expressText: (0, d.g)(t)
                });
            });
            var { expressList: e } = this;
            a.J.trigger(63, {
                expressList: e,
                canSelectMultiLogistics: true,
                mentionManagerEnabled: false,
                cannotSetShipping: true
            });
            (0, a.O)({
                url: a.L.logisticsMethod
            });
        },
        validatePrizeList() {
            var { prizeList: e = [], expressList: t, mustBeLucky: i } = this;
            var d = '';
            e.some((e, i) => {
                var s = new a.bN({
                    errorPrefix: '奖品' + (i + 1)
                });
                var { prizeType: o, totalQuantity: l, winRate: u, wonQuantity: n = 0 } = e;
                if ([r.d7.coupon, r.d7.full].includes(o)) {
                    this.addCouponAmountRule(s, e.couponAmountYuan);
                    this.addCouponDurationDaysRule(s, e.couponDurationDays);
                }
                if (o === r.d7.full) {
                    this.addMinCouponAmountRule(s, e.couponMinAmountYuan, e.couponAmountYuan);
                }
                this.addTotalQuantityRule(s, l, n);
                this.addWinRateRule(s, u);
                if (o === r.d7.self) {
                    this.addRedeemDaysRule(s, e.redeemDays);
                    this.addRedeemNameRule(s, e.redeemName);
                    this.addRedeemWxIdRule(s, e.redeemWxId);
                }
                if (o === r.d7.goods) {
                    this.addRedeemNameRule(s, e.redeemName);
                    this.addExpressListRule(s, t.length);
                }
                return !!(d = s.validate());
            });
            if (!d) {
                var s = new a.bN();
                var { totalLuckyRate: o } = this.getLuckyRate(e);
                this.addTotalWinRateRule(s, o, i);
                this.addPrizesNumRule(s, e.length);
                d = s.validate();
            }
            if (d) {
                this.$showToast({
                    title: d
                });
            }
            return !d;
        },
        getPrizeValidResult() {
            var { prizeList: e, wheelStyle: t, expressList: a } = this;
            return {
                prizeList: e,
                wheelStyle: t,
                expressList: a
            };
        },
        getLuckyRate(e, t, a) {
            var i = e.reduce((e, i, d) => e + (100 * parseFloat(d === t ? a : i.winRate) || 0), 0);
            return {
                totalLuckyRate: i / 100,
                unLuckyRate: Math.max(10000 - i, 0) / 100
            };
        },
        validateSet(e, t, i) {
            var { value: d } = (0, a.g)(e);
            var s = new a.bN();
            t(s, d);
            var r = s.validate();
            r
                ? this.$showToast({
                      title: r
                  })
                : i
                ? i(e)
                : this.handleStandardBlur(e);
        },
        addOrModifyGoodsPrize(i) {
            var { index: s } = (0, a.g)(i);
            var { prizeList: o = [], expressList: l } = this;
            var u = o[s] || {};
            var { redeemName: n, prizePics: h } = u;
            var c = s >= 0;
            this.$currentPage.$eventChannel.cancel(54);
            this.$currentPage.$eventChannel.emitPromise(54, {
                goodsInfo: t(
                    t({}, u),
                    {},
                    {
                        goodsCover: (0, a.k)(h, '0.url') || '',
                        goodsName: n
                    }
                ),
                expressList: l
            });
            this.$currentPage.$eventChannel.cancel(53);
            this.$currentPage.$eventChannel.onceOnShow(53, (a) => {
                var { goodsInfo: i, expressList: l } = a;
                var { goodsName: n, winRate: h, totalQuantity: m, externalSkuId: p, goodsPropertyList: g, categoryInfo: R, goodsImg: L } = i;
                var x = c ? s : o.length;
                this.s(
                    e(
                        e(
                            e(
                                {},
                                'prizeList[' + x + ']',
                                t(
                                    t(t({}, r.d8[r.d7.goods]), u),
                                    {},
                                    {
                                        redeemName: n,
                                        prizePics: (null == L ? void 0 : L.url) ? [L] : [],
                                        winRate: h,
                                        totalQuantity: m,
                                        externalSkuId: p,
                                        goodsPropertyList: g,
                                        categoryInfo: R,
                                        catId: (null == R ? void 0 : R.catId) || ''
                                    }
                                )
                            ),
                            'expressList',
                            l
                        ),
                        'expressText',
                        (0, d.g)(l)
                    )
                );
            });
            (0, a.O)({
                url: a.L.addGiftEdit,
                params: {
                    is_from_lucky_wheel: 1
                }
            });
        }
    }
});
</script>
<style>
.aiy {
    background-color: #fff;
    margin-top: 24rpx;
}
.aiy .b4s {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.aiy .b4s .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.hpu {
    padding-bottom: 32rpx;
}
.hpu .hpv {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 32rpx 24rpx;
}
.hpu .hpv .hpw {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.hpu .hpv .hpw .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    height: 34rpx;
    line-height: 34rpx;
}
.hpu .hpv .hpw .dd {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
}
.hpu .hpv .hpw .dd .hpx {
    color: #58595b;
    margin-left: 4rpx;
}
.hpu .hpv .hpw .dd .hpy {
    margin-right: 4rpx;
}
.hpu .hpv .hpz {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 40rpx;
    margin-top: 24rpx;
}
.hpu .cm9 {
    padding: 32rpx 32rpx 0;
}
.hpu .cm9 .hp0 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 24rpx;
    width: 686rpx;
}
.hpu .cm9 .hp0:first-child {
    margin-top: 0;
}
.hpu .cm9 .hp0 .hpv {
    align-items: center;
    border-bottom: 2rpx solid #efefef;
    display: flex;
    height: 90rpx;
    padding: 0 24rpx;
}
.hpu .cm9 .hp0 .hpv .hi1 {
    align-items: center;
    display: flex;
    flex-grow: 1;
}
.hpu .cm9 .hp0 .hpv .hi1 .gp {
    height: 44rpx;
    width: 44rpx;
}
.hpu .cm9 .hp0 .hpv .hi1 .j2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    height: 30rpx;
    line-height: 30rpx;
    margin-left: 12rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hpu .cm9 .hp0 .hpv .hi1 .hp1 {
    height: 44rpx;
    line-height: 44rpx;
}
.hpu .cm9 .hp0 .hpv .hi1 .ap2 {
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.hpu .cm9 .hp0 .hpv .b34 {
    align-items: center;
    background: #fff;
    border: 1px solid hsla(0, 0%, 61%, 0.5);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    font-weight: 400;
    height: 44rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 82rpx;
}
.hpu .cm9 .hp0 .r5 {
    align-items: flex-start;
    display: flex;
    padding: 32rpx 24rpx;
}
.hpu .cm9 .hp0 .r5 .fj {
    border-radius: 8rpx;
    height: 108rpx;
    width: 108rpx;
}
.hpu .cm9 .hp0 .r5 .adg {
    margin-left: 16rpx;
}
.hpu .cm9 .hp0 .r5 .d0 {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hpu .cm9 .hp0 .r5 .hp2 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.hpu .cm9 .hp0 .r5 .hp2 .fl {
    background: rgba(0, 0, 0, 0.16);
    height: 22rpx;
    margin: 0 12rpx;
    width: 2rpx;
}
.hpu .cm9 .hp0 .bc {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.02);
    display: flex;
    margin-left: 24rpx;
    min-height: 96rpx;
    padding-right: 24rpx;
}
.hpu .cm9 .hp0 .bc:last-child {
    border-bottom: none;
}
.hpu .cm9 .hp0 .bc .dl {
    width: 194rpx;
}
.hpu .cm9 .hp0 .bc .ah4 {
    align-items: center;
    display: flex;
    width: 100%;
}
.hpu .cm9 .hp0 .bc .ah4.hp3 {
    justify-content: space-between;
}
.hpu .cm9 .hp0 .bc .ah4 .gn {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
}
.hpu .cm9 .hp0 .bc .ash {
    color: #58595b;
    flex: 1;
    font-size: 30rpx;
    font-weight: 400;
    height: 96rpx;
    line-height: 96rpx;
}
.hpu .cm9 .hp0 .bc .ash.hp4 {
    color: #ff6722;
}
.hpu .cm9 .hp0 .bc .ash.dry {
    width: 108rpx;
}
.hpu .cm9 .hp0 .bc .ash.hp5 {
    width: 84rpx;
}
.hpu .cm9 .hp0 .bc .hp6 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 64rpx;
    padding: 0 16rpx;
    width: 214rpx;
}
.hpu .cm9 .hp0 .bc .hp6 text {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 64rpx;
}
.hpu .cm9 .hp0 .bc .hp6 .hp7 {
    color: #ff6722;
    font-size: 30rpx;
    font-weight: 400;
    height: 64rpx;
    line-height: 64rpx;
    margin-left: 16rpx;
    width: 106rpx;
}
.hpu .cm9 .hp0 .bc .hp6.bz5 {
    margin-left: 16rpx;
}
.hpu .cm9 .hp0 .bc .dp {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 64rpx;
    padding: 0 16rpx;
}
.hpu .cm9 .hp0 .bc .dp .hp8 {
    height: 64rpx;
    margin: 0 16rpx;
    width: 126rpx;
}
.hpu .cm9 .hp0 .bc .dp .hp8,
.hpu .cm9 .hp0 .bc .dp text {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 64rpx;
}
.hpu .cm9 .hp0 .bc.hp9 {
    justify-content: space-between;
}
.hpu .cm9 .hp0 .bc.hp9 .hp_ {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
}
.hpu .cm9 .hp0 .bc.hp9 .hp_ .dd {
    color: #58595b;
}
.hpu .cm9 .hp0 .bc.hp9 .hp_ .drz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5de2.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.hpu .cm9 .hp0 .hp- {
    align-items: flex-start;
    padding: 25rpx 24rpx 32rpx 0;
}
.hpu .cm9 .hp0 .hp- .dl {
    margin-top: 7rpx;
}
.hpu .cm9 .hp0 .hp- .hqa .dj {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 30rpx;
}
.hpu .cm9 .hp0 .hp- .hqa .gr {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.hpu .cm9 .hp0 .hqb {
    align-items: flex-start;
    flex-direction: column;
    padding: 32rpx 24rpx 32rpx 0;
}
.hpu .cm9 .hp0 .hqb .d93 {
    display: flex;
    justify-content: space-between;
    margin-bottom: 32rpx;
    width: 100%;
}
.hpu .cm9 .hp0 .hqb .d93 .v6 {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 1;
}
.hpu .cm9 .hp0 .hqb .d93 .v6 text {
    color: #58595b;
}
.hpu .ef2 {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    display: flex;
    height: 92rpx;
    justify-content: center;
    margin: 32rpx auto;
    width: 686rpx;
}
.hpu .ef2 .ax3 {
    height: 28rpx;
    width: 28rpx;
}
.hpu .ef2 text {
    color: #07c160;
    font-size: 32rpx;
    font-weight: 400;
    margin-left: 12rpx;
}
.hpu .hqc {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 8rpx 32rpx 0;
}
.hpu .hqc .hqd {
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 32rpx;
}
.hpu .hqc .hqd text {
    margin-left: 12rpx;
}
.hpu .hqc .hqe {
    align-items: center;
    display: flex;
    margin-top: 32rpx;
}
.hpu .hqc .hqe .dl {
    width: 222rpx;
}
.hpu .hqc .hqe .hqf {
    flex-grow: 1;
    font-size: 30rpx;
}
.dl {
    align-items: flex-end;
    color: #151516;
    display: flex;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 30rpx;
}
.dl .def {
    font-size: 24rpx;
}
.c {
    color: #9c9c9c;
}
.hqg {
    color: #9c9c9c !important;
}
</style>
