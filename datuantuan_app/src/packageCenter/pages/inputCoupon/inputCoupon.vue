<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团购优惠券"></el>
            <v :class="'c1_ ' + (couponList.length ? '' : 'c6w')">
                <v class="b51" :style="'top: ' + navBarHeight + 'px'">
                    <v class="tab-wrap">
                        <v @tap.native="handleChangeTab($event, { type: item.type })" class="tab-item" :data-type="item.type" v-for="(item, index) in TAB_LIST" :key="index">
                            <v :class="'a1f ' + (tabType === item.type ? 'a0l' : '')">{{ item.name }}</v>
                        </v>
                    </v>
                    <v class="c6x" v-if="$gray.doubleEleActivitiesRedPacket">12.3-12.16期间发放优惠券，享12.12氛围，冲刺大促销售额</v>
                </v>
                <s
                    @loadMore="queryCouponList"
                    :hasMore="hasMore"
                    :loadMoreError="loadMoreError"
                    :loading="isLoading"
                    noMoreText=""
                    :rootMargin="200"
                    v-if="couponList.length || loadMoreError"
                >
                    <v class="akd" v-for="(item, index) in couponList" :key="index">
                        <v :class="'c60 ' + (item.status === STATUS_TYPE.using ? '' : 'c61')">
                            <v class="dh">
                                <v :class="'g5 ' + (item.couponAmountYuan.length > 4 ? 'c62' : '')">
                                    <text>¥</text>
                                    {{ item.couponAmountYuan }}
                                </v>
                                <v class="j0" v-if="item.eventType === INPUT_COUPON_TYPE.normal">无门槛</v>
                                <v class="j0" v-else>满{{ item.couponThresholdYuan }}可用</v>
                            </v>
                            <v class="avk">
                                <v
                                    @tap.native="handleViewActivity($event, { activityNo: item.activityNo })"
                                    class="akj c2_"
                                    :data-activity-no="item.activityNo"
                                    v-if="item.activityNo"
                                >
                                    指定团购可用
                                </v>
                                <v class="akj" v-else>全部团购可用</v>
                                <v class="d1">领取后{{ item.couponPeriod }}天内有效</v>
                                <v class="ags">已领取/剩余：{{ item.sendNum }}/{{ item.remainNum }}</v>
                            </v>
                        </v>

                        <v class="c64">
                            <v class="c1n">{{ item.createdTime }}创建</v>
                            <block v-if="item.status === STATUS_TYPE.using">
                                <v @tap.native="handlePause($event, { eventNo: item.eventNo })" class="c65 c66" :data-event-no="item.eventNo">停用</v>
                                <v @tap.native="handleLookDetail($event, { eventNo: item.eventNo })" class="c65 c66" :data-event-no="item.eventNo">详情</v>
                                <v
                                    @tap.native="handleShare($event, { activityNo: item.activityNo, eventNo: item.eventNo, period: item.couponPeriod })"
                                    class="c65"
                                    :data-activity-no="item.activityNo"
                                    :data-event-no="item.eventNo"
                                    :data-period="item.couponPeriod"
                                >
                                    立即分享
                                </v>
                            </block>
                            <v @tap.native="handleLookDetail($event, { eventNo: item.eventNo })" class="c65" :data-event-no="item.eventNo" v-else>详情</v>
                        </v>

                        <v class="c63" v-if="item.status === STATUS_TYPE.using && index === 0 && freqShowStore[FREQUENCY_SHOW_KEY.shareInputCouponTips]"></v>

                        <v class="c6y" v-if="item.status === STATUS_TYPE.paused"></v>

                        <v class="c6y c6z" v-if="item.status === STATUS_TYPE.received"></v>
                    </v>
                </s>
                <v class="s-">
                    <v class="jr">
                        <v @tap.native="handleToGuide" class="cni">
                            <v class="cqr"></v>
                            <v class="c67">更多玩法</v>
                        </v>
                        <v @tap.native="handleCreate" class="by1">创建优惠券</v>
                        <v class="c68" v-if="$gray.doubleEleActivitiesRedPacket"></v>
                    </v>
                    <t></t>
                </v>
                <t></t>
            </v>
            <v class="tt" v-if="!isLoading && !couponList.length">
                <bw hintText="暂无优惠券" type="order"></bw>
            </v>
            <j6 :activityInfo="activityInfo" @close="setDataBooleanChange($event, { path: 'showActivityDetail' })" data-path="showActivityDetail" :show="showActivityDetail"></j6>
            <p slow @close="cancelModal" :show="showDetail" title="领用详情" titleClass="bk_">
                <v class="clp" slot="sup-title" v-if="totalNum">
                    共{{ totalNum }}个，已领
                    <text>{{ sendNum }}</text>
                    个
                </v>
                <v class="c3a" slot="body">
                    <scroll-view scrollY style="height: 704rpx; padding-left: 32rpx">
                        <s
                            @loadMore="queryUserList"
                            :hasMore="userHasMore"
                            :loadMoreError="userLoadMoreError"
                            :loading="isUserLoading"
                            noMoreText=""
                            v-if="userList.length || userLoadMoreError"
                        >
                            <v class="l7" v-for="(item, index) in userList" :key="index">
                                <j externalClass="h" :src="item.avatar"></j>

                                <v class="ahj">
                                    <v class="j2">{{ item.userName }}</v>
                                    <v class="a6l">{{ item.createdTime }}</v>
                                </v>

                                <v class="c69">{{ item.expireTime }}到期</v>
                            </v>
                        </s>
                        <bw hintText="暂无领取记录" type="order" v-else-if="!isUserLoading && !userList.length"></bw>
                    </scroll-view>
                    <t></t>
                </v>
            </p>
            <c @close="closeInputModal" closeType="inner" v-if="freqShowStore[FREQUENCY_SHOW_KEY.showInputCouponModal] && isFirstCreate">
                <v class="c6-">
                    <v class="b0p">
                        <v>开启快团团输入法</v>
                        <v>在微信中一键发券</v>
                    </v>
                    <a src="/static/packageCenter/pages/inputCoupon/wx/620b.png" vClass="c7a"></a>
                    <v @tap.native="handleInputModal" class="by1 c6_">立即开启</v>
                </v>
            </c>
            <c @close="closeCompanyModal" closeType="inner" v-if="!showInputCouponModal && freqShowStore[FREQUENCY_SHOW_KEY.showCompanyCouponModal]">
                <v class="c6-">
                    <v class="b0p">
                        <v>企业微信聊天中</v>
                        <v>可以发送优惠券了</v>
                    </v>
                    <a src="/static/packageCenter/pages/inputCoupon/wx/620b.png" vClass="c7a"></a>
                    <v @tap.native="handleCompanyModal" class="by1 c6_">查看使用方法</v>
                </v>
            </c>
            <an id="_wxModal"></an>
            <eu canShowShortLink @close="u" :preLoad="false" :shareParams="$shareInfoPosterMap[SERVER_SHARE_SCENE.INPUT_COUPON]" :show="$shareConfig.show"></eu>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var o = require('../../$/a5');
var a = require('../../c');
var { navBarHeight: s } = (0, t.H)();
var r = {
    using: 0,
    paused: 1,
    received: 3
};
var n = [
    {
        type: r.using,
        name: '进行中'
    },
    {
        type: r.paused,
        name: '已停用'
    },
    {
        type: r.received,
        name: '已领完'
    }
];
class i extends t.B {
    constructor(t) {
        super({
            requestConfig: e(e({}, a.b7), t),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'eventNo',
            name: 'InputCouponModel'
        });
        this.ownerUserNo = '';
    }
    formatData(o) {
        var { inputMethodRedPacketVolist: a, ownerUserNo: s } = o.result;
        this.ownerUserNo = s;
        return a.map((o) => {
            var { couponAmount: a, couponThreshold: s, createdTime: r, sendNum: n = 0, totalNum: i = 0 } = o;
            return e(
                e({}, o),
                {},
                {
                    createdTime: t.N.formatTime(r, 'YYYY/M/d hh:mm'),
                    couponAmountYuan: a,
                    couponThresholdYuan: s,
                    remainNum: Math.max(i - n, 0)
                }
            );
        });
    }
}
class u extends t.B {
    constructor(t) {
        super({
            requestConfig: e(e({}, a.b8), t),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'userNo',
            name: 'PacketUserModel'
        });
    }
    formatData(o) {
        var { userInfoVolist: a, totalNum: s, sendNum: r } = o.result;
        this.totalNum = s;
        this.sendNum = r;
        return a.map((o) => {
            var { sendTime: a, expireTime: s } = o;
            return e(
                e({}, o),
                {},
                {
                    createdTime: t.N.formatTime(a, 'YYYY/M/d hh:mm'),
                    expireTime: t.N.formatTime(s, 'YYYY/M/d')
                }
            );
        });
    }
}
(0, o.p)(
    e(
        e(
            {
                pageProperties: a.b5,
                mixins: [t.gZ, a.am, a.at],
                data: e(
                    {},
                    {
                        showDetail: false,
                        tabType: 0,
                        isLoading: true,
                        hasMore: false,
                        couponList: [],
                        INPUT_COUPON_TYPE: a.ak,
                        TAB_LIST: n,
                        STATUS_TYPE: r,
                        userList: [],
                        userHasMore: false,
                        isUserLoading: true,
                        totalNum: 0,
                        sendNum: 0,
                        navBarHeight: s,
                        freqShowStore: {
                            showInputCouponModal: false,
                            showCompanyCouponModal: false,
                            shareInputCouponTips: false
                        },
                        showInputCouponModal: false,
                        FREQUENCY_SHOW_KEY: {
                            showInputCouponModal: 'showInputCouponModal',
                            showCompanyCouponModal: 'showCompanyCouponModal',
                            shareInputCouponTips: 'shareInputCouponTips'
                        },
                        loadMoreError: false,
                        userLoadMoreError: false,
                        isFirstCreate: false,
                        $gray: {
                            dcRedPacket: false,
                            doubleEleActivitiesRedPacket: true
                        }
                    }
                )
            },
            {
                inputCouponModel: void 0,
                packetUserModel: void 0,
                ownerUserNo: void 0
            }
        ),
        {},
        {
            onLoad() {
                var { is_first: e } = this.$query;
                this.setData({
                    isFirstCreate: e
                });
                this.queryCouponList();
                this.handleFreqStore();
                (0, t.g2)();
            },
            handleFreqStore: (0, t._)(function () {
                var that = this;
                return (0, t.f)(that.checkFrequencyShow(['showInputCouponModal', 'showCompanyCouponModal', 'shareInputCouponTips']), function () {
                    var { isFirstCreate: t, freqShowStore: o } = that;
                    if (o.showInputCouponModal && t) {
                        that.setData({
                            showInputCouponModal: true
                        });
                    }
                });
            }),
            getModel() {
                this.inputCouponModel || (this.inputCouponModel = new i());
                return this.inputCouponModel;
            },
            getPacketUserModel() {
                this.packetUserModel || (this.packetUserModel = new u());
                return this.packetUserModel;
            },
            queryCouponList() {
                var e = this.getModel();
                this.setData({
                    isLoading: true,
                    loadMoreError: false
                });
                e.getNextPage({
                    data: {
                        status: this.tabType
                    }
                })
                    .then((t) => {
                        var { list: o, pageNumber: a, abort: s, originList: r } = t;
                        s ||
                            ((this.ownerUserNo = this.ownerUserNo || e.ownerUserNo),
                            this.setData({
                                hasMore: r.length > 0,
                                couponList: 1 === a ? o : this.couponList.concat(o),
                                isLoading: false
                            }));
                    })
                    .catch(() => {
                        this.setData({
                            isLoading: false,
                            hasMore: false,
                            loadMoreError: true
                        });
                    });
            },
            handleLookDetail: (0, t.bM)(
                (0, t._)(function (e) {
                    var that = this;
                    var { eventNo: a } = (0, t.g)(e);
                    var s = that.getPacketUserModel();
                    s.reset();
                    s.updateRequestParams({
                        data: {
                            event_no: a,
                            owner_user_no: that.ownerUserNo
                        }
                    });
                    return (0, t.f)(that.queryUserList(), function () {
                        that.setData({
                            showDetail: true
                        });
                    });
                })
            ),
            queryUserList() {
                var e = this.getPacketUserModel();
                this.setData({
                    isUserLoading: true,
                    userLoadMoreError: false
                });
                e.getNextPage()
                    .then((t) => {
                        var { list: o, pageNumber: a, abort: s, originList: r } = t;
                        if (!s) {
                            var n = e.totalNum;
                            var i = e.sendNum;
                            this.setData({
                                userHasMore: r.length > 0,
                                userList: 1 === a ? o : this.userList.concat(o),
                                isUserLoading: false,
                                totalNum: n,
                                sendNum: i
                            });
                        }
                    })
                    .catch(() => {
                        this.setData({
                            isUserLoading: false,
                            userHasMore: false,
                            userLoadMoreError: true
                        });
                    });
            },
            cancelModal() {
                this.setData({
                    showDetail: false
                });
            },
            handlePause: (0, t.bM)(
                (0, t._)(function (o) {
                    var that = this;
                    var { eventNo: r } = (0, t.g)(o);
                    return (0, t.f)(
                        that.$showModal({
                            title: '确认停用优惠券吗？',
                            content: '停用后团员将无法继续领取，已经领取的优惠券有效期内仍可正常使用',
                            cancelText: '再想想',
                            confirmText: '确认'
                        }),
                        function (o) {
                            if (o.confirm) {
                                return (0, t.f)(
                                    that
                                        .$baseRequest(
                                            e(
                                                e({}, a.b6),
                                                {},
                                                {
                                                    data: {
                                                        event_no: r
                                                    }
                                                }
                                            )
                                        )
                                        .catch(t.e),
                                    function (e) {
                                        var { success: t } = e || {};
                                        if (t) {
                                            that.$showToast({
                                                title: '券已停用'
                                            });
                                            that.setData({
                                                couponList: that.couponList.filter((e) => e.eventNo !== r)
                                            });
                                        }
                                    }
                                );
                            }
                        }
                    );
                })
            ),
            handleChangeTab(e) {
                var { type: o } = (0, t.g)(e);
                if (o !== this.tabType) {
                    this.setData({
                        tabType: o,
                        couponList: [],
                        isLoading: true
                    });
                    this.getModel().reset();
                    this.queryCouponList();
                }
            },
            handleToGuide() {
                (0, t.T)({
                    pageName: 'ktt_input_coupon_guide',
                    params: {
                        from_input_coupon: 1
                    }
                });
            },
            handleCreate() {
                this.$addNextShowCallback(() => {
                    if (this.tabType === r.using) {
                        this.getModel().reset();
                        this.queryCouponList();
                    }
                });
                (0, t.O)({
                    url: t.L.createInputCoupon,
                    params: {
                        is_create_new: 1
                    }
                });
            },
            closeInputModal() {
                this.hideFrequencyShow('showInputCouponModal');
            },
            handleInputModal() {
                this.closeInputModal();
                this.handleToGuide();
            },
            closeCompanyModal() {
                this.hideFrequencyShow('showCompanyCouponModal');
            },
            handleCompanyModal() {
                this.closeCompanyModal();
                (0, t.T)({
                    pageName: 'ktt_input_coupon_guide',
                    params: {
                        from_input_coupon: 1,
                        is_company: 1
                    }
                });
            },
            handleShare(e) {
                if (this.freqShowStore.shareInputCouponTips) {
                    this.hideFrequencyShow('shareInputCouponTips');
                }
                var { eventNo: o, period: a, activityNo: s } = (0, t.g)(e);
                this._handleShare({
                    eventNo: o,
                    period: a,
                    activityNo: s
                });
            }
        }
    )
);
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.c1_ {
    padding-bottom: 138rpx;
}
.c1_.c6w {
    padding-bottom: 0;
}
.c1_ .b51 {
    position: -webkit-sticky;
    position: sticky;
    z-index: 3;
}
.c1_ .c6x {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    padding: 0 24rpx;
}
.c1_ .c6x,
.c1_ .tab-wrap {
    align-items: center;
    display: flex;
}
.c1_ .tab-wrap {
    background: #fff;
}
.c1_ .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    justify-content: center;
    width: 250rpx;
}
.c1_ .tab-wrap .tab-item .a1f {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
}
.c1_ .tab-wrap .tab-item .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.c1_ .tab-wrap .tab-item .a1f.a0l::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.c1_ .tab-wrap .tab-item .a1f text {
    color: #9c9c9c;
    font-size: 24rpx;
}
.c1_ .akd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7eea.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 254rpx;
    margin: 24rpx auto 0;
    position: relative;
    width: 702rpx;
}
.c1_ .akd .c6y {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ff1a.png.slim.png');
    position: absolute;
    right: 24rpx;
    top: 0;
}
.c1_ .akd .c6y,
.c1_ .akd .c6y.c6z {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 118rpx;
    width: 132rpx;
}
.c1_ .akd .c6y.c6z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ffba.png.slim.png');
}
.c1_ .akd .c60 {
    align-items: center;
    display: flex;
}
.c1_ .akd .c60.c61 .avk,
.c1_ .akd .c60.c61 .dh {
    color: #9c9c9c;
}
.c1_ .akd .c60 .dh {
    align-items: center;
    color: #ff6722;
    display: flex;
    flex-direction: column;
    height: 156rpx;
    justify-content: center;
    width: 214rpx;
}
.c1_ .akd .c60 .dh .g5 {
    font-family: ktt-number;
    font-size: 64rpx;
    line-height: 1;
}
.c1_ .akd .c60 .dh .g5.c62 {
    font-size: 52rpx;
}
.c1_ .akd .c60 .dh .g5 text {
    font-size: 36rpx;
    margin-right: 4rpx;
}
.c1_ .akd .c60 .dh .j0 {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.c1_ .akd .c60 .avk {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
}
.c1_ .akd .c60 .avk .ags {
    margin-top: 16rpx;
}
.c1_ .akd .c60 .akj {
    margin-bottom: 12rpx;
}
.c1_ .akd .c60 .c2_ {
    align-items: center;
    display: flex;
}
.c1_ .akd .c60 .c2_::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e46.png.slim.png');
    content: '';
    height: 20rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.c1_ .akd .c60 .c2_::after,
.c1_ .akd .c63 {
    background-repeat: no-repeat;
    background-size: contain;
}
.c1_ .akd .c63 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7689.png.slim.png');
    background-position: 50%;
    bottom: 84rpx;
    height: 46rpx;
    position: absolute;
    right: 24rpx;
    width: 232rpx;
    z-index: 11;
}
.c1_ .akd .c64 {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 24rpx;
}
.c1_ .akd .c64 .c1n {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 24rpx;
    line-height: 1;
}
.c1_ .akd .c64 .c65 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    padding: 0 16rpx;
}
.c1_ .akd .c64 .c65.c66 {
    background: #fff;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
    margin-right: 20rpx;
    padding: 0 24rpx;
}
.s- {
    background: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 11;
}
.s- .jr {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.s- .jr .cqr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bd43.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 52rpx;
    margin: 0 auto;
    width: 52rpx;
}
.s- .jr .c67 {
    color: #9c9c9c;
    font-size: 22rpx;
    line-height: 1;
    margin-top: 8rpx;
    text-align: center;
    width: 140rpx;
}
.s- .jr .c68 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c233.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 96rpx;
}
.tt {
    margin-bottom: 138rpx;
}
.bk_ {
    align-items: center;
    display: flex;
}
.clp {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 1;
    margin-left: 12rpx;
}
.clp text {
    color: #ff6722;
}
.c3a {
    background: #fff;
}
.c3a,
.c3a .l7 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.c3a .l7 {
    align-items: center;
    display: flex;
    height: 128rpx;
    padding-right: 32rpx;
    width: 100%;
}
.c3a .l7:first-child {
    border-top: none;
}
.c3a .l7 .h {
    border-radius: 8rpx;
    height: 64rpx;
    width: 64rpx;
}
.c3a .l7 .ahj {
    flex-grow: 1;
    margin-left: 16rpx;
}
.c3a .l7 .ahj .j2 {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    max-width: 420rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c3a .l7 .ahj .a6l {
    margin-top: 12rpx;
}
.c3a .l7 .ahj .a6l,
.c3a .l7 .c69 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.by1 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 538rpx;
}
.by1.c6_ {
    margin-top: 40rpx;
    width: 516rpx;
}
.c6- {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx 32rpx 48rpx;
}
.c6- .b0p {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 42rpx;
    margin: 0 auto;
    text-align: center;
}
.c6- .c7a {
    height: 418rpx;
    margin-top: 32rpx;
    width: 520rpx;
}
</style>
