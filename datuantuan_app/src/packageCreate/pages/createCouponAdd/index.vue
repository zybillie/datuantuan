<template>
    <view>
        <r style="display: contents">
            <el usePlace :showHomeTip="false" title="惊喜红包"></el>
            <v class="d3-">
                <v class="c6x" v-if="$gray.doubleEleActivitiesRedPacket">12.3-12.16期间设置惊喜红包，享12.12氛围，冲刺大促销售额</v>
                <v class="boh">
                    <v class="b91">
                        <v class="xz">创建惊喜红包</v>
                        <v @tap.native="changeExtraTrafficImprDialog" class="dms">
                            <v class="b0t"></v>
                            设置可得额外流量曝光
                            <v class="cqr"></v>
                        </v>
                    </v>
                    <v class="d4a">进入团购即可获得红包，下单立减</v>
                </v>
                <v class="jn">
                    <v class="d4b">
                        <v @tap.native="couponTypeChange($event, { value: key })" class="d4c" :data-value="key" v-for="(key, index) in tabsList" :key="index">
                            <v :class="'d4d ' + (selectedTab === key ? 'd4e' : '')">{{ COUPON_DATA[key].value }}</v>
                        </v>
                    </v>
                    <v class="d4f" v-if="selectedTab === COUPON_TABS.RANDOM_RED">
                        <v class="d4">总金额(元)</v>
                        <input
                            @blur="onAmountChangeBlur"
                            @input="onAmountChange"
                            class="d4j a04"
                            confirmType="done"
                            placeholder="请输入总金额"
                            placeholderClass="d4i"
                            type="digit"
                            :value="totalAmount"
                        />
                    </v>
                    <v class="d4f" v-if="selectedTab === COUPON_TABS.AVERAGE_RED">
                        <v class="d4">单个金额(元)</v>
                        <input
                            @blur="onAmountChangeBlur"
                            @input="onAmountChange"
                            class="d4j a04"
                            confirmType="done"
                            placeholder="请输入单个金额"
                            placeholderClass="d4i"
                            type="digit"
                            :value="oneAmount"
                        />
                    </v>
                    <v class="d4f">
                        <v class="d4">红包个数</v>
                        <input
                            @blur="onNumChangeBlur"
                            @input="onNumChange"
                            class="d4j"
                            confirmType="done"
                            placeholder="请输入红包个数"
                            placeholderClass="d4i"
                            type="number"
                            :value="packetNum"
                        />
                    </v>
                    <v class="d4f d4g">
                        <v class="d4">
                            使用期限
                            <v @tap.native="handleTimeIntr" class="cni"></v>
                        </v>
                        <v class="by_">
                            <v class="b0c">
                                <v @tap.native="changeDurationType($event, { type: DURATION_TYPE.HOUR })" class="arl" :data-type="DURATION_TYPE.HOUR">
                                    <m :select="durationType === DURATION_TYPE.HOUR"></m>
                                    <text>小时</text>
                                </v>
                                <v @tap.native="changeDurationType($event, { type: DURATION_TYPE.DAY })" class="arl" :data-type="DURATION_TYPE.DAY">
                                    <m :select="durationType === DURATION_TYPE.DAY"></m>
                                    <text>默认2天</text>
                                </v>
                            </v>
                            <block v-if="durationType === DURATION_TYPE.HOUR">
                                <v class="d4k">
                                    <text>获得后</text>
                                    <input
                                        @blur="handleStandardBlur"
                                        @input="L"
                                        class="d4l"
                                        :data-max="24"
                                        data-max-message="使用期限最长24小时"
                                        data-path="duration"
                                        placeholder="请输入"
                                        placeholderStyle="color: #9c9c9c;"
                                        type="number"
                                        :value="duration"
                                    />
                                    <text>小时内</text>
                                </v>
                                <v class="d4m"></v>
                            </block>
                        </v>
                    </v>
                    <v class="d4n">
                        共{{ packetNum || 0 }}个，总计：
                        <text>￥{{ totalAmount || 0 }}</text>
                    </v>
                </v>
                <v class="d4o">
                    <v class="d4p">红包使用范围</v>
                    <v @tap.native="changeUseType($event, { type: USE_RANGE.ALL })" class="kk d4q" :data-type="USE_RANGE.ALL">
                        <v class="d4r">主页全部团购通用</v>
                        <m :select="usableRange === USE_RANGE.ALL"></m>
                    </v>
                    <v @tap.native="changeUseType($event, { type: USE_RANGE.GROUP })" class="kk d4q" :data-type="USE_RANGE.GROUP">
                        <v class="d4r">仅限本团购使用</v>
                        <m :select="usableRange === USE_RANGE.GROUP"></m>
                    </v>
                </v>
                <v class="d4o">
                    <v class="d4p">成本来源</v>
                    <v
                        @tap.native="changeType($event, { type: RED_TYPE.LIMITED_TIME })"
                        class="kk eleven-coupon-wrap"
                        :data-type="RED_TYPE.LIMITED_TIME"
                        v-if="eventPlatformSubsidy && eventPlatformSubsidy.remainBudgetAmount"
                    >
                        <v class="d4s">
                            <v class="d4t">
                                <v class="d4r">红包余额</v>
                                <text class="b5">(￥{{ eventPlatformSubsidy.remainBudgetAmountDesc || 0 }})</text>
                            </v>
                            <v class="c3p">成本由官方承担，优惠金额从余额中扣除</v>
                        </v>
                        <m :select="type === RED_TYPE.LIMITED_TIME"></m>
                    </v>
                    <v @tap.native="changeType($event, { type: RED_TYPE.MALL })" class="kk" :data-type="RED_TYPE.MALL" v-if="!noSetMallRed">
                        <v class="d4s">
                            <v class="d4t">
                                <v class="d4r">订单扣除</v>
                                <v @tap.native.stop.prevent="handleExtrModal" class="d4w" v-if="isHelpSell"></v>
                            </v>
                            <v class="c3p">成本由团长承担，团员使用红包后，你收到的订单金额=原金额-红包金额</v>
                        </v>
                        <m :select="type === RED_TYPE.MALL"></m>
                    </v>
                </v>
                <t></t>
            </v>
            <v class="tl">
                <v @tap.native="handleSubmit" class="btn">确认保存</v>
                <t></t>
            </v>
            <j7
                @cancel="cancelPacketModal"
                @submit="submit"
                :isFromMall="type === RED_TYPE.MALL"
                :isRandomRed="selectedTab === COUPON_TABS.RANDOM_RED"
                :oneAmount="oneAmount"
                :packetNum="packetNum"
                :rangeText="usableRange === USE_RANGE.ALL ? '主页全部团购通用' : '仅限本团购使用'"
                :showRange="type !== RED_TYPE.LIMITED_TIME"
                :totalAmount="totalAmount"
                v-if="showConfirmRedPacketModal"
            ></j7>
            <c @close="handleExtrModal" :showClose="false" v-if="showExtrModal">
                <v class="d4x">
                    <v class="d4y">
                        <v>团员使用红包需满足条件：红包金额≤您分佣所得金额</v>
                    </v>
                    <v @tap.native="handleExtrModal" class="d4z">知道了</v>
                </v>
            </c>
            <i customWXContentSlot overDialog wxModal id="wx_confirm_intr_modal">
                <v class="d40">
                    <v>1.按“小时”设置：获得惊喜红包后开始计算，设置数值小时后过期</v>
                    <v>2.选“默认2天”：获得惊喜红包后第二天23:59:59后过期</v>
                </v>
            </i>
            <mg @close="changeExtraTrafficImprDialog" v-if="showExtraTrafficImprDialog"></mg>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
var o = require('../../c');
var i = require('../../$/gf');
var s = require('../../$/ge');
var n = require('../../$/js');
require('../../../n/bh/a');
var r = require('../../$/cj');
var l = {
    DAY: 1,
    HOUR: 2
};
var u = function (t) {
    if (void 0 === t) {
        t = 0;
    }
    return String(parseFloat(t.toFixed(2)));
};
(0, a.p)({
    pageProperties: o.c6,
    mixins: [r.c, e.hm],
    cancelCouponSetItem: void 0,
    data: {
        couponType: o.a$.ELEVEN_CATCH,
        totalAmount: '',
        packetNum: '',
        oneAmount: '',
        tabsList: Object.values(o.c7),
        selectedTab: o.c7.AVERAGE_RED,
        COUPON_DATA: o.c8,
        COUPON_TABS: o.c7,
        COUPON_TYPE: o.a$,
        remainAmount: '',
        discountType: '',
        type: i.R.NORMAL,
        RED_TYPE: i.R,
        eventPlatformSubsidy: {},
        isHelpSell: false,
        activityType: '',
        $gray: {
            mallRedPacketAmount: s.G.MAX_AMOUNT,
            doubleEleActivitiesRedPacket: false,
            packetAmountLimit: {}
        },
        USE_RANGE: o.c9,
        usableRange: o.c9.ALL,
        showExtrModal: false,
        noSetMallRed: false,
        DURATION_TYPE: l,
        duration: '',
        durationType: l.DAY,
        showExtraTrafficImprDialog: false
    },
    onLoad() {
        var t = this.$query.activity_type;
        var a = this.$query.no_set_mall_red;
        this.setData({
            discountType: this.$query.show_coupon || '',
            isHelpSell: +t === e.cm.DISTRIBUTION_HELPER,
            activityType: t,
            noSetMallRed: !!a
        });
        this.cancelCouponSetItem = e.J.listen(91, this.onReqSetItem.bind(this));
        this.getSubsidyInfo();
    },
    getSubsidyInfo: (0, e._)(function () {
        var that = this;
        return (0, e.G)(
            (0, e.o)(
                function () {
                    return (0, e.f)(that.$baseRequest(t({}, n.q)), function (t) {
                        var s = t.result || {};
                        var { selectedTab: n } = that;
                        var { remainBudgetAmount: r } = s;
                        var l = r ? i.R.LIMITED_TIME : i.R.MALL;
                        that.setData({
                            eventPlatformSubsidy: {
                                remainBudgetAmount: r,
                                remainBudgetAmountDesc: e.N.price(r, 100)
                            },
                            type: l,
                            couponType: o.c8[n][l]
                        });
                    });
                },
                function () {
                    that.isHelpSell ||
                        that.setData({
                            type: i.R.MALL
                        });
                }
            )
        );
    }),
    onUnload() {
        if (this.cancelCouponSetItem) {
            this.cancelCouponSetItem();
        }
    },
    onReqSetItem(t) {
        var { couponType: a = o.a$.ELEVEN_CATCH, totalAmount: i = '', packetNum: s = '', usableRange: n } = t;
        this.setData({
            couponType: a,
            totalAmount: i,
            packetNum: s,
            oneAmount: i && s ? u(parseFloat(i) / parseFloat(s)) : '',
            usableRange: n || o.c9.ALL
        });
        e.J.cancelEvent(91);
    },
    couponTypeChange(t) {
        var { type: a } = this;
        var { value: i } = (0, e.g)(t);
        this.$click({
            page_el_sn: i === o.a$.CATCH || i === o.a$.ELEVEN_CATCH ? 3673881 : 3673883
        });
        this.setData({
            couponType: o.c8[i][a],
            selectedTab: i,
            oneAmount: '',
            totalAmount: ''
        });
    },
    onNumChange(t) {
        if (isNaN(t.detail.value)) {
            this.$showToast({
                title: '请输入正确的数字',
                icon: 'none'
            });
        } else {
            var e = {
                packetNum: t.detail.value
            };
            this.setData(e);
        }
    },
    onNumChangeBlur() {
        var { selectedTab: t, oneAmount: e, totalAmount: a, packetNum: i } = this;
        var s = Math.floor(parseFloat(i));
        var n = {
            packetNum: s
        };
        if (t === o.c7.AVERAGE_RED) {
            n.totalAmount = u(s * (parseFloat(e) || 0));
        }
        if (t === o.c7.RANDOM_RED) {
            n.oneAmount = s ? u((parseFloat(a) || 0) / s) : 0;
        }
        this.setData(n);
    },
    onAmountChange(t) {
        if (isNaN(t.detail.value)) {
            this.$showToast({
                title: '请输入正确的数字',
                icon: 'none'
            });
        } else {
            var { selectedTab: e } = this;
            e === o.c7.RANDOM_RED
                ? this.setData({
                      totalAmount: t.detail.value
                  })
                : this.setData({
                      oneAmount: t.detail.value
                  });
        }
    },
    onAmountChangeBlur() {
        var { selectedTab: t, packetNum: e, totalAmount: a, oneAmount: i } = this;
        var s = t === o.c7.RANDOM_RED;
        var n = parseFloat(e) || 0;
        var r = parseFloat(a) || 0;
        var l = parseFloat(i) || 0;
        s
            ? this.setData({
                  oneAmount: n ? u(r / n) : ''
              })
            : this.setData({
                  totalAmount: u(l * n)
              });
    },
    toRedPacket() {
        this.$click({
            page_el_sn: 3673936
        });
        (0, e.O)({
            url: e.L.redPacket,
            params: {
                obtain: true
            }
        });
    },
    handleSubmit() {
        if (this.checkValid()) {
            this.openPacketModal();
        }
    },
    checkValid() {
        var { totalAmount: t, packetNum: a, oneAmount: n, type: r, eventPlatformSubsidy: c, selectedTab: d, $gray: p, duration: h, durationType: m } = this;
        var { mallRedPacketAmount: A, packetAmountLimit: T } = p;
        var R = d === o.c7.RANDOM_RED;
        var y = parseFloat(T.packetMinAmount) / 100 || 0.1;
        var M = parseFloat(T.packetMaxAmount) / 100 || 5;
        var _ = this.remainAmount;
        var D = new e.bN();
        if (r === i.R.MALL) {
            M = A || s.G.MAX_AMOUNT;
            y = s.G.MIN_AMOUNT;
            D.add('maxValue', a, s.G.MAX_NUM, '红包数量不能大于' + s.G.MAX_NUM + '个');
        }
        R
            ? (D.add('required', t, '请输入红包金额'), D.add('shouldBePrice', t, '请输入正确的红包金额'))
            : (D.add('required', n, '请输入红包金额'), D.add('shouldBePrice', n, '请输入正确的红包金额'));
        D.add('required', a, '请输入红包数量');
        D.add('onlyPositiveNumber', a, '请输入正确的红包数量');
        if (m === l.HOUR) {
            D.add('required', h, '请输入使用期限');
            D.add('onlyPositiveNumber', h, '请输入正确的使用期限');
            D.add('maxValue', h, 24, '使用期限最长24小时');
            D.add('required', r === i.R.MALL, '红包余额类不支持按小时设置有效期');
        }
        if (r === i.R.LIMITED_TIME) {
            _ = e.N.price((c || {}).remainBudgetAmount, 100);
        }
        if (parseFloat(t) > parseFloat(_) && r !== i.R.MALL) {
            D.add('required', false, '红包账户余额不足');
        }
        var v = D.validate();
        if (v) {
            this.$showToast({
                title: v
            });
            return false;
        }
        var g = u(parseFloat(a) * M);
        if (parseFloat(t) > parseFloat(g) || parseFloat(n) > M) {
            var N = '单个红包金额不得大于' + M + '元';
            if (r === i.R.MALL) {
                N += ',如需提额请联系客服';
            }
            this.$showToast({
                title: N
            });
            if (R) {
                var E = Math.ceil(parseFloat(t) / M);
                this.setData({
                    packetNum: String(E),
                    oneAmount: E ? u(parseFloat(t) / E) : ''
                });
            } else {
                this.setData({
                    totalAmount: u(M * parseFloat(a)),
                    oneAmount: String(M)
                });
            }
            return false;
        }
        var L = u(parseFloat(a) * y);
        if (parseFloat(t) < parseFloat(L) || parseFloat(n) < y) {
            this.$showToast({
                title: '单个红包金额不得小于' + y + '元'
            });
            if (R) {
                var b = Math.floor(parseFloat(t) / y);
                this.setData({
                    packetNum: String(b),
                    oneAmount: b ? u(parseFloat(t) / b) : ''
                });
            } else {
                this.setData({
                    totalAmount: u(y * parseFloat(a)) || '',
                    oneAmount: String(y)
                });
            }
            return false;
        }
        return true;
    },
    submit() {
        var { packetNum: a, couponType: s, discountType: n, type: r, activityType: c, usableRange: d, totalAmount: p, oneAmount: h, durationType: m, duration: A } = this;
        var T = {};
        (r !== i.R.NORMAL && r !== i.R.MALL) || (T.usableRange = d);
        if (this.cancelPacketModal) {
            this.cancelPacketModal();
        }
        var R = parseFloat(p) || parseFloat(h) * parseFloat(a);
        e.J.trigger(
            92,
            t(
                {
                    couponType: s,
                    totalAmount: u(R),
                    packetNum: a,
                    duration: m === l.DAY ? 1 : parseFloat(A),
                    durationType: m
                },
                T
            )
        );
        n !== o.b0.coupon
            ? (0, e.dy)()
            : (0, e.dz)({
                  url: e.L.createDiscount,
                  params: {
                      show_coupon: n,
                      activity_type: c,
                      no_set_mall_red: this.$query.no_set_mall_red || ''
                  }
              });
    },
    changeType(t) {
        var { type: a } = (0, e.g)(t);
        var { usableRange: s } = this;
        if (this.type !== a) {
            if (a === i.R.MALL)
                this.$click({
                    page_el_sn: 4607544
                });
            else if (a === i.R.NORMAL) {
                if (s === o.c9.GROUP) {
                    return void this.$showToast({
                        title: '快团团红包暂不支持仅限本团购使用'
                    });
                }
                this.$click({
                    page_el_sn: 4607543
                });
            } else if (a === i.R.LIMITED_TIME && s === o.c9.GROUP) {
                return void this.$showToast({
                    title: '红包余额不支持设置仅本团使用'
                });
            }
            var { selectedTab: n } = this;
            this.setData({
                type: a,
                couponType: o.c8[n][a],
                selectedTab: n
            });
        }
    },
    changeUseType(t) {
        var { type: a } = (0, e.g)(t);
        var { type: s, selectedTab: n, noSetMallRed: r } = this;
        if (a !== o.c9.GROUP || (s !== i.R.NORMAL && s !== i.R.LIMITED_TIME)) {
            this.setData({
                usableRange: a
            });
        } else {
            this.$showToast({
                title: (s === i.R.NORMAL ? '快团团红包' : '红包余额') + '暂不支持仅限本团购使用'
            });
            if (r) {
                return;
            }
            this.setData({
                usableRange: a,
                type: i.R.MALL,
                couponType: o.c8[n][i.R.MALL]
            });
        }
    },
    handleExtrModal() {
        this.setData({
            showExtrModal: !this.showExtrModal
        });
    },
    handleTimeIntr() {
        this.$showModal({
            id: 'wx_confirm_intr_modal',
            title: '惊喜红包使用期限说明',
            showCancel: false,
            confirmText: '知道了'
        });
    },
    changeDurationType(t) {
        var { type: a } = (0, e.g)(t);
        if (a !== this.durationType) {
            this.setData({
                durationType: a
            });
        }
    },
    changeExtraTrafficImprDialog() {
        this.setData({
            showExtraTrafficImprDialog: !this.showExtraTrafficImprDialog
        });
    }
});
</script>
<style>
.d3- {
    padding-bottom: 162rpx;
}
.d3- .c6x {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    padding: 0 24rpx;
}
.d3- .boh {
    background-color: #fff;
    padding: 32rpx;
    width: 100%;
}
.d3- .boh .b91 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.d3- .boh .b91 .dms {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
}
.d3- .boh .b91 .dms .b0t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/de4b.png.slim.png');
    height: 26rpx;
    margin-right: 2rpx;
    width: 24rpx;
}
.d3- .boh .b91 .dms .b0t,
.d3- .boh .b91 .dms .cqr {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.d3- .boh .b91 .dms .cqr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ab4e.png.slim.png');
    height: 34rpx;
    margin-left: 4rpx;
    width: 34rpx;
}
.d3- .boh .xz {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.d3- .boh .d4a {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 12rpx;
}
.d3- .jn {
    background: #fff;
    margin-top: 24rpx;
    width: 100%;
}
.d3- .jn .d4b {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.d3- .jn .d4b .d4c {
    align-items: center;
    display: flex;
    flex: 50%;
    justify-content: center;
}
.d3- .jn .d4b .d4c .d4d {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
}
.d3- .jn .d4b .d4c .d4d.d4e {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.d3- .jn .d4b .d4c .d4d.d4e::after {
    background: var(--theme-color-green, #07c160);
    bottom: -2rpx;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.d3- .jn .d4f {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: row;
    height: 96rpx;
    padding-left: 32rpx;
}
.d3- .jn .d4f.d4g {
    align-items: flex-start;
    display: flex;
    height: auto;
    min-height: 96rpx;
    padding-top: 28rpx;
}
.d3- .jn .d4f .d4 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 36rpx;
    width: 186rpx;
}
.d3- .jn .d4f .d4 .cni {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a5e9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-left: 6rpx;
    width: 30rpx;
}
.d3- .jn .d4f .d4i {
    color: #9c9c9c;
    font-size: 30rpx;
}
.d3- .jn .d4f .d4j {
    color: #58595b;
    flex: 1;
    font-size: 30rpx;
    height: 100%;
    margin-left: 32rpx;
}
.d3- .jn .d4f .a04 {
    color: #ff6722;
}
.d3- .jn .d4f .by_ {
    margin-left: 32rpx;
}
.d3- .jn .d4f .by_ .arl,
.d3- .jn .d4f .by_ .b0c {
    align-items: center;
    display: flex;
}
.d3- .jn .d4f .by_ .arl {
    margin-right: 48rpx;
}
.d3- .jn .d4f .by_ .arl text {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.d3- .jn .d4f .by_ .d4k {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #58595b;
    height: 66rpx;
    margin-top: 16rpx;
    padding: 0 16rpx;
    width: 476rpx;
}
.d3- .jn .d4f .by_ .d4k,
.d3- .jn .d4f .by_ .d4k .d4l {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
}
.d3- .jn .d4f .by_ .d4k .d4l {
    height: 60rpx;
    margin-left: 16rpx;
    width: 240rpx;
}
.d3- .jn .d4f .by_ .d4m {
    height: 32rpx;
    width: 100%;
}
.d3- .d4n {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 110rpx;
    justify-content: flex-end;
    padding-right: 32rpx;
}
.d3- .d4n text {
    color: #ff6722;
}
.d3- .d4o {
    background: #fff;
    margin-top: 24rpx;
}
.d3- .d4o .d4p {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    padding-left: 32rpx;
}
.d3- .d4o .d4p,
.d3- .kk {
    align-items: center;
    display: flex;
}
.d3- .kk {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 28rpx 32rpx;
}
.d3- .kk.d4q {
    height: 96rpx;
    padding: 0 32rpx;
}
.d3- .kk .d4r {
    display: flex;
    font-size: 30rpx;
    line-height: 30rpx;
}
.d3- .d4s {
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.d3- .d4s .d4t {
    align-items: center;
    color: #151516;
    display: flex;
    flex-direction: row;
}
.d3- .d4s .d4t .b5 {
    color: #636466;
    font-size: 26rpx;
}
.d3- .d4s .c3p {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 12rpx;
    width: 596rpx;
}
.d4w {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1ddc.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.d4x {
    background: #fff;
    border-radius: 20rpx;
    width: 580rpx;
}
.d4x .d4y {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    padding: 48rpx 32rpx;
}
.d4x .d4z {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    height: 112rpx;
    justify-content: center;
    width: 100%;
}
.tl {
    background: #fff;
    border-top: 2rpx solid #f5f5f5;
    bottom: 0;
    left: 0;
    padding-bottom: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 9;
}
.tl .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 36rpx;
    height: 90rpx;
    justify-content: center;
    margin: 36rpx auto 0;
    width: 702rpx;
}
.d40 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    text-align: left;
}
</style>
