<template>
    <view>
        <r style="display: contents">
            <el usePlace title="运营计划详情"></el>
            <v class="fo">
                <v class="a8x">
                    <v class="t">{{ planName }}</v>
                    <v class="dl">{{ planUserPkgName }}({{ planUserPkgDesc }}，共{{ planUserPkgCount }}人)</v>
                    <v class="a6l">创建时间：{{ createdAtStr }}</v>
                    <v class="gh_">发送时间：{{ sendAtStr }}</v>
                </v>
                <v :class="'em6 ' + (status === PLAN_STATUS_ENUM.PAY_FAILED || status === PLAN_STATUS_ENUM.PAYING ? 'bw8' : '')">{{ PLAN_STATUS_MAP[status] }}</v>
            </v>
            <v class="kk">
                <v class="j0">
                    <v class="akf">
                        <v class="g5">
                            <text class="eo">¥</text>
                            <text>{{ couponPlan.discountAmountYuan }}</text>
                        </v>
                        <v class="dl" v-if="couponPlan.couponType === COUPON_TYPE.CASH_COUPON">无门槛</v>
                        <v class="dl" v-else-if="couponPlan.couponType === COUPON_TYPE.DISCOUNT_COUPON">满{{ couponPlan.minAmountYuan }}元可用</v>
                    </v>
                    <v class="akm">
                        <v class="a8c">团员专属优惠券</v>
                        <v class="kp" v-if="!!couponPlan.formattedMaxExpiredTime">{{ couponPlan.formattedMaxExpiredTime }}前可使用</v>
                        <v class="ko">仅限“{{ nickname }}”团购使用</v>
                    </v>
                </v>
            </v>
            <v class="ak4" v-if="status === PLAN_STATUS_ENUM.INIT && showDelete">
                <button @tap="deleteDetail" class="btn" size="mini">删除运营计划</button>
            </v>
            <v class="gkt" v-if="promoteActivityVo && promoteActivityVo.createdAt">
                <v class="gjo">
                    <v class="t">团购推荐</v>
                </v>
                <v class="e9e">
                    <ny :item="promoteActivityVo" v-if="isTopicAct"></ny>
                    <v class="tr" v-else>
                        <v class="cln">{{ promoteActivityVo.activityTitle }}</v>
                        <v class="gku">
                            <v class="ep">
                                <text class="eo">¥</text>
                                <text class="g5">{{ promoteActivityVo.goodsPriceRange }}</text>
                            </v>
                            <v class="ad3">{{ promoteActivityVo.createTime }}</v>
                        </v>
                        <v class="clo">
                            <v class="a0i" v-for="(item, index) in promoteActivityVo.goodsPicList" :key="index">
                                <g externalClass="aco" mode="aspectFill" :src="item"></g>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="gkv">
                <v class="t">通知渠道</v>
                <v class="gkw">
                    <v class="eqj" v-for="(item, index) in informType" :key="index">
                        <v class="item">
                            <v class="gkx"></v>
                            <v class="channel-item-name">{{ CHANNEL_TYPE_MAP[item] }}</v>
                        </v>

                        <v class="gky" v-if="item === CHANNEL_TYPE_ENUM.SMS">
                            <v class="sms-count">计划发送：{{ planUserPkgCount }}条</v>
                            <v class="gkz">短信内容：{{ smsPaidContent }}</v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="gk0" v-if="status === PLAN_STATUS_ENUM.SUCCESS">
                <v class="gk1">
                    <v class="t">运营效果</v>
                    <v class="dl">{{ updateTime }}</v>
                </v>
                <v class="gk2">
                    <v class="gk3">
                        <v class="g5">
                            <text class="eo">¥</text>
                            <text>{{ planResultData.totalPayAmountYuan || 0 }}</text>
                        </v>
                        <v class="dl">订单支付金额</v>
                    </v>
                    <v class="gk3">
                        <v class="g5">{{ planResultData.paidOrderCount || 0 }}</v>
                        <v class="dl">订单数</v>
                    </v>
                    <v class="gk3">
                        <v class="g5">
                            <text class="eo">¥</text>
                            <text>{{ planResultData.discountAmountYuan || 0 }}</text>
                        </v>
                        <v class="dl">优惠总金额</v>
                    </v>
                    <v class="gk3">
                        <v class="g5">
                            <text>{{ planResultData.roi || 0 }}</text>
                        </v>
                        <v class="dl">投入产出比</v>
                    </v>
                </v>
                <v class="gk4">
                    <v class="beq">
                        <v class="g5">{{ planTransformData.couponSendUserCount || 0 }}</v>
                        <v class="dl">优惠券发送人数</v>
                    </v>
                    <v class="beq">
                        <v class="g5">{{ planTransformData.usedUserCount || 0 }}</v>
                        <v class="dl">优惠券使用人数</v>
                    </v>
                    <v class="beq">
                        <v class="g5">{{ planTransformData.usage || 0 }}%</v>
                        <v class="dl">使用比例</v>
                    </v>
                    <v class="beq">
                        <v class="g5">{{ planUserData.newUserCount || 0 }}</v>
                        <v class="dl">用券新用户数</v>
                    </v>
                    <v class="beq">
                        <v class="g5">{{ planUserData.oldUserCount || 0 }}</v>
                        <v class="dl">用券老用户数</v>
                    </v>
                    <v class="gk5">
                        <v class="beq">
                            <v class="g5">{{ smsSendData.successCnt || 0 }}</v>
                            <v class="dl">发送成功短信数</v>
                        </v>
                        <v class="beq">
                            <v class="g5">{{ smsSendData.failedCnt || 0 }}</v>
                            <v class="dl">
                                发送失败短信数
                                <v @tap.native="showFailSmsHint" class="cvy"></v>
                            </v>
                        </v>
                        <v class="beq">
                            <v class="g5">
                                <text class="eo">¥</text>
                                <text class="eo">{{ smsSendData.costCntYuan || 0 }}</text>
                            </v>
                            <v class="dl">
                                短信充值金额
                                <v @tap.native="showSmsCostHint" class="cvy"></v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="gk6" v-if="status === PLAN_STATUS_ENUM.SUCCESS && showDetailButton">
                <v class="t">
                    <v class="r7">
                        <v class="lj">优惠券使用详情</v>
                        <v class="dl" v-if="updateTime">{{ updateTime }}</v>
                    </v>
                    <button @tap="handleRemind" class="aab" openType="share" v-if="curCouponStatus === COUPON_STATUS_ENUM.ALL || curCouponStatus === COUPON_STATUS_ENUM.UNUSED">
                        提醒团员使用
                    </button>
                </v>
                <v class="een">
                    <v
                        @tap.native="handleChangeCouponStatus($event, { type: item.type })"
                        :class="'cp5 ' + (item.type === curCouponStatus ? 'lz' : '')"
                        :data-type="item.type"
                        v-for="(item, index) in FILTER_OPTIONS"
                        :key="index"
                    >
                        {{ item.label }}
                    </v>
                </v>
                <s @loadMore="loadUserUseDetail" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" :rootMargin="100" v-if="couponUseDetailList.length">
                    <v class="ack" v-for="(item, index) in couponUseDetailList" :key="index">
                        <v class="d5p">
                            <v class="h">
                                <g :src="item.avatar"></g>
                            </v>
                            <v class="j">{{ ownSellRecord.nickname }}</v>
                        </v>

                        <v class="by2">{{ COUPON_STATUS_TEXT[item.status] }}</v>
                    </v>
                </s>
                <v class="tt" v-else>
                    <bw hintText="暂无数据"></bw>
                </v>
            </v>
            <t bgColor="#fff" :deltaHeight="status === PLAN_STATUS_ENUM.PAYING ? 164 : 0"></t>
            <v class="cy5" v-if="status === PLAN_STATUS_ENUM.PAYING">
                <button @tap="prepareRechargeSms" class="b4o">去支付</button>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var e = require('../../$/a5');
var s = require('../../c');
var i = {
    ALL: -1,
    UNUSED: 1,
    HAS_USED: 2,
    EXPIRED: 3
};
(0, e.p)({
    pageProperties: s.aq,
    page: 1,
    data: {
        COUPON_STATUS_ENUM: i,
        FILTER_OPTIONS: [
            {
                label: '全部',
                type: i.ALL
            },
            {
                label: '已使用',
                type: i.HAS_USED
            },
            {
                label: '未使用',
                type: i.UNUSED
            },
            {
                label: '已过期',
                type: i.EXPIRED
            }
        ],
        CHANNEL_TYPE_MAP: s.a5,
        CHANNEL_TYPE_ENUM: s.a4,
        PLAN_STATUS_ENUM: s.ak,
        PLAN_STATUS_MAP: s.al,
        COUPON_TYPE: s.a6,
        COUPON_STATUS_TEXT: s.ar,
        planName: '',
        planUserPkgName: '',
        planUserPkgCount: '0',
        couponPlan: {},
        nickname: '',
        updateTime: '',
        planResultData: {},
        planUserData: {},
        planTransformData: {},
        hasMore: true,
        loading: false,
        couponUseDetailList: [],
        successDialogVisible: false,
        createdAtStr: '',
        sendAtStr: '',
        curCouponStatus: i.ALL,
        isAfterPay: false,
        rechargeId: ''
    },
    _planId: '',
    onLoad() {
        this.initQuery();
        this.initData();
        this.prepareShare({
            planId: this._planId
        });
    },
    onShow() {
        if (this.hasShow && this.isAfterPay) {
            this.setData({
                isAfterPay: false
            });
            this.initData();
        }
    },
    initQuery() {
        this._planId = this.$query.plan_id;
    },
    initData() {
        this.loadOperationPlanResult();
        this.loadOperationPlanDetail();
        this.loadUserUseDetailFirstPage();
    },
    loadOperationPlanResult: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (0, s.at)({
                data: {
                    planId: that._planId
                }
            }),
            function (s) {
                if (s && s.success) {
                    var { planResultData: i = {}, planUserData: n = {}, planTransformData: r = {}, smsSendData: o = {}, updatedAt: l = 0 } = s.result || {};
                    var { totalPayAmount: c = 0, discountAmount: p = 0, roi: d } = i;
                    that.setData({
                        planResultData: a(
                            a({}, i),
                            {},
                            {
                                totalPayAmountYuan: t.N.price(c, 100),
                                discountAmountYuan: t.N.price(p, 100),
                                roi: d
                            }
                        ),
                        planUserData: n,
                        planTransformData: r,
                        smsSendData: a(
                            a({}, o),
                            {},
                            {
                                costCntYuan: t.N.price(o.costCntYuan, 100)
                            }
                        ),
                        updateTime: l ? '数据更新于' + t.N.formatTime(l, 'YYYY/MM/dd hh:mm') : '数据将于1天后更新'
                    });
                }
            }
        );
    }),
    loadOperationPlanDetail: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (0, s.au)({
                data: {
                    planId: that._planId
                }
            }),
            function (s) {
                if (s && s.success) {
                    var { operationPlanDetail: i = {} } = s.result || {};
                    var {
                        status: n,
                        planName: r = '',
                        planUserPkgName: o = '',
                        planUserPkgDesc: l = '',
                        planUserPkgCount: c = '0',
                        couponPlan: p = {},
                        nickname: d = '',
                        createdAt: u = 0,
                        planSendAt: h = 0,
                        informType: m = [],
                        promoteActivityVo: g = {},
                        smsPaidContent: D = '',
                        rechargeId: P,
                        activityNoType: f,
                        showDetailButton: U
                    } = i;
                    var { discountAmount: A = 0, minAmount: T = 0, maxExpiredTime: N = 0 } = p;
                    var S = 1 === f;
                    that.setData({
                        showDetailButton: !!U,
                        informType: m,
                        status: n,
                        planName: r,
                        planUserPkgName: o,
                        planUserPkgDesc: l,
                        planUserPkgCount: c,
                        couponPlan: a(
                            a({}, p),
                            {},
                            {
                                discountAmountYuan: t.N.price(A, 100),
                                minAmountYuan: t.N.price(T, 100),
                                formattedMaxExpiredTime: N ? t.N.formatTime(N, 'YYYY/MM/dd hh:mm') : ''
                            }
                        ),
                        nickname: d,
                        createdAtStr: t.N.formatTime(u, 'YYYY/MM/dd hh:mm:ss'),
                        sendAtStr: t.N.formatTime(h, 'YYYY/MM/dd hh:mm:ss'),
                        showDelete: h > Date.now(),
                        isTopicAct: S,
                        promoteActivityVo: S
                            ? Object.assign(g, {
                                  updatedAt: g.createdAt,
                                  title: g.activityTitle,
                                  imageUrlList: g.goodsPicList
                              })
                            : Object.assign(g, {
                                  createTime: t.N.formatTime(g.createdAt, 'MM月dd日'),
                                  goodsPriceRange:
                                      g.goodsMinPrice === g.goodsMaxPrice
                                          ? t.N.price(g.goodsMinPrice, 100)
                                          : t.N.price(g.goodsMinPrice, 100) + '-' + t.N.price(g.goodsMaxPrice, 100) || 0
                              }),
                        smsPaidContent: D,
                        rechargeId: P
                    });
                }
            }
        );
    }),
    loadUserUseDetailFirstPage() {
        this.setData({
            hasMore: true
        });
        this.page = 1;
        this.loadUserUseDetail();
    },
    loadUserUseDetail: (0, t._)(function () {
        var that = this;
        var { hasMore: e, loading: n, curCouponStatus: r } = that;
        if (e && !n) {
            that.setData({
                loading: true
            });
            return (0, t.f)(
                (0, s.av)({
                    data: {
                        page: that.page,
                        size: 10,
                        planId: that._planId,
                        couponStatus: r === i.ALL ? void 0 : r
                    }
                }),
                function (t) {
                    if (t && t.success) {
                        var e = 1 === that.page;
                        var { couponUseDetailList: s = [] } = t.result || {};
                        that.page++;
                        that.setData({
                            couponUseDetailList: (e ? [] : that.couponUseDetailList).concat(s),
                            loading: false,
                            hasMore: !!s.length
                        });
                    } else {
                        that.setData({
                            loading: false
                        });
                    }
                }
            );
        }
    }),
    handleRemind() {
        this.$click({
            page_el_sn: 5275079
        });
    },
    handleChangeCouponStatus(a) {
        if (!this.loading) {
            var { type: e } = (0, t.g)(a);
            this.setData({
                curCouponStatus: e
            });
            this.loadUserUseDetailFirstPage();
        }
    },
    showFailSmsHint() {
        this.$showModal({
            content: '发送失败的条数可在下次发送短信时使用',
            showCancel: false,
            confirmText: '知道了'
        });
    },
    showSmsCostHint() {
        this.$showModal({
            content: '实际购买短信条数*短信单价',
            showCancel: false,
            confirmText: '知道了'
        });
    },
    prepareRechargeSms: (0, t._)(function () {
        var that = this;
        var { rechargeId: e } = that;
        if (e) {
            that.setData({
                isAfterPay: true
            });
            return (0, t.f)(
                (0, s.aw)({
                    data: {
                        rechargeId: e,
                        clientType: 8
                    }
                }),
                function (i) {
                    if (i && i.success) {
                        var { finTicket: n } = i.result || {};
                        that.setData({
                            rechargeId: e
                        });
                        (0, t.O)({
                            url: t.L.web,
                            params: {
                                src: s.ae + '?ticket=' + n
                            }
                        });
                    }
                }
            );
        }
    }),
    prepareShare(a) {
        var { planId: e } = a;
        this.$prepareShare({
            card: {
                imageUrl: s.as,
                title: '感恩回馈，我送了你一份专属福利，快来看看吧～',
                path: t.L.web,
                params: {
                    src: 'wdrpplbr.html',
                    ktt_alias: 'ktt_coupon_push',
                    plan_id: e,
                    user_no: this.$getCurrentProxyUserNo() || (0, t.ae)()
                }
            }
        });
    },
    onShareAppMessage() {
        return this.$share({
            type: 'default'
        });
    },
    deleteDetail: (0, t.t)(
        (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that
                    .$showModal({
                        title: '是否删除这条运营计划',
                        cancelText: '取消',
                        confirmText: '确定'
                    })
                    .catch(t.e),
                function (e) {
                    return (function () {
                        if (e && e.confirm) {
                            return (0, t.f)(
                                (0, s.ax)({
                                    data: {
                                        planId: that._planId
                                    }
                                }),
                                function (a) {
                                    if (a && a.success) {
                                        (0, t.dy)({
                                            success() {
                                                (0, t.h)({
                                                    title: '删除成功'
                                                });
                                            }
                                        });
                                    }
                                }
                            );
                        }
                    })();
                }
            );
        })
    )
});
</script>
<style>
button,
button::after {
    background-color: initial;
    border: none;
    border-radius: 0;
    margin: 0;
}
.fo {
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.fo .t {
    color: #151516;
    flex: auto;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .a8x {
    flex: auto;
    width: 50%;
}
.fo .em6 {
    color: #07c160;
    flex: none;
    font-size: 26rpx;
    line-height: 32rpx;
    margin-left: 24rpx;
    text-align: right;
}
.fo .em6.bw8 {
    color: #ff6722;
}
.fo .dl {
    line-height: 34rpx;
}
.fo .a6l,
.fo .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    padding-top: 12rpx;
}
.fo .a6l,
.fo .gh_ {
    line-height: 1;
}
.fo .gh_ {
    color: #9c9c9c;
    font-size: 26rpx;
    padding-top: 20rpx;
}
.kk {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.kk .j0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8289.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 184rpx;
    width: 686rpx;
}
.kk .j0,
.kk .j0 .akf {
    align-items: center;
    display: flex;
}
.kk .j0 .akf {
    flex: none;
    flex-direction: column;
    height: 100%;
    justify-content: center;
    width: 246rpx;
}
.kk .j0 .akf .g5 {
    color: #6a4f3d;
    font-family: ktt-number;
    font-size: 64rpx;
    line-height: 1;
}
.kk .j0 .akf .g5 .eo {
    font-size: 36rpx;
    padding-right: 4rpx;
}
.kk .j0 .akf .dl {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    padding-top: 8rpx;
}
.kk .j0 .akm {
    flex: auto;
    padding: 36rpx 40rpx 32rpx;
}
.kk .j0 .akm .a8c {
    color: #6a4f3d;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 30rpx;
    padding-bottom: 18rpx;
}
.kk .j0 .akm .ko,
.kk .j0 .akm .kp {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 24rpx;
    line-height: 34rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.ak4 {
    background-color: #fff;
    padding: 0 32rpx 32rpx;
    text-align: right;
}
.ak4 .btn {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 6rpx;
    line-height: 1;
    padding: 16rpx;
}
.gkt {
    background-color: #fff;
    line-height: 1;
    margin-top: 24rpx;
}
.gkt .gjo {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
    position: relative;
}
.gkt .gjo .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.gkt .e9e {
    padding: 0 32rpx 32rpx;
}
.gkt .e9e .tr {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 32rpx;
}
.gkt .e9e .tr .cln {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 48rpx;
    line-height: 1.5;
    margin: -12rpx 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gkt .e9e .tr .gku {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 16rpx 0 10rpx;
}
.gkt .e9e .tr .ep {
    color: #ff6722;
    font-family: ktt-number;
}
.gkt .e9e .tr .ep .eo {
    font-weight: 28rpx;
}
.gkt .e9e .tr .ep .g5 {
    font-size: 40rpx;
    font-weight: 700;
}
.gkt .e9e .tr .ad3 {
    color: #9c9c9c;
    font-size: 26rpx;
}
.gkt .e9e .tr .clo {
    align-items: center;
    display: flex;
}
.gkt .e9e .tr .a0i {
    border-radius: 8rpx;
    height: 200rpx;
    overflow: hidden;
    position: relative;
    width: 200rpx;
}
.gkt .e9e .tr .a0i:not(:first-child) {
    margin-left: 12rpx;
}
.gkt .e9e .tr .a0i .aco {
    display: block;
    height: 100%;
    width: 100%;
}
.gkv {
    background-color: #fff;
    line-height: 1;
    margin-top: 24rpx;
    overflow: hidden;
}
.gkv .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    padding: 28rpx 32rpx;
}
.gkv .gkw {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gkv .gkw .eqj {
    color: #58595b;
    font-size: 30rpx;
    position: relative;
}
.gkv .gkw .eqj:not(:first-child)::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 1px;
    left: 80rpx;
    position: absolute;
    top: 0;
    width: 666rpx;
}
.gkv .gkw .eqj .item {
    align-items: center;
    display: flex;
    height: 96rpx;
}
.gkv .gkw .eqj .gkx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4f2d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 32rpx;
    margin-right: 12rpx;
    width: 36rpx;
}
.gkv .gkw .eqj .gky {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-bottom: 24rpx;
    margin-left: 80rpx;
    padding: 24rpx;
    width: 626rpx;
}
.gkv .gkw .eqj .gky .gkz {
    padding-top: 16rpx;
}
.gk0 {
    margin-top: 24rpx;
    overflow: hidden;
}
.gk0,
.gk0 .gk1 {
    background-color: #fff;
}
.gk0 .gk1 {
    padding: 28rpx 32rpx;
}
.gk0 .gk1 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.gk0 .gk1 .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    padding-top: 16rpx;
}
.gk0 .gk2 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-wrap: wrap;
    padding: 32rpx 32rpx 0;
}
.gk0 .gk2 .gk3 {
    text-align: center;
    width: 25%;
}
.gk0 .gk2 .gk3 .g5 {
    color: #151516;
    font-family: ktt-number;
    font-size: 40rpx;
    line-height: 1;
}
.gk0 .gk2 .gk3 .g5 .eo {
    font-size: 32rpx;
}
.gk0 .gk2 .gk3 .dl {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    padding-top: 16rpx;
}
.gk0 .gk4 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    flex-wrap: wrap;
    margin: 32rpx;
    padding: 8rpx 0;
}
.gk0 .gk4 .beq {
    padding: 20rpx 0;
    text-align: center;
    width: 33.3333%;
}
.gk0 .gk4 .beq .g5 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 30rpx;
}
.gk0 .gk4 .beq .dl {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    line-height: 32rpx;
    padding-top: 16rpx;
}
.gk0 .gk4 .beq .cvy {
    margin-left: 2rpx;
    position: relative;
}
.gk0 .gk4 .beq .cvy::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.gk0 .gk4 .beq .cvy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5498.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.gk0 .gk4 .gk5 {
    display: flex;
    flex-wrap: wrap;
    margin-top: 24rpx;
    padding-top: 24rpx;
    position: relative;
    width: 100%;
}
.gk0 .gk4 .gk5::before {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 1px;
    left: 24rpx;
    position: absolute;
    right: 24rpx;
    top: 0;
}
.gk6 {
    margin-top: 24rpx;
}
.gk6 .t {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
}
.gk6 .t .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    padding-top: 16rpx;
}
.gk6 .t .lj {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.gk6 .t .aab {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    line-height: 26rpx;
    padding: 10rpx;
}
.gk6 .een {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 18rpx 32rpx;
}
.gk6 .een,
.gk6 .een .cp5 {
    align-items: center;
    display: flex;
}
.gk6 .een .cp5 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    padding: 0 16rpx;
}
.gk6 .een .cp5:not(:first-child) {
    margin-left: 16rpx;
}
.gk6 .een .cp5.lz {
    background: rgba(7, 193, 96, 0.12);
    color: #07c160;
    line-height: 28rpx;
}
.gk6 .ack {
    align-items: center;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    overflow: hidden;
    padding: 24rpx 32rpx;
    position: relative;
}
.gk6 .ack:not(:last-child)::after {
    background: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    display: block;
    height: 1px;
    left: 32rpx;
    position: absolute;
    width: 100%;
}
.gk6 .ack .d5p {
    align-items: center;
    display: flex;
}
.gk6 .ack .h {
    border-radius: 4rpx;
    border-radius: 8rpx;
    height: 48rpx;
    overflow: hidden;
    position: relative;
    width: 48rpx;
}
.gk6 .ack .h::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.gk6 .ack .h image {
    display: block;
    height: 100%;
    width: 100%;
}
.gk6 .ack .j {
    color: #151516;
    font-size: 30rpx;
    max-width: 500rpx;
    overflow: hidden;
    padding-left: 16rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gk6 .ack .by2 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.cy5 {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx 32rpx;
    position: fixed;
    right: 0;
    z-index: 1;
}
.cy5 .b4o {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 90rpx;
    justify-content: center;
}
.tt {
    background-color: #fff;
    min-height: 400rpx;
    position: relative;
}
</style>
