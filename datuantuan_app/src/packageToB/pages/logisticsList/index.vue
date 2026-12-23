<template>
    <view>
        <r style="display: contents">
            <el usePlace title="物流管理"></el>
            <v class="gbc">
                <v class="ghy">
                    <g externalClass="gmd" :src="shipCompanyInfo.logoUrl"></g>
                    <v class="fv9">
                        <v class="item">
                            <v>物流公司：</v>
                            <v class="zh">{{ companyName || '无配送方' }}</v>
                        </v>
                        <v class="item" style="justify-content: space-between">
                            <v style="display: flex; align-items: center">
                                <v>物流单号：</v>
                                <v class="gme">{{ shippingNo }}</v>
                            </v>
                            <v @tap.native="copyTransportNum" class="c-0">复制</v>
                        </v>
                        <v class="item">
                            <v>物流电话：</v>
                            <v @tap.native="call" class="fh2">{{ shipCompanyInfo.phone }}</v>
                        </v>
                        <v class="item" style="justify-content: space-between" v-if="courierMobile">
                            <v style="display: flex; align-items: center">
                                <v>快递员：</v>
                                <v class="gme">{{ courier }}</v>
                            </v>
                            <v @tap.native="callUp" class="gmf">拨打电话</v>
                        </v>
                    </v>
                </v>
                <v @tap.native="gotoOrderDetail" class="adq">
                    <v class="w2">
                        订单编号
                        <text class="gmg">{{ orderSn }}</text>
                    </v>
                    <v class="gmh">
                        查看
                        <v class="gmi"></v>
                    </v>
                </v>
                <block v-if="finishLoading">
                    <v class="gba" v-if="logisticsInfoList.length">
                        <v class="csa" v-if="!foldLogistics || index === 0" v-for="(item, index) in logisticsInfoList" :key="index">
                            <v class="gmj">
                                <v :class="'gmk ' + (index === 0 ? 'gmn' : '')"></v>
                                <v class="gml" v-if="logisticsInfoList.length > 1 && index === 0">
                                    <v class="ly"></v>
                                </v>
                                <v class="gmm" v-else></v>
                                <v class="gmo" v-if="logisticsInfoList.length - 1 !== index && !foldLogistics"></v>
                            </v>

                            <v class="tg">
                                <v :class="'gn ' + (logisticsInfoList.length > 1 && index === 0 ? 'gmp' : '')">{{ item.description }}</v>
                                <v class="d1">{{ item.fmtOperationTime }}</v>
                            </v>
                        </v>
                        <v @tap.native="handleFoldLogistics" class="gmq">
                            {{ foldLogistics ? '展开' : '收起' }}
                            <v :class="'gp ' + (foldLogistics ? 'ccw' : '')"></v>
                        </v>
                    </v>
                    <v class="tt" v-else>
                        <bw :hintText="status === 1 ? '物流信息尚未更新' : '暂不支持快递公司的查询'"></bw>
                    </v>
                </block>
                <v class="gmr" v-if="activityNo">
                    <t5 :activityNo="activityNo" :trackingData="tracking"></t5>
                </v>
            </v>
            <an id="_wxModal"></an>
            <t></t>
        </r>
    </view>
</template>

<script>
var i = require('../../../@babel/runtime/w');
var o = require('../../../c');
var t = require('../../$/a5');
var r = require('../../c');
require('../../../n/bh/a');
var a = (0, o.u)('wx/31ea');
var e = /^(https|http)?:\/\/.+/;
(0, t.p)({
    pageProperties: r.aZ,
    data: {
        logisticsInfoList: [],
        shipCompanyInfo: {},
        status: 0,
        companyName: '',
        shippingNo: '',
        finishLoading: false,
        orderSn: '',
        activityNo: '',
        foldLogistics: true,
        tracking: {
            captainBtn: 5268768,
            activityBlock: 5268769,
            activityRecommendationBlock: 5268767
        },
        courier: '',
        courierMobile: ''
    },
    onLoad(i) {
        var { order_no: o = '', logistics_id: t = '', is_b: r = 0, logistics_biz_sn: a = '' } = i || {};
        this.setData({
            orderSn: o
        });
        this.getLogisticTrace({
            orderSn: o,
            logisticsId: t,
            logisticsBizSn: a,
            isB: r
        });
        this.getOrderInfo();
    },
    copyTransportNum() {
        (0, o.P)({
            data: this.shippingNo
        });
    },
    getLogisticTrace: (0, o._)(function (i) {
        var { orderSn: t, logisticsId: s, logisticsBizSn: n, isB: c } = i;
        var that = this;
        return (0, o.f)(
            (c ? r.a$ : r.b0)({
                data: {
                    orderSn: t,
                    logisticsId: s,
                    logisticsBizSn: n
                }
            }),
            function (i) {
                var { trackNo: t, shippingCompany: r, status: s = 2, shipVo: n = {}, expressTraceVolist: c = [] } = i || {};
                var { phone: d = '', logoUrl: p = '' } = n || {};
                var u = (0, o.k)(i, 'courier');
                var h = (0, o.k)(i, 'courierMobile');
                var g = e.test(p || '') ? p : a;
                that.setData({
                    finishLoading: true,
                    status: s,
                    companyName: r,
                    shippingNo: t,
                    logisticsInfoList: (c || []).map((i) => ((i.fmtOperationTime = (i.operationTime || '').replace(/-/g, '/')), i)),
                    shipCompanyInfo: {
                        phone: d,
                        logoUrl: g
                    },
                    courier: u,
                    courierMobile: h
                });
            }
        );
    }),
    getOrderInfo: (0, o._)(function () {
        var that = this;
        var { orderSn: a } = that;
        return (0, o.G)(
            (0, o.o)(function () {
                return (0, o.f)(
                    that.$baseRequest(
                        i(
                            i({}, r.a_),
                            {},
                            {
                                data: {
                                    parentOrderSn: a
                                },
                                noErrorToast: true
                            }
                        )
                    ),
                    function (i) {
                        var {
                            result: { activityNo: o }
                        } = i;
                        that.setData({
                            activityNo: o
                        });
                    }
                );
            }, o.q)
        );
    }),
    call() {
        var { shipCompanyInfo: i } = this;
        if (i.phone) {
            uni.makePhoneCall({
                phoneNumber: i.phone
            });
        }
    },
    gotoOrderDetail() {
        var { orderSn: i } = this;
        (0, o.O)({
            url: o.L.orderDetail,
            params: {
                order_sn: i
            }
        });
    },
    handleFoldLogistics() {
        this.setData({
            foldLogistics: !this.foldLogistics
        });
    },
    callUp: (0, o._)(function () {
        var that = this;
        return (0, o.f)(
            that.$showModal({
                title: '确定拨打电话：' + that.courierMobile + '吗？',
                confirmText: '确认',
                cancelText: '取消'
            }),
            function (o) {
                if ((null == o ? void 0 : o.confirm) && that.courierMobile) {
                    uni.makePhoneCall({
                        phoneNumber: that.courierMobile
                    });
                }
            }
        );
    })
});
</script>
<style>
page {
    background-color: #f0f0f0;
}
.gbc .ghy {
    align-items: center;
    background-color: #fff;
    display: flex;
    padding: 28rpx 32rpx;
}
.gbc .ghy .gmd {
    height: 100rpx;
    width: 180rpx;
}
.gbc .ghy .fv9 {
    color: #151516;
    font-size: 28rpx;
    line-height: 52rpx;
    margin-left: 24rpx;
    width: 100%;
}
.gbc .ghy .fv9 .item {
    align-items: center;
    display: flex;
}
.gbc .ghy .fv9 .item .zh {
    color: var(--theme-color-green, #07c160);
}
.gbc .ghy .fv9 .item .gme {
    color: #58595b;
    max-width: 248rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.gbc .ghy .fv9 .item .c-0 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 6rpx;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    margin-left: 8rpx;
    text-align: center;
    width: 72rpx;
}
.gbc .ghy .fv9 .item .fh2 {
    color: #576b95;
}
.gbc .ghy .fv9 .item .gmf {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    font-weight: 400;
    height: 50rpx;
    justify-content: center;
    width: 136rpx;
}
.gbc .adq {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 32rpx;
}
.gbc .adq .w2 {
    color: #9c9c9c;
}
.gbc .adq .w2 .gmg {
    color: #58595b;
    margin-left: 32rpx;
}
.gbc .adq .gmh {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    justify-content: center;
}
.gbc .adq .gmh .gmi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b8f1.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 18rpx;
}
.gbc .gba {
    background-color: #fff;
    padding-top: 40rpx;
}
.gbc .gba .csa {
    display: flex;
    padding: 0 32rpx;
}
.gbc .gba .csa .gmj {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 32rpx;
}
.gbc .gba .csa .gmj .gmk,
.gbc .gba .csa .gmj .gml,
.gbc .gba .csa .gmj .gmm {
    flex-shrink: 0;
}
.gbc .gba .csa .gmj .gmk {
    background-color: #e6e6e6;
    height: 6rpx;
    width: 2rpx;
}
.gbc .gba .csa .gmj .gmk.gmn {
    background-color: initial;
}
.gbc .gba .csa .gmj .gml {
    align-items: center;
    background-color: rgba(7, 193, 96, 0.3);
    border-radius: 100%;
    display: flex;
    height: 32rpx;
    justify-content: center;
    width: 32rpx;
}
.gbc .gba .csa .gmj .gml .ly {
    background-color: rgba(7, 193, 96, 0.8);
    border-radius: 100%;
    height: 16rpx;
    width: 16rpx;
}
.gbc .gba .csa .gmj .gmm {
    background-color: #e6e6e6;
    border-radius: 100%;
    height: 24rpx;
    width: 24rpx;
}
.gbc .gba .csa .gmj .gmo {
    background-color: #e6e6e6;
    flex-grow: 1;
    width: 2rpx;
}
.gbc .gba .csa .tg {
    color: #9c9c9c;
    margin-left: 20rpx;
    padding-bottom: 40rpx;
}
.gbc .gba .csa .tg .gn {
    font-size: 28rpx;
    line-height: 40rpx;
    width: 600rpx;
}
.gbc .gba .csa .tg .gn.gmp {
    color: var(--theme-color-green, #07c160);
}
.gbc .gba .csa .tg .d1 {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.gbc .gba .gmq {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    height: 80rpx;
    justify-content: center;
}
.gbc .gba .gmq .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1d44.png');
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.gbc .gba .gmq .gp.ccw {
    transform: rotate(180deg);
}
.gbc .tt {
    background-color: #fff;
    height: 506rpx;
    position: relative;
}
.gbc .gmr {
    margin-top: 24rpx;
}
</style>
