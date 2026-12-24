<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="showBackModal" :title="showCoupon ? '团购惊喜红包' : '团购满减优惠'"></el>
            <v class="d41">
                <v class="dpa d42" v-if="showCoupon">
                    <v class="d43">
                        <v class="d45">
                            <v class="d46">团购惊喜红包</v>
                            <v class="d47">下单立减</v>
                        </v>
                        <v class="d48">团员跟团立减，提高下单率，助您订单翻倍</v>
                        <v @tap.native="gotoAddCoupon" class="d44" v-if="!nowCouponList.length">创建</v>
                    </v>
                    <v class="d49">
                        <v class="d4_" :style="'opacity:' + (item.status === 0 ? '1' : '0.5')" v-for="(item, index) in hideEndCoupon ? nowCouponList : setCouponList" :key="index">
                            <v class="d4-">
                                <v class="a8c">{{ COUPON_TYPE_TEXT[item.eventType] }}</v>
                                <v class="d5a" v-if="item.usableRange === USE_RANGE.GROUP">仅限本团购使用</v>
                                <v class="d5a" v-else-if="item.usableRange === USE_RANGE.ALL">主页全部团购通用</v>
                                <v @tap.native="showDeleteCouponModal($event, { item })" class="d5b" :data-item="item">
                                    {{ item.status === 1 ? '已结束' : canModify ? '删除' : '结束' }}
                                </v>
                            </v>

                            <v class="a8e">
                                <v class="ao5">
                                    <v class="d5c">
                                        <text>¥</text>
                                        {{ item.totalBudgetAmountDesc }}
                                    </v>
                                    <v class="bvn">总金额</v>
                                </v>
                                <v class="ao5" v-if="item.totalNum">
                                    <v class="d5c">{{ item.totalNum }}</v>
                                    <v class="bvn">红包个数</v>
                                </v>
                                <v class="ao5">
                                    <v class="d5c">{{ item.sendNum || 0 }}</v>
                                    <v class="bvn">已领红包</v>
                                </v>
                            </v>
                        </v>
                        <v @tap.native="toggleHideEndCoupon" class="f1" v-if="setCouponList.length - nowCouponList.length > 0">
                            {{ endCouponText }}
                            <v :class="hideEndCoupon ? 's-' : 'apx'"></v>
                        </v>
                    </v>
                </v>
                <v class="dpa d42" v-else>
                    <v @tap.native="gotoAdd" class="d43" v-if="canModifyFullReduction">
                        <v class="d45">
                            <v class="d46">团购满减优惠</v>
                            <v class="d47">凑单优惠</v>
                        </v>
                        <v class="d48">团员在团内购物金额达标，即可享受立减</v>
                        <v class="d44">创建</v>
                    </v>
                    <v class="dvj" v-if="list && list.length">
                        <v class="bvb" v-for="(item, index) in list" :key="index">
                            <v class="dxh">
                                <v class="d5d">
                                    满
                                    <v class="g5">{{ item.fmtMinAmount }}</v>
                                    元减
                                    <v class="g5">{{ item.fmtDiscountAmount }}</v>
                                    元
                                </v>
                            </v>

                            <v class="d5e" v-if="canModifyFullReduction">
                                <v @tap.native="showDeleteModal($event, { index })" class="d5f" :data-index="index">删除</v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="tl">
                <v @tap.native="submit" class="btn">确认保存</v>
            </v>
            <i overHeader @cancel="hideBackModal" @confirm="handleConfirmBack" cancelText="取消" confirmText="确定" contentClass="d5g" v-if="isBackModalShow">
                <v>
                    <v class="t">当前内容未保存，确定要退出吗</v>
                    <v class="dl">删除此模版后需重新添加</v>
                </v>
            </i>
            <i overHeader @cancel="hideDeleteModal" @confirm="delItem" cancelText="取消" confirmText="删除" contentClass="d5h" v-if="isDeleteModalShow">
                <v>
                    <v class="t">确定要删除此优惠吗？</v>
                    <v class="dl">
                        <v class="d5i">
                            满
                            <v class="d5j">{{ list[delIndex].fmtMinAmount }}元</v>
                            减
                            <v class="d5j">{{ list[delIndex].fmtDiscountAmount }}元</v>
                        </v>
                    </v>
                </v>
            </i>
            <i overHeader @cancel="hideDeleteCouponModal" @confirm="delCoupon" cancelText="取消" confirmText="结束" contentClass="d5h" v-if="isDeleteCouponModalShow">
                <v class="t">确定结束当前惊喜红包吗？</v>
                <v class="dd" v-if="isElevenCoupon">限时红包未发完的金额将不会退还至账户</v>
            </i>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var o = require('../../../c');
var n = require('../../$/a5');
var a = require('../../c');
require('../../../n/bh/a');
(0, n.p)({
    pageProperties: a.ca,
    data: {
        startTime: Date.now(),
        endTime: Date.now() + 1,
        LIMIT: 5,
        list: [],
        eventSn: '',
        couponType: a.a$.CATCH,
        eventNo: '',
        totalAmount: '',
        packetNum: '',
        isBackModalShow: false,
        isDeleteModalShow: false,
        delIndex: -1,
        showCoupon: false,
        isDeleteCouponModalShow: false,
        setCouponList: [],
        nowCouponList: [],
        hideEndCoupon: true,
        COUPON_TYPE_TEXT: {
            1: '拼手气红包',
            2: '普通红包',
            10: '拼手气红包',
            11: '普通红包',
            14: '普通红包',
            16: '拼手气红包'
        },
        canModify: false,
        goodsList: [],
        USE_RANGE: a.c9
    },
    onLoad() {
        this.removeReqSelectDiscount = o.J.listen(85, this.onReqSelectDiscount.bind(this));
        this.removeResSetItem = o.J.listen(88, this.onResSetItem.bind(this));
        this.removeResSetCoupon = o.J.listen(92, this.onResSetCoupon.bind(this));
        o.J.listen(104, (t) => {
            var { goodsList: e = [] } = t || {};
            this.setData({
                goodsList: e
            });
        });
        var t = this.$query[['show_coupon']] === a.b0.coupon;
        var e = this.$query.activity_type || '';
        this.setData({
            showCoupon: t,
            activityType: e
        });
    },
    onUnload() {
        if (this.removeReqSelectDiscount) {
            this.removeReqSelectDiscount();
        }
        if (this.removeResSetItem) {
            this.removeResSetItem();
        }
        if (this.removeResSetCoupon) {
            this.removeResSetCoupon();
        }
        o.J.cancel(104);
    },
    toggleHideEndCoupon() {
        var { setCouponList: t, nowCouponList: e, hideEndCoupon: o } = this;
        this.setData({
            hideEndCoupon: !o,
            endCouponText: o ? '收起' : '有' + (t.length - e.length) + '个惊喜红包已结束'
        });
    },
    onReqSelectDiscount(t) {
        var { promoInfo: e, setCouponList: n, activityStartTimes: a, activityEndTime: i, activityNo: s, canModifyFullReduction: u } = t;
        var d = [];
        if (e.discountInfoMap) {
            d = (e.discountInfoMap[o.fR.FULL_REDUCTION] || []).map((t) => this.formatItem(t));
        }
        var p = (n || []).filter((t) => 0 === t.status);
        var l = {
            startTime: a || Date.now(),
            endTime: i || Date.now() + 1,
            eventSn: (e || {}).promotionEventSn || '',
            list: d,
            setCouponList: n || [],
            activityNo: s || '',
            nowCouponList: p,
            canModify: 0 === p.length || !p[0].eventNo,
            endCouponText: '有' + ((n || []).length - p.length) + '个惊喜红包已结束',
            canModifyFullReduction: u
        };
        if (p.length > 0) {
            l.totalAmount = p[0].totalBudgetAmountDesc;
            l.packetNum = p[0].totalNum;
            l.couponType = p[0].eventType;
            l.eventNo = p[0].eventNo;
        }
        this.setData(l);
        o.J.cancelEvent(85);
    },
    onResSetItem(t) {
        var { list: e, goodsList: n = [] } = t;
        this.setData({
            list: e.map(this.formatItem),
            goodsList: n
        });
        o.J.cancelEvent(88);
    },
    onResSetCoupon(t) {
        var { couponType: e, totalAmount: n, packetNum: a, usableRange: i, durationType: s, duration: u } = t;
        var d = {
            couponType: e,
            totalAmount: n,
            packetNum: a,
            canModify: true,
            usableRange: i,
            duration: u,
            durationType: s
        };
        var p = {
            totalBudgetAmountDesc: n,
            totalNum: a,
            sendNum: 0,
            usedNum: 0,
            eventType: e,
            status: 0,
            usableRange: i,
            duration: u,
            durationType: s
        };
        d.nowCouponList = [p];
        d.setCouponList = [p].concat(this.setCouponList);
        this.setData(d);
        o.J.cancelEvent(92);
    },
    deleteCoupon() {
        var t = {
            couponType: a.a$.CATCH,
            totalAmount: 0,
            packetNum: 0,
            nowCouponList: []
        };
        var e = this.setCouponList;
        e.shift();
        t.setCouponList = e;
        this.setData(t);
        o.J.trigger(86, {
            couponType: a.a$.CATCH,
            totalAmount: '',
            packetNum: '',
            setCouponList: e,
            couponEventNo: ''
        });
    },
    submit() {
        var { couponType: t, totalAmount: n, packetNum: a, setCouponList: i, eventNo: s, showCoupon: u, goodsList: d = [], usableRange: p, duration: l, durationType: c } = this;
        if (u) {
            o.J.trigger(86, {
                couponType: t,
                totalAmount: n,
                packetNum: a,
                setCouponList: i,
                couponEventNo: s,
                usableRange: p,
                duration: l,
                durationType: c
            });
            (0, o.hC)({
                target: o.L.createChain
            });
        } else {
            if (this.list.length <= 0) {
                o.J.trigger(86, {
                    promoInfo: {},
                    goodsList: []
                });
                return void (0, o.hC)({
                    target: o.L.createChain
                });
            }
            try {
                var r = {
                    discountInfoMap: e(
                        {},
                        o.fR.FULL_REDUCTION,
                        this.list.map((t) => ({
                            discountType: o.fR.FULL_REDUCTION,
                            minAmount: t.minAmount,
                            discountAmount: t.discountAmount
                        }))
                    )
                };
                if (this.eventSn) {
                    r.promotionEventSn = this.eventSn;
                }
                o.J.trigger(86, {
                    promoInfo: r,
                    goodsList: d
                });
                (0, o.hC)({
                    target: o.L.createChain
                });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                (0, o.h)({
                    title: '活动创建失败',
                    icon: 'none'
                });
            }
        }
    },
    formatItem: (e) =>
        t(
            t({}, e),
            {},
            {
                fmtMinAmount: o.N.price(e.minAmount, 100),
                fmtDiscountAmount: o.N.price(e.discountAmount, 100)
            }
        ),
    gotoAdd() {
        var { list: t, goodsList: e = [] } = this;
        o.J.trigger(87, {
            list: t
        });
        o.J.cancel(104);
        o.J.trigger(104, {
            goodsList: e
        });
        (0, o.O)({
            url: o.L.createDiscountAdd
        });
    },
    gotoAddCoupon() {
        var { couponType: t, totalAmount: e, packetNum: n, nowCouponList: a, activityType: i, usableRange: s } = this;
        a.length && a[0].eventNo
            ? (0, o.h)({
                  title: '不能修改已经设置的红包',
                  icon: 'none'
              })
            : (o.J.trigger(91, {
                  couponType: t,
                  totalAmount: e,
                  packetNum: n,
                  usableRange: s
              }),
              (0, o.O)({
                  url: o.L.createCouponAdd,
                  params: {
                      activity_type: i,
                      no_set_mall_red: this.$query.no_set_mall_red || ''
                  }
              }));
    },
    delItem() {
        var { delIndex: t, list: e } = this;
        if (t >= 0) {
            e.splice(t, 1);
            this.setData({
                list: e,
                delIndex: -1,
                isDeleteModalShow: false
            });
        }
    },
    delCoupon: (0, o._)(function () {
        var that = this;
        (0, o.b)(
            t(
                t({}, a.cb),
                {},
                {
                    data: {
                        activity_no: that.activityNo,
                        event_no: that.nowCouponList[0].eventNo,
                        type: 1
                    }
                }
            )
        )
            .then(() => {
                var t = that.setCouponList;
                t[0].status = 1;
                that.setData(
                    {
                        isDeleteCouponModalShow: false,
                        setCouponList: t,
                        nowCouponList: [],
                        canModify: true,
                        endCouponText: that.hideEndCoupon ? '有' + t.length + '个惊喜红包已结束' : '收起',
                        couponType: a.a$.CATCH,
                        totalAmount: '',
                        packetNum: '',
                        eventNo: ''
                    },
                    () => {
                        var { couponType: t, totalAmount: n, packetNum: a, setCouponList: i, eventNo: s } = that;
                        o.J.trigger(86, {
                            couponType: t,
                            totalAmount: n,
                            packetNum: a,
                            setCouponList: i,
                            couponEventNo: s
                        });
                    }
                );
            })
            .catch(() => {
                (0, o.h)({
                    title: '结束红包失败，请稍后重试',
                    icon: 'none'
                });
            });
        return (0, o.f)();
    }),
    showDeleteCouponModal(t) {
        var { item: e } = (0, o.g)(t);
        if (1 !== e.status) {
            this.canModify
                ? this.deleteCoupon()
                : this.setData({
                      isDeleteCouponModalShow: true,
                      isElevenCoupon: +e.eventType == +a.a$.ELEVEN_NORMAL || +e.eventType == +a.a$.ELEVEN_CATCH
                  });
        }
    },
    hideDeleteCouponModal() {
        this.setData({
            isDeleteCouponModalShow: false
        });
    },
    showBackModal() {
        this.setData({
            isBackModalShow: true
        });
    },
    hideBackModal() {
        this.setData({
            isBackModalShow: false
        });
    },
    handleConfirmBack() {
        (0, o.hC)({
            target: o.L.createChain
        });
        this.setData({
            isBackModalShow: false
        });
    },
    showDeleteModal(t) {
        var { index: e } = (0, o.g)(t);
        this.setData({
            delIndex: e,
            isDeleteModalShow: true
        });
    },
    hideDeleteModal() {
        this.setData({
            delIndex: -1,
            isDeleteModalShow: false
        });
    }
});
</script>
<style>
.d41 {
    padding-bottom: calc(162rpx + env(safe-area-inset-bottom));
}
.d41 .dpa {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    margin-bottom: 24rpx;
    width: 100%;
}
.d41 .dpa.d42 {
    justify-content: flex-start;
}
.d41 .dpa.d42 .d43 {
    border-bottom: 2rpx solid #f4f4f4;
    height: 142rpx;
    padding: 32rpx;
    position: relative;
    width: 100%;
}
.d41 .dpa.d42 .d43 .d44 {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    height: 52rpx;
    justify-content: center;
    position: absolute;
    right: 52rpx;
    top: 46rpx;
    width: 88rpx;
}
.d41 .dpa.d42 .d43 .d45 {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.d41 .dpa.d42 .d43 .d45 .d46 {
    color: #151516;
    font-size: 36rpx;
    line-height: 36rpx;
}
.d41 .dpa.d42 .d43 .d45 .d47 {
    background: #ffece5;
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-left: 12rpx;
    padding: 6rpx 8rpx;
}
.d41 .dpa.d42 .d43 .d48 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.d41 .dpa.d42 .d49 {
    border-radius: 8rpx;
}
.d41 .dpa.d42 .d49 .f1 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-direction: row;
    font-size: 28rpx;
    justify-content: center;
    line-height: 28rpx;
    margin-top: 32rpx;
    padding-bottom: 32rpx;
    text-align: center;
    width: 100%;
}
.d41 .dpa.d42 .d49 .apx,
.d41 .dpa.d42 .d49 .s- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b583.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 12rpx;
    width: 26rpx;
}
.d41 .dpa.d42 .d49 .apx {
    transform: rotateX(180deg);
}
.d41 .dpa.d42 .d49 .d4_ {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin: 32rpx 32rpx 0;
    width: 686rpx;
}
.d41 .dpa.d42 .d49 .d4_:last-of-type {
    margin-bottom: 32rpx;
}
.d41 .dpa.d42 .d49 .d4_ .d4- {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding-left: 32rpx;
    position: relative;
    width: 100%;
}
.d41 .dpa.d42 .d49 .d4_ .d4- .a8c {
    font-size: 28rpx;
    line-height: 28rpx;
}
.d41 .dpa.d42 .d49 .d4_ .d4- .d5a {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-left: 8rpx;
}
.d41 .dpa.d42 .d49 .d4_ .d4- .d5b {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 48rpx;
    justify-content: center;
    padding: 0 28rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
}
.d41 .dpa.d42 .d49 .d4_ .a8e {
    align-items: center;
    border-top: 2rpx solid #efefef;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}
.d41 .dpa.d42 .d49 .d4_ .a8e .ao5 {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 144rpx;
    justify-content: center;
}
.d41 .dpa.d42 .d49 .d4_ .a8e .ao5 .d5c {
    color: #151516;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 36rpx;
}
.d41 .dpa.d42 .d49 .d4_ .a8e .ao5 .d5c text {
    font-size: 24rpx;
}
.d41 .dpa.d42 .d49 .d4_ .a8e .ao5 .bvn {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 12rpx;
}
.d41 .dpa.d42 .dvj {
    background-color: #fff;
    padding: 32rpx;
    width: 100%;
}
.d41 .dpa.d42 .dvj .bvb {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 24rpx;
}
.d41 .dpa.d42 .dvj .bvb:last-of-type {
    margin-bottom: 0;
}
.d41 .dpa.d42 .dvj .bvb .dxh {
    flex: 1;
}
.d41 .dpa.d42 .dvj .bvb .dxh .d5d {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-start;
}
.d41 .dpa.d42 .dvj .bvb .dxh .d5d .g5 {
    color: #151516;
    margin: 0rpx 4rpx;
}
.d41 .dpa.d42 .dvj .bvb .d5e .d5f {
    align-items: center;
    border: 2rpx solid #9c9c9c;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 44rpx;
    justify-content: center;
    width: 82rpx;
}
.tl {
    background: #fff;
    border-top: 2rpx solid #f5f5f5;
    bottom: 0;
    left: 0;
    padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
    position: fixed;
    width: 100%;
    z-index: 102;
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
.d5g .t {
    color: #151516;
    font-size: 34rpx;
}
.d5g .dl {
    color: #9c9c9c;
    font-size: 30rpx;
    margin-top: 10rpx;
}
.d5h {
    padding: 62rpx 0 40rpx;
}
.d5h .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 400;
    height: 34rpx;
    line-height: 34rpx;
    margin: 0 auto;
}
.d5h .dd {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 44rpx;
    margin: 14rpx auto 0;
    width: 420rpx;
}
.d5h .dl {
    align-items: center;
    background-color: #f8f8f8;
    border-radius: 12rpx;
    color: #151516;
    font-size: 32rpx;
    height: 134rpx;
    justify-content: center;
    margin: 20rpx auto 0;
    width: 500rpx;
}
.d5h .dl,
.d5h .dl .d5i {
    display: flex;
}
.d5h .dl .d5i .d5j {
    color: #ff6722;
}
</style>
