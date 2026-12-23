<template>
    <view>
        <r style="display: contents">
            <el usePlace title="红包中心"></el>
            <v :class="'dbu ' + (hasReceivedBudget ? '' : 'dbv')">
                <v :class="'dbw ' + (remainBudgetAmount > 0 ? '' : 'db3')" v-if="hasReceivedBudget">
                    <v class="ctz">
                        <v class="ctx">
                            <v class="b5">红包余额(元)</v>
                            <v class="kn">成本由官方承担</v>
                            <v @tap.native="Ey" class="db0"></v>
                        </v>
                        <v @tap.native="navToDetail" class="ctx">
                            <v class="b5">详情</v>
                            <v class="ev"></v>
                        </v>
                    </v>
                    <v class="dt">
                        <v class="ka">{{ remainBudgetAmountYuan }}</v>
                        <v @tap.native="EU" :class="'db1 ' + (remainBudgetAmount > 0 ? '' : 'db2')" v-if="showPointEntry">
                            <e useNew log="9436343">获得更多余额</e>
                            <v class="b6_"></v>
                        </v>
                    </v>
                    <v @tap.native="handleToDetail" class="dbx" v-if="expiringBudgetAmount">
                        <v class="dby">
                            <text>¥</text>
                            {{ expiringBudgetAmountYuan }}
                        </v>
                        <text>即将到期</text>
                        <v class="dbz"></v>
                    </v>
                </v>
                <v class="gm db4">
                    <v class="a8x">
                        <v class="t">发送红包</v>
                        <v @tap.native="xS" class="db6">
                            <v>了解玩法</v>
                            <v class="im"></v>
                        </v>
                    </v>
                    <v class="bzt discount-item">
                        <a src="/static/packageCenter/pages/redPacket/wx/8466.png"></a>
                        <v class="db7">
                            <v class="db8">
                                团购优惠券
                                <v class="db9" v-if="$gray.dcRedPacket"></v>
                            </v>
                            <v class="vx">给微信客户快速发券</v>
                        </v>
                        <v @tap.native="EQ" :class="'db_ ' + ($gray.dcRedPacket ? 'db-' : '')">立即设置</v>
                    </v>
                    <v class="bzt">
                        <a src="/static/packageCenter/pages/redPacket/wx/5f49.png"></a>
                        <v class="db7">
                            <v class="db8">团员专属红包</v>
                            <v class="vx">选择团员发送特定金额红包</v>
                        </v>
                        <v @tap.native="EE" class="db_">选择团员</v>
                    </v>
                    <v class="bzt">
                        <a src="/static/packageCenter/pages/redPacket/wx/e2c7.png"></a>
                        <v class="db7">
                            <v class="db8">订阅红包</v>
                            <v class="vx">新团员首次订阅团长可获得红包</v>
                        </v>
                        <v @tap.native="EF" class="db_">立即设置</v>
                    </v>
                    <v class="bzt">
                        <a src="/static/packageCenter/pages/redPacket/wx/204c.png"></a>
                        <v class="db7">
                            <v class="db8">团购惊喜红包</v>
                            <v class="vx">开团时在团购设置中设置优惠</v>
                        </v>
                        <v @tap.native="goToCreate" class="db_">开团设置</v>
                    </v>
                    <v class="bzt">
                        <a src="/static/packageCenter/pages/redPacket/wx/194d.png"></a>
                        <v class="db7">
                            <v class="db8">新人首单优惠</v>
                            <v class="vx">新团员进店可领，促进新人下单</v>
                        </v>
                        <v @tap.native="EM" class="db_">立即创建</v>
                    </v>
                </v>
                <v class="gm" v-if="totalStatInfo.sendAmount >= 0">
                    <v class="a8x">
                        <v class="t">数据统计</v>
                        <v @tap.native="Ex" class="db6">
                            <v>更多数据</v>
                            <v class="im"></v>
                        </v>
                    </v>
                    <v class="dca">
                        <v class="dcb">
                            <v class="dh">
                                <text>¥</text>
                                {{ totalStatInfo.mallCouponUsedAmountYuan }}
                            </v>
                            <v class="dcc">团长成本</v>
                        </v>
                        <v class="dcb">
                            <v class="dh">
                                <text>¥</text>
                                {{ totalStatInfo.platformCouponUsedAmountYuan }}
                            </v>
                            <v class="dcc">官方成本</v>
                        </v>
                    </v>
                </v>
                <v class="gm" v-if="lastMonthSalesAmount || salesSubsidyVolist.length || hasGrowBenefitEntry || pullNewSubsidyAmountDesc">
                    <v class="a8x db5">
                        <v class="t">获取红包</v>
                    </v>
                    <v class="dcd" v-if="lastMonthSalesAmount || salesSubsidyVolist.length">
                        <block v-if="salesSubsidyVolist.length">
                            <v class="dce">
                                <a src="/static/packageCenter/pages/redPacket/wx/4add.png"></a>
                                活动将于2022/11/30 23:59结束
                            </v>
                            <v class="dcf">
                                <v class="dcg">
                                    <v class="subsidy-left">
                                        <v class="db5">本月多卖多补贴</v>
                                        <v class="dch">
                                            <v>流水{{ salesAmountYuan }}元</v>
                                            <v class="h9"></v>
                                            <v>{{ curExpiredTime }}后进度重置</v>
                                        </v>
                                    </v>
                                    <v @tap.native="EA" class="by1" v-if="canReceivePacket">领取奖励</v>
                                    <v class="by1 bk0" v-else>{{ allPacketReceived ? '已领取' : '领取奖励' }}</v>
                                </v>
                                <v class="dci">
                                    <v class="dcj" :style="'width: ' + itemWidth + 'rpx;'" v-for="(item, index) in salesSubsidyVolist" :key="index">
                                        <v class="dck" v-if="SALES_RECEIVE_STATUS.HAS === item.receiveStatus">
                                            <text>已领</text>
                                            {{ item.subsidyAmountYuan }}元
                                        </v>

                                        <v class="dck dcl" v-else>
                                            <text v-if="SALES_RECEIVE_STATUS.CAN === item.receiveStatus">可领</text>
                                            {{ item.subsidyAmountYuan }}元
                                        </v>

                                        <v :class="'dcm ' + (item.salesAmount <= currSalesAmount ? 'dcn' : '')"></v>

                                        <v class="dco"></v>

                                        <v class="g5">{{ item.salesAmountDesc }}</v>
                                    </v>
                                    <v class="dcp" :style="'width: ' + PROGRESS_WIDTH + 'rpx'" v-if="salesSubsidyVolist.length">
                                        <v class="fq" :style="'width: ' + curProgressWidth + 'rpx'"></v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <v class="b37" v-else>
                            <text>本月多卖多补贴</text>
                            活动已结束
                        </v>
                        <v class="dcq" v-if="lastMonthSalesAmount">
                            <v class="dcr">上月奖励未领取</v>
                            <v class="h9"></v>
                            <v class="dcs">{{ lastExpireTime }}后过期</v>
                            <v @tap.native="EB" class="by1">立即领取</v>
                        </v>
                    </v>
                    <v class="dct" v-if="hasGrowBenefitEntry || pullNewSubsidyAmountDesc">
                        <block v-if="hasGrowBenefitEntry && pullNewSubsidyAmountDesc">
                            <e useNew :log="trackingData.inviteImpr">
                                <v :class="'a30 ' + (pullNewCardTwinkle ? 'dc9' : '')" id="pullNewCard">
                                    <v class="dcu">邀请新团长立得¥{{ pullNewSubsidyAmountDesc }}</v>
                                    <v class="bkj">新团长开团有订单可领</v>
                                    <v class="cxm">
                                        <v @tap.native="ED" class="by1">去邀请</v>
                                        <v @tap.native="EK" class="c85" v-if="inviteNum">
                                            <v>邀新记录</v>
                                            <a src="/static/packageCenter/pages/redPacket/wx/17f3.png"></a>
                                        </v>
                                    </v>
                                </v>
                            </e>
                            <v class="a30">
                                <v class="dcu">团长成长福利</v>
                                <v class="bkj">开团邀请好友参团可领</v>
                                <v @tap.native="EG" class="by1 dcv">去领取</v>
                            </v>
                        </block>
                        <e useNew :log="trackingData.inviteImpr" v-else-if="pullNewSubsidyAmountDesc">
                            <v :class="'dcx ' + (pullNewCardTwinkle ? 'dc9' : '')" id="pullNewCard">
                                <v class="dcw">
                                    <v>
                                        <v class="dcu">邀请新团长立得¥{{ pullNewSubsidyAmountDesc }}</v>
                                        <v class="bkj">新团长开团有订单可领</v>
                                    </v>
                                    <v @tap.native="ED" class="by1">去邀请</v>
                                </v>
                                <v @tap.native="EK" class="dcy" v-if="inviteNum">
                                    <v>邀请记录</v>
                                    <v class="im"></v>
                                </v>
                            </v>
                        </e>
                        <v class="dcw" v-else-if="hasGrowBenefitEntry">
                            <v>
                                <v class="dcu">团长成长福利</v>
                                <v class="bkj">开团邀请好友参团可领</v>
                            </v>
                            <v @tap.native="EG" class="by1">去领取</v>
                        </v>
                    </v>
                </v>
                <v @tap.native="EP" class="dcz">
                    <text>优惠券说明</text>
                    <a src="/static/packageCenter/pages/redPacket/wx/7c3d.png"></a>
                </v>
                <t></t>
            </v>
            <b0 @end="EI" :imgList="guideImgList" :visible="freqShowStore[FREQUENCY_SHOW_KEY.firstInputCoupon] && guideImgList[0]"></b0>
            <c @close="Ey" :showClose="false" v-if="showExplainModal">
                <v class="dc1">
                    <v class="dc2">发给团员后，优惠金额从奖励中扣除，你无需支付成本</v>
                    <v @tap.native.stop.prevent="Ey" class="cv2">知道了</v>
                </v>
            </c>
            <c @close="EC" :showClose="false" v-if="showReceiveModal">
                <v class="dc1">
                    <v class="vw">领取成功</v>
                    <v class="bzt" v-for="(item, index) in receiveList" :key="index">
                        恭喜获得

                        <text>{{ item }}</text>

                        元红包
                    </v>
                    <v @tap.native.stop.prevent="EC" class="cv2 db_">知道了</v>
                </v>
            </c>
            <eu newVersion @close="hideSharePanel" :shareParams="shareParams" :shareTrackingInfo="shareTrackingInfo" :show="showSharePanel"></eu>
            <p slow @close="EK" :show="showPullNewModal" title="我的邀新记录">
                <scroll-view scrollY class="br1" slot="body" style="height: 960rpx; background: #fff">
                    <s @loadMore="ES" :hasMore="hasMore" :loading="isLoading" noMoreText="" v-if="pullNewSubsidyVolist.length || hasMore">
                        <v class="dc3" v-for="(item, index) in pullNewSubsidyVolist" :key="index">
                            <j externalClass="h" :src="item.avatar"></j>

                            <v class="aim">
                                <v class="dc4">{{ item.nickName }}</v>
                                <v class="dc5">{{ item.receiveStatusDesc }}</v>
                            </v>

                            <v
                                @tap.native.stop.prevent="EJ($event, { index })"
                                :class="'dc6 ' + (item.receiveStatus === RECEIVE_STATUS.hasReceive ? 'awy' : 'dc7')"
                                :data-index="index"
                                v-if="item.receiveStatus === RECEIVE_STATUS.hasReceive || item.receiveStatus === RECEIVE_STATUS.canReceive"
                            >
                                {{ item.subsidyAmountDesc }}
                            </v>

                            <button class="dc6 dc8" :data-scene="receiveBtn" openType="share" v-else>{{ item.subsidyAmountDesc }}</button>
                        </v>
                    </s>
                    <bw hintText="暂无数据" v-else-if="!isLoading"></bw>
                    <t></t>
                </scroll-view>
            </p>
            <c :canBgClose="false" :showClose="false" v-if="showPullNewReceiveSuccessDialog">
                <v class="dc_">
                    <v class="gl"></v>
                    <v class="dcr">
                        <text class="dda">{{ pullNewSubsidyAmountDesc }}元</text>
                        红包领取成功
                    </v>
                    <v class="dc-">
                        红包有效期为领取当日至
                        <text class="dda">次月的最后一天</text>
                        ，可在红包余额详情中查看
                    </v>
                    <v @tap.native="EO" class="lm">知道了</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../c');
var s = {
    title: '我发现了超好用的卖货小程序，做团购、开店都可以，还免费！',
    path: a.L.web,
    imageUrl: (0, a.u)('wx/a0b8')
};
var r = {
    title: '超好用的团购工具，现在开团做生意可获取100元红包补贴！',
    path: a.L.growthBenefit,
    imageUrl: (0, a.u)('wx/aa1b')
};
class n extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_group/platform_subsidy/v2/red_packet/query_pull_new_list',
                    $c: true
                },
                e
            ),
            pageSizeKey: 'page_size',
            listIdKey: 'page_param',
            useListId: true,
            pageSize: 20,
            key: 'pullNewUserNo',
            name: 'PullNewModel'
        });
    }
    formatData(e) {
        var { pullNewSubsidyList: t = [], pageParam: a, hasMore: i } = e.result;
        this.listId = a || '';
        this.hasMore = i;
        return t;
    }
}
var { navBarHeight: u = 0 } = (0, a.H)();
var l = {
    noStart: 0,
    noBuy: 1,
    canReceive: 2,
    hasReceive: 3
};
var o = {
    NO: 0,
    CAN: 1,
    HAS: 2
};
var c = {
    tipsEleBtn: 5397220,
    inviteRecordEle: 6022876,
    receiveCurMonthEle: 5397501,
    receiveLastMonthEle: 5397572,
    firstDiscountEle: 5958026,
    inviteImpr: 6022836,
    invitePoster: 6022878,
    inviteShare: 6022877
};
(0, a.f_)({
    pageProperties: i.cE,
    behaviors: [a.cj],
    initProperties: {
        pullNewModel: null
    },
    data: {
        navBarHeight: u,
        SALES_RECEIVE_STATUS: o,
        RECEIVE_STATUS: l,
        showExplainModal: false,
        hasReceivedBudget: false,
        remainBudgetAmount: 0,
        remainBudgetAmountYuan: '',
        expiringBudgetAmount: 0,
        expiringBudgetAmountYuan: '',
        groupRdStatInfo: {},
        subscribeRdStatInfo: {},
        exclusiveRdStatInfo: {},
        totalStatInfo: {},
        guideImgList: [],
        pullNewSubsidyAmountDesc: '',
        pullNewSubsidyVolist: [],
        hasMore: false,
        isLoading: true,
        pendingAmountYuan: '',
        receivedAmountYuan: '',
        inviteNum: 0,
        salesAmountYuan: '',
        currSalesAmount: 0,
        salesSubsidyVolist: [],
        curProgressWidth: 0,
        itemWidth: 0,
        curExpiredTime: '',
        canReceivePacket: false,
        allPacketReceived: false,
        showSharePanel: false,
        shareParams: {},
        shareTrackingInfo: {},
        showPullNewModal: false,
        freqShowStore: {
            firstInputCoupon: false
        },
        receiveBtn: 'receiveBtn',
        FREQUENCY_SHOW_KEY: {
            firstInputCoupon: 'firstInputCoupon'
        },
        hasGrowBenefitEntry: false,
        pullNewCardTwinkle: false,
        showPullNewReceiveSuccessDialog: false,
        pullNewNoticeShareInfo: r,
        hasCreateInputMethodRd: false,
        trackingData: c,
        $gray: {
            dcRedPacket: false
        },
        showPointEntry: false
    },
    methods: {
        onLoad: (0, a._)(function () {
            var that = this;
            (0, a.g2)();
            return (0, a.f)(Promise.all([that.queryRedPacket(), that.Ez(), that.queryGrowthBenefit()]).catch(a.e), function () {
                that.ET();
                if (that.pullNewSubsidyAmountDesc && that.$query.from_pull_new) {
                    that.EL();
                } else {
                    if (that.pullNewSubsidyAmountDesc && that.inviteNum && that.$query.from_pull_new_success) {
                        that.EK();
                    } else {
                        that.EH();
                    }
                }
            });
        }),
        onShow() {
            if (this.$hasShow) {
                this.queryRedPacket();
            }
        },
        navToDetail() {
            (0, a.O)({
                url: a.L.redPacketDetail
            });
        },
        Ex() {
            (0, a.O)({
                url: a.L.redPacketStatistics
            });
        },
        handleToDetail() {
            this.$click({
                page_el_sn: c.tipsEleBtn
            });
            (0, a.O)({
                url: a.L.redPacketDetail,
                params: {
                    is_valid_tab: 1
                }
            });
        },
        Ey() {
            this.s({
                showExplainModal: !this.showExplainModal
            });
        },
        queryRedPacket: (0, a._)(function () {
            var that = this;
            return (0, a.f)(that.$baseRequest(i.cF).catch(a.e), function (t) {
                return (0, a.D)(function () {
                    if (t && t.result) {
                        var s = (0, i.cK)(t.result) || {};
                        return (0, a.a8)(that.$setDataAsync(s));
                    }
                });
            });
        }),
        Ez: (0, a._)(function () {
            var that = this;
            return (0, a.f)(that.$baseRequest(i.cG).catch(a.e), function (i) {
                if (i && i.result) {
                    var s;
                    var { pullNewObtainInfo: r = {}, salesObtainInfo: n = {}, serverTime: u } = i.result || {};
                    var { pullNewSubsidyAmountDesc: l = '', pendingSubsidyAmountDesc: c, receiveSubsidyAmountDesc: h, inviteNum: d } = r || {};
                    var { salesSubsidyVolist: p, currSalesAmountExpireTime: m, lastMonthSalesObtainInfo: v } = n || {};
                    var f = (n || {}).currSalesAmount;
                    var S = f > 0 ? f : 0;
                    var _ = 622 / ((p || []).length || 1);
                    var g = (p || []).findIndex((e) => e.salesAmount > S);
                    if (-1 === g) {
                        s = 622;
                    } else {
                        var w = g > 0 ? p[g - 1].salesAmount : 0;
                        var E = S - w;
                        var y = p[g].salesAmount - w;
                        s = 0 === g ? ((E / y) * _) / 2 : g * _ - _ / 2 + (E / y) * _;
                    }
                    var { expireTime: N, lastMonthSalesAmount: b } = v || {};
                    var k = {};
                    if (N) {
                        k.lastExpireTime = that.formatTime(u, N);
                        k.lastMonthSalesAmount = b;
                    }
                    var A = that.formatTime(u, m);
                    var P = false;
                    var R = true;
                    var M = (p || []).map((e) => {
                        var { receiveStatus: i } = e;
                        if (i === o.CAN) {
                            P = true;
                        }
                        if (i !== o.HAS) {
                            R = false;
                        }
                        return t(
                            t({}, e),
                            {},
                            {
                                subsidyAmountYuan: a.N.price(e.subsidyAmount, 100)
                            }
                        );
                    });
                    return (0, a.a8)(
                        that.$setDataAsync(
                            t(
                                {
                                    pullNewSubsidyAmountDesc: l,
                                    pendingAmountYuan: c,
                                    receivedAmountYuan: h,
                                    inviteNum: d,
                                    salesAmountYuan: a.N.price(S, 100),
                                    currSalesAmount: S,
                                    salesSubsidyVolist: M,
                                    curProgressWidth: s,
                                    itemWidth: _,
                                    curExpiredTime: A,
                                    canReceivePacket: P,
                                    allPacketReceived: R
                                },
                                k
                            )
                        )
                    );
                }
            });
        }),
        formatTime(e, t) {
            if (void 0 === e) {
                e = 0;
            }
            if (void 0 === t) {
                t = 0;
            }
            var a = (t - e) / 1000;
            var i = Math.floor(a / 60) % 60;
            var s = Math.floor(a / 3600) % 24;
            var r = Math.floor(a / 86400);
            return r > 0 ? r + '天' : s > 0 ? s + '小时' + i + '分钟' : i > 0 ? i + '分钟' : '0天';
        },
        EA: (0, a._)(function () {
            var that = this;
            that.$click({
                page_el_sn: c.receiveCurMonthEle
            });
            var { salesSubsidyVolist: s } = that;
            var r = s.filter((e) => e.receiveStatus === o.CAN).map((e) => e.subsidyKey);
            return (0, a.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, i.cH),
                            {},
                            {
                                data: {
                                    subsidy_key_list: r
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (t) {
                    var a = true;
                    var i = s.map((e) => {
                        var { receiveStatus: t } = e;
                        if (t === o.CAN) {
                            e.receiveStatus = o.HAS;
                        }
                        if (t === o.NO) {
                            a = false;
                        }
                        return e;
                    });
                    if (t && t.result) {
                        that.s({
                            canReceivePacket: false,
                            salesSubsidyVolist: i,
                            allPacketReceived: a
                        });
                        that.$showToast({
                            title: '领取成功',
                            icon: 'none'
                        });
                    }
                }
            );
        }),
        EB: (0, a._)(function () {
            var that = this;
            that.$click({
                page_el_sn: c.receiveLastMonthEle
            });
            return (0, a.f)(that.$baseRequest(i.cI).catch(a.e), function (t) {
                if (t && t.result) {
                    var { receivedSubsidyAmount: i } = t.result;
                    var s = (i || []).map((e) => a.N.price(e, 100));
                    that.s({
                        receiveList: s,
                        showReceiveModal: !!s.length,
                        lastMonthSalesAmount: 0
                    });
                }
            });
        }),
        EC() {
            this.s({
                showReceiveModal: false
            });
        },
        ED() {
            (0, a.y)({
                page_el_sn: i.az.inviteNewGroupBtnEle
            });
            var e = this.$getCurrentProxyUserNo() || (0, a.ae)();
            this.s({
                showSharePanel: true,
                shareParams: {
                    shareScene: 24,
                    params: {
                        src: 'wdrpplbr.html',
                        ktt_alias: 'ktt_pull_new_guide',
                        share_user_no: e,
                        share_scene: 24
                    }
                },
                shareTrackingInfo: {
                    share: c.inviteShare,
                    poster: c.invitePoster
                }
            });
            this.$prepareShare(
                {
                    card: r
                },
                this.receiveBtn
            );
        },
        hideSharePanel() {
            this.s({
                showSharePanel: false
            });
        },
        onShareAppMessage(e) {
            var { scene: t = '' } = (0, a.g)(e);
            var { shareParams: i = {} } = this;
            return this.$share({
                scene: t,
                defaultShareInfo: {
                    imageUrl: s.imageUrl,
                    title: s.title,
                    path: a.L.web,
                    params: i.params
                }
            });
        },
        EE() {
            this.$click({
                page_el_sn: i.az.exclusiveSendPacketEle
            });
            (0, a.O)({
                url: a.L.exclusiveRedPacket
            });
        },
        goToCreate() {
            this.$click({
                page_el_sn: i.az.clickToCreateActEle
            });
            (0, a.O)({
                url: a.L.createChain
            });
        },
        EF() {
            this.$click({
                page_el_sn: i.az.clickSetSubscribeEle
            });
            (0, a.O)({
                url: a.L.subscribeRedPacket,
                params: {
                    red_account_type: 2
                }
            });
        },
        EG() {
            this.$click({
                page_el_sn: i.az.gotoGrowthBenefit
            });
            (0, a.O)({
                url: a.L.growthBenefit
            });
        },
        queryGrowthBenefit: (0, a._)(function () {
            var that = this;
            return (0, a.G)(
                (0, a.o)(function () {
                    return (0, a.f)(Promise.all([(0, a.h3)()]), function (t) {
                        var [i] = t;
                        var { hasDetailEntry: s } = i || {};
                        return (0, a.a8)(
                            that.$setDataAsync({
                                hasGrowBenefitEntry: s
                            })
                        );
                    });
                }, a.q)
            );
        }),
        EH: (0, a._)(function () {
            var that = this;
            return (0, a.f)(that.checkFrequencyShow('firstInputCoupon'), function () {
                return (0, a.D)(function () {
                    if (that.freqShowStore.firstInputCoupon) {
                        return (0, a.f)(
                            (0, a.eW)({
                                $this: that,
                                selector: '.discount-item',
                                field: 'top'
                            }),
                            function (t) {
                                that.s({
                                    guideImgList: [
                                        {
                                            url: (0, a.u)('wx/ae79'),
                                            marginTop: (0, a.ab)(t),
                                            height: 342
                                        }
                                    ]
                                });
                            }
                        );
                    }
                });
            });
        }),
        EI() {
            this.hideFrequencyShow('firstInputCoupon');
        },
        EJ: (0, a._)(function (s) {
            var that = this;
            var { index: n } = (0, a.g)(s);
            var u = that.pullNewSubsidyVolist[n] || {};
            var { receiveStatus: o, pullNewUserNo: c } = u;
            if (o === l.canReceive) {
                return (0, a.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, i.cJ),
                                {},
                                {
                                    data: {
                                        pull_new_user_no: c
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (t) {
                        if (t && t.result) {
                            that.s(e(e({}, 'pullNewSubsidyVolist[' + n + '].receiveStatus', l.hasReceive), 'pullNewSubsidyVolist[' + n + '].subsidyAmountDesc', '已领取'));
                            that.EN();
                        }
                    }
                );
            }
        }),
        EK() {
            var { showPullNewModal: e, pullNewSubsidyVolist: t } = this;
            e ||
                (this.$click({
                    page_el_sn: c.inviteRecordEle
                }),
                t.length || (this.ER().reset(), this.ES()));
            this.s({
                showPullNewModal: !e
            });
        },
        xS() {
            (0, a.T)({
                pageName: 'ktt_red_packet_promote'
            });
        },
        EL: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                (0, a.gi)(that, '#pullNewCard', {
                    skipNavBar: true,
                    duration: 1000
                }),
                function () {
                    that.s({
                        pullNewCardTwinkle: true
                    });
                }
            );
        }),
        EM() {
            this.$click({
                page_el_sn: c.firstDiscountEle
            });
            (0, a.O)({
                url: a.L.newFirstDiscount
            });
        },
        EN() {
            this.s({
                showPullNewReceiveSuccessDialog: true
            });
        },
        EO() {
            this.s({
                showPullNewReceiveSuccessDialog: false
            });
        },
        EP() {
            (0, a.T)({
                pageName: 'ktt_coupon_description'
            });
        },
        EQ() {
            var { hasCreateInputMethodRd: e } = this;
            e
                ? (0, a.O)({
                      url: a.L.inputCoupon
                  })
                : (0, a.T)({
                      pageName: 'ktt_input_coupon_guide',
                      params: {
                          from_red_packet: 1
                      }
                  });
        },
        ER() {
            this.pullNewModel || (this.pullNewModel = new n());
            return this.pullNewModel;
        },
        ES() {
            this.s({
                isLoading: true
            });
            this.ER()
                .getNextPage()
                .then((e) => {
                    var { abort: t, list: a, hasMore: i, pageNumber: s } = e;
                    t ||
                        this.s({
                            pullNewSubsidyVolist: 1 === s ? a : this.pullNewSubsidyVolist.concat(a),
                            hasMore: i,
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
        ET() {
            this.$baseRequest({
                url: '/api/ktt_gameplay/points_exchange/query_permission',
                $c: true,
                $e: true
            })
                .then((e) => {
                    var {
                        result: { permission: t }
                    } = e;
                    this.s({
                        showPointEntry: 1 === t
                    });
                })
                .catch(a.e);
        },
        EU() {
            this.$click({
                page_el_sn: 9436343
            });
            (0, a.O)({
                url: a.L.getRedpacketFromTask,
                params: {
                    is_from_redpacket: 1
                }
            });
        }
    }
});
</script>
<style>
button,
button::after {
    background-color: initial;
    border: none;
    margin: 0;
    padding: 0;
}
.dbu {
    padding-top: 24rpx;
}
.dbu.dbv {
    padding-top: 0;
}
.dbu .dbw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8bb9.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    flex-direction: column;
    height: 248rpx;
    justify-content: space-between;
    margin: 0 auto;
    padding: 36rpx 32rpx 40rpx;
    position: relative;
    width: 686rpx;
}
.dbu .dbw .dbx {
    align-items: center;
    background: #fff58c;
    border-radius: 24rpx 0 0 24rpx;
    color: #ee390b;
    display: inline-flex;
    font-size: 26rpx;
    height: 44rpx;
    line-height: 1;
    padding: 0 12rpx;
    position: absolute;
    right: 0;
    top: 146rpx;
}
.dbu .dbw .dbx .dby {
    font-family: ktt-number;
}
.dbu .dbw .dbx .dbz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ba33.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    margin-left: 4rpx;
    width: 12rpx;
}
.dbu .dbw .ctz {
    justify-content: space-between;
}
.dbu .dbw .ctz,
.dbu .dbw .ctz .ctx {
    align-items: center;
    display: flex;
}
.dbu .dbw .ctz .ctx .b5 {
    color: #fffcf9;
    font-size: 28rpx;
    line-height: 1;
}
.dbu .dbw .ctz .ctx .kn {
    color: #fff;
    font-size: 24rpx;
    line-height: 1;
    margin: 0 4rpx;
    opacity: 0.6;
}
.dbu .dbw .ctz .ctx .db0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a5a9.png.slim.png');
    height: 32rpx;
    width: 32rpx;
}
.dbu .dbw .ctz .ctx .db0,
.dbu .dbw .ev {
    background-repeat: no-repeat;
    background-size: contain;
}
.dbu .dbw .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6c42.png.slim.png');
    background-position: 50%;
    height: 40rpx;
    margin-left: 6rpx;
    width: 20rpx;
}
.dbu .dbw .dt {
    align-items: center;
    display: flex;
}
.dbu .dbw .dt .ka {
    color: #fffcf9;
    font-family: ktt-number;
    font-size: 80rpx;
    line-height: 1;
}
.dbu .dbw .dt .db1 {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.dbu .dbw .dt .db1.db2 {
    color: #ff6722;
}
.dbu .dbw .dt .db1.db2 .b6_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9f7e.png.slim.png');
}
.dbu .dbw .dt .db1 .b6_,
.dbu .dbw .dt .db1.db2 .b6_ {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    width: 14rpx;
}
.dbu .dbw .dt .db1 .b6_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/744c.png.slim.png');
    margin-left: 6rpx;
}
.dbu .dbw.db3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/504c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 248rpx;
    width: 686rpx;
}
.dbu .dbw.db3 .ctz .ctx .b5,
.dbu .dbw.db3 .ctz .ctx .kn {
    color: #ff6722;
}
.dbu .dbw.db3 .ctz .ctx .db0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f54c.png.slim.png');
}
.dbu .dbw.db3 .dt .ka {
    color: #ff6722;
}
.dbu .dbw.db3 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6c5d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 20rpx;
}
.dbu .gm {
    background: #fff;
    margin-top: 24rpx;
    padding-bottom: 32rpx;
    width: 100%;
}
.dbu .gm.db4 {
    border-radius: 20rpx 20rpx 0 0;
    margin-top: 0;
    overflow: hidden;
    padding-bottom: 0;
}
.dbu .gm .a8x {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
}
.dbu .gm .a8x.db5 {
    border-bottom: none;
}
.dbu .gm .a8x .t {
    font-weight: 700;
}
.dbu .gm .a8x .db6 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
}
.dbu .gm .im {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/984b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.dbu .gm .bzt {
    align-items: center;
    display: flex;
    margin-top: 8rpx;
    padding: 26rpx 32rpx;
}
.dbu .gm .bzt:first-child {
    margin-top: 16rpx;
}
.dbu .gm .bzt:last-child {
    margin-bottom: 20rpx;
}
.dbu .gm .bzt image {
    height: 76rpx;
    width: 76rpx;
}
.dbu .gm .bzt .db7 {
    flex-grow: 1;
    margin-left: 28rpx;
}
.dbu .gm .bzt .db7 .db8 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    line-height: 1;
}
.dbu .gm .bzt .db7 .db8 .db9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/590f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-bottom: 2rpx;
    margin-left: 8rpx;
    width: 160rpx;
}
.dbu .gm .bzt .db7 .vx {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 18rpx;
}
.dbu .gm .bzt .db_ {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 144rpx;
}
.dbu .gm .bzt .db_.db- {
    background: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
}
.dbu .gm .dca {
    align-items: center;
    display: flex;
    justify-content: center;
    padding: 48rpx 0;
}
.dbu .gm .dca .dcb {
    padding-top: 14rpx;
    text-align: center;
    width: 232rpx;
}
.dbu .gm .dca .dcb .dh {
    color: #151516;
    font-family: ktt-number;
    font-size: 40rpx;
    line-height: 1;
}
.dbu .gm .dca .dcb .dh text {
    font-size: 28rpx;
}
.dbu .gm .dca .dcb .dcc {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 18rpx;
}
.dbu .gm .dcd {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    margin: 0 auto;
    width: 686rpx;
}
.dbu .gm .dcd .dce {
    align-items: center;
    align-self: flex-end;
    background: #ffebe2;
    border-radius: 0 8rpx 0 12rpx;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    height: 48rpx;
    padding: 0 16rpx 0 14rpx;
}
.dbu .gm .dcd .dce image {
    height: 32rpx;
    margin-right: 6rpx;
    width: 32rpx;
}
.dbu .gm .dcd .dcf {
    margin-top: 16rpx;
    padding: 0 32rpx 32rpx;
}
.dbu .gm .dcd .dcg {
    display: flex;
    justify-content: space-between;
}
.dbu .gm .dcd .dcg .db5 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.dbu .gm .dcd .dcg .dch {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    margin-top: 12rpx;
}
.dbu .gm .dcd .dcg .dch .h9 {
    background: rgba(0, 0, 0, 0.08);
    height: 18rpx;
    margin: 0 18rpx;
    width: 2rpx;
}
.dbu .gm .dcd .dci {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 40rpx;
    position: relative;
}
.dbu .gm .dcd .dci .dcj {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.dbu .gm .dcd .dci .dcj .dck {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
}
.dbu .gm .dcd .dci .dcj .dck.dcl {
    color: var(--theme-color-green, #07c160);
}
.dbu .gm .dcd .dci .dcj .dcm {
    background: rgba(0, 0, 0, 0.06);
    height: 10rpx;
    margin-top: 16rpx;
    width: 2rpx;
    z-index: 10;
}
.dbu .gm .dcd .dci .dcj .dcm.dcn {
    background: hsla(0, 0%, 100%, 0.48);
}
.dbu .gm .dcd .dci .dcj .dco {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5b4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    width: 30rpx;
}
.dbu .gm .dcd .dci .dcj .g5 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.dbu .gm .dcd .dci .dcp {
    background: rgba(0, 0, 0, 0.04);
    border-radius: 12rpx;
    height: 10rpx;
    left: 0;
    position: absolute;
    top: 42rpx;
    width: 622rpx;
}
.dbu .gm .dcd .dci .dcp .fq {
    background: var(--theme-color-green, #07c160);
    border-radius: 12rpx;
    height: 10rpx;
}
.dbu .gm .dcd .b37 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 32rpx;
    padding: 32rpx 32rpx 24rpx;
}
.dbu .gm .dcd .b37 text {
    color: #151516;
    font-weight: 700;
    margin-right: 12rpx;
}
.dbu .gm .dcd .dcq {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
}
.dbu .gm .dcd .dcq .dcr {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.dbu .gm .dcd .dcq .h9 {
    background: rgba(0, 0, 0, 0.08);
    height: 18rpx;
    margin: 0 12rpx;
    width: 2rpx;
}
.dbu .gm .dcd .dcq .dcs {
    color: #58595b;
    flex-grow: 1;
    font-size: 26rpx;
    line-height: 28rpx;
}
.dbu .gm .by1 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 46rpx;
    justify-content: center;
    width: 124rpx;
}
.dbu .gm .by1.bk0 {
    background: rgba(7, 193, 96, 0.3);
}
.dbu .gm .dct {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 20rpx;
    padding: 0 32rpx;
}
.dbu .gm .dct .dcu {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.dbu .gm .dct .bkj {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.dbu .gm .dct .a30 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    padding: 32rpx;
    width: 332rpx;
}
.dbu .gm .dct .a30 .cxm {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
}
.dbu .gm .dct .a30 .dcv {
    margin-top: 24rpx;
}
.dbu .gm .dct .a30 .c85 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
}
.dbu .gm .dct .a30 .c85 image {
    height: 40rpx;
    width: 20rpx;
}
.dbu .gm .dct .dcw {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
    width: 686rpx;
}
.dbu .gm .dct .dcw .bkj {
    margin-top: 16rpx;
}
.dbu .gm .dct .dcx {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    width: 686rpx;
}
.dbu .gm .dct .dcx .dcw {
    background: transparent;
    border-radius: 0;
}
.dbu .gm .dct .dcx .dcy {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 26rpx;
    height: 80rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.dbu .dcz {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 34rpx;
    padding-bottom: 24rpx;
}
.dbu .dcz text {
    color: #9c9c9c;
    font-size: 28rpx;
}
.dbu .dcz image {
    height: 32rpx;
    margin-left: 2rpx;
    width: 32rpx;
}
.dc1 {
    background: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    width: 580rpx;
}
.dc1 .dc2 {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    padding: 56rpx 32rpx;
    text-align: center;
}
.dc1 .cv2 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 112rpx;
    justify-content: center;
    width: 100%;
}
.dc1 .cv2.db_ {
    margin-top: 48rpx;
}
.dc1 .vw {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    padding-top: 48rpx;
    text-align: center;
}
.dc1 .bzt {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
    text-align: center;
}
.dc1 .bzt text {
    color: #ff6722;
}
.br1 .dc3 {
    align-items: center;
    display: flex;
    height: 128rpx;
    padding: 0 32rpx;
}
.br1 .dc3 .h {
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.br1 .dc3 .aim {
    flex-grow: 1;
    margin-left: 24rpx;
}
.br1 .dc3 .aim .dc4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    max-width: 420rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.br1 .dc3 .aim .dc5 {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 18rpx;
}
.br1 .dc3 .dc6 {
    align-items: center;
    background: rgba(7, 193, 96, 0.3);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 144rpx;
}
.br1 .dc3 .dc6.dc7 {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
.br1 .dc3 .dc6.awy {
    background: transparent;
    color: #58595b;
}
.br1 .dc3 .dc6.dc8 {
    background: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
@keyframes twinkle {
    0% {
        background: rgba(0, 0, 0, 0.03);
        transform: scale(1);
    }
    50% {
        background: rgba(0, 0, 0, 0.05);
        transform: scale(1.05);
    }
    100% {
        background: rgba(0, 0, 0, 0.03);
        transform: scale(1);
    }
}
.dc9 {
    animation: twinkle 1s ease 1s;
}
.dc_ {
    align-items: center;
    background: #fff;
    border-radius: 20rpx;
    display: flex;
    flex-direction: column;
    height: 446rpx;
    padding: 80rpx 32rpx 0;
    position: relative;
    width: 580rpx;
}
.dc_ .gl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3854.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 218rpx;
    left: 50%;
    position: absolute;
    top: -168rpx;
    transform: translateX(-50%);
    width: 480rpx;
}
.dc_ .dcr {
    color: #151516;
    font-size: 40rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 32rpx;
}
.dc_ .dc- {
    color: #58595b;
    font-size: 30rpx;
    line-height: 44rpx;
    margin-bottom: 48rpx;
    text-align: center;
}
.dc_ .dda {
    color: #ff6722;
}
.dc_ .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
</style>
