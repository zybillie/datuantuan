<template>
    <view>
        <r style="display: contents">
            <el usePlace title="扫码核销"></el>
            <v @touchend.native="$onPageViewTouchEnd" class="gty">
                <v @tap.native.stop.prevent="handleViewActivity" class="ed" v-if="order">
                    <v class="cln">{{ order.activityTitle }}</v>
                    <v class="ely">
                        查看
                        <v class="gp"></v>
                    </v>
                </v>
                <v class="a6h" v-if="order">
                    <in
                        @onOrderInfoChange="handleOrderInfoChange"
                        @onSelectChange="handleSelectChange"
                        :canOperate="false"
                        :controlInfo="manageOrderInfo"
                        :info="order"
                        :isSiteCommission="isSiteCommission"
                        :item="order"
                    ></in>
                </v>
                <v class="s-">
                    <v class="d_w">
                        <v @tap.native="handleSubmit" class="aa">{{ selectedNumber ? '确认核销(' + selectedNumber + '个商品)' : '请选择本次核销的商品' }}</v>
                    </v>
                    <t></t>
                </v>
            </v>
            <t :deltaHeight="140"></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../$/a5');
var i = require('../../$/jq');
var n = require('../../c');
(0, r.p)({
    pageProperties: n.dr,
    mixins: [t.h9],
    data: {
        order: null,
        manageOrderInfo: {},
        selectedNumber: 0,
        parentOrderSn: ''
    },
    ticket: '',
    onSignIn() {
        var { scene: e } = this.$query;
        if ('t=' !== (e = decodeURIComponent(e)).slice(0, 2)) {
            this.ticket = 'test';
            this.setData({
                parentOrderSn: this.$query.order_sn
            });
            return void this.initOrderInfo();
        }
        this.ticket = e.slice(2);
        if (this.ticket) {
            this.initData();
            this.queryMyAdminPerm();
        } else {
            (0, t.dz)({
                url: t.L.index
            });
        }
    },
    initData: function () {
        var that = this;
        return (0, t.f)(
            (0, t.o)(function () {
                return (0, t.f)(that.fetchTicketInfo(), function (r) {
                    return (function () {
                        if (r) {
                            return (0, t.f)(that.fetchOrderIdentity(r), function (t) {
                                if (t) {
                                    if (t.administeredActivityOwnerUin) {
                                        that.$switchUserNo(t.administeredActivityOwnerUin);
                                    }
                                    if (t.isSelfSiteManager) {
                                        that.setData({
                                            isSiteCommission: true
                                        });
                                    }
                                    if (t.isShareHelpSeller) {
                                        return void that.noVerifyWarning();
                                    }
                                    that.setData({
                                        parentOrderSn: r,
                                        adminUserNo: t.administeredActivityOwnerUin || ''
                                    });
                                    that.initOrderInfo();
                                } else {
                                    that.noVerifyWarning();
                                }
                            });
                        }
                        that.$showToast({
                            title: '无订单号'
                        });
                    })();
                });
            }, t.q)
        );
    },
    noVerifyWarning() {
        this.$showToast({
            title: '您无权核销该订单，请联系团长'
        });
    },
    resetData() {
        this.setData({
            selectedNumber: 0,
            manageOrderInfo: {},
            order: null
        });
    },
    initOrderInfo: (0, t._)(function () {
        var that = this;
        var { parentOrderSn: r } = that;
        return (0, t.f)(that.fetchOrderInfo(r), function (t) {
            that.setData({
                order: (0, n.ds)(t)
            });
        });
    }),
    fetchTicketInfo() {
        return this.$baseRequest(
            e(
                e({}, i.q),
                {},
                {
                    data: {
                        ticket: this.ticket
                    }
                }
            )
        ).then((e) => (0, t.k)(e, 'extra.parentOrderSn'));
    },
    fetchOrderIdentity(r) {
        return this.$baseRequest(
            e(
                e({}, n.dt),
                {},
                {
                    data: {
                        parentOrderSn: r
                    }
                }
            )
        )
            .then((e) => (0, t.k)(e, 'result'))
            .catch(() => false);
    },
    fetchOrderInfo: (e) =>
        (0, n.c6)({
            data: {
                parent_order_sn: e
            }
        }).then((e) => e),
    handleViewActivity() {
        this.$click({
            page_el_sn: 5324031
        });
        var { order: e } = this;
        (0, t.bK)(e.activityNo);
    },
    handleOrderInfoChange(e) {
        var { value: r } = (0, t.g)(e);
        this.setData({
            order: r
        });
    },
    handleSelectChange(e) {
        var { orderSelectInfo: r } = (0, t.g)(e);
        this.setData({
            manageOrderInfo: r
        });
        this.updateSelectedNumber();
    },
    updateSelectedNumber() {
        var { manageOrderInfo: e } = this;
        var t = Object.keys(e).filter((t) => e[t]).length;
        this.setData({
            selectedNumber: t
        });
    },
    handleSubmit: (0, t.bM)(
        (0, t._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 5324030
            });
            var { manageOrderInfo: i, order: a, selectedNumber: s } = that;
            if (s) {
                that.$showLoading({
                    title: '核销中',
                    mask: true
                });
                var o = Object.keys(i)
                    .filter((e) => i[e])
                    .map((e) => ({
                        orderSn: e,
                        verifyCount: i[e].chooseNumber
                    }))
                    .filter((e) => 0 !== e.verifyCount);
                return (0, t.o)(
                    function () {
                        return (0, t.f)(
                            that.$baseRequest(
                                e(
                                    e({}, n.du),
                                    {},
                                    {
                                        data: {
                                            subOrderVerificationList: o,
                                            parentOrderSn: a.parentOrderSn
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                e = e || {};
                                that.$hideLoading();
                                var { errorCode: t } = e || {};
                                if (1000000 !== t) {
                                    throw e;
                                }
                                that.$showToast({
                                    title: '核销完成',
                                    icon: 'none'
                                });
                                setTimeout(() => {
                                    that.resetData();
                                    that.initOrderInfo();
                                }, 800);
                            }
                        );
                    },
                    function (e) {
                        that.$hideLoading();
                        that.$showToast({
                            title: e.errorMsg || '核销失败，请稍后重试',
                            icon: 'none'
                        });
                    }
                );
            }
            that.$showToast({
                title: '请选择核销商品'
            });
        })
    )
});
</script>
<style>
.gty .ed {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx 24rpx;
    position: relative;
}
.gty .ed .cln {
    max-width: 472rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gty .ed .ely {
    align-items: center;
    color: #9c9c9c;
    display: flex;
}
.gty .ed .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ccb5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 18rpx;
}
.gty .a6h {
    padding: 24rpx;
}
.gty .s- {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    height: auto;
    left: 0;
    position: fixed;
    right: 0;
    text-align: center;
}
.gty .s- .d_w {
    display: flex;
    padding: 24rpx 32rpx;
}
.gty .s- .aa {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex: 1;
    font-size: 36rpx;
    height: 90rpx;
    line-height: 90rpx;
}
</style>
