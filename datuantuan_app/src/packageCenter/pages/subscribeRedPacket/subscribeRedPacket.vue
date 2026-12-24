<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="packet" v-if="false">
            <v class="dhw">
                <v :class="'b3_ ' + (!true ? 'dhx' : '')">
                    <text>{{ true ? '当前' : '' }}订阅红包</text>
                    <v @tap.native.stop.prevent="setEndStatus($event, { index })" class="ej" :data-index="index" v-if="true">结束</v>
                    <v class="ej dhy" v-else>已结束</v>
                </v>
                <v :class="'rt ' + (!true ? 'dhz' : '')">
                    <v class="dh0">
                        <text class="dj">
                            <text>￥</text>
                            {{ item.couponAmount }}
                        </text>
                        <text class="dl">单个金额</text>
                    </v>
                    <v class="dh0">
                        <text class="dj">{{ item.totalNum }}</text>
                        <text class="dl">红包总数</text>
                    </v>
                    <v class="dh0">
                        <text class="dj">{{ item.sendNum }}</text>
                        <text class="dl">已领红包</text>
                    </v>
                    <v class="dh0">
                        <text class="dj">{{ item.totalNum - item.sendNum }}</text>
                        <text class="dl">剩余红包</text>
                    </v>
                </v>
            </v>
        </block>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" :title="step === STEP.create ? '订阅红包' : '订阅红包历史记录'"></el>
            <v class="dho" v-if="step === STEP.create">
                <v class="c1n">
                    <v class="ctq">
                        <v class="a8x">
                            <v class="t">创建订阅红包</v>
                            <v @tap.native.stop.prevent="lookDetail" class="b9s" v-if="endList.length">
                                <v class="c3j">历史记录</v>
                                <v class="c3k"></v>
                            </v>
                        </v>
                        <v class="dl">新用户订阅后即可领取，每人限领1次</v>
                    </v>
                </v>
                <block v-if="usingList.length">
                    <v class="dhr">
                        <!-- parse <template is="packet" :data="{item:item,index:index,using:true}" v-for="(item,index) in (usingList)" :key="index"></template> -->
                        <block name="packet" v-for="(item, index) in usingList" :key="index">
                            <v class="dhw">
                                <v :class="'b3_ ' + (!true ? 'dhx' : '')">
                                    <text>{{ true ? '当前' : '' }}订阅红包</text>
                                    <v @tap.native.stop.prevent="setEndStatus($event, { index })" class="ej" :data-index="index" v-if="true">结束</v>
                                    <v class="ej dhy" v-else>已结束</v>
                                </v>
                                <v :class="'rt ' + (!true ? 'dhz' : '')">
                                    <v class="dh0">
                                        <text class="dj">
                                            <text>￥</text>
                                            {{ item.couponAmount }}
                                        </text>
                                        <text class="dl">单个金额</text>
                                    </v>
                                    <v class="dh0">
                                        <text class="dj">{{ item.totalNum }}</text>
                                        <text class="dl">红包总数</text>
                                    </v>
                                    <v class="dh0">
                                        <text class="dj">{{ item.sendNum }}</text>
                                        <text class="dl">已领红包</text>
                                    </v>
                                    <v class="dh0">
                                        <text class="dj">{{ item.totalNum - item.sendNum }}</text>
                                        <text class="dl">剩余红包</text>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </v>
                    <v class="dht">
                        <button class="c1n" :data-type="shareType" openType="share">分享给团员</button>
                        <t></t>
                    </v>
                </block>
                <block v-else>
                    <v class="dhs">
                        <v class="ash">
                            <v class="j2">单个金额(元)</v>
                            <input
                                @blur="changeAmountBlur"
                                @input="changeAmount"
                                class="dd c3l mz"
                                placeholder="请输入金额"
                                placeholderClass="c"
                                type="digit"
                                :value="everyAmount"
                            />
                        </v>
                        <v class="ash">
                            <v class="j2">红包个数</v>
                            <input @blur="changeNumberBlur" @input="changeNumber" class="dd mz" placeholder="请输入个数" placeholderClass="c" type="number" :value="packetNumber" />
                        </v>
                        <v class="c3q">
                            共{{ packetNumber || 0 }}个，总计：
                            <text>￥{{ payAmount || 0 }}</text>
                        </v>
                    </v>
                    <v class="ctv">
                        <!-- parse <include src="../../a/h/a.wxml"></include> -->
                        <block>
                            <v class="ctw">成本来源</v>
                            <v
                                @tap.native.stop.prevent="changeAccountType($event, { type: RED_TYPE.LIMITED_TIME })"
                                class="ctx"
                                :data-type="RED_TYPE.LIMITED_TIME"
                                v-if="remainBudgetAmount && !noKttPacket"
                            >
                                <v class="cty">
                                    <v class="ctz">
                                        <v class="azy">红包余额</v>
                                        <v class="ka">(￥{{ remainBudgetAmountDesc || 0 }})</v>
                                    </v>
                                    <v class="gn">成本由官方承担，红包金额从余额中扣除</v>
                                </v>
                                <m :select="type === RED_TYPE.LIMITED_TIME"></m>
                            </v>
                            <v @tap.native.stop.prevent="changeAccountType($event, { type: RED_TYPE.MALL })" class="ctx" :data-type="RED_TYPE.MALL">
                                <v class="cty">
                                    <v class="ctz">
                                        <v class="azy">订单扣除</v>
                                    </v>
                                    <v class="gn">成本由团长承担，团员使用红包后，你收到的订单金额=原金额-红包金额</v>
                                </v>
                                <a src="/static/packageCenter/a/h/wx/3545.png" vClass="vr" v-if="isExclusive"></a>
                                <m :select="type === RED_TYPE.MALL" v-else></m>
                            </v>
                        </block>
                    </v>
                    <v class="dht">
                        <v @tap.native.stop.prevent="openPacketModal" :class="'c1n ' + (payAmount ? '' : 'dhu')">确认创建</v>
                        <t></t>
                    </v>
                </block>
                <t></t>
            </v>
            <v class="dhv" v-else>
                <v class="ct4" v-for="(item, index) in endList" :key="index">
                    <v class="avk">{{ item.createdTime }}</v>

                    <!-- parse <template is="packet" :data="{item:item,index:index}"></template> -->
                    <block name="packet" v-if="false">
                        <v class="dhw">
                            <v :class="'b3_ ' + (!true ? 'dhx' : '')">
                                <text>{{ true ? '当前' : '' }}订阅红包</text>
                                <v @tap.native.stop.prevent="setEndStatus($event, { index })" class="ej" :data-index="index" v-if="true">结束</v>
                                <v class="ej dhy" v-else>已结束</v>
                            </v>
                            <v :class="'rt ' + (!true ? 'dhz' : '')">
                                <v class="dh0">
                                    <text class="dj">
                                        <text>￥</text>
                                        {{ item.couponAmount }}
                                    </text>
                                    <text class="dl">单个金额</text>
                                </v>
                                <v class="dh0">
                                    <text class="dj">{{ item.totalNum }}</text>
                                    <text class="dl">红包总数</text>
                                </v>
                                <v class="dh0">
                                    <text class="dj">{{ item.sendNum }}</text>
                                    <text class="dl">已领红包</text>
                                </v>
                                <v class="dh0">
                                    <text class="dj">{{ item.totalNum - item.sendNum }}</text>
                                    <text class="dl">剩余红包</text>
                                </v>
                            </v>
                        </v>
                    </block>
                </v>
            </v>
            <j7
                @cancel="cancelPacketModal"
                @submit="submit"
                :isFromMall="type === RED_TYPE.MALL"
                :oneAmount="everyAmount"
                :packetNum="packetNumber"
                :totalAmount="payAmount"
                v-if="showConfirmRedPacketModal"
            ></j7>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
var s = require('../../$/gf');
var n = require('../../$/ge');
var i = require('../../$/cj');
var o = {
    using: 0,
    end: 1
};
var u = {
    create: 1,
    showEnd: 2
};
var c = {
    kttPacketEle: 4607553,
    mallPacketEle: 4607554,
    detailRecord: 4607630
};
(0, a.p)({
    pageProperties: r.dh,
    mixins: [i.c, r.aB],
    trackingInfo: c,
    data: {
        STATUS: o,
        everyAmount: '',
        packetNumber: '',
        payAmount: 0,
        usingList: [],
        endList: [],
        step: u.create,
        STEP: u,
        shareType: 10001,
        userInfo: {},
        $gray: {
            mallRedPacketAmount: n.G.MAX_AMOUNT,
            packetAmountLimit: {}
        }
    },
    onLoad() {
        var t = +this.$query.red_account_type || s.R.MALL;
        this.isFromCommunityChainDetail = this.$query.is_from_community_chain_detail;
        this.type = t;
        this.setData({
            type: t
        });
        this.getSubscribeData();
    },
    getSubscribeData: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, e.b)(
                t(
                    t({}, r.di),
                    {},
                    {
                        data: {
                            type: that.type
                        }
                    }
                )
            ).catch(() => {
                (0, e.dy)();
            }),
            function (t) {
                if (t && t.result) {
                    var { packetInfos: r = [] } = t.result || {};
                    var s = [];
                    var n = [];
                    (r || []).forEach((t) => {
                        t.createdTime = e.N.formatTime(t.createdTime / 1000, 'YYYY/MM/dd hh:mm');
                        if (t.status === o.using) {
                            s.push(t);
                        } else {
                            n.push(t);
                        }
                    });
                    that.setData({
                        usingList: s,
                        endList: n
                    });
                    that.prePareSharePocket();
                }
            }
        );
    }),
    prePareSharePocket() {
        var { scene_user_no: t = '' } = this.$query;
        this.$prepareShare(
            {
                cardMsgFromServer: {
                    path: e.L.captain,
                    shareScene: 10001,
                    params: {
                        user_no: t || this.userInfo.userNo,
                        is_auto_subscribe: 1,
                        owner_user_no: t || this.userInfo.userNo
                    }
                }
            },
            10001
        );
    },
    onShareAppMessage(t) {
        var { type: a } = (0, e.gb)(t);
        var r = this.$share({
            type: a
        });
        r.title = r.title || '邀你来订阅啦～';
        r.imageUrl = r.imageUrl || 'https://promotion.pddpic.com/promo/ktt/wx/eb91.jpeg';
        return r;
    },
    changeAmount(t) {
        var e = (parseFloat(t.detail.value, 10) || 0) * (parseFloat(this.packetNumber, 10) || 0);
        this.setData({
            everyAmount: t.detail.value,
            payAmount: Math.round(100 * e) / 100
        });
    },
    changeAmountBlur(t) {
        var a;
        var r = t.detail.value;
        var { packetAmountLimit: i, mallRedPacketAmount: o } = this.$gray;
        var u = parseFloat(i.packetMinAmount) / 100 || 0;
        var c = parseFloat(i.packetMaxAmount) / 100 || 0;
        if (this.type === s.R.MALL) {
            u = n.G.MIN_AMOUNT;
            c = o || n.G.MAX_AMOUNT;
        }
        if (/^\d+(\.\d{1,2})?$/.test(r)) {
            u >= 0 && parseFloat(r, 10) < u ? (a = '输入金额不能小于' + u + '元') : c && parseFloat(r, 10) > c && (a = '输入金额不能大于' + c + '元');
        } else {
            a = '输入金额不正确';
        }
        if (a) {
            (0, e.h)({
                title: a,
                icon: 'none'
            });
        }
        var p = (parseFloat(r, 10) || 0) * (parseFloat(this.packetNumber, 10) || 0);
        this.setData({
            everyAmount: t.detail.value,
            payAmount: Math.round(100 * p) / 100
        });
    },
    changeNumber(t) {
        var { value: e } = t.detail;
        var a = (parseFloat(e, 10) || 0) * (parseFloat(this.everyAmount, 10) || 0);
        this.setData({
            packetNumber: t.detail.value,
            payAmount: Math.round(100 * a) / 100
        });
    },
    changeNumberBlur(t) {
        var e;
        var a = t.detail.value;
        var { type: r } = this;
        /^\d+$/.test(a) ? r === s.R.MALL && parseFloat(a, 10) > n.G.MAX_NUM && (e = '红包数量不能大于' + n.G.MAX_NUM + '个') : (e = '红包应该为整数个');
        if (e) {
            this.$showToast({
                title: e
            });
        }
        var i = (parseFloat(a, 10) || 0) * (parseFloat(this.everyAmount, 10) || 0);
        this.setData({
            packetNumber: t.detail.value,
            payAmount: Math.round(100 * i) / 100
        });
    },
    setEndStatus: (0, e._)(function (a) {
        var that = this;
        var { index: i } = (0, e.g)(a);
        var u = {
            content: '确定结束当前订阅红包吗？',
            cancelText: '取消',
            confirmText: '确定结束',
            confirmColor: '#07C160'
        };
        if (that.type === s.R.LIMITED_TIME) {
            u.title = '确定结束当前订阅红包吗？';
            u.content = '限时红包未发完的金额将不会退还至账户';
        }
        return (0, e.f)(e.w.showModal(u), function (a) {
            return (0, e.d)(
                function () {
                    if (a.confirm) {
                        var { usingList: s, endList: u } = that;
                        var c = s[i] || {};
                        var { eventNo: p } = c;
                        return (0, e.f)(
                            (0, e.b)(
                                t(
                                    t({}, r.s),
                                    {},
                                    {
                                        data: {
                                            event_no: p
                                        }
                                    }
                                )
                            ).catch(e.e),
                            function (t) {
                                if (t && t.result) {
                                    (0, e.h)({
                                        title: '订阅红包已结束',
                                        icon: 'none'
                                    });
                                    c.status = o.end;
                                    s.splice(i, 1);
                                    u.push(c);
                                    that.setData({
                                        usingList: s,
                                        endList: u
                                    });
                                }
                            }
                        );
                    }
                },
                function () {
                    (0, e.y)({
                        page_el_sn: r.az.endSubscribeRedBtnEle
                    });
                }
            );
        });
    }),
    submit: (0, e._)(function () {
        var that = this;
        if (!that.creating) {
            var i;
            var { everyAmount: o, packetNumber: u, type: c } = that;
            var { packetAmountLimit: p, mallRedPacketAmount: l } = that.$gray;
            var d = parseFloat(p.packetMinAmount) / 100 || 0;
            var m = parseFloat(p.packetMaxAmount) / 100 || 0;
            if (c === s.R.MALL) {
                d = n.G.MIN_AMOUNT;
                m = l || n.G.MAX_AMOUNT;
            }
            /^\d+(\.\d{1,2})?$/.test(o)
                ? d >= 0 && parseFloat(o, 10) < d
                    ? ((i = '输入金额不能小于' + d + '元'),
                      that.setData({
                          payAmount: d * u,
                          everyAmount: d
                      }))
                    : m && parseFloat(o, 10) > m
                    ? ((i = '输入金额不能大于' + m + '元'),
                      c === s.R.MALL && (i += ',如需提额请联系客服'),
                      that.setData({
                          payAmount: m * u,
                          everyAmount: m
                      }))
                    : (!/^\d+$/.test(u) || parseFloat(u, 10) < 1) && (i = '输入红包个数不正确')
                : (i = '输入金额不正确');
            c !== s.R.MALL || i || (parseFloat(u, 10) > n.G.MAX_NUM && (i = '红包数量不能大于' + n.G.MAX_NUM + '个'));
            if (!i) {
                that.creating = true;
                return (0, e.f)(
                    (0, e.b)(
                        t(
                            t({}, r.dj),
                            {},
                            {
                                data: {
                                    packet_amount: Math.round(100 * parseFloat(o, 10)),
                                    packet_num: parseFloat(u, 10) || 0,
                                    type: c
                                }
                            }
                        )
                    ).catch(e.e),
                    function (t) {
                        that.creating = false;
                        if (t && t.result) {
                            if (that.cancelPacketModal) {
                                that.cancelPacketModal();
                            }
                            var { couponAmount: s, sendNum: n, totalNum: i, usedNum: o, status: u, eventNo: c } = t.result;
                            var { usingList: p } = that;
                            that.setData({
                                usingList: p.concat({
                                    couponAmount: s,
                                    sendNum: n,
                                    totalNum: i,
                                    usedNum: o,
                                    status: u,
                                    eventNo: c
                                })
                            });
                            (0, e.h)({
                                title: '创建红包成功',
                                icon: 'none'
                            });
                            if (that.isFromCommunityChainDetail) {
                                e.J.trigger(295);
                            }
                            that.prePareSharePocket();
                        }
                        (0, e.y)({
                            page_el_sn: r.az.createSubscribeRedBtnEle
                        });
                    }
                );
            }
            (0, e.h)({
                title: i,
                icon: 'none'
            });
        }
    }),
    goToReceive() {
        (0, e.y)({
            page_el_sn: r.az.obtainMoreRedBtnEle
        });
        e.J.trigger(161, {
            receive: true
        });
        (0, e.dy)();
    },
    lookDetail() {
        this.setData({
            step: u.showEnd
        });
        this.$impr({
            page_el_sn: c.detailRecord
        });
    },
    handleBack() {
        var { step: t } = this;
        t === u.showEnd
            ? this.setData({
                  step: u.create
              })
            : (0, e.dy)();
    }
});
</script>
<style>
.ctv {
    background: #fff;
    margin-top: 24rpx;
    width: 100%;
}
.ctw {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    padding-left: 32rpx;
}
.ctw,
.ctx {
    align-items: center;
    display: flex;
}
.ctx {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 28rpx 32rpx;
}
.ctx .cty .ctz {
    align-items: center;
    display: flex;
}
.ctx .cty .ctz .azy {
    color: #151516;
    font-size: 30rpx;
}
.ctx .cty .ctz .ka {
    color: #636466;
    font-size: 26rpx;
}
.ctx .cty .gn {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 8rpx;
    width: 596rpx;
}
.ctx .vr {
    height: 36rpx;
    width: 36rpx;
}
.dho {
    padding-bottom: 152rpx;
}
.dho .c1n {
    background: #fff;
}
.dho .c1n .ctq {
    padding: 28rpx 32rpx;
}
.dho .c1n .ctq .a8x {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.dho .c1n .ctq .a8x .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.dho .c1n .ctq .a8x .b9s {
    align-items: center;
    display: flex;
}
.dho .c1n .ctq .a8x .b9s .c3j {
    color: #58595b;
    font-size: 26rpx;
    line-height: 28rpx;
}
.dho .c1n .ctq .a8x .b9s .c3k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5248.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 8rpx;
    width: 20rpx;
}
.dho .c1n .ctq .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.dho .dhr {
    padding: 32rpx;
}
.dho .dhr,
.dho .dhs {
    background: #fff;
    margin-top: 24rpx;
}
.dho .dhs .ash {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding-left: 32rpx;
    position: relative;
    width: 100%;
}
.dho .dhs .ash::after {
    background: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 2rpx;
    left: 32rpx;
    position: absolute;
    width: 718rpx;
}
.dho .dhs .ash .j2 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
    width: 218rpx;
}
.dho .dhs .ash .dd {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    height: 96rrpx;
    line-height: 96rpx;
}
.dho .dhs .ash .dd.c3l {
    color: #ff6722;
}
.dho .dhs .ash .c {
    color: #9c9c9c;
}
.dho .dhs .c3q {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 110rpx;
    justify-content: flex-end;
    padding-right: 32rpx;
}
.dho .dhs .c3q text {
    color: #ff6722;
    font-size: 40rpx;
    font-weight: 700;
}
.dho .dht {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 9;
}
.dho .dht .c1n {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.dho .dht .c1n::after {
    content: unset;
}
.dho .dht .c1n.dhu {
    opacity: 0.3;
}
.dhv .ct4 {
    background: #fff;
    margin-top: 24rpx;
    padding: 32rpx;
    width: 100%;
}
.dhv .ct4:first-child {
    margin-top: 0;
}
.dhv .ct4 .avk {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    margin-bottom: 32rpx;
}
.dhw {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-bottom: 24rpx;
}
.dhw:last-of-type {
    margin-bottom: 0;
}
.dhw .b3_ {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 24rpx 0 32rpx;
}
.dhw .b3_.dhx text {
    color: #9c9c9c;
}
.dhw .b3_ text {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.dhw .b3_ .ej {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 28rpx;
    height: 52rpx;
    line-height: 52rpx;
    padding: 0 28rpx;
}
.dhw .b3_ .ej.dhy {
    background: rgba(7, 193, 96, 0.3);
}
.dhw .rt {
    align-items: center;
    display: flex;
}
.dhw .rt.dhz .dh0 .dj,
.dhw .rt.dhz .dh0 .dl {
    color: #9c9c9c;
}
.dhw .rt .dh0 {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 34rpx 0;
    width: 168rpx;
}
.dhw .rt .dh0 .dj {
    color: #151516;
    font-family: ktt-number;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.dhw .rt .dh0 .dj text,
.dhw .rt .dh0 .dl {
    font-size: 24rpx;
    line-height: 24rpx;
}
.dhw .rt .dh0 .dl {
    color: #58595b;
    margin-top: 12rpx;
}
@import '@/packageCenter/pages/subscribeRedPacket/subscribeRedPacket.css';
</style>
