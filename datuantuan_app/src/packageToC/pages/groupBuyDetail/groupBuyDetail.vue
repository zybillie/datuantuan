<template>
    <view>
        <r style="display: contents">
            <el usePlace title="拼团详情页"></el>
            <v class="g07" v-if="joinStatus === JOIN_STATUS.JOINED">
                <v @touchstart.native.stop.prevent.capture="goodsItemTap" class="fhn">
                    <dp :goodsMap="goodsMap" :list="list"></dp>
                </v>
                <v class="ghm">
                    <v class="g08" v-if="orderGroupInfo.groupStatus === GROUP_BUY_ORDER_STATUS.COMPLETED">
                        <v class="g09"></v>
                        <v class="g0-">恭喜拼团成功</v>
                        <v class="g0_"></v>
                    </v>
                    <block v-else>
                        <v class="g1a" v-if="joinToOpenReason">
                            {{ joinToOpenReason === REOPEN_STATUS.ORIGIN_GROUP_COMPLETED ? '好友已成团，你已重新开团' : '好友的拼团已结束，您已重新开团' }}
                        </v>
                        <v class="g0-">
                            {{
                                orderGroupInfo.groupStatus === GROUP_BUY_ORDER_STATUS.EXPIRED
                                    ? '时间截止，拼团已结束'
                                    : '还差' + orderGroupInfo.remainGroupNum + '人即可成团，快去邀请好友吧'
                            }}
                        </v>
                        <v class="g1b">
                            <v class="g1c">时间还剩</v>
                            <v class="g1d">
                                <cz @onTimeEnd="handleCountDownEnd" :endTime="orderGroupInfo.expireTime" secAccuracy="1"></cz>
                            </v>
                        </v>
                    </block>
                    <v class="g1e">
                        <v
                            class="g1f"
                            :style="
                                orderGroupInfo.joinGroupUsers[index]
                                    ? 'background: url(+orderGroupInfo.joinGroupUsers[index].avatar+); background-size: contain; display: block'
                                    : 'border: 2rpx dotted #979797'
                            "
                            v-for="(item, index) in orderGroupInfo.totalGroupNum"
                            :key="index"
                        >
                            <v class="g1g" v-if="orderGroupInfo.joinGroupUsers[index]"></v>

                            <v class="g1h" v-if="index === 0">团长</v>

                            <v class="c1o" v-if="!orderGroupInfo.joinGroupUsers[index]"></v>
                        </v>
                    </v>
                    <v @tap.native="jumpToMyOrder" class="g1k" v-if="orderGroupInfo.groupStatus === GROUP_BUY_ORDER_STATUS.COMPLETED">查看我的订单</v>
                    <block v-else>
                        <button @tap="tapGroupShare" class="g1i" openType="share" v-if="isShare">邀请好友参团</button>
                        <v @tap.native="jumpToMyOrder" class="g1l">
                            <v class="d4">查看我的订单</v>
                            <v class="d"></v>
                        </v>
                    </block>
                </v>
                <v class="g1m">
                    <v class="xz">拼团玩法</v>
                    <v class="g1n">
                        <v class="g1o">
                            <v class="g1r"></v>
                            <v class="g1s">开团/参团</v>
                            <v class="g1t">拼团享低价</v>
                        </v>
                        <v class="g1u"></v>
                        <v class="g1p">
                            <v class="g1r"></v>
                            <v class="g1s">邀请用户参团</v>
                            <v class="g1t">分享优惠多</v>
                        </v>
                        <v class="g1u"></v>
                        <v class="g1q">
                            <v class="g1r"></v>
                            <v class="g1s">人满发货</v>
                            <v class="g1t">人不满退款</v>
                        </v>
                    </v>
                </v>
                <fx
                    isGroupBuy
                    @back="back"
                    @close="closeDialog"
                    :orderGroupInfo="orderGroupInfo"
                    v-if="paySuccessVisible && orderGroupInfo.groupStatus === GROUP_BUY_ORDER_STATUS.ONGOING && isShare"
                ></fx>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var r = require('../../../@babel/runtime/w');
var t = require('../../../c');
var o = require('../../$/a5');
var a = require('../../$/jx');
var i = require('../../c');
var s = {
    WAITING: 0,
    JOINED: 1,
    CANCEL: 2
};
var n = {
    NONE: 0,
    ORIGIN_GROUP_NOT_EXIST: 1,
    ORIGIN_GROUP_COMPLETED: 2,
    ORIGIN_GROUP_EXPIRED: 3
};
(0, o.p)({
    pageProperties: i.v,
    data: {
        paySuccessVisible: false,
        GROUP_BUY_ORDER_STATUS: t.ds,
        REOPEN_STATUS: n,
        JOIN_STATUS: s,
        goodsMap: {},
        list: [],
        orderGroupInfo: {
            remainGroupNum: 0
        },
        joinToOpenReason: n.NONE,
        groupDetailTemplateList: [],
        joinStatus: s.WAITING,
        isShare: true
    },
    revokeNum: 0,
    shareCard: false,
    onLoad(e) {
        var that = this;
        this.loadGroupShare();
        this.$showLoading({
            title: '加载中...',
            mask: true
        });
        this.joinStatusCallBack();
        this.loadShareImageUrl();
        this.queryGoodsInfo();
        this.queryOrderGroupDetail();
        t.cA.getInstance().then(function (e) {
            if (void 0 === e) {
                e = {};
            }
            var o = (0, t.k)(e, 'templateVoMap.groupOrderPage') || [];
            that.setData({
                groupDetailTemplateList: o
            });
        });
    },
    onUnload() {
        t.J.trigger('payResult', {
            result: true
        });
    },
    onShow() {
        if (this.shareCard) {
            (0, t.h)({
                title: '分享成功，记得提醒好友点击',
                icon: 'none'
            });
            this.shareCard = false;
        }
    },
    loadGroupShare: (0, t._)(function () {
        var that = this;
        var { collection_activity_no: o } = that.$query;
        return that
            .$baseRequest(
                r(
                    r({}, t.jv),
                    {},
                    {
                        data: {
                            collectionActivityNo: o
                        }
                    }
                )
            )
            .then((r) => {
                var o = (0, t.k)(r, 'result.userNo');
                var a = (0, t.k)(r, 'result.isShare');
                var i = (0, t.cf)(o);
                a ||
                    i ||
                    ((0, t.g2)(),
                    that.setData({
                        isShare: false
                    }));
            });
    }),
    joinStatusCallBack: (0, t._)(function () {
        var that = this;
        var { order_group_sn: o, order_sn: a } = that.$query;
        if (!(that.revokeNum > 3)) {
            return (0, t.f)(
                (0, t.b)(
                    r(
                        r({}, i.w),
                        {},
                        {
                            data: {
                                order_group_sn: o,
                                order_sn: a
                            }
                        }
                    )
                ).catch((e) => ({
                    result: {}
                })),
                function (r) {
                    var {
                        result: { joinStatus: o, refundReason: a }
                    } = r;
                    that.revokeNum++;
                    return (0, t.D)(function () {
                        if (!o || o === s.WAITING) {
                            return (0, t.f)((0, t.cP)(1000), function () {
                                that.joinStatusCallBack();
                            });
                        }
                        if (o === s.CANCEL) {
                            (0, t.h)({
                                title: 3 === a ? '拼团已结束' : '拼团失败',
                                icon: 'none',
                                duration: 1500,
                                mask: true
                            });
                            setTimeout(() => {
                                that.jumpToMyOrder('redirect');
                            }, 1500);
                        } else {
                            that.setData({
                                joinStatus: o
                            });
                            that.$hideLoading();
                        }
                    });
                }
            );
        }
        that.jumpToMyOrder('redirect');
    }),
    queryGoodsInfo: (0, t._)(function () {
        var that = this;
        var { collection_activity_no: i, target_goods_ids: s, sku_id: n } = that.$query;
        return (0, t.G)(
            (0, t.o)(
                function () {
                    return (0, t.f)(
                        (0, t.b)(
                            r(
                                r({}, a.q),
                                {},
                                {
                                    data: {
                                        collection_activity_no: i,
                                        target_goods_ids: s && [Number(s)]
                                    }
                                }
                            )
                        ),
                        function (r) {
                            var {
                                result: { goodsInfoWithSkuVoList: a }
                            } = r;
                            var i = a.shift();
                            var u = i.skuList.find((e) => e.skuId === Number(n));
                            Object.assign(i, {
                                visible: true,
                                isGroupBuyDetail: true,
                                groupPrice: u.groupPrice,
                                imgUrl: i.goodsCover || (i.picUrlList || [])[0] || (0, t.ed)()
                            });
                            that.setData({
                                list: [s],
                                goodsMap: e({}, s, i)
                            });
                            that.groupbuyBaseTitle = '快来和我一起拼团买' + i.goodsName;
                        }
                    );
                },
                function (e) {
                    that.$error({
                        e: e,
                        msg: 'queryGoodsInfo fail'
                    });
                }
            )
        );
    }),
    queryOrderGroupDetail: (0, t._)(function () {
        var that = this;
        var { order_group_sn: o } = that.$query;
        return (0, t.G)(
            (0, t.o)(function () {
                return (0, t.f)(
                    (0, t.b)(
                        r(
                            r({}, i.x),
                            {},
                            {
                                data: {
                                    order_group_sn: o
                                }
                            }
                        )
                    ),
                    function (r) {
                        var {
                            result: { orderGroupInfo: t = {}, joinToOpenReason: o }
                        } = r;
                        t.joinGroupUsers = t.joinGroupUsers || [];
                        t.totalGroupNum = Math.max(t.totalGroupNum, t.joinGroupUsers.length);
                        that.setData({
                            orderGroupInfo: t || {
                                remainGroupNum: 0
                            },
                            joinToOpenReason: o
                        });
                    }
                );
            }, t.q)
        );
    }),
    formatInfo(e) {
        this.setData({
            orderGroupInfo: e
        });
    },
    jumpToMyOrder(e) {
        var { order_sn: r } = this.$query;
        var o = {
            url: t.L.orderDetail,
            params: {
                order_sn: r
            }
        };
        'redirect' === e ? (0, t.dz)(o) : (0, t.O)(o);
    },
    closeDialog: (0, t._)(function () {
        this.setData({
            paySuccessVisible: false
        });
        var { groupDetailTemplateList: e } = this;
        return (function () {
            if (e.length) {
                return (0, t.f)((0, t.F)(e), function (r) {
                    var { canUseRequestSubscribeFunc: o, allAccept: a, mainSwitch: i } = r;
                    if (o && i) {
                        (0, t.cz)({
                            templateList: e,
                            scene: 'pin_after_share',
                            onAcceptSuccess: () => {
                                a ||
                                    (0, t.h)({
                                        title: '订阅成功',
                                        icon: 'none'
                                    });
                            }
                        });
                    }
                });
            }
        })();
    }),
    loadShareImageUrl: (0, t._)(function () {
        var that = this;
        return (0, t.G)(
            (0, t.o)(function () {
                return (0, t.f)(
                    that.$generalShareTicket({
                        data: {
                            shareScene: 27,
                            collectionActivityNo: that.$query.collection_activity_no,
                            goodsId: that.$query.target_goods_ids,
                            order_group_sn: that.$query.order_group_sn
                        }
                    }),
                    function (r) {
                        var { result: t = {} } = r || {};
                        that.setData({
                            shareText: t.shareText,
                            imageUrl: t.imageUrl,
                            paySuccessVisible: true
                        });
                    }
                );
            }, t.q)
        );
    }),
    tapGroupShare() {},
    goodsItemTap() {},
    handleCountDownEnd: (0, t._)(function () {
        var that = this;
        return (0, t.f)((0, t.cP)(1000), function () {
            that.queryOrderGroupDetail();
        });
    }),
    onShareAppMessage(e) {
        this.$click({
            page_el_sn: 3941736
        });
        var { imageUrl: o, shareText: a } = this;
        this.shareCard = true;
        var i = (0, t.k)(this, '$currentPage.pageProperties.page_sn') + '_paysuccess_card';
        return t.gk.call(
            this,
            {},
            {
                shareinfo: {
                    imageUrl: o || t.et,
                    title: a || this.groupbuyBaseTitle,
                    path: t.L.activity,
                    params: r(
                        r({}, this.k()),
                        {},
                        {
                            collection_activity_no: this.$query.collection_activity_no,
                            order_group_sn: this.$query.order_group_sn,
                            goods_id: this.$query.target_goods_ids,
                            group_avatar: (0, t.c7)().avatar,
                            _x_ref_share_src: i
                        }
                    )
                }
            }
        );
    },
    back() {
        (0, t.dy)();
    }
});
</script>
<style>
.g07 {
    background: #f0f0f0;
}
.g07 .fhn {
    background: #fff;
    box-shadow: 0-2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    width: 750rpx;
}
.g07 .ghm {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 24rpx 0rpx;
    padding: 40rpx 0 36rpx 0rpx;
}
.g07 .ghm button::after {
    border: 0rpx;
}
.g07 .ghm .g08 {
    align-items: flex-end;
    display: flex;
    height: 56rpx;
}
.g07 .ghm .g08 .g09 {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/a094.png.slim.png');
    background-size: contain;
    height: 56rpx;
    margin-right: 10rpx;
    width: 50rpx;
}
.g07 .ghm .g08 .g0_ {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/09a0.png.slim.png');
    background-size: contain;
    height: 54rpx;
    width: 54rpx;
}
.g07 .ghm .g0- {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 44rpx;
    line-height: 44rpx;
}
.g07 .ghm .g1a {
    color: #151516;
}
.g07 .ghm .g1a,
.g07 .ghm .g1b {
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
}
.g07 .ghm .g1b {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: center;
    margin-top: 12rpx;
}
.g07 .ghm .g1b .g1c {
    color: #58595b;
}
.g07 .ghm .g1b .g1d {
    color: #ff6722;
    width: 130rpx;
}
.g07 .ghm .g1e {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    margin-top: 34rpx;
    padding: 0rpx 44rpx;
    width: 662rpx;
}
.g07 .ghm .g1e .g1f {
    align-items: center;
    background-size: contain;
    border-radius: 16rpx;
    display: flex;
    height: 96rpx;
    justify-content: center;
    width: 96rpx;
}
.g07 .ghm .g1e .g1f .c1o {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/6e6e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.g07 .ghm .g1e .g1f .g1g {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    height: 100%;
    width: 100%;
}
.g07 .ghm .g1e .g1f .g1h {
    background: #ff6722;
    border: 2rpx solid #fff;
    border-radius: 18rpx;
    color: #fff;
    font-size: 24rpx;
    height: 38rpx;
    position: relative;
    right: -45rpx;
    text-align: center;
    top: -108rpx;
    width: 78rpx;
}
.g07 .ghm .g1i,
.g07 .ghm .g1k {
    border-radius: 8rpx;
    font-size: 32rpx;
    height: 92rpx;
    line-height: 92rpx;
    text-align: center;
    width: 662rpx;
}
.g07 .ghm .g1k {
    border: 2rpx solid #07c160;
    color: #07c160;
    margin-top: 24rpx;
}
.g07 .ghm .g1i {
    background: #07c160;
    color: #fff;
    margin-top: 24rpx;
}
.g07 .ghm .g1l {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: center;
    margin-top: 30rpx;
    padding: 0rpx 44rpx;
    width: 662rpx;
}
.g07 .ghm .g1l .d4 {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    height: 42rpx;
    line-height: 42rpx;
}
.g07 .ghm .g1l .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b147.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 48rpx;
    margin-left: 5rpx;
    width: 24rpx;
}
.g07 .g1m {
    background: #fff;
    margin-top: 24rpx;
    width: 100%;
}
.g07 .g1m .xz {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 30rpx;
    padding: 36rpx 32rpx;
}
.g07 .g1m .g1n {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    margin-top: 30rpx;
    padding: 0rpx 32rpx 32rpx;
}
.g07 .g1m .g1n .g1o,
.g07 .g1m .g1n .g1p,
.g07 .g1m .g1n .g1q {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    text-align: center;
    width: 162rpx;
}
.g07 .g1m .g1n .g1r {
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 72rpx;
    width: 72rpx;
}
.g07 .g1m .g1n .g1s {
    color: #151516;
    margin-top: 16rpx;
}
.g07 .g1m .g1n .g1s,
.g07 .g1m .g1n .g1t {
    font-size: 26rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 32rpx;
}
.g07 .g1m .g1n .g1t {
    color: #9c9c9c;
    margin-top: 6rpx;
}
.g07 .g1m .g1n .g1o .g1r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4eeb.png.slim.png');
}
.g07 .g1m .g1n .g1p .g1r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/964d.png.slim.png');
}
.g07 .g1m .g1n .g1q .g1r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7cec.png.slim.png');
}
.g07 .g1m .g1n .g1u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/67ee.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 10rpx;
    margin-bottom: 86rpx;
    width: 46rpx;
}
</style>
