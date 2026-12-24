<template>
    <view>
        <r style="display: contents">
            <el usePlace title="会员管理"></el>
            <v class="byq">
                <v class="dex" v-if="isReset">
                    <v class="t">会员功能已开启</v>
                    <v class="dd">·目前有{{ totalMembers }}位会员</v>
                    <v class="dd">·团员通过购买等行为可获得成长值，享受更多权益</v>
                    <v @tap.native.stop.prevent="showStopVIPDialog" class="dey">停用会员功能</v>
                </v>
                <block v-else>
                    <kj :step="1" v-if="step === 1"></kj>
                    <kj :step="2" v-else></kj>
                </block>
                <kx :allWidth="PROGRESS_WIDTH" :canRecommend="canRecommend" :isReset="isReset" :staticsList="staticsList" :step="step"></kx>
                <ky
                    @changeBuyValue="changeBuyValue"
                    @changeSubscribeValue="changeSubscribeValue"
                    :buyValue="buyValue"
                    :subscribeValue="subscribeValue"
                    v-if="step === 1 || isReset"
                ></ky>
                <kz
                    @addVIPLevel="addVIPLevel"
                    @decreaseVIPLevel="decreaseVIPLevel"
                    @getRecommendLevel="getRecommendLevel"
                    @setVIPDiscount="setVIPDiscount"
                    @setVIPValue="setVIPValue"
                    :canRecommend="canRecommend"
                    :isReset="isReset"
                    :useRecommend="useRecommend"
                    :vipList="vipList"
                    v-if="step === 2 || isReset"
                ></kz>
                <v class="awb">
                    <v @tap.native.stop.prevent="cancel" class="btn _" v-if="isReset">取消</v>
                    <v @tap.native.stop.prevent="handleBack" class="btn _" v-if="step === 2">上一步</v>
                    <v @tap.native.stop.prevent="goToNext" :class="'btn daw ' + (isReset || step === 2 ? '' : 'dez')">下一步</v>
                </v>
            </v>
            <io @close="closeStopVIPDialog" @confirm="stopVIP" v-if="showStopDialog"></io>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var s = require('../../c');
var r = require('../../$/ih');
(0, i.p)({
    pageProperties: s.cY,
    data: {
        step: 1,
        isReset: false,
        canRecommend: false,
        staticsList: [],
        PROGRESS_WIDTH: 452,
        buyValue: '',
        subscribeValue: '',
        vipList: [
            {
                discount: '',
                groupValue: '',
                level: 1
            }
        ],
        useRecommend: false,
        showStopDialog: false,
        totalMembers: 0,
        needsPopUpVip: false,
        vipStatus: ''
    },
    onLoad(e) {
        var t = !!e.is_reset;
        this.isInit = !!e.is_init;
        this.isReset = t;
        this.getMembersStatistic();
        if (t) {
            this.getMembersSetInfo();
        }
    },
    getMembersStatistic: (0, a._)(function () {
        var that = this;
        return (0, a.f)((0, a.b)(s.cZ).catch(a.h5), function (i) {
            var s = (i = i || {}).result || {};
            var { memberStatisticInfos: r = [], needsPopUp: o, canRecommend: u } = s;
            var l = {
                staticsList: (r || []).map((e, i) => {
                    var { minOrderAmount: s, memberNum: o, memberRatio: l, memberLevel: n } = e;
                    var c = a.N.sales(o);
                    var d = (100 * l).toFixed(2);
                    var p = Math.floor(452 * l);
                    var v = '';
                    if (u) {
                        var m = a.N.price(s || 0, 100);
                        var h = '';
                        if (i === r.length - 1) {
                            v = '￥' + m + '以上';
                        } else {
                            var b = r[i + 1].minOrderAmount;
                            v = '￥' + m + '-' + (h = a.N.price(b || 0, 100));
                        }
                        return t(
                            t({}, e),
                            {},
                            {
                                numbers: c,
                                ratio: d,
                                priceInterval: v,
                                progressWidth: p,
                                minAmountPrice: m,
                                maxAmountPrice: h
                            }
                        );
                    }
                    v = 0 === n ? '无下单团员' : '有下单团员';
                    return t(
                        t({}, e),
                        {},
                        {
                            numbers: c,
                            ratio: d,
                            priceInterval: v,
                            progressWidth: p
                        }
                    );
                }),
                canRecommend: u,
                needsPopUpVip: o
            };
            if (o) {
                l.subscribeValue = 10;
                l.buyValue = 1;
            }
            that.setData(l);
        });
    }),
    getMembersSetInfo: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            (0, a.b)(s.c_).catch(() => {
                (0, a.dy)();
            }),
            function (t) {
                if (t && t.result) {
                    var { scoreGenerateRule: i = {}, vipLevelRule: s = {}, totalMembers: o, vipStatus: u } = t.result;
                    var l = (0, a.k)(i, 'subscribeRule.subscribeScore') || '';
                    var n = (0, a.k)(i, 'orderScoreRule.scoreProportion') || '';
                    var c = (s.vipLevelInfoList || []).map((e) => {
                        var { scoreThreshold: t, discount: a, vipLevel: i } = e;
                        return {
                            groupValue: t,
                            discount: a / 10,
                            level: i
                        };
                    });
                    that.setData(
                        {
                            subscribeValue: l,
                            buyValue: n,
                            vipList: c,
                            totalMembers: o,
                            vipStatus: u,
                            step: u === r.V.PREVIEW ? 2 : 1,
                            isReset: that.isReset && u !== r.V.PREVIEW
                        },
                        () => {
                            that.transformAmount();
                        }
                    );
                }
            }
        );
    }),
    changeBuyValue(e) {
        this.setData({
            buyValue: e.detail.value
        });
    },
    changeSubscribeValue(e) {
        this.setData({
            subscribeValue: e.detail.value
        });
    },
    setVIPValue(t) {
        var { index: a, value: i } = t.detail;
        a >= this.vipList.length || this.setData(e({}, 'vipList[' + a + '].groupValue', i));
    },
    setVIPDiscount(t) {
        var { index: a, value: i } = t.detail;
        a >= this.vipList.length || this.setData(e({}, 'vipList[' + a + '].discount', i));
    },
    validateSetGroupValue() {
        var { buyValue: e, subscribeValue: t } = this;
        var i = new a.bN();
        i.add('required', t, '请设置会员成长值');
        i.add('required', e, '请设置会员成长值');
        i.add('onlyPositiveNumber', t, '订阅获得的成长值需为1-999之间的整数');
        i.add('dateRange', t, 1, 999, '订阅获得的成长值需为1-999之间的整数');
        i.add('onlyPositiveNumber', e, '累计购买获得的成长值需为1-100之间的整数');
        i.add('dateRange', e, 1, 100, '累计购买获得的成长值需为1-100之间的整数');
        var s = i.validate();
        return (
            !s ||
            ((0, a.h)({
                title: s,
                icon: 'none'
            }),
            false)
        );
    },
    validateVIPValue() {
        for (var { vipList: e } = this, t = new a.bN(), i = 0; i < e.length; i++) {
            var { discount: s, groupValue: r } = e[i];
            t.add('required', r, '请输入VIP' + (i + 1) + '成长值');
            t.add('required', s, '请输入VIP' + (i + 1) + '折扣值');
            t.add('onlyPositiveNumber', r, 'VIP' + (i + 1) + '请输入整数成长值');
            t.add('discount', s, 'VIP' + (i + 1) + '请输入10以下的数字作为折扣，如9.9折');
            t.add('maxValue', r, 99999999, '会员等级的成长值范围需在1-99999999之间');
            if (0 !== i) {
                var o = parseFloat(e[i - 1].groupValue || 0) || 0;
                var u = parseFloat(e[i - 1].discount || 0) || 0;
                t.add('compareValue', r, o, 'VIP' + (i + 1) + '成长值的设定要比上一个更高');
                t.add('compareValue', u, parseFloat(s, 10), 'VIP' + (i + 1) + '要比上一个更优惠');
            }
        }
        var l = t.validate();
        return (
            !l ||
            ((0, a.h)({
                title: l,
                icon: 'none'
            }),
            false)
        );
    },
    handleBack() {
        var { step: e } = this;
        var { lastUrl: t } = (0, a.d$)();
        2 === e
            ? (uni.pageScrollTo({
                  scrollTop: 0
              }),
              this.setData({
                  step: 1
              }))
            : t
            ? (0, a.dy)()
            : (0, a.dz)({
                  url: a.L.index
              });
    },
    goToNext() {
        var { step: e, isReset: t } = this;
        if (t) this.createVIPRule(true);
        else if (1 === e) {
            if (!this.validateSetGroupValue()) {
                return;
            }
            uni.pageScrollTo({
                scrollTop: 0
            });
            this.transformAmount();
            this.setData({
                step: 2
            });
        } else {
            if (2 === e) {
                this.createVIPRule();
            }
        }
    },
    transformAmount() {
        var { buyValue: e, staticsList: a, canRecommend: i } = this;
        var s = parseFloat(e) || 0;
        var r = (a || []).map((e, r) => {
            var { minAmountPrice: o, maxAmountPrice: u } = e;
            var l = (parseFloat(o || 0) * s).toFixed(0);
            var n = (parseFloat(u || 0) * s).toFixed(0);
            var c = '';
            return i
                ? ((c = r === a.length - 1 ? l + '以上' : l + '-' + n),
                  t(
                      t({}, e),
                      {},
                      {
                          groupValueInterval: c
                      }
                  ))
                : ((c = 0 === l ? '无下单团员' : '有下单团员'),
                  t(
                      t({}, e),
                      {},
                      {
                          groupValueInterval: c
                      }
                  ));
        });
        this.setData({
            staticsList: r
        });
    },
    createVIPRule: (0, a._)(function (e) {
        if (void 0 === e) {
            e = false;
        }
        var i = false;
        var that = this;
        if (that.validateSetGroupValue() && that.validateVIPValue() && !that.requesting) {
            var { buyValue: u, subscribeValue: l, vipList: n, isReset: c } = that;
            var d = (n || []).map((e) => {
                var { discount: t, groupValue: a, level: i } = e;
                return {
                    score_threshold: a,
                    discount: 10 * parseFloat(t, 10),
                    vip_level: i
                };
            });
            var p = {
                score_generate_rule: {
                    subscribe_rule: {
                        subscribe_score: l
                    },
                    order_score_rule: {
                        score_proportion: u,
                        money_proportion: 100
                    }
                },
                vip_level_rule: {
                    vip_level_info_list: d,
                    level_num: (d || []).length
                }
            };
            var v = that.isInit;
            var m = that.hasCreated;
            return (0, a.d)(
                function () {
                    if ((v || that.vipStatus === r.V.PREVIEW) && !that.hasCreated) {
                        return (0, a.f)(
                            (0, a.b)(
                                t(
                                    t({}, s.c$),
                                    {},
                                    {
                                        data: p
                                    }
                                )
                            ).catch(a.e),
                            function (e) {
                                that.requesting = false;
                                e && e.success ? (that.hasCreated = true) : (i = true);
                            }
                        );
                    }
                },
                function (e) {
                    if (i) {
                        return e;
                    }
                    a.J.trigger(
                        172,
                        t(
                            t({}, p),
                            {},
                            {
                                isReset: c || !!m,
                                isFirstInit: v
                            }
                        )
                    );
                    v
                        ? (0, a.O)({
                              url: a.L.memberDistributionList + '?is_init=1'
                          })
                        : (0, a.dy)();
                }
            );
        }
    }),
    getRecommendLevel: (0, a._)(function () {
        var that = this;
        if (that.useRecommend) {
            that.setData({
                useRecommend: false,
                vipList: [
                    {
                        discount: '',
                        groupValue: '',
                        level: 1
                    }
                ]
            });
        } else {
            (0, a.y)({
                page_el_sn: 3604674
            });
            if (!that.recommending) {
                var { buyValue: i, subscribeValue: r } = that;
                that.recommending = true;
                return (0, a.f)(
                    (0, a.b)(
                        t(
                            t({}, s.d0),
                            {},
                            {
                                data: {
                                    score_generate_rule: {
                                        subscribe_rule: {
                                            subscribe_score: r
                                        },
                                        order_score_rule: {
                                            score_proportion: i,
                                            money_proportion: 100
                                        }
                                    }
                                }
                            }
                        )
                    ).catch(() => {
                        (0, a.h)({
                            title: '当前网络状况不佳，请稍后重试',
                            icon: 'none'
                        });
                    }),
                    function (t) {
                        that.recommending = false;
                        if (t && t.result) {
                            var { vipLevelRule: i = {} } = t.result;
                            var { vipLevelInfoList: s } = i;
                            var r = (s || []).map((e) => {
                                var { scoreThreshold: t, discount: a, vipLevel: i } = e;
                                return {
                                    groupValue: t,
                                    discount: a / 10,
                                    level: i
                                };
                            });
                            that.setData({
                                vipList: r,
                                useRecommend: true
                            });
                            (0, a.h)({
                                title: '已为您自动填写系统推荐设置',
                                icon: 'none'
                            });
                        }
                    }
                );
            }
        }
    }),
    addVIPLevel() {
        var { vipList: e } = this;
        (0, a.y)({
            page_el_sn: 3604675
        });
        if (!(e.length >= 10)) {
            var t = (e || []).concat({
                discount: '',
                groupValue: '',
                level: e.length + 1
            });
            this.setData({
                vipList: t
            });
        }
    },
    decreaseVIPLevel() {
        var e;
        var { vipList: t } = this;
        e =
            t.length <= 1
                ? [
                      {
                          discount: '',
                          groupValue: '',
                          level: 1
                      }
                  ]
                : t.slice(0, t.length - 1);
        this.setData({
            vipList: e
        });
    },
    cancel() {
        (0, a.dy)();
    },
    showStopVIPDialog() {
        this.setData({
            showStopDialog: true
        });
    },
    closeStopVIPDialog() {
        this.setData({
            showStopDialog: false
        });
    },
    stopVIP: (0, a._)(function () {
        var that = this;
        return (0, a.f)((0, a.b)(s.d1).catch(a.e), function (t) {
            if (t && t.success) {
                that.closeStopVIPDialog();
                a.J.trigger(172, {
                    close: true
                });
                (0, a.dy)();
            }
        });
    }),
    closeMemberDialog() {
        this.setData({
            needsPopUpVip: false
        });
    }
});
</script>
<style>
.byq {
    padding-bottom: 162rpx;
}
.byq .dex {
    background: #fff;
    padding: 24rpx 32rpx 16rpx;
    position: relative;
}
.byq .dex .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    height: 34rpx;
    line-height: 34rpx;
    margin-bottom: 24rpx;
}
.byq .dex .dd {
    color: #58595b;
    font-family: PingFangSC-Regular, PingFang SC;
    height: 28rpx;
    line-height: 28rpx;
    margin-bottom: 16rpx;
}
.byq .dex .dd,
.byq .dex .dey {
    font-size: 28rpx;
    font-weight: 400;
}
.byq .dex .dey {
    border: 1px solid rgba(7, 193, 96, 0.3);
    border-radius: 8rpx;
    color: #07c160;
    height: 60rpx;
    line-height: 60rpx;
    padding: 0 12rpx;
    position: absolute;
    right: 32rpx;
    text-align: center;
    top: 24rpx;
}
.byq .awb {
    align-items: center;
    background: #fff;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.byq .awb .btn {
    border: 1px solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 340rpx;
}
.byq .awb .daw {
    background: #07c160;
    color: #fff;
}
.byq .awb .daw.dez {
    width: 702rpx;
}
@media only screen and (min-device-height: 812px) {
    .byq {
        padding-bottom: 230rpx !important;
    }
    .awb {
        padding-bottom: 92rpx !important;
    }
}
</style>
