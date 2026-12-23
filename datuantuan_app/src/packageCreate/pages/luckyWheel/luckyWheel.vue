<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleCustomBack" title="抽奖活动"></el>
            <v class="d_m" v-if="showGuide">
                <a src="/static/packageCreate/pages/luckyWheel/wx/0c88.png" vClass="cql"></a>
                <a src="/static/packageCreate/pages/luckyWheel/wx/3729.png" vClass="cqm"></a>
                <a src="/static/packageCreate/pages/luckyWheel/wx/6854.png" vClass="d_n"></a>
                <t deltaHeight="138"></t>
                <v class="d_p">
                    <a @tap.native="hideGuidePage" src="/static/packageCreate/pages/luckyWheel/wx/2128.png" vClass="d_o"></a>
                    <t></t>
                </v>
            </v>
            <block v-else>
                <v @tap.native="subscribe" class="acd" :style="guideContainerStyle" v-if="showCouponCannotTake">
                    <v class="ba0">您设置的优惠券奖品已过期，请重新设置</v>
                    <v @tap.native.stop.prevent="closeCouponCanTake" class="ba2"></v>
                </v>
                <v class="d_0" v-if="luckyStatus === LUCKY_STATUS.created">
                    <block v-if="wheelStatus !== WHEEL_STATUS.notBind">
                        <v class="sl">
                            <block v-if="wheelStatus === WHEEL_STATUS.going">
                                <v class="t">{{ WHEEL_STYLE_MAP[wheelStyle].name }}运行中</v>
                                <v @tap.native="switchLuckyWheel" class="btn">关闭</v>
                            </block>
                            <block v-else>
                                <v class="t">{{ WHEEL_STYLE_MAP[wheelStyle].name }}已暂停</v>
                                <v @tap.native="switchLuckyWheel" class="btn">开启</v>
                            </block>
                        </v>
                        <mq
                            @prizeRecordLoad="handlePrizeRecordLoaded($event, { tagId: 'usingLucky' })"
                            :collectionActivityNo="collectionActivityNo"
                            id="usingLucky"
                            :prizeList="prizeList"
                            :wheelId="wheelId"
                        ></mq>
                    </block>
                    <v class="d_1">
                        <v class="d_2">
                            <v class="d_3">{{ WHEEL_STYLE_MAP[wheelStyle].name }}{{ wheelStatus === WHEEL_STATUS.notBind ? '已创建' : '规则' }}</v>
                            <v class="d_4">
                                <v @tap.native="deleteLuckWheel" class="by1 b34" v-if="wheelStatus === WHEEL_STATUS.notBind">删除</v>
                                <v @tap.native="goToModify" class="by1 bhw">修改</v>
                            </v>
                        </v>
                        <mp
                            setted
                            :expressList="expressList"
                            :freeLotteryNumber="freeLotteryNumber"
                            :orderAddNumber="orderAddNumber"
                            :prizeLimitNumber="prizeLimitNumber"
                            :prizeList="prizeList"
                            :wheelStyle="wheelStyle"
                        ></mp>
                    </v>
                    <v class="d_v" v-if="wheelStatus !== WHEEL_STATUS.notBind">
                        <v class="d_w">
                            <v @tap.native="goToConfirmPrizes" class="d_y d_z">奖品核销</v>
                            <button class="d_y daw" openType="share" v-if="wheelStatus === WHEEL_STATUS.going && collectionActivityNo">邀请团员抽奖</button>
                        </v>
                        <t></t>
                    </v>
                </v>
                <v class="d_r" id="luck-whell-wrap" v-else>
                    <v class="b0m">
                        <text>抽奖活动可以有效促进团员活跃，带来更多订单</text>
                        <v @tap.native="toggleGuidePageShow" class="b9s">查看详情</v>
                    </v>
                    <v class="c8_">
                        <block v-for="(item, index) in stepList" :key="index">
                            <v class="d" v-if="index"></v>

                            <v :class="'cr- ' + (item.step === activeStep ? 'lz' : '')">
                                <v class="ka">{{ item.step }}</v>
                                <text>{{ item.label }}</text>
                            </v>
                        </block>
                    </v>
                    <mn
                        :expressList="expressList"
                        id="setPrizeComp"
                        :prizeList="prizeList"
                        :wheelStyle="wheelStyle"
                        :wheelStyleList="wheelStyleList"
                        v-if="activeStep === SET_STEP.step1"
                    ></mn>
                    <mo
                        :freeLotteryNumber="freeLotteryNumber"
                        id="setPrizeNumberComp"
                        :orderAddNumber="orderAddNumber"
                        :prizeLimitNumber="prizeLimitNumber"
                        v-else-if="activeStep === SET_STEP.step2"
                    ></mo>
                    <block v-else-if="activeStep === SET_STEP.step3">
                        <v class="d_u">
                            <v class="baf">抽奖玩法</v>
                            <v class="nd">
                                <v class="item">
                                    <text>活动皮肤</text>
                                    <text>{{ WHEEL_STYLE_MAP[wheelStyle].name }}</text>
                                </v>
                            </v>
                        </v>
                        <mp
                            :expressList="expressList"
                            :freeLotteryNumber="freeLotteryNumber"
                            :orderAddNumber="orderAddNumber"
                            :prizeLimitNumber="prizeLimitNumber"
                            :prizeList="prizeList"
                            titleClass="d_t a9d"
                            :wheelStyle="wheelStyle"
                        ></mp>
                        <v class="d_s">请检查设置的内容，确认无误后点击“确认并体验”</v>
                    </block>
                    <block v-if="luckyStatus === LUCKY_STATUS.preview">
                        <block v-if="lwAmimation">
                            <e1
                                selfMock
                                @close="toggleLwAmimation"
                                @myPrize="toggleLwPrizeDialog"
                                @rollingEnd="rollingEnd"
                                :lwStatus="lwStatus"
                                :prizeCount="lwPrizelist.length"
                                :times="lwChance"
                                v-if="wheelStyle === WHEEL_STYLE.wheel"
                            >
                                <v @tap.native.stop.prevent="toggleWheelStylePanel" class="d_5 d_6" slot="bottom">选择玩法皮肤</v>
                            </e1>
                            <e2
                                selfMock
                                @close="toggleLwAmimation"
                                @myPrize="toggleLwPrizeDialog"
                                @rollingEnd="rollingEnd"
                                :lwPrizelist="lwPrizelist"
                                :lwStatus="lwStatus"
                                :prizeCount="lwPrizelist.length"
                                :times="lwChance"
                                v-else-if="wheelStyle === WHEEL_STYLE.machine"
                            >
                                <v @tap.native.stop.prevent="toggleWheelStylePanel" class="d_5 d_7" slot="bottom">选择玩法皮肤</v>
                            </e2>
                        </block>
                        <block v-else-if="lwDialog">
                            <e3 selfMock @close="toggleLwDialog" @success="toggleLwAmimation" :prizeInfo="lwCurPrize" v-if="lwCurPrize.prizeLevel"></e3>
                            <e4 selfMock @close="toggleLwDialog" @success="toggleLwAmimation" :noChance="lwCurPrize.noChance" :orderChance="orderAddNumber" v-else></e4>
                        </block>
                        <mr @close="toggleLwPrizeDialog" :expressList="expressList" :prizeList="lwPrizelist" v-else-if="lwPrizeDialog"></mr>
                    </block>
                    <v class="ha">
                        <v class="d_q">
                            <block v-if="luckyStatus === LUCKY_STATUS.preview">
                                <v @tap.native="goBackStatus" class="btn u6">返回修改</v>
                                <v @tap.native="goNextStatus" class="btn lm">创建</v>
                            </block>
                            <block v-else>
                                <v @tap.native="goBackStep" class="btn u6" v-if="activeStep !== SET_STEP.step1">上一步</v>
                                <v @tap.native="goNextStep" class="btn lm">{{ activeStep === SET_STEP.step3 ? '确认并体验' : '下一步' }}</v>
                            </block>
                        </v>
                        <t></t>
                    </v>
                </v>
                <t deltaHeight="162"></t>
            </block>
            <an id="_wxModal"></an>
            <p slow @close="toggleWheelStylePanel" :show="showWheelStylePanel" title="选择玩法皮肤">
                <v class="d_8" slot="body">
                    <v class="br4">
                        <mm
                            @wheelStyleChange="handleStandardBlur($event, { path: 'wheelStyleTemp' })"
                            data-path="wheelStyleTemp"
                            :wheelStyle="wheelStyleTemp"
                            :wheelStyleList="wheelStyleList"
                        ></mm>
                        <v class="h9"></v>
                    </v>
                    <v class="rv">
                        <v @tap.native="switchWheelStyle" class="lm">确认</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <ca @cancel="handleContinue" @confirm="aQ" v-if="showCouponControlModal"></ca>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
var o = require('../../$/g');
var r = require('../../$/aw');
var n = require('../../$/fu');
var s = require('../../$/fr');
var l = {
    data: {
        showGuide: false
    },
    toggleGuidePageShow() {
        var e = !this.showGuide;
        if (e) {
            this.$impr({
                page_el_sn: a.d6.imprGuide
            });
        }
        this.setData({
            showGuide: e
        });
    },
    checkGuidePageShow() {
        var e = (0, t.aF)(() => uni.getStorageSync('54'), 0);
        this.showGuideNum = +e || 0;
        this.showGuideNum || this.toggleGuidePageShow();
    },
    hideGuidePage() {
        this.toggleGuidePageShow();
        this.hasShowGuide ||
            ((0, t.aF)(() => {
                uni.setStorage({
                    key: '54',
                    data: this.showGuideNum + 1
                });
            }),
            (this.hasShowGuide = true));
    }
};
var u = {
    sourceToView(i) {
        if (void 0 === i) {
            i = {};
        }
        var {
            prizeModelId: o,
            couponDiscountAmount: r,
            prizeType: n,
            couponMinAmount: s,
            couponDurationDays: l,
            customPrizeName: u,
            redeemDays: c,
            redeemWxId: d,
            totalQuantity: h,
            couponCanTake: p,
            wonQuantity: m,
            winRateDecimal: w,
            goodsPrizeName: g,
            prizePics: f = []
        } = i;
        var y = w / 10000;
        var v = 100;
        var S = y;
        var _ = String(parseFloat(y));
        var z = _.indexOf('.');
        if (z > 0) {
            if (1 === _.slice(z + 1).length) {
                (v = 1000), (S = 10 * y);
            } else {
                (v = 10000), (S = 100 * y);
            }
        }
        var P = u || g;
        if ([a.d7.full, a.d7.coupon].includes(n)) {
            P = a.d8[n].redeemName || '';
        }
        return e(
            e({}, i),
            {},
            {
                prizeModelId: o,
                prizeType: n,
                couponDurationDays: l,
                redeemDays: c,
                redeemWxId: d,
                totalQuantity: h,
                wonQuantity: m,
                couponCanTake: p,
                winRate: y,
                remainQuantity: h - m,
                couponAmountYuan: t.N.price(r, 100),
                couponMinAmountYuan: t.N.price(s, 100),
                redeemName: P,
                allRateNumber: v,
                showRateNumber: S,
                prizePics: f.map((e) => ({
                    url: e
                }))
            }
        );
    },
    viewToSource(e) {
        if (void 0 === e) {
            e = {};
        }
        var {
            prizeType: t,
            totalQuantity: i,
            winRate: o,
            prizeModelId: r,
            couponAmountYuan: n,
            couponDurationDays: s,
            couponMinAmountYuan: l,
            redeemName: u,
            redeemDays: c,
            redeemWxId: d,
            externalSkuId: h,
            prizePics: p = [],
            goodsPropertyList: m,
            categoryInfo: w
        } = e;
        var g = {
            prizeType: t,
            totalQuantity: i,
            winRateDecimal: parseInt(10000 * o) || 0,
            prizeModelId: r || ''
        };
        if ([a.d7.full, a.d7.coupon].includes(t)) {
            g.couponDiscountAmount = 100 * parseFloat(n);
            g.couponDurationDays = s;
        }
        if (t === a.d7.full) {
            g.couponMinAmount = 100 * parseFloat(l);
        }
        if ([a.d7.self, a.d7.goods].includes(t)) {
            g.prizePics = p.map((e) => e.url);
        }
        if (t === a.d7.self) {
            g.customPrizeName = u;
            g.redeemDays = c;
            g.redeemWxId = d;
        }
        if (t === a.d7.goods) {
            Object.assign(g, {
                goodsPrizeName: u,
                externalSkuId: h,
                goodsPropertyList: m,
                categoryInfo: w,
                catId: (null == w ? void 0 : w.catId) || ''
            });
        }
        return g;
    }
};
var c = {
    data: {
        lwChance: 10,
        lwStatus: 1,
        lwCurPrize: {},
        lwPrizelist: [],
        lwAmimation: false,
        lwDialog: false,
        lwPrizeDialog: false,
        showWheelStylePanel: false,
        wheelStyleTemp: null
    },
    initLuckyDraw() {
        var { prizeList: e, freeLotteryNumber: t } = this;
        this.setData({
            lwAmimation: true,
            lwPrizelist: this.formatLwPrizelist(e),
            lwChance: t
        });
    },
    toggleLwAmimation() {
        var e = {
            lwAmimation: !this.lwAmimation
        };
        if (e.lwAmimation) {
            Object.assign(e, {
                lwDialog: false,
                lwPrizeDialog: false
            });
        }
        this.setData(e);
    },
    toggleLwDialog() {
        this.setData({
            lwDialog: !this.lwDialog
        });
    },
    toggleLwPrizeDialog() {
        var { lwPrizeDialog: e } = this;
        this.setData({
            lwPrizeDialog: !e,
            lwAmimation: e
        });
    },
    rollingEnd(e) {
        var { lwPrizelist: i } = this;
        var a = (0, t.g)(e);
        var o = a.prizeLevel;
        o && o <= i.length ? Object.assign(a, i[o - 1]) : (a.prizeLevel = 0);
        var { lwChance: r } = this;
        if (r) {
            r--;
        }
        this.setData({
            lwAmimation: false,
            lwDialog: true,
            lwCurPrize: a,
            lwChance: r
        });
    },
    toggleWheelStylePanel() {
        var { showWheelStylePanel: e, wheelStyle: t } = this;
        this.setData({
            showWheelStylePanel: !e,
            lwAmimation: e,
            wheelStyleTemp: e ? null : t
        });
    },
    switchWheelStyle() {
        var { wheelStyleTemp: e } = this;
        this.setData({
            wheelStyle: e,
            showWheelStylePanel: false,
            lwAmimation: true
        });
    },
    getEndTime: (e) => Date.now() + 24 * (e || 0) * 3600 * 1000,
    formatLwPrizelist(t) {
        return t.map((t, i) => {
            var {
                prizeType: o,
                couponDiscountAmount: r,
                couponMinAmount: n,
                couponDurationDays: s,
                customPrizeName: l,
                redeemDays: c,
                redeemWxId: d,
                goodsPrizeName: h,
                prizePics: p
            } = u.viewToSource(t);
            var m = e(
                e({}, t),
                {},
                {
                    prizeType: o,
                    prizeLevel: i + 1
                }
            );
            if ([a.d7.full, a.d7.coupon].includes(o)) {
                m.couponPrize = {
                    discountAmount: r,
                    minAmount: n,
                    endTime: this.getEndTime(s)
                };
            }
            if (o === a.d7.self) {
                m.customPrize = {
                    customPrizeName: l,
                    prizePics: p,
                    redeemWxId: d,
                    redeemDeadline: this.getEndTime(c)
                };
            }
            if (o === a.d7.goods) {
                m.goodsPrize = {
                    goodsPrizeName: h,
                    prizePics: p
                };
            }
            return m;
        });
    }
};
var d = {
    sourceToView(t) {
        var {
            wheelStyle: i,
            wheelPrizeModels: a,
            expressList: o,
            wheelStatus: r,
            initialChance: n,
            orderIncrChance: s,
            maxWinLimit: l,
            shadowActivityNo: c
        } = void 0 === t ? {} : t;
        var d = (a || []).map(u.sourceToView) || [];
        var h = d.find((e) => false === e.couponCanTake);
        return {
            wheelStyle: i,
            prizeList: d,
            wheelStatus: r,
            freeLotteryNumber: n,
            orderAddNumber: s,
            prizeLimitNumber: l,
            expressList: (o || []).map((t) =>
                e(
                    e({}, t),
                    {},
                    {
                        isNew: false
                    }
                )
            ),
            shadowActivityNo: c,
            showCouponCannotTake: h
        };
    },
    viewToSource: function (e) {
        var { wheelStyle: t, prizeList: i, expressList: a, freeLotteryNumber: o, orderAddNumber: n, prizeLimitNumber: s } = void 0 === e ? {} : e;
        return {
            wheel_style: t,
            initial_chance: o,
            order_incr_chance: n,
            max_win_limit: s,
            wheel_prize_models: (i || []).map(u.viewToSource),
            express_list: (0, r.f)(a || [])
        };
    }
};
var h = {
    createLuckyWheel: (0, t._)(function () {
        var that = this;
        that.$click({
            page_el_sn: a.d6.create
        });
        if (!that.creating) {
            that.creating = true;
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, a.d9),
                            {},
                            {
                                data: d.viewToSource(that)
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    return (0, t.d)(
                        function () {
                            if (e && e.result) {
                                var { wheelId: a } = e.result || {};
                                return (0, t.a8)(that.afterSettingLuckyWheel(a, false));
                            }
                        },
                        function () {
                            that.creating = false;
                        }
                    );
                }
            );
        }
    }),
    modifyLuckyWheel: (0, t._)(function () {
        var that = this;
        that.$click({
            page_el_sn: a.d6.modify
        });
        if (!that.isModifying) {
            that.isModifying = true;
            var { wheelId: o } = that;
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, a.da),
                            {},
                            {
                                data: e(
                                    e({}, d.viewToSource(that)),
                                    {},
                                    {
                                        wheel_id: o
                                    }
                                )
                            }
                        )
                    )
                    .catch(t.e),
                function (e) {
                    return (0, t.d)(
                        function () {
                            if (e && e.result) {
                                return (0, t.a8)(that.afterSettingLuckyWheel(o, true));
                            }
                        },
                        function () {
                            that.isModifying = false;
                        }
                    );
                }
            );
        }
    }),
    afterSettingLuckyWheel: (0, t._)(function (i, o) {
        var that = this;
        var { lw_is_from_mall: n, collection_activity_no: s } = that.$query;
        return (0, t.D)(function () {
            return n
                ? (0, t.G)(
                      (0, t.o)(function () {
                          return (0, t.f)(
                              that.$baseRequest(
                                  e(
                                      e({}, a.db),
                                      {},
                                      {
                                          data: {
                                              activity_no: s,
                                              wheel_id: i
                                          }
                                      }
                                  )
                              ),
                              function () {
                                  return (0, t.a8)(that.triggerBack(i, o));
                              }
                          );
                      }, t.q)
                  )
                : (0, t.a8)(that.triggerBack(i, o));
        });
    }),
    triggerBack: (0, t._)(function (e, i) {
        return (0, t.f)(
            (0, t.aj)({
                title: (i ? '修改' : '创建') + '成功'
            }),
            function () {
                t.J.trigger(183, {
                    wheelId: e
                });
                (0, t.dy)();
            }
        );
    })
};
var p = e(
    {
        data: {}
    },
    h
);
var m = {
    onShow() {
        if (this.hasNavToConfirm) {
            this.hasNavToConfirm = false;
            var e = this.zpSelectComponent('#usingLucky');
            if (e) {
                e.resetData();
            }
        }
    },
    queryLuckWheel: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.dc),
                        {},
                        {
                            data: {
                                wheel_id: that.wheelId
                            }
                        }
                    )
                )
                .catch(t.e),
            function (e) {
                if (e && e.result) {
                    that.setData(d.sourceToView(e.result));
                }
            }
        );
    }),
    switchLuckyWheel: (0, t._)(function () {
        var i = false;
        var that = this;
        var { wheelStatus: r, wheelId: s, wheelStyle: l } = that;
        var [u, c, d] = r === a.dd.going ? [a.dd.close, '关闭', a.d6.close] : [a.dd.going, '开启', a.d6.start];
        that.$click({
            page_el_sn: d
        });
        return (0, t.d)(
            function () {
                if (u === a.dd.close) {
                    return (0, t.f)(
                        that.$showModal({
                            title: '确定关闭' + n.W[l].name + '吗？',
                            content: '关闭后团员不可抽奖，下单不累计次数，已经派发的奖励不会收回'
                        }),
                        function (e) {
                            (e && e.confirm) || (i = true);
                        }
                    );
                }
            },
            function (r) {
                return i
                    ? r
                    : (0, t.f)(
                          that
                              .$baseRequest(
                                  e(
                                      e({}, a.de),
                                      {},
                                      {
                                          data: {
                                              wheel_id: s,
                                              wheel_status: u
                                          }
                                      }
                                  )
                              )
                              .catch(t.e),
                          function (e) {
                              if (e && e.result) {
                                  that.setData({
                                      wheelStatus: u
                                  });
                                  that.$showToast({
                                      title: c + '成功'
                                  });
                              }
                          }
                      );
            }
        );
    }),
    deleteLuckWheel: (0, t._)(function () {
        var that = this;
        var { wheelStyle: o } = that;
        return (0, t.f)(
            that.$showModal({
                title: '确定删除' + n.W[o].name + '吗？'
            }),
            function (o) {
                if (o && o.confirm) {
                    var { wheelId: r } = that;
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, a.df),
                                    {},
                                    {
                                        data: {
                                            wheel_id: r
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            return (0, t.D)(function () {
                                if (e && e.result) {
                                    return (0, t.f)(
                                        (0, t.aj)({
                                            title: '删除成功'
                                        }),
                                        function () {
                                            t.J.trigger(183, {
                                                wheelId: ''
                                            });
                                            (0, t.dy)();
                                        }
                                    );
                                }
                            });
                        }
                    );
                }
            }
        );
    }),
    handlePrizeRecordLoaded(e) {
        var { hasCustomPrize: i, hasGoodsPrize: a } = (0, t.g)(e);
        this.hasCustomPrize = i;
        this.hasGoodsPrize = a;
    },
    goToModify() {
        this.$click({
            page_el_sn: a.d6.modifyBtn
        });
        this.goNextStatus();
    },
    goToConfirmPrizes() {
        var { wheelId: e, shadowActivityNo: i } = this;
        this.hasNavToConfirm = true;
        this.hasGoodsPrize && !this.hasCustomPrize
            ? (0, t.O)({
                  url: t.L.orderManage,
                  params: {
                      collection_activity_no: i || '',
                      is_lw_virtual_group: 1
                  }
              })
            : (0, t.O)({
                  url: t.L.luckyWheelConform,
                  params: {
                      wheel_id: e,
                      collection_activity_no: i || '',
                      lw_has_goods_prize: this.hasGoodsPrize ? 1 : 0
                  }
              });
    }
};
(0, i.p)({
    mixins: [
        t.gl,
        t.hm,
        l,
        c,
        p,
        e(
            {
                data: {
                    shadowActivityNo: ''
                }
            },
            m
        ),
        o.a,
        t.gZ
    ],
    pageProperties: a.dg,
    data: {
        LUCKY_STATUS: a.dh,
        SET_STEP: a.di,
        WHEEL_STATUS: a.dd,
        WHEEL_STYLE: s.W,
        WHEEL_STYLE_MAP: n.W,
        stepList: [
            {
                step: a.di.step1,
                label: '设置玩法&奖品'
            },
            {
                step: a.di.step2,
                label: '设置抽奖规则'
            },
            {
                step: a.di.step3,
                label: '预览体验'
            }
        ],
        showCouponCannotTake: false,
        wheelStyleList: [s.W.wheel],
        collectionActivityNo: '',
        wheelId: '',
        activeStep: a.di.step1,
        luckyStatus: a.dh.creating,
        wheelStatus: a.dd.notBind,
        lwIsFromMall: false,
        wheelStyle: s.W.wheel,
        prizeList: [],
        expressList: [],
        freeLotteryNumber: '',
        orderAddNumber: '',
        prizeLimitNumber: '',
        freqShowStore: {
            couponControlModal: false
        }
    },
    onLoad: (0, t._)(function (e) {
        var that = this;
        var { wheel_id: o = '', collection_activity_no: r = '', lw_is_from_mall: n } = e;
        that.setData({
            wheelStyleList: [s.W.wheel, s.W.machine]
        });
        o
            ? (that.setData({
                  wheelId: o,
                  luckyStatus: a.dh.created,
                  collectionActivityNo: r,
                  lwIsFromMall: n
              }),
              that.queryLuckWheel())
            : that.checkGuidePageShow();
        (0, t.g2)();
        return (0, t.f)();
    }),
    onShareAppMessage() {
        var { collectionActivityNo: i, lwIsFromMall: a } = this;
        var { nickName: o = '' } = (0, t.c7)();
        var r = o.length > 7 ? o.slice(0, 7) + '...' : o;
        return this.$share({
            defaultShareInfo: {
                title: '邀请您参与' + r + '的抽奖，来试试手气吧!',
                path: a ? t.L.captainShop : t.L.activity,
                imageUrl: (0, t.u)('wx/a579'),
                params: e(
                    e({}, this.k()),
                    {},
                    {
                        collection_activity_no: i || ''
                    }
                )
            }
        });
    },
    handleCustomBack() {
        var { showGuide: e } = this;
        e ? this.toggleGuidePageShow() : this.goBackStatus();
    },
    goBackStatus() {
        var { luckyStatus: e } = this;
        switch (e) {
            case a.dh.preview:
                this.setData({
                    luckyStatus: a.dh.creating,
                    activeStep: a.di.step2
                });
                break;
            case a.dh.creating:
                this.goBackStep();
                break;
            case a.dh.created:
                (0, t.dy)();
        }
    },
    closeCouponCanTake(e) {
        this.setData({
            showCouponCannotTake: false
        });
    },
    goBackStep() {
        var that = this;
        var { activeStep: i, wheelId: o, wheelStyle: r } = this;
        switch (i) {
            case a.di.step3:
                this.setData({
                    activeStep: a.di.step2
                });
                this.$impr({
                    page_el_sn: a.d6.imprStep2
                });
                break;
            case a.di.step2:
                this.setData({
                    activeStep: a.di.step1
                });
                this.$impr({
                    page_el_sn: a.d6.imprStep1
                });
                break;
            case a.di.step1:
                var s = o ? '修改' : '创建';
                this.$showModal({
                    title: '确认放弃' + s + n.W[r].name + '吗？',
                    content: s + '尚未完成，此时返回新配置将不会生效，请确认是否返回',
                    cancelText: '再想想',
                    confirmText: '确认'
                }).then(function (i) {
                    var { confirm: r } = void 0 === i ? {} : i;
                    if (r) {
                        o
                            ? that.setData({
                                  luckyStatus: a.dh.created
                              })
                            : (0, t.dy)();
                    }
                });
        }
    },
    handleContinue() {
        this.disabelCheckFullRate = true;
        this.goNextStep();
        this.disabelCheckFullRate = false;
    },
    goNextStep: (0, t._)(function () {
        var i = false;
        var that = this;
        var { activeStep: r } = that;
        return (0, t.c3)(r, [
            [
                function () {
                    return a.di.step1;
                },
                function () {
                    var r = that.zpSelectComponent('#setPrizeComp');
                    if (r && r.validatePrizeList()) {
                        var n = r.getPrizeValidResult();
                        var { prizeList: s } = n;
                        return (0, t.d)(
                            function () {
                                if (!that.disabelCheckFullRate) {
                                    var e;
                                    var r = false;
                                    return (0, t.n)(
                                        (0, t.eO)(
                                            s,
                                            function (i) {
                                                var n = s[i];
                                                var l = n.prizeType === a.d7.full;
                                                return (0, t.f)(
                                                    l && that.aP(n.couponMinAmountYuan, n.couponAmountYuan),
                                                    function (t) {
                                                        if (l && !t) {
                                                            e = true;
                                                            r = true;
                                                        }
                                                    },
                                                    !l
                                                );
                                            },
                                            function () {
                                                return r;
                                            }
                                        ),
                                        function () {
                                            if (e) {
                                                i = true;
                                            }
                                        }
                                    );
                                }
                            },
                            function (t) {
                                if (i) {
                                    return t;
                                }
                                that.setData(
                                    e(
                                        {
                                            activeStep: a.di.step2
                                        },
                                        n
                                    )
                                );
                                that.$impr({
                                    page_el_sn: a.d6.imprStep2
                                });
                            }
                        );
                    }
                }
            ],
            [
                function () {
                    return a.di.step2;
                },
                function () {
                    var t = that.zpSelectComponent('#setPrizeNumberComp');
                    if (t && t.validatePrizeNumbers()) {
                        that.setData(
                            e(
                                {
                                    activeStep: a.di.step3
                                },
                                t.getPrizeNumbersValidResult()
                            )
                        );
                        return void that.$impr({
                            page_el_sn: a.d6.imprStep3
                        });
                    }
                }
            ],
            [
                function () {
                    return a.di.step3;
                },
                function () {
                    that.goNextStatus();
                }
            ]
        ]);
    }),
    goNextStatus() {
        var that = this;
        var { luckyStatus: t, wheelId: i, wheelStyle: o } = this;
        switch (t) {
            case a.dh.created:
                this.setData({
                    luckyStatus: a.dh.creating,
                    activeStep: a.di.step1
                });
                break;
            case a.dh.creating:
                this.setData({
                    luckyStatus: a.dh.preview
                });
                this.initLuckyDraw();
                break;
            case a.dh.preview:
                this.$click({
                    page_el_sn: a.d6.createBtn
                });
                i
                    ? this.$showModal({
                          title: '确认修改' + n.W[o].name + '吗？',
                          content: '新设置在您点击确认后立即生效，之前派发的奖励不会收回'
                      }).then(function (t) {
                          var { confirm: i } = void 0 === t ? {} : t;
                          if (i) {
                              that.$click({
                                  page_el_sn: a.d6.modify
                              });
                              that.modifyLuckyWheel();
                          }
                      })
                    : this.$showModal({
                          title: '确认创建' + n.W[o].name + '吗？',
                          content: '为刺激下单，优惠券可用于您的所有团购。抽奖随团购发布生效，请确认配置'
                      }).then(function (t) {
                          var { confirm: i } = void 0 === t ? {} : t;
                          if (i) {
                              that.$click({
                                  page_el_sn: a.d6.create
                              });
                              that.createLuckyWheel();
                          }
                      });
        }
    }
});
</script>
<style>
.d_m .cql,
.d_m .cqm,
.d_m .d_n,
.d_m .d_o {
    display: block;
    width: 100%;
}
.d_m .cql {
    height: 632rpx;
}
.d_m .cqm {
    height: 888rpx;
}
.d_m .d_n {
    height: 838rpx;
}
.d_m .d_o {
    height: 138rpx;
}
.d_m .d_p {
    background-color: #fff;
    bottom: 0;
    position: fixed;
    width: 100%;
}
.acd {
    align-items: center;
    background: #fff9e4;
    border-radius: 16rpx;
    display: flex;
    padding: 14rpx 16rpx 14rpx 12rpx;
    width: 100%;
}
.acd .ba0 {
    color: #ff6722;
    flex-grow: 1;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-left: 12rpx;
}
.acd .ba2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/671d.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 28rpx;
    justify-content: center;
    margin-left: 12rpx;
    width: 28rpx;
}
.acd .ba2,
.b0m {
    align-items: center;
    display: flex;
}
.b0m {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 80rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.b0m .b9s {
    align-items: center;
    color: #9c9c9c;
    display: flex;
}
.b0m .b9s::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cca6.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 18rpx;
    margin-left: 8rpx;
    width: 10rpx;
}
.c8_ {
    background-color: #fff;
    display: flex;
    padding: 32rpx;
}
.c8_ .cr- {
    flex: 1;
    flex-direction: column;
    line-height: 1;
}
.c8_ .cr-,
.c8_ .cr- .ka {
    align-items: center;
    display: flex;
}
.c8_ .cr- .ka {
    background-color: #d6d6d6;
    border-radius: 50%;
    color: #fff;
    font-size: 28rpx;
    font-weight: 700;
    height: 40rpx;
    justify-content: center;
    width: 40rpx;
}
.c8_ .cr- text {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 16rpx;
}
.c8_ .cr-.lz {
    font-weight: 700;
}
.c8_ .cr-.lz .ka {
    background-color: #07c160;
}
.c8_ .cr-.lz text {
    color: #07c160;
}
.c8_ .d {
    flex-shrink: 0;
    margin-left: 0;
    margin-top: 8rpx;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.ha .d_q {
    display: flex;
    padding: 24rpx;
}
.ha .d_q .btn {
    align-items: center;
    border: 1px solid #07c160;
    border-radius: 8rpx;
    display: flex;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
}
.ha .d_q .u6 {
    background-color: #fff;
    color: #07c160;
    margin-right: 24rpx;
}
.ha .d_q .lm {
    background-color: #07c160;
    color: #fff;
}
.d_r .d_s {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
    padding: 24rpx 32rpx 0;
}
.d_r .d_t.a9d {
    font-size: 32rpx;
}
.sl {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.sl .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    height: 36rpx;
    line-height: 36rpx;
}
.sl .btn {
    align-items: center;
    border: 1px solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
    width: 100rpx;
}
.d_u {
    background-color: #fff;
    color: #151516;
    line-height: 1;
    margin: 24rpx 0;
}
.d_u .baf {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 32rpx;
    font-weight: 700;
    padding: 32rpx;
}
.d_u .nd .item {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    justify-content: space-between;
    padding: 32rpx;
}
.d_u .nd .item text:first-child {
    color: #58595b;
}
.d_v {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.d_v .d_w {
    justify-content: space-between;
}
.d_v .d_w,
.d_v .d_y {
    align-items: center;
    display: flex;
}
.d_v .d_y {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    padding: 0;
}
.d_v .d_z {
    background-color: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.d_v .daw {
    margin-left: 24rpx;
}
.d_0 .d_1 {
    background-color: #fff;
    padding-bottom: 24rpx;
}
.d_0 .d_2 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 32rpx;
}
.d_0 .d_2 .d_3 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.d_0 .d_2 .d_4,
.d_0 .d_2 .d_4 .by1 {
    align-items: center;
    display: flex;
}
.d_0 .d_2 .d_4 .by1 {
    border: 2rpx solid rgba(0, 0, 0, 0.3);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 26rpx;
    font-weight: 400;
    height: 42rpx;
    justify-content: center;
    padding: 8rpx 10rpx;
    width: 76rpx;
}
.d_0 .d_2 .d_4 .by1.bhw {
    margin-left: 24rpx;
}
.d_5 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.4);
    border-radius: 32rpx;
    color: hsla(0, 0%, 100%, 0.8);
    display: flex;
    font-size: 28rpx;
    height: 64rpx;
    justify-content: center;
    line-height: 1;
    width: 272rpx;
}
.d_5::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6863.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.d_5.d_6 {
    margin-bottom: -90rpx;
}
.d_5.d_7 {
    bottom: -104rpx;
    position: absolute;
    right: 208rpx;
}
.d_8 {
    background-color: #fff;
}
.d_8 .br4 {
    min-height: 541rpx;
}
.d_8 .br4 .h9 {
    background-color: rgba(0, 0, 0, 0.03);
    height: 1px;
}
.d_8 .rv {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.d_8 .rv .lm {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
