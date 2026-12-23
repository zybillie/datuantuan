<template>
    <view>
        <r style="display: contents">
            <el contentBoundary hiddenBorder usePlace :boundaryPadding="16">
                <v class="gu4">
                    <text class="t">潜力下单用户</text>
                    <g @tap.native="clickHeader" externalClass="gp" src="https://promotion.pddpic.com/promo/ktt/wx/3e29.png.slim.png"></g>
                </v>
            </el>
            <v class="gl5">
                <v
                    @tap.native="switchTopTab($event, { userType: POTENTIAL_USER_TYPE.NON_ACTIVATE_USER_CNT })"
                    class="gl6"
                    :data-user-type="POTENTIAL_USER_TYPE.NON_ACTIVATE_USER_CNT"
                >
                    <v :class="'f37 ' + (selectedTab === POTENTIAL_USER_TYPE.NON_ACTIVATE_USER_CNT ? 'lz' : '')">待激活用户</v>
                </v>
                <v
                    @tap.native="switchTopTab($event, { userType: POTENTIAL_USER_TYPE.HIGH_POTENTIAL_USER_CNT })"
                    class="gl6"
                    :data-user-type="POTENTIAL_USER_TYPE.HIGH_POTENTIAL_USER_CNT"
                >
                    <v :class="'f37 ' + (selectedTab === POTENTIAL_USER_TYPE.HIGH_POTENTIAL_USER_CNT ? 'lz' : '')">高潜下单用户</v>
                </v>
                <v
                    @tap.native="switchTopTab($event, { userType: POTENTIAL_USER_TYPE.REPEAT_ORDER_USER_CNT })"
                    class="gl6"
                    :data-user-type="POTENTIAL_USER_TYPE.REPEAT_ORDER_USER_CNT"
                >
                    <v :class="'f37 ' + (selectedTab === POTENTIAL_USER_TYPE.REPEAT_ORDER_USER_CNT ? 'lz' : '')">累计复购用户</v>
                </v>
            </v>
            <v class="gl7">
                <v class="gl8">{{ userDesc }}</v>
                <s @loadMore="loadPotentialUsers" :hasMore="hasMore" :loading="pending" noMoreBgColor="transparent" noMoreText="" :rootMargin="200">
                    <v class="list-item-wrap" v-for="(item, index) in userList" :key="index">
                        <e useNew :log="cardPageElSn">
                            <v class="ack">
                                <v class="aw2">
                                    <v class="left">
                                        <bv :avatarUrl="item.avatar" externalClass="gl9" :userNo="item.userNo"></bv>
                                        <v class="gn">
                                            <text class="j2">{{ ownSellRecord.nickname }}</text>
                                            <v class="gr">
                                                近7天
                                                <block v-if="selectedTab === POTENTIAL_USER_TYPE.NON_ACTIVATE_USER_CNT">
                                                    <block v-if="!!item.visitCnt">，</block>
                                                    <text class="c8f" v-if="!!item.visitCnt">查看{{ item.visitCnt }}次</text>
                                                    <block v-if="!!item.shareCnt">，</block>
                                                    <text class="c8f" v-if="!!item.shareCnt">分享{{ item.shareCnt }}次</text>
                                                    团购
                                                </block>
                                                <block v-if="selectedTab === POTENTIAL_USER_TYPE.HIGH_POTENTIAL_USER_CNT">
                                                    <block v-if="!!item.addCart">，</block>
                                                    <text class="c8f" v-if="!!item.addCart">将团购加入了购物车</text>
                                                    <block v-if="!!item.favAct">，</block>
                                                    <text class="c8f" v-if="!!item.favAct">收藏了该团购</text>
                                                </block>
                                                <block v-if="selectedTab === POTENTIAL_USER_TYPE.REPEAT_ORDER_USER_CNT">
                                                    <block v-if="!!item.orderCnt">，</block>
                                                    <text class="c8f" v-if="!!item.orderCnt">本团共跟团{{ item.orderCnt }}次</text>
                                                </block>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="right">
                                        <v @tap.native="clickRedPacketBtn($event, { userNo: item.userNo })" class="gu2" :data-user-no="item.userNo">发专属红包</v>
                                    </v>
                                </v>
                                <v class="ha">
                                    <button @tap="clickChatBtn" class="gu3" :data-user-no="item.userNo">
                                        <g src="https://promotion.pddpic.com/promo/ktt/wx/c155.png.slim.png"></g>
                                        分享团购至聊天
                                    </button>
                                    <v class="h9"></v>
                                    <button @tap="clickShareBtn" class="gu3 btn" :data-nickname="ownSellRecord.nickname" :data-user-no="item.userNo" openType="share">
                                        <g src="https://promotion.pddpic.com/promo/ktt/wx/c155.png.slim.png"></g>
                                        分享团购至微信
                                    </button>
                                </v>
                            </v>
                        </e>
                    </v>
                </s>
            </v>
            <qc
                @close="closeCouponSetDialog($event, { path: 'showCouponSetDialog' })"
                @exclusiveCouponCreated="exclusiveCouponCreated($event, { path: 'showCouponSetDialog' })"
                clickPageElSn="5446438"
                :currentActivityNo="activityNo"
                data-path="showCouponSetDialog"
                :followerUserNo="currentUserNo"
                :sceneType="EXCLUSIVE_COUPON_SCENE.highPotentialUser"
                v-if="showCouponSetDialog"
            ></qc>
            <p @close="closeGuidePanel" :show="showGuidePanel">
                <v class="guz" slot="body">
                    <g @tap.native="closeGuidePanel" mode="widthFix" src="https://promotion.pddpic.com/promo/ktt/wx/6e71.png.slim.png"></g>
                    <button @tap="closeGuidePanel" class="yt">知道了</button>
                    <t></t>
                </v>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var r = require('../../$/a5');
var i = require('../../c');
var s = require('../../$/ga');
var n = require('../../$/jb');
var o = t(
    t(
        t({}, i.bL.NON_ACTIVATE_USER_CNT, '近7日内，查看团购>3次或分享团购，但未下单用户'),
        i.bL.HIGH_POTENTIAL_USER_CNT,
        '近7日内，将本团购商品加入购物车或收藏团购，但未下单的用户'
    ),
    i.bL.REPEAT_ORDER_USER_CNT,
    '在当前团订单数量≥2的用户'
);
var c = (e) => t(t(t({}, i.bL.NON_ACTIVATE_USER_CNT, 9196838), i.bL.HIGH_POTENTIAL_USER_CNT, 9196839), i.bL.REPEAT_ORDER_USER_CNT, 9196840)[e];
(0, r.p)({
    mixins: [a.gZ],
    pageProperties: i.dB,
    page: 1,
    currentShareType: 0,
    data: {
        pending: false,
        hasMore: true,
        userList: [],
        POTENTIAL_USER_TYPE: i.bL,
        userDesc: o[i.bL.NON_ACTIVATE_USER_CNT],
        selectedTab: i.bL.NON_ACTIVATE_USER_CNT,
        showGuidePanel: false,
        shareData: null,
        freqShowStore: {
            showHighPotentialUserShareGuide22: false
        },
        showCouponSetDialog: false,
        currentUserNo: '',
        EXCLUSIVE_COUPON_SCENE: s.E,
        activityNo: '',
        cardPageElSn: c(i.bL.NON_ACTIVATE_USER_CNT)
    },
    onLoad() {
        var { collection_activity_no: e, type: t } = this.$query;
        var a = Number(t || i.bL.NON_ACTIVATE_USER_CNT);
        this.setData({
            activityNo: e,
            selectedTab: a,
            userDesc: o[a]
        });
        this.loadPotentialUsersFromFirstPage();
        this.loadGuidePanel();
    },
    loadGuidePanel: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.checkFrequencyShow(['showHighPotentialUserShareGuide22']), function () {
            var { freqShowStore: t } = that;
            if (t.showHighPotentialUserShareGuide22) {
                that.setData({
                    showGuidePanel: true
                });
            }
        });
    }),
    loadShareData: (0, a._)(function () {
        var that = this;
        var { activityNo: r } = that;
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.jc),
                        {},
                        {
                            data: {
                                shareScene: 9,
                                shareType: 0,
                                path: a.L.activity,
                                transparentParams: {
                                    collection_activity_no: r
                                },
                                params: {
                                    collection_activity_no: r
                                },
                                collection_activity_no: r
                            }
                        }
                    )
                )
                .catch(a.e),
            function (e) {
                var a = e ? e.result : {};
                that.setData({
                    shareData: a || {}
                });
                return a || {};
            }
        );
    }),
    loadPotentialUsers: (0, a._)(function () {
        var that = this;
        var { activityNo: t, pending: r, hasMore: s, selectedTab: n } = that;
        if (!r && s && t && n) {
            that.setData({
                pending: true
            });
            return (0, a.f)(
                (0, i.dC)({
                    data: {
                        type: n,
                        activityNo: t,
                        page: that.page,
                        size: 10
                    }
                }).catch(a.e),
                function (t) {
                    if (t) {
                        var { list: a = [] } = t;
                        var r = 1 === that.page;
                        that.page++;
                        that.setData({
                            hasMore: a.length > 0,
                            userList: (r ? [] : that.userList).concat(a),
                            pending: false
                        });
                    } else {
                        that.setData({
                            pending: false
                        });
                    }
                }
            );
        }
    }),
    switchTopTab(e) {
        var { userType: t } = (0, a.g)(e);
        this.setData({
            userDesc: o[t],
            selectedTab: t,
            cardPageElSn: c(t)
        });
        this.loadPotentialUsersFromFirstPage();
    },
    loadPotentialUsersFromFirstPage() {
        this.setData({
            hasMore: true
        });
        this.page = 1;
        this.loadPotentialUsers();
    },
    onShareAppMessageForAct() {
        var { shareData: e, activityNo: t } = this;
        var r = (0, a.k)(this, '$currentPage.pageProperties.page_sn') + '_sharepanel_card';
        var i = (e) => {
            var { imageUrl: i, shareText: s } = e;
            return this.$share({
                type: 1,
                defaultShareInfo: {
                    title: s,
                    path: a.L.activity,
                    imageUrl: i
                },
                extUrlParams: {
                    collection_activity_no: t,
                    _x_ref_share_src: r
                }
            });
        };
        return e
            ? {
                  promise: (0, a.cP)(1000).then(() => i(e))
              }
            : {
                  promise: Promise.all([this.loadShareData(), (0, a.cP)(1000)]).then((e) => i(e[0]))
              };
    },
    onShareAppMessage(e) {
        if ('menu' === e.from) {
            this.currentShareType = 2;
        }
        return 1 === this.currentShareType
            ? this.$share({
                  type: a.gn.exclusiveShare
              })
            : this.onShareAppMessageForAct();
    },
    closeGuidePanel() {
        this.setData({
            showGuidePanel: false
        });
        this.hideFrequencyShow('showHighPotentialUserShareGuide22');
    },
    clickHeader() {
        this.setData({
            showGuidePanel: true
        });
    },
    changeCurrentUserNo(e) {
        var { userNo: t } = (0, a.g)(e);
        this.setData({
            currentUserNo: t
        });
        return t;
    },
    clickRedPacketBtn(e) {
        this.$click({
            page_el_sn: 9196956
        });
        this.changeCurrentUserNo(e);
        this.setData({
            showCouponSetDialog: true
        });
    },
    closeCouponSetDialog() {
        this.setData({
            showCouponSetDialog: false
        });
    },
    clickShareBtn(e) {
        this.currentShareType = 2;
        this.changeCurrentUserNo(e);
        var { nickname: t } = (0, a.g)(e);
        (0, a.P)({
            data: t
        });
        this.$click({
            page_el_sn: 9134202
        });
    },
    clickChatBtn(e) {
        this.$click({
            page_el_sn: 9196837
        });
        this.$impr({
            page_el_sn: 9196958
        });
        this.changeCurrentUserNo(e);
        this.sendChatMsg();
    },
    exclusiveCouponCreated: (0, a._)(function (e) {
        var that = this;
        var { result: r } = (0, a.g)(e);
        that.$impr({
            page_el_sn: 9196959
        });
        that.currentShareType = 1;
        var i = (0, a.k)(r || {}, 'exclusiveRedPacketInfo.eventNo');
        var s = (0, a.k)(r || {}, 'exclusiveRedPacketInfo.activityNo');
        return (0, a.f)((0, a.h0)(that, i, s), function () {
            return (0, a.f)(
                that.$showModal({
                    title: '发送成功',
                    showCancel: true,
                    content: '该团员将收到系统消息提醒，你也可以分享给团员提醒他使用',
                    confirmText: '分享至微信',
                    confirmOpenType: 'share'
                }),
                function (e) {
                    if (e && e.confirm) {
                        that.$click({
                            page_el_sn: 9196960
                        });
                    }
                }
            );
        });
    }),
    sendChatMsg: (0, a._)(function () {
        var that = this;
        var { currentUserNo: r, activityNo: i } = that;
        that.$showLoading();
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, n.b),
                        {},
                        {
                            noErrorToast: false,
                            data: {
                                scene: 1009,
                                activity_no: i,
                                helpSellUserNoList: [r]
                            }
                        }
                    )
                )
                .then(() => {
                    (0, a.Y)({
                        toUserNo: r
                    });
                })
                .catch(a.e),
            function () {
                that.$hideLoading();
            }
        );
    })
});
</script>
<style>
page {
    background-color: #fff;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
button::after {
    border: none;
}
.gl5 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
}
.gl5,
.gl5 .gl6 {
    align-items: center;
    display: flex;
}
.gl5 .gl6 {
    flex-basis: 33.3333%;
    flex-direction: column;
    height: 100%;
    justify-content: center;
}
.gl5 .gl6 .f37.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    height: 100%;
    line-height: 96rpx;
    position: relative;
}
.gl5 .gl6 .f37.lz:after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    display: block;
    height: 4rpx;
    position: absolute;
    width: 100%;
}
.gl7 {
    overflow-x: hidden;
    width: 100vw;
}
.gl7 .gl8 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-size: 26rpx;
    height: 74rpx;
    line-height: 74rpx;
    text-align: center;
}
.gl9 {
    margin-right: 10rpx;
}
.gl9,
.gl9 image {
    height: 64rpx;
    width: 64rpx;
}
.gl9 image {
    border-radius: 8rpx;
    display: block;
}
.yt {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 4px;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-bottom: 24rpx;
    margin-left: auto;
    margin-right: auto;
    white-space: nowrap;
    width: 702rpx;
}
.guz {
    background-color: #fff;
    overflow: hidden;
}
.guz image {
    width: 750rpx;
}
.ack {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 20rpx 20rpx 0;
}
.ack .aw2 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.ack .aw2 .left {
    align-items: flex-end;
    display: flex;
}
.ack .aw2 .left .gn .j2 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
}
.ack .aw2 .left .gn .gr {
    color: #9c9c9c;
    font-size: 24rpx;
}
.ack .aw2 .left .gn .gr .c8f {
    color: #ff6722;
}
.ack .aw2 .right .gu2 {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    text-align: center;
    width: 162rpx;
}
.ack .ha {
    display: flex;
    justify-content: space-around;
    position: relative;
    width: 100vw;
}
.ack .ha .h9 {
    background: rgba(0, 0, 0, 0.03);
    height: 40rpx;
    left: calc(50% - 1rpx);
    position: absolute;
    top: 20rpx;
    width: 2rpx;
}
.ack .ha .gu3 {
    align-items: center;
    background-color: #fff;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
}
.ack .ha .gu3 image {
    height: 20px;
    margin-right: 10rpx;
    width: 20px;
}
.gu4 {
    align-items: center;
    display: flex;
}
.gu4 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 36rpx;
    white-space: nowrap;
}
.gu4 .gp {
    height: 36rpx;
    margin-left: 6rpx;
    width: 36rpx;
}
</style>
