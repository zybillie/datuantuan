<template>
    <view>
        <r style="display: contents">
            <el></el>
            <v class="gk">
                <cs refresh containerClass="bkc" externalClass="be0" :publicNumber="ACTION_PROP.PAY_SUCCESS_RECOMMEND"></cs>
                <g lazyLoad externalClass="bj8" mode="aspectFill" :src="imgUtil.getCDNImgURL('wx/c698')" :style="'margin-top: ' + (statusBarHeight - 28) + 'px'"></g>
                <v class="t">恭喜跟团成功</v>
                <v class="bj9" v-if="subscribeInfo && showSubscribeBtn">
                    <g externalClass="h" mode="aspectFill" :src="subscribeInfo.avatar"></g>
                    <v class="j">{{ subscribeInfo.nickname }}</v>
                    <e useNew log="9926157">
                        <v @tap.native="handleSubscribe" class="bj_">订阅</v>
                    </e>
                </v>
                <v class="bj-" v-else>
                    <j externalClass="g3">
                        <g externalClass="g3" :lazyLoad="false" mode="aspectFill" :resizeWidth="88" :src="userInfo.avatar"></g>
                    </j>
                    <v class="j">{{ userInfo.nickName }}</v>
                </v>
                <v class="h1">分享到群聊, 通知团长你已下单, 尽快发货</v>
                <v class="b-">
                    <button @tap="shareToGroup" class="bgw" data-share-position="paysuccess" openType="share">分享到群聊</button>
                </v>
                <v class="bka" v-if="orderInfo">
                    <g externalClass="fj" :lazyLoad="false" mode="aspectFill" :resizeWidth="88" :src="orderInfo.thumbUrl"></g>
                    <v class="tg">
                        <v class="d0">{{ orderInfo.goodsName }}</v>
                        <v class="a67">
                            <g externalClass="bkb" :lazyLoad="false" mode="aspectFill" :resizeWidth="44" src="https://promotion.pddpic.com/promo/ktt/wx/2d05.png.slim.png"></g>
                            <v class="a68">{{ orderInfo.address }}</v>
                        </v>
                    </v>
                    <v @tap.native="goToOrderDetail" class="aii">查看订单</v>
                </v>
            </v>
            <f6 showEmptyList :TRACKING_INFO="TRACKING_INFO" :collectionActivityNo="collectionActivityNo" :recSceneKey="REC_SCENE_KEY.paySuccess" v-if="collectionActivityNo"></f6>
            <bp @onSubscribeChange="onSubscribeChange($event, { tagId: 'follow' })" id="follow" :locationSubscribeMessage="$gray.locationSubscribeMessage" useExternal="0"></bp>
        </r>
    </view>
</template>

<script>
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var r = require('../$/a5');
var a = require('../$/j2');
var o = require('../$/c5');
var { statusBarHeight: s } = (0, t.H)();
(0, r.p)({
    pageProperties: t.kg,
    behaviors: [
        (0, t.bI)({
            mapState: {
                userInfo: t.bL
            }
        })
    ],
    data: {
        REC_SCENE_KEY: o.R,
        TRACKING_INFO: {
            HOT_FEED_ITEM_IMPR: 9935321,
            HOT_FEED_ITEM_CLICK: 9935321
        },
        statusBarHeight: s,
        $gray: {
            locationSubscribeMessage: false
        },
        showSubscribeBtn: true,
        ACTION_PROP: t.bJ
    },
    followComponent: null,
    onLoad() {
        this.$showLoading();
        this.queryConfig();
        var { collection_activity_no: e } = this.$query || {};
        this.setData({
            collectionActivityNo: e
        });
    },
    onShow() {
        if (this.$hasShow) {
            this.queryConfig();
        }
    },
    reportShareOrder(t) {
        if (t) {
            try {
                this.$baseRequest(
                    e(
                        e({}, a.s),
                        {},
                        {
                            data: {
                                ticket: t,
                                clickShare: true
                            }
                        }
                    )
                );
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                console.error(t);
            }
        }
    },
    onShareAppMessage() {
        var { collection_activity_no: r, parent_order_sn: a } = this.$query || {};
        var o = t.kg.page_sn + '_paysuccess_rec';
        var s = {
            title: t.gj,
            imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/5e51.png.slim.png',
            path: t.L.activity,
            params: {
                collection_activity_no: r,
                parent_order_sn: a,
                _x_ref_share_src: o
            }
        };
        var i = this.$shareInfoMessageMap[4];
        if (null == i ? void 0 : i.imageUrl) {
            var n = i.params.checkoutTicket;
            this.reportShareOrder(n);
            return this.$share({
                type: 4,
                defaultShareInfo: s,
                extUrlParams: {
                    _x_ref_share_src: o,
                    checkoutTicket: n
                }
            });
        }
        return e(
            e(
                {},
                this.v({
                    defaultShareInfo: s
                })
            ),
            {},
            {
                promise: this.$prepareShare(
                    {
                        cardMsgFromServer: {
                            shareScene: 4,
                            path: t.L.activity,
                            params: {
                                collection_activity_no: r,
                                parent_order_sn: a,
                                paramsFromServer: [
                                    {
                                        checkoutTicket: 'ticket'
                                    }
                                ]
                            },
                            collectionActivityNo: r,
                            parentOrderSn: a
                        }
                    },
                    4
                ).then((e) => {
                    var t;
                    var { nextMessage: r } = e;
                    var a = null === (t = null == r ? void 0 : r.params) || void 0 === t ? void 0 : t.checkoutTicket;
                    var i = this.$shareInfoMessageMap[4];
                    if (null == i ? void 0 : i.params) {
                        delete i.params.paramsFromServer;
                        this.setData({
                            '$shareInfoMessageMap.4': i
                        });
                    }
                    this.reportShareOrder(a);
                    return this.$share({
                        type: 4,
                        defaultShareInfo: s,
                        extUrlParams: {
                            _x_ref_share_src: o,
                            checkoutTicket: a
                        }
                    });
                })
            }
        );
    },
    queryConfig: (0, t._)(function () {
        var that = this;
        return (0, t.n)(
            (0, t.o)(
                function () {
                    return (0, t.A)(t.F, function (r) {
                        var { startActivityAllAccept: a } = r;
                        var { parent_order_sn: o, collection_activity_no: s, cost_amount: i, display_type: n, owner_user_no: c } = that.$query || {};
                        return (0, t.f)(
                            that.$baseRequest({
                                url: '/api/ktt_gameplay/order/suc/pop/content/query',
                                $e: true,
                                $c: true,
                                $s: true,
                                data: {
                                    parentOrderSn: o,
                                    activityNo: s,
                                    extraParams: {
                                        displayType: n,
                                        ownerUserNo: c,
                                        costAmount: i,
                                        noSubscribeStartActivity: a ? void 0 : '1'
                                    }
                                }
                            }),
                            function (t) {
                                var { result: r } = t || {};
                                var { orderSucPopContents: a } = r || {};
                                if (a && a.length > 0) {
                                    var o = {};
                                    a.forEach((e) => {
                                        var { scene: t, content: r } = e || {};
                                        if ('kttUserSubscribe' === t) {
                                            var { ownerInfo: a } = r || {};
                                            o.subscribeInfo = a;
                                        } else {
                                            'kttMessage' === t ? (o.kttMessage = r) : 'kttOrderInfo' === t && (o.orderInfo = r);
                                        }
                                    });
                                    if (Object.keys(o).length > 0) {
                                        that.setData(o);
                                    }
                                }
                            }
                        );
                    });
                },
                function (e) {
                    console.error(e);
                }
            ),
            function () {
                that.$hideLoading();
            }
        );
    }),
    handleSubscribe() {
        this.$click({
            page_el_sn: '9926157'
        });
        var { $gray: e } = this || {};
        if (!e.locationSubscribeMessage) {
            return this.onSubscribeChange();
        }
        this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
        if (this.followComponent) {
            this.followComponent.setData({
                isFollow: true,
                hasFollow: true
            });
            this.followComponent.handleFollow();
        }
    },
    onSubscribeChange() {
        this.setData({
            showSubscribeBtn: false
        });
    },
    shareToGroup() {
        this.$click({
            page_el_sn: '9926158'
        });
    },
    goToOrderDetail() {
        this.$click({
            page_el_sn: '9926159'
        });
        var { parent_order_sn: e } = this.$query || {};
        (0, t.O)({
            url: t.L.orderDetail,
            params: {
                order_sn: e
            }
        });
    }
});
</script>
<style>
.bj8 {
    height: 96rpx;
    width: 96rpx;
}
.gk {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    margin-bottom: 16rpx;
    padding-bottom: 24rpx;
    width: 100%;
}
.t {
    color: #151516;
    font-size: 40rpx;
    font-weight: 500;
    height: 40rpx;
    line-height: 40rpx;
    margin-top: 40rpx;
    text-align: center;
}
.bj9 {
    background: #f7f7f7;
    border-radius: 8rpx;
    height: 72rpx;
    margin-top: 24rpx;
    width: 580rpx;
}
.bj9 .j {
    color: #58595b;
    font-size: 28rpx;
    line-height: normal;
    margin-left: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 392rpx;
}
.bj_ {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 48rpx;
    justify-content: center;
    margin-left: 24rpx;
    width: 84rpx;
}
.bj9,
.bj_ {
    align-items: center;
    display: flex;
}
.bj9 {
    flex-direction: row;
    justify-content: flex-start;
    padding: 12rpx;
}
.bj9 .h {
    border-radius: 4rpx;
    height: 48rpx;
    width: 48rpx;
}
.bj- {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 44rpx;
    justify-content: center;
    margin-top: 20rpx;
    width: 100%;
}
.bj- .g3 {
    border-radius: 8rpx;
    height: 44rpx;
    width: 44rpx;
}
.bj- .j {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-left: 8rpx;
}
.h1 {
    color: #9c9c9c;
    font-size: 24rpx;
    height: 24rpx;
    line-height: 24rpx;
    margin-top: 58rpx;
}
.b- {
    margin-top: 24rpx;
    position: relative;
    width: 580rpx;
}
.b- .bgw {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 100%;
}
.b- .bgw,
.bka {
    border-radius: 8rpx;
}
.bka {
    align-items: center;
    background: #f7f7f7;
    display: flex;
    flex-direction: row;
    height: 104rpx;
    justify-content: flex-start;
    margin-top: 24rpx;
    padding: 12rpx;
    width: 702rpx;
}
.bka .fj {
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.bka .tg {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-left: 12rpx;
    width: 434rpx;
}
.bka .d0 {
    color: #151516;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
    max-width: 414rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bka .a67 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-direction: row;
    font-size: 24rpx;
    height: 24rpx;
    line-height: 24rpx;
    margin-top: 12rpx;
}
.bka .bkb {
    height: 28rpx;
    margin-right: 2px;
    width: 20rpx;
}
.bka .a68 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 390rpx;
}
.bka .aii {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    margin-left: 24rpx;
    width: 136rpx;
}
.be0 {
    width: 100vw;
}
.bkc {
    border-radius: 0 !important;
}
</style>
