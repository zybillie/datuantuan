<template>
    <view>
        <r style="display: contents">
            <el usePlace title="运营计划详情"></el>
            <v class="bk6">
                <v class="emp">
                    <v class="bal">{{ planName }}</v>
                    <v class="by2">
                        <text v-if="planStatus === OPERAION_PLAN_STATUS.INIT">待发送</text>
                        <text v-else-if="planStatus === OPERAION_PLAN_STATUS.SENDING">发送中</text>
                        <text v-else-if="planStatus === OPERAION_PLAN_STATUS.SUCCESS">发送成功</text>
                    </v>
                </v>
                <v class="ezh">{{ planUserPkgName }}({{ planUserPkgDesc }}，共{{ planUserPkgCount }}人)</v>
                <v class="ezi">创建时间：{{ createdAt }}</v>
            </v>
            <v class="adf">
                <v class="ezj">专属佣金</v>
                <v>{{ commissionRate ? commissionRate + '%' : '未设置' }}</v>
            </v>
            <v @tap.native="goToLhb" class="adf">
                <v class="ezj">帮卖龙虎榜</v>
                <v>{{ lhId ? '已设置' : '未设置' }}</v>
                <a src="wx/1246" vClass="b0t" :webp="false" v-if="lhId"></a>
            </v>
            <v class="ezk">
                <v class="ezl">召回方式</v>
                <v class="ezm">
                    <v class="ezn"></v>
                    <v class="ezo" v-if="promotionActivityNo && isTopic">
                        <v class="ezp">专题团召回</v>
                    </v>
                    <v class="ezo" v-else-if="promotionActivityNo && !isTopic">
                        <v class="ezp">单个团召回</v>
                    </v>
                    <v class="ezo" v-else>
                        <v class="ezp">文字召回</v>
                    </v>
                </v>
            </v>
            <v class="ezk">
                <v class="ezl">召回渠道</v>
                <v class="ezm" v-if="informChat">
                    <v class="ezn"></v>
                    <v class="ezo">
                        <v class="ezp">消息通知</v>
                    </v>
                </v>
                <v class="h9" v-if="informChat && informNotice"></v>
                <v class="ezm" v-if="informNotice">
                    <v class="ezn"></v>
                    <v class="cl_">站内信通知</v>
                </v>
            </v>
            <v class="ezs">
                <v class="b91">
                    <v class="ezd">
                        运营效果
                        <a @tap.native="handleShowIntr" src="wx/93f7" vClass="cni" :webp="false"></a>
                    </v>
                    <v class="ezr">数据更新于{{ curTime }}</v>
                </v>
                <v class="cnv">
                    <v class="cnx">
                        <v class="ezt">{{ sentCount }}</v>
                        <v class="ezu">触达人数</v>
                    </v>
                    <v class="cnx">
                        <v class="ezt">{{ clickCount }}</v>
                        <v class="ezu">浏览人数</v>
                    </v>
                    <v class="cnx">
                        <v class="ezt">{{ openGroupCnt }}</v>
                        <v class="ezu">开团人数</v>
                    </v>
                    <v class="cnx">
                        <v class="ezt">
                            <text>¥</text>
                            {{ helpSellOrderAmt }}
                        </v>
                        <v class="ezu">帮卖金额</v>
                    </v>
                </v>
            </v>
            <v class="vc" v-if="listData.length || hasMore">
                <v class="b91">
                    <v class="ezd">团长列表</v>
                    <v class="ezr">数据更新于{{ curTime }}</v>
                </v>
                <s @loadMore="loadMoreList" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200">
                    <v class="group-item" v-for="(item, index) in listData" :key="index">
                        <j externalClass="h" :src="item.avatar"></j>

                        <v class="f6">
                            <v class="ahj">
                                <v class="j2">{{ ownSellRecord.nickname }}</v>
                                <v class="abm" v-if="item.isSubscribed">订</v>
                            </v>
                            <v class="dl1">
                                <v class="left">召回前：</v>
                                <v class="right">
                                    <v class="g5">
                                        <text>帮卖金额 ¥{{ item.beOrderAmt }}</text>
                                        <text>帮卖退款金额 ¥{{ item.beRefundAmt }}</text>
                                    </v>
                                    <v class="g5">佣金 ¥{{ item.beCommissionIn }}</v>
                                </v>
                            </v>
                            <v class="dl1">
                                <v class="left">召回后：</v>
                                <v class="right">
                                    <v class="g5">
                                        <text>帮卖金额 ¥{{ item.afOrderAmt }}</text>
                                        <text>帮卖退款金额 ¥{{ item.afRefundAmt }}</text>
                                    </v>
                                    <v class="g5">佣金 ¥{{ item.afCommissionIn }}</v>
                                </v>
                            </v>
                        </v>

                        <a @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })" :data-user-no="item.userNo" src="wx/f93a" vClass="a13" :webp="false"></a>
                    </v>
                </s>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../c');
function r(a) {
    var { beRefundAmt: r, afOrderAmt: i, afRefundAmt: o, afCommissionIn: n, beOrderAmt: s, beCommissionIn: l, helpSellInfo: p } = a;
    return e(
        e({}, p),
        {},
        {
            beRefundAmt: t.N.price(r, 100),
            afOrderAmt: t.N.price(i, 100),
            afRefundAmt: t.N.price(o, 100),
            afCommissionIn: t.N.price(n, 100),
            beOrderAmt: t.N.price(s, 100),
            beCommissionIn: t.N.price(l, 100)
        }
    );
}
class i extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gateway/crm/query/help/sell/effect',
                    $c: true,
                    $s: true
                },
                t
            ),
            pageNumberKey: 'page_no',
            key: 'userNo',
            name: 'EffectListModel'
        });
    }
    formatData(e) {
        var { recallEffects: t = [] } = e.result;
        return t.map(r);
    }
}
(0, t.f_)({
    pageProperties: a.bw,
    behaviors: [],
    initProperties: {
        effctModel: null,
        operationPlanId: ''
    },
    data: {
        OPERAION_PLAN_STATUS: a.bx,
        planName: '',
        planStatus: null,
        planUserPkgName: '',
        planUserPkgDesc: '',
        planUserPkgCount: 0,
        createdAt: '',
        lhId: '',
        promotionActivityNo: '',
        isTopic: false,
        sentCount: 0,
        clickCount: 0,
        helpSellOrderAmt: '',
        openGroupCnt: 0,
        informChat: false,
        informNotice: false,
        curTime: '',
        commissionRate: 0,
        listData: [],
        hasMore: false,
        isLoading: true
    },
    methods: {
        onLoad() {
            var { operation_plan_id: e } = this.$query;
            this.operationPlanId = e;
            this.queryOperationPlanDetail();
            this.loadMoreList();
        },
        J8() {
            this.effctModel ||
                (this.effctModel = new i({
                    data: {
                        plan_id: this.operationPlanId
                    }
                }));
            return this.effctModel;
        },
        loadMoreList() {
            this.s({
                isLoading: true
            });
            this.J8()
                .getNextPage()
                .then((e) => {
                    var { abort: t, list: a = [], originList: r = [], pageNumber: i } = e;
                    t ||
                        this.s({
                            hasMore: r.length > 0,
                            listData: 1 === i ? a : this.listData.concat(a),
                            isLoading: false
                        });
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        queryOperationPlanDetail: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/crm/query/operation/plan/detail',
                        $c: true,
                        $s: true,
                        data: {
                            planId: that.operationPlanId
                        }
                    })
                    .catch(t.e),
                function (r) {
                    if (r && r.result) {
                        var { operationPlanDetail: i, serverTime: o } = r.result;
                        var {
                            activityNoType: n,
                            createdAt: s,
                            informType: l,
                            lhId: p,
                            planName: c,
                            planUserPkgCount: m,
                            planUserPkgDesc: d,
                            planUserPkgName: u,
                            promotionActivityNo: h,
                            status: f,
                            sentCount: N = 0,
                            clickCount: g = 0,
                            helpSellOrderAmt: C,
                            openGroupCnt: P = 0,
                            commissionRate: A
                        } = i || {};
                        that.s({
                            planName: c,
                            planStatus: f,
                            planUserPkgName: u,
                            planUserPkgDesc: d,
                            planUserPkgCount: m,
                            createdAt: t.N.formatTime(s, 'YYYY/MM/dd hh:mm:ss'),
                            lhId: p,
                            promotionActivityNo: h,
                            isTopic: n === a.p.TOPIC,
                            sentCount: N,
                            clickCount: g,
                            helpSellOrderAmt: t.N.price(C, 100),
                            openGroupCnt: P,
                            informChat: (l || []).includes(a.r.CHAT),
                            informNotice: (l || []).includes(a.r.NOTICE),
                            curTime: t.N.formatTime(o, 'YYYY/MM/dd hh:mm'),
                            commissionRate: A ? parseFloat((A / 1000).toFixed(1)) : 0
                        });
                    }
                }
            );
        }),
        goToChat(e) {
            var { userNo: a } = (0, t.g)(e);
            (0, t.Y)({
                toUserNo: a
            });
        },
        goToLhb() {
            var { lhId: e } = this;
            if (e) {
                (0, t.O)({
                    url: t.L.helpSellRewardDetail,
                    params: {
                        award_act_id: e
                    }
                });
            }
        },
        handleShowIntr() {
            this.$showModal({
                content: '运营效果仅统计召回渠道内产生的浏览、开团等数据',
                confirmText: '知道了',
                showCancel: false
            });
        }
    }
});
</script>
<style>
.bk6 {
    background: #fff;
    padding: 32rpx;
}
.bk6 .emp {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.bk6 .emp .bal {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 560rpx;
}
.bk6 .emp .by2 {
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
}
.bk6 .ezh,
.bk6 .ezi {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 32rpx;
    margin-top: 16rpx;
}
.adf {
    align-items: center;
    background: #fff;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    margin-top: 24rpx;
    padding: 0 32rpx;
}
.adf .ezj {
    color: #151516;
    flex-grow: 1;
    font-size: 32rpx;
    font-weight: 700;
}
.adf .b0t {
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.ezk {
    background: #fff;
    margin-top: 24rpx;
}
.ezk .ezl {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    padding: 0 32rpx;
}
.ezk .h9 {
    background: rgba(0, 0, 0, 0.03);
    height: 2rpx;
    margin-left: 80rpx;
    width: 670rpx;
}
.ezk .ezm {
    align-items: flex-start;
    display: flex;
    padding: 32rpx;
}
.ezk .ezm .ezn {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5abd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 12rpx;
    width: 36rpx;
}
.ezk .ezm .cl_,
.ezk .ezm .ezo .ezp {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
}
.b91 {
    background: #fff;
    padding: 28rpx 32rpx;
}
.b91 .ezd {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.b91 .ezd .cni {
    height: 34rpx;
    margin-left: 8rpx;
    width: 34rpx;
}
.b91 .ezr {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.ezs {
    background: #fff;
    margin-top: 24rpx;
}
.ezs .cnv {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.ezs .cnv .cnx {
    padding: 16rpx 0;
    text-align: center;
    width: 168rpx;
}
.ezs .cnv .cnx .ezt {
    color: #151516;
    font-family: ktt-number;
    font-size: 40rpx;
    line-height: 1;
}
.ezs .cnv .cnx .ezt text {
    font-size: 28rpx;
}
.ezs .cnv .cnx .ezu {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.vc {
    background: #fff;
    margin-top: 24rpx;
}
.vc .group-item {
    align-items: flex-start;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
    position: relative;
}
.vc .group-item .h {
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.vc .group-item .f6 {
    margin-left: 24rpx;
}
.vc .group-item .ahj {
    align-items: center;
    display: flex;
}
.vc .group-item .ahj .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    max-width: 430rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.vc .group-item .ahj .abm {
    background: rgba(7, 193, 96, 0.16);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 20rpx;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 8rpx;
    padding: 0 4rpx;
}
.vc .group-item .dl1 {
    align-items: flex-start;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 20rpx;
}
.vc .group-item .dl1 .g5,
.vc .group-item .dl1:first-child {
    margin-top: 12rpx;
}
.vc .group-item .dl1 .g5:first-child {
    margin-top: 0;
}
.vc .group-item .dl1 .g5 text {
    margin-right: 24rpx;
}
.vc .group-item .a13 {
    height: 48rpx;
    position: absolute;
    right: 32rpx;
    top: 28rpx;
    width: 48rpx;
}
</style>
