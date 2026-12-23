<template>
    <view>
        <r style="display: contents">
            <el usePlace title="创建运营计划"></el>
            <v class="gje">
                <v class="lj">计划名称</v>
                <input @input="changePlanName" class="eok" type="text" :value="planName" />
            </v>
            <v class="jv" v-if="!_isVipUser">
                <v class="t">运营人群</v>
                <v class="dd">
                    <v class="lj">{{ _userGroupName }}(共{{ _userCount }}人)</v>
                    <v class="dl" v-if="_userGroupDesc">{{ _userGroupDesc }}</v>
                </v>
            </v>
            <v class="gjf" v-else>
                <v class="t">
                    <v class="gjg">运营人群</v>
                    <v class="fly">历史下过单，且已成为会员的用户</v>
                </v>
                <v class="gjh">
                    <v @tap.native="selectVipUserType($event, { type: 'allVipMember' })" class="gji" data-type="allVipMember">
                        <v class="_l">
                            <m :select="selectVipUserTypeMap.allVipMember"></m>
                            <v class="cw7">选择全部会员(共{{ _userCount }}人)</v>
                        </v>
                    </v>
                    <v class="gji">
                        <v @tap.native="selectVipUserType($event, { type: 'vipRankMember' })" class="_l" data-type="vipRankMember">
                            <m :select="selectVipUserTypeMap.vipRankMember"></m>
                            <v class="cw7">
                                选择不同等级会员
                                <text v-if="subVipGroupSelectUserCnt">(已选{{ subVipGroupSelectUserCnt }}人)</text>
                            </v>
                        </v>
                        <v @tap.native.stop.prevent="toggleVipSubGroupList" class="gjj">
                            <v :class="'ev ' + (showVipSubGroup ? 'gu' : '')"></v>
                        </v>
                    </v>
                    <view class="gjk" v-if="showVipSubGroup">
                        <v
                            @tap.native="selectVipLevel($event, { disable: item.userCount <= 0, userGroupSn: item.userGroupSn })"
                            class="gjl"
                            :data-disable="item.userCount <= 0"
                            :data-user-group-sn="item.userGroupSn"
                            v-for="(item, index) in subUserGroupDigest"
                            :key="index"
                        >
                            <m :disabled="item.userCount <= 0" :select="vipLevelSelectMap[item.userGroupSn]"></m>

                            <v class="gjm">{{ item.userGroupName }}会员(共{{ item.userCount }}人)</v>
                        </v>
                    </view>
                </v>
            </v>
            <v class="gjn">
                <v class="gjo">
                    <v class="t">运营方式</v>
                    <v class="h1">优惠券将直接发给团员，成本由团长承担</v>
                </v>
                <v class="w_">
                    <v @tap.native="handleTabChange($event, { couponType: COUPON_TYPE.CASH_COUPON })" class="gjp" :data-coupon-type="COUPON_TYPE.CASH_COUPON">
                        <v :class="'tab-item ' + (couponType === COUPON_TYPE.CASH_COUPON ? 'lz' : '')">无门槛券</v>
                    </v>
                    <v
                        @tap.native="handleTabChange($event, { couponType: COUPON_TYPE.DISCOUNT_COUPON })"
                        class="gjp"
                        :data-coupon-type="COUPON_TYPE.DISCOUNT_COUPON"
                        v-if="!isLimitSn"
                    >
                        <v :class="'tab-item ' + (couponType === COUPON_TYPE.DISCOUNT_COUPON ? 'lz' : '')">满减优惠券</v>
                    </v>
                </v>
                <v v-if="couponType === COUPON_TYPE.CASH_COUPON">
                    <v class="gjq">
                        <v class="lj">单个金额(元)</v>
                        <input
                            @blur="changeAmountBlur"
                            @input="changeAmount"
                            class="ciz g5"
                            :placeholder="
                                '单个金额不能' + (isLimitSn ? '低于' : '超过') + (isMaxCouponAmountWhite ? MAX_COUPON_AMOUNT_WHITE_YUAN : nonWhiteListMaxCouponAmountYuan) + '元'
                            "
                            placeholderClass="c"
                            type="digit"
                            :value="couponAmountYuan"
                        />
                    </v>
                    <v class="gjq">
                        <v class="lj">有效期(天)</v>
                        <input @input="changePeriod" class="ciz" placeholder="发送次日0点开始计算" placeholderClass="c" type="number" :value="couponPeriod" />
                    </v>
                </v>
                <v v-else-if="couponType === COUPON_TYPE.DISCOUNT_COUPON">
                    <v class="ash">
                        <v class="j2">单个金额(元)</v>
                        <v class="ah4">
                            <v class="ckq">
                                <text class="kn">满</text>
                                <input @input="changeThreshold" class="ctk" placeholder="请输入" placeholderClass="c" type="digit" :value="couponThresholdYuan" />
                                <text>元</text>
                            </v>
                            <v class="ckq c3o">
                                <text class="kn">减</text>
                                <input
                                    @blur="changeAmountBlur"
                                    @input="changeAmount"
                                    class="ctk"
                                    placeholder="请输入"
                                    placeholderClass="c"
                                    type="digit"
                                    :value="couponAmountYuan"
                                />
                                <text>元</text>
                            </v>
                        </v>
                    </v>
                    <v class="ash">
                        <v class="j2">有效期(天)</v>
                        <input @input="changePeriod" class="dd c3m" placeholder="发送次日0点开始计算" placeholderClass="c" type="number" :value="couponPeriod" />
                    </v>
                </v>
            </v>
            <v class="gjr">
                <v class="des">
                    <v class="t">发送时间</v>
                    <v class="gjt">
                        <v @tap.native="selectSendNow" class="gju">
                            <m :select="!sendAtFuture"></m>
                            <v class="lj gjw">立即发送</v>
                        </v>
                        <v @tap.native="selectSendAtFuture" class="gju gjv">
                            <m :select="sendAtFuture"></m>
                            <v class="lj gjw">定时发送</v>
                        </v>
                    </v>
                </v>
                <v class="des gjs" v-if="sendAtFuture">
                    <v class="lj">具体发送时间</v>
                    <v class="gh_">
                        <g3 @change="changeSendTime" :columnIndex="[0, 1, 2, 3]" customTextColor="#58595B" :endTime="maxSendTime" :startTime="minSendTime" :value="sendTime"></g3>
                        <v class="d7"></v>
                    </v>
                </v>
            </v>
            <tv
                @recoActivityChange="onRecoActivityChange"
                @recoTopicActivityChange="onRecoTopicActivityChange"
                :hasRecoAct="hasRecoAct"
                :hasRecoTopicAct="hasRecoTopicAct"
                :recoActivity="recoActivity"
                :recoTopicActivity="recoTopicActivity"
            ></tv>
            <v class="gjx">
                <v class="t">通知渠道</v>
                <v class="gjy">
                    <v @tap.native="handleChangeChannel($event, { type: CHANNEL_TYPE_ENUM.SYSTEM_INFORM })" class="gjz" :data-type="CHANNEL_TYPE_ENUM.SYSTEM_INFORM">
                        <v class="eqj">
                            <v :class="'gp ' + (channelTypeMap[CHANNEL_TYPE_ENUM.SYSTEM_INFORM] ? 'b4-' : '')"></v>
                            <v class="gj0">{{ CHANNEL_TYPE_MAP[CHANNEL_TYPE_ENUM.SYSTEM_INFORM] }}</v>
                            <v @tap.native.stop.prevent="navToDefaultMsgPreview" class="ezc"></v>
                        </v>
                    </v>
                    <v @tap.native="handleChangeChannel($event, { type: CHANNEL_TYPE_ENUM.SERVICE_MESSAGE })" class="gjz" :data-type="CHANNEL_TYPE_ENUM.SERVICE_MESSAGE">
                        <v class="eqj">
                            <v :class="'gp ' + (channelTypeMap[CHANNEL_TYPE_ENUM.SERVICE_MESSAGE] ? 'b4-' : '')"></v>
                            <v class="gj0">{{ CHANNEL_TYPE_MAP[CHANNEL_TYPE_ENUM.SERVICE_MESSAGE] }}</v>
                            <v @tap.native.stop.prevent="navToDefaultMsgPreview" class="ezc"></v>
                        </v>
                    </v>
                    <v @tap.native="handleChangeChannel($event, { type: CHANNEL_TYPE_ENUM.SMS })" class="gjz" :data-type="CHANNEL_TYPE_ENUM.SMS" v-if="!_forbiddenPaidSms">
                        <v class="eqj">
                            <v :class="'gp ' + (isProxy ? 'b' : channelTypeMap[CHANNEL_TYPE_ENUM.SMS] ? 'b4-' : '')"></v>
                            <v class="channel-text-wrap">
                                <v class="gj0">
                                    <v>{{ CHANNEL_TYPE_MAP[CHANNEL_TYPE_ENUM.SMS] }}</v>
                                    <v class="nf">新</v>
                                    <v class="gj1" v-if="isProxy">(当前仅支持团长本人发送短信)</v>
                                </v>
                                <v class="gj2">发短信提醒团员优惠券到账，刺激团员下单</v>
                            </v>
                        </v>
                        <block v-if="smsTemplate">
                            <v class="gj3">
                                <v class="gj4">{{ smsTemplate.showContent }}</v>
                                <v @tap.native.stop.prevent="navToAddMsg" class="gj5">
                                    <v>更换模板</v>
                                    <v class="d7"></v>
                                </v>
                            </v>
                            <v class="gj6">
                                <block v-if="balanceSmsCnt">
                                    <v>
                                        本次预计发送{{ expectSmsCnt }}条短信，短信账户剩余{{ balanceSmsCnt }}条
                                        <v @tap.native.stop.prevent="showSmsAccountHint" class="ezc"></v>
                                    </v>
                                    <v v-if="rechargeSmsCnt">
                                        需购买短信{{ rechargeSmsCnt }}条，共计
                                        <text>¥{{ fmtRechargeAmount }}</text>
                                    </v>
                                </block>
                                <v v-else>
                                    本次需购买短信{{ rechargeSmsCnt }}条，共计
                                    <text>¥{{ fmtRechargeAmount }}</text>
                                </v>
                            </v>
                        </block>
                        <v @tap.native.stop.prevent="navToAddMsg" class="gj7" v-else-if="channelTypeMap[CHANNEL_TYPE_ENUM.SMS]">
                            <v class="c4-"></v>
                            <v>添加短信内容</v>
                        </v>
                    </v>
                </v>
            </v>
            <t :deltaHeight="140 + 24"></t>
            <v class="cy5">
                <button @tap="handleSubmit" class="lm">确认创建</button>
                <t></t>
            </v>
            <v @tap.native="hideCrmSmsGuide" @touchmove.native.stop.prevent="emptyMove" class="gj8" v-if="shownCrmSmsGuideVisible && !_forbiddenPaidSms">
                <e @onImpr="handleImprCrmSmsGuide" observerClass="ca2"></e>
            </v>
            <i
                @cancel="hideConfirmModal"
                @confirm="handleCreate"
                cancelText="再想想"
                :confirmText="channelTypeMap[CHANNEL_TYPE_ENUM.SMS] && rechargeSmsCnt ? '支付并创建' : '确认'"
                contentClass="vu"
                v-if="confirmModalVisible"
            >
                <e @onImpr="handleImprCreateOperationPlan" observerClass="ca2"></e>
                <v class="vv">
                    <v class="vw">确认创建运营计划？</v>
                    <v class="vx">
                        优惠券将在团员下单时抵扣订单金额
                        <block v-if="channelTypeMap[CHANNEL_TYPE_ENUM.SMS]">，短信购买成功后概不退还</block>
                    </v>
                    <v class="dh">
                        <v class="vy">
                            <v class="lj">运营人群</v>
                            <v class="dl">
                                <block v-if="!_isVipUser">{{ _userGroupName }}(共{{ _userCount }}人)</block>
                                <block v-else>
                                    <block v-if="selectVipUserTypeMap.allVipMember">全部会员用户(共{{ _userCount }}人)</block>
                                    <block v-else>{{ vipSelectSummitText }}</block>
                                </block>
                            </v>
                        </v>
                        <v class="vy">
                            <v class="lj">运营方式</v>
                            <v class="dl" v-if="couponType === COUPON_TYPE.CASH_COUPON">{{ couponAmountYuan }}元无门槛优惠券，有效期{{ couponPeriod }}天</v>
                            <v class="dl" v-else-if="couponType === COUPON_TYPE.DISCOUNT_COUPON">
                                满{{ couponThresholdYuan }}减{{ couponAmountYuan }}元优惠券，有效期{{ couponPeriod }}天
                            </v>
                        </v>
                        <v class="vy" v-if="sendAtFuture">
                            <v class="lj">发送时间</v>
                            <v class="dl">{{ sendTime }}</v>
                        </v>
                        <block v-if="channelTypeMap[CHANNEL_TYPE_ENUM.SMS]">
                            <v class="vy">
                                <v class="lj">预计发送</v>
                                <v class="dl">{{ expectSmsCnt }}条短信</v>
                            </v>
                            <v class="vy">
                                <v class="lj">账户剩余</v>
                                <v class="dl gj9">
                                    {{ balanceSmsCnt }}条
                                    <v @tap.native.stop.prevent="openBalanceExplainModal" class="d3_"></v>
                                    <v @tap.native.stop.prevent="frowardSmsLog" class="ghf">短信明细</v>
                                </v>
                            </v>
                            <v class="vy">
                                <v class="lj">短信费用</v>
                                <v class="dl gfm">¥{{ fmtRechargeAmount }}</v>
                            </v>
                        </block>
                    </v>
                </v>
            </i>
            <an id="_wxModal"></an>
            <ca @cancel="showConfirmModal" @confirm="aQ" v-if="showCouponControlModal"></ca>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var i = require('../../$/a5');
var s = require('../../c');
var n = require('../../$/g');
function r(e) {
    return Math.round(100 * parseFloat(e));
}
(0, i.p)({
    pageProperties: s.a3,
    mixins: [a.gm, n.a, a.gZ],
    data: {
        CHANNEL_TYPE_ENUM: s.a4,
        CHANNEL_TYPE_MAP: s.a5,
        MAX_COUPON_AMOUNT_WHITE_YUAN: a.N.price(3000, 100),
        COUPON_TYPE: s.a6,
        _userGroupSn: null,
        _userGroupName: '',
        _userCount: 0,
        planName: '',
        couponType: s.a6.CASH_COUPON,
        nonWhiteListMaxCouponAmount: 0,
        nonWhiteListMaxCouponAmountYuan: '0',
        nonWhiteListMaxDurationDays: 0,
        nonWhiteListMaxCost: 0,
        nonWhiteListMaxCostYuan: '0',
        isMaxCouponAmountWhite: false,
        isMaxDurationDaysWhite: false,
        isMaxCostWhite: false,
        couponThresholdYuan: '',
        couponAmountYuan: '',
        couponPeriod: '',
        totalCost: 0,
        totalCostYuan: '0',
        channelTypeMap: t({}, s.a4.SYSTEM_INFORM, true),
        isProxy: false,
        freqShowStore: {
            couponControlModal: false
        },
        selectVipUserTypeMap: {
            allVipMember: true,
            vipRankMember: false
        },
        vipLevelSelectMap: {},
        vipSelectSummitText: '',
        subUserGroupDigest: [],
        subVipGroupSelectUserCnt: 0,
        showVipSubGroup: false,
        hasRecoAct: false,
        recoActivity: null,
        hasRecoTopicAct: false,
        recoTopicActivity: null,
        sendAtFuture: false,
        sendTime: '',
        minSendTime: '',
        maxSendTime: '',
        _forbiddenPaidSms: true
    },
    onLoad() {
        this.initQuery();
        this.initData();
        this.$eventChannel.once(331, (e) => {
            var { subUserGroupDigest: t } = e;
            this.setData({
                subUserGroupDigest: t
            });
        });
    },
    initQuery() {
        this.setData({
            _userGroupSn: this.$query.user_group_sn || '',
            _userGroupName: this.$query.user_group_name || '',
            _userGroupDesc: this.$query.user_group_desc || '',
            _userCount: parseInt(this.$query.user_count, 10) || 0
        });
    },
    initData: (0, a._)(function () {
        var that = this;
        var { _userGroupName: t, _userGroupSn: i } = that;
        that.setData({
            planName: '' + t + a.N.formatTime(Date.now(), 'YYYYMMddhhmmss'),
            _isVipUser: parseInt(i, 10) === s.a7,
            isLimitSn: 100 === parseInt(i, 10)
        });
        if (that.$getCurrentProxyUserNo()) {
            that.setData({
                isProxy: true
            });
        }
        return (0, a.d)(
            function () {
                if (!that.isProxy) {
                    return (0, a.f)(that.createSmsAccount(), function (t) {
                        that.openAccountSuccess = t;
                    });
                }
            },
            function () {
                that.loadUserBaseConfig();
                that.initRecoAct();
                that.getCrmSmsGuideVisible();
                that.loadUserGroupInfo();
            }
        );
    }),
    loadUserBaseConfig: function () {
        var that = this;
        return (0, a.A)(s.a8, function (t) {
            if (t && t.success) {
                var {
                    nonWhiteListMaxCouponAmount: i,
                    nonWhiteListMaxDurationDays: s,
                    nonWhiteListMaxCost: n,
                    isMaxCouponAmountWhite: r,
                    isMaxDurationDaysWhite: o,
                    isMaxCostWhite: u
                } = t.result || {};
                var { isLimitSn: c } = that;
                that.setData({
                    nonWhiteListMaxCouponAmount: i,
                    nonWhiteListMaxCouponAmountYuan: a.N.price(c ? 500 : i, 100),
                    nonWhiteListMaxDurationDays: s,
                    nonWhiteListMaxCost: n,
                    nonWhiteListMaxCostYuan: a.N.price(n, 100),
                    isMaxCouponAmountWhite: r,
                    isMaxDurationDaysWhite: o,
                    isMaxCostWhite: u
                });
            }
        });
    },
    initRecoAct: (0, a._)(function () {
        var that = this;
        return (0, a.f)(Promise.all([that.loadRecommendedFeeds(), that.loadRecommendedTopicAct()]).catch(a.e), function (t) {
            var [a, i] = t;
            that.setData({
                hasRecoAct: !!a,
                hasRecoTopicAct: !!i,
                recoActivity: a || null,
                recoTopicActivity: !a && i ? i : null
            });
        });
    }),
    loadRecommendedFeeds: (0, a._)(function () {
        return (0, a.f)(
            (0, s.a9)({
                data: {
                    platform: 'xcx',
                    recommendMaxNum: 1
                }
            }),
            function (e) {
                if (e && e.success) {
                    var { activityFeeds: t = [] } = e.result || {};
                    var i = t[0];
                    return i
                        ? Object.assign(i, {
                              createTime: a.N.formatTime(i.createdAt, 'MM月dd日'),
                              goodsPriceRange:
                                  i.goodsMinPrice === i.goodsMaxPrice
                                      ? a.N.price(i.goodsMinPrice, 100)
                                      : a.N.price(i.goodsMinPrice, 100) + '-' + a.N.price(i.goodsMaxPrice, 100) || 0
                          })
                        : void 0;
                }
            }
        );
    }),
    loadRecommendedTopicAct: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.h(), function (i) {
            var { userNo: n } = i;
            return (0, a.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, s.aa),
                            {},
                            {
                                data: {
                                    pageNumber: 1,
                                    pageSize: 1,
                                    userNo: n
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (e) {
                    if (e && e.success) {
                        var { activityTopicVolist: t = [] } = e.result || {};
                        return t[0];
                    }
                }
            );
        });
    }),
    createSmsAccount: function () {
        return (0, a.A)(s.ab, function (e) {
            return !(!e || !e.success);
        });
    },
    loadSmsCost: (0, a._)(function () {
        var that = this;
        var { smsTemplate: t } = that;
        var i = t && t.templateId;
        var n = that.getSelectUserCnt();
        if (i && n) {
            return (0, a.f)(
                (0, s.v)({
                    data: {
                        templateId: i,
                        expectSendUserNum: n
                    }
                }),
                function (t) {
                    if (t && t.success) {
                        var {
                            estimateSign: a = '',
                            expectSmsCnt: i = 0,
                            balanceSmsCnt: s = 0,
                            fmtSmsUnitPrize: n = '',
                            rechargeSmsCnt: r = 0,
                            fmtRechargeAmount: o = ''
                        } = t.result || {};
                        that.setData({
                            estimateSign: a,
                            expectSmsCnt: i,
                            balanceSmsCnt: s,
                            fmtSmsUnitPrize: n,
                            rechargeSmsCnt: r,
                            fmtRechargeAmount: o
                        });
                    }
                }
            );
        }
    }),
    prepareRechargeSms: (0, a._)(function () {
        var that = this;
        var { estimateSign: i, smsTemplate: n, expectSmsCnt: r } = that;
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, s.ac),
                        {},
                        {
                            data: {
                                estimateSign: i,
                                templateId: n.templateId,
                                expectSendUserNum: r,
                                clientType: 8
                            }
                        }
                    )
                )
                .catch(a.e),
            function (e) {
                if (e && e.success) {
                    var { finTicket: a, rechargeId: i } = e.result || {};
                    that.setData({
                        rechargeId: i,
                        finTicket: a
                    });
                }
            }
        );
    }),
    loadUserGroupInfo: (0, a._)(function () {
        var that = this;
        var { _userGroupSn: t } = that;
        if (t) {
            return (0, a.A)(s.ad, function (a) {
                if (a && a.success) {
                    var { userGroupDigestList: i = [] } = a.result || {};
                    var s = i.find((e) => e.userGroupSn === Number(t));
                    if (s) {
                        that.setData({
                            _forbiddenPaidSms: !!s.forbiddenPaidSms
                        });
                    }
                }
            });
        }
    }),
    handleCreate: (0, a.t)(
        (0, a._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 5275077
            });
            return (0, a.d)(
                function () {
                    if (that.channelTypeMap[s.a4.SMS] && that.balanceSmsCnt < that.expectSmsCnt) {
                        return (0, a.a8)(that.prepareRechargeSms());
                    }
                },
                function () {
                    that.createOperationPlan();
                }
            );
        })
    ),
    createOperationPlan: (0, a.t)(
        (0, a._)(function () {
            var that = this;
            var {
                planName: i,
                _userGroupSn: n,
                couponType: o,
                couponThresholdYuan: u,
                couponAmountYuan: c,
                couponPeriod: p,
                rechargeId: d,
                smsTemplate: m,
                channelTypeMap: l = {},
                recoActivity: h = {},
                recoTopicActivity: v = {},
                _isVipUser: S,
                vipLevelSelectMap: M,
                selectVipUserTypeMap: C,
                subUserGroupDigest: T,
                sendAtFuture: f,
                sendTime: g
            } = that;
            var y = r(u);
            var A = r(c);
            var b = {};
            var N = Object.entries(l)
                .filter((e) => {
                    var [t, a] = e;
                    return a;
                })
                .map((e) => {
                    var [t] = e;
                    return Number(t);
                });
            h && h.activityNo
                ? Object.assign(b, {
                      promoteActivityNo: h.activityNo
                  })
                : v &&
                  v.activityTopicNo &&
                  Object.assign(b, {
                      promoteActivityNo: v.activityTopicNo,
                      activityNoType: 1
                  });
            if (N.includes(s.a4.SMS)) {
                if (d) {
                    Object.assign(b, {
                        rechargeId: d
                    });
                }
                Object.assign(b, {
                    smsTemplateId: m.templateId
                });
            }
            if (f) {
                Object.assign(b, {
                    planSendAt: (0, a.bW)(g).getTime()
                });
            }
            var _ = [n];
            if (S) {
                _ = (T || []).reduce((e, t) => {
                    var { userGroupSn: a } = t;
                    if (C.allVipMember || M[a]) {
                        e.push(a);
                    }
                    return e;
                }, []);
            }
            return (0, a.f)(
                (0, s.af)({
                    data: e(
                        {
                            couponSource: s.ag.OWNER,
                            operationType: s.ah.OWNER_COUPON_MINA,
                            everyUserQuantity: 1,
                            discountAmount: A,
                            minAmount: o === s.a6.CASH_COUPON ? A : y,
                            durationDays: p,
                            planName: i,
                            userGroupSnList: _,
                            couponType: o,
                            informType: N
                        },
                        b
                    )
                }),
                function (e) {
                    if (e && e.success) {
                        var { operationPlanId: i } = e.result || {};
                        that.setData({
                            operationPlanId: i
                        });
                        l[s.a4.SMS] && that.balanceSmsCnt < that.expectSmsCnt && that.finTicket
                            ? (that.hideConfirmModal(),
                              that.$addNextShowCallback(() => {
                                  that.nvReloadCrmHistory(i, false);
                              }),
                              (0, a.O)({
                                  url: a.L.web,
                                  params: {
                                      src: s.ae + '?ticket=' + that.finTicket
                                  }
                              }))
                            : that.nvReloadCrmHistory(i);
                    }
                }
            );
        })
    ),
    nvReloadCrmHistory(e, t) {
        if (void 0 === t) {
            t = true;
        }
        if (e) {
            (0, a.dz)({
                url: a.L.crmHistory,
                params: {
                    create_success: t ? 1 : ''
                }
            });
        }
    },
    handleTabChange(e) {
        var { couponType: t } = (0, a.g)(e);
        this.setData({
            couponType: t
        });
    },
    changePlanName(e) {
        var { value: t } = (0, a.g)(e);
        this.setData({
            planName: t
        });
    },
    changeThreshold(e) {
        var { value: t } = (0, a.g)(e);
        this.setData({
            couponThresholdYuan: t
        });
    },
    changeAmount(e) {
        var { value: t } = (0, a.g)(e);
        this.setData({
            couponAmountYuan: t,
            totalCost: this.getTotalCost(t),
            totalCostYuan: a.N.price(this.getTotalCost(t), 100)
        });
    },
    changeAmountBlur(e) {
        var { value: t } = (0, a.g)(e);
        var i = new a.bN();
        i.add('shouldBePrice', t, '输入金额不正确');
        var s = i.validate();
        if (t && s) {
            this.$showToast({
                title: s
            });
        }
    },
    changePeriod(e) {
        var { value: t } = (0, a.g)(e);
        this.setData({
            couponPeriod: t
        });
    },
    getTotalCost(e) {
        var { _userCount: t = 0 } = this;
        var i = new a.bN();
        i.add('shouldBePrice', e, '输入金额不正确');
        return i.validate() ? 0 : t * r(e);
    },
    handleChangeChannel(e) {
        var { type: i } = (0, a.g)(e);
        if (i !== s.a4.SYSTEM_INFORM) {
            if (i !== s.a4.SMS || (!this.isProxy && !this._forbiddenPaidSms)) {
                var n = !this.channelTypeMap[i];
                this.setData(t({}, 'channelTypeMap.' + i, n));
                if (i === s.a4.SMS && n && !this.smsTemplate) {
                    this.navToAddMsg();
                }
            }
        } else {
            this.$showToast({
                title: '默认通知方式不可取消'
            });
        }
    },
    validateSubmit() {
        var {
            couponType: e,
            couponAmountYuan: t,
            couponThresholdYuan: i,
            couponPeriod: n,
            isMaxCostWhite: r,
            isMaxDurationDaysWhite: o,
            isMaxCouponAmountWhite: u,
            MAX_COUPON_AMOUNT_WHITE_YUAN: c,
            nonWhiteListMaxCostYuan: p,
            nonWhiteListMaxCouponAmountYuan: d,
            nonWhiteListMaxDurationDays: m,
            totalCostYuan: l,
            planName: h,
            channelTypeMap: v = {},
            smsTemplate: S,
            selectVipUserTypeMap: M,
            vipLevelSelectMap: C,
            sendAtFuture: T,
            sendTime: f,
            isLimitSn: g
        } = this;
        var y = new a.bN();
        var A = u ? c : d;
        var b = o ? 365 : m;
        y.add('required', h, '请输入计划名称');
        y.add('maxLength', h, 20, '计划名称不能超过20个字');
        if (M.vipRankMember) {
            var N = Object.keys(C || {}).filter((e) => C[e]);
            y.add('minLength', N, 1, '请选择运营人群');
        }
        y.add('required', t, '请输入金额');
        y.add('shouldBePrice', t, '输入金额不正确');
        g || y.add('maxValue', t, A, '输入金额不能大于' + A + '元');
        if (e === s.a6.DISCOUNT_COUPON) {
            y.add('required', i, '请输入满减金额');
            y.add('shouldBePrice', i, '输入满减金额不正确');
            y.add('moreThan', i, parseFloat(t), '满减金额必须大于优惠金额');
        }
        y.add('required', n, '请输入有效期');
        y.add('onlyPositiveNumber', n, '有效期期必须是正整数');
        y.add('maxValue', n, b, '有效期最多' + b + '天，如需延长请联系客服');
        r || y.add('maxValue', l, parseFloat(p), '您当前的运营成本过高，请降低优惠券金额或联系城市经理开通发送特权');
        g || y.add('maxValue', this.getSelectUserCnt(), 50000, '单次运营人群数量上限为50000，可拆分不同等级会员进行运营');
        if (v[s.a4.SMS]) {
            y.add('required', S, '您已选择短信通知，请添加短信内容');
        }
        if (T) {
            y.add('minValue', (0, a.bW)(f).getTime(), Date.now(), '定时发送时间不能早于当前时间');
        }
        if (g) {
            y.add('minValue', t, 5, '单个金额不能低于5元');
        }
        var _ = y.validate();
        return (
            !_ ||
            (this.$showToast({
                title: _
            }),
            false)
        );
    },
    handleSubmit: (0, a._)(function () {
        var that = this;
        if (that.validateSubmit()) {
            var { couponType: t, couponThresholdYuan: i, couponAmountYuan: n } = that;
            var r = t === s.a6.DISCOUNT_COUPON;
            return (0, a.f)(
                r && that.aP(i, n),
                function (t) {
                    (r && !t) || that.showConfirmModal();
                },
                !r
            );
        }
    }),
    showConfirmModal() {
        this.setData({
            confirmModalVisible: true
        });
    },
    hideConfirmModal() {
        this.setData({
            confirmModalVisible: false
        });
    },
    handleImprCreateOperationPlan() {
        this.$impr({
            page_el_sn: 5275076
        });
    },
    navToDefaultMsgPreview() {
        (0, a.T)({
            pageName: 'ktt_default_msg_preview',
            params: {
                is_new_version: 1
            }
        });
    },
    navToAddMsg() {
        var that = this;
        this.$eventChannel.emitPromise(268, {
            template: this.smsTemplate,
            expectSendUserNum: this.getSelectUserCnt()
        });
        this.$eventChannel.cancel(267);
        this.$eventChannel.once(
            267,
            (0, a._)(function (t) {
                var { template: i } = t;
                if (i) {
                    that.setData({
                        smsTemplate: i
                    });
                    return (0, a.d)(
                        function () {
                            if (!that.openAccountSuccess) {
                                return (0, a.f)(that.createSmsAccount(), function (t) {
                                    that.openAccountSuccess = t;
                                });
                            }
                        },
                        function () {
                            that.loadSmsCost();
                        }
                    );
                }
            })
        );
        (0, a.O)({
            url: a.L.addMsg
        });
    },
    showSmsAccountHint() {
        this.$showModal({
            content: '历史发送失败的短信条数会归还到账户余额',
            showCancel: false,
            confirmText: '知道了'
        });
    },
    getSelectUserCnt() {
        var { _isVipUser: e, _userCount: t, subVipGroupSelectUserCnt: a, selectVipUserTypeMap: i } = this;
        return e ? (i.allVipMember ? t : a) : t;
    },
    getCrmSmsGuideVisible: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that.getCloudStorage(44).catch(() => {}),
            function (t) {
                var { shown: a } = t || {};
                that.setData({
                    shownCrmSmsGuideVisible: !a
                });
            }
        );
    }),
    setCrmSmsGuideVisible() {
        this.setCloudStorage({
            scene: 44,
            data: {
                shown: true
            }
        });
    },
    hideCrmSmsGuide() {
        this.setData({
            shownCrmSmsGuideVisible: false
        });
        this.setCrmSmsGuideVisible();
    },
    handleImprCrmSmsGuide() {
        this.$impr({
            page_el_sn: 5802023
        });
    },
    emptyMove() {},
    selectVipUserType(e) {
        var { type: t } = (0, a.g)(e);
        var { selectVipUserTypeMap: i } = this;
        if (i !== t) {
            Object.keys(i).forEach((e) => {
                e !== t ? (i[e] = false) : (i[t] = true);
            });
            this.setData({
                selectVipUserTypeMap: i,
                vipLevelSelectMap: {},
                subVipGroupSelectUserCnt: 0,
                showVipSubGroup: i.vipRankMember
            });
            this.loadSmsCost();
        }
    },
    toggleVipSubGroupList() {
        this.setData({
            showVipSubGroup: !this.showVipSubGroup
        });
    },
    selectVipLevel(e) {
        var { userGroupSn: i, disable: s } = (0, a.g)(e);
        if (!s) {
            var n = this.vipLevelSelectMap[i];
            var { selectVipUserTypeMap: r } = this;
            if (r.allVipMember) {
                r.allVipMember = false;
                r.vipRankMember = true;
            }
            this.setData(t(t(t({}, 'vipLevelSelectMap.' + i, !n), 'selectVipUserTypeMap', r), 'showVipSubGroup', r.vipRankMember));
            this.genSelectVipSummitText();
            this.loadSmsCost();
        }
    },
    genSelectVipSummitText() {
        var { _isVipUser: e, selectVipUserTypeMap: t, vipLevelSelectMap: a, subUserGroupDigest: i } = this;
        if (e && t.vipRankMember) {
            var { vipList: s, totalCnt: n } = (i || []).reduce(
                (e, t) => {
                    var { userGroupSn: i, userCount: s, userGroupName: n } = t;
                    if (a[i]) {
                        e.vipList.push(n);
                        e.totalCnt += s;
                    }
                    return e;
                },
                {
                    vipList: [],
                    totalCnt: 0
                }
            );
            this.setData({
                vipSelectSummitText: s.join('/') + '会员用户(共' + n + '人)',
                subVipGroupSelectUserCnt: n
            });
        }
    },
    onRecoActivityChange(e) {
        var { recoActivity: t } = (0, a.g)(e);
        this.setData({
            recoActivity: t
        });
    },
    onRecoTopicActivityChange(e) {
        var { recoTopicActivity: t } = (0, a.g)(e);
        this.setData({
            recoTopicActivity: t
        });
    },
    selectSendNow() {
        this.setData({
            sendAtFuture: false,
            sendTime: ''
        });
    },
    selectSendAtFuture() {
        var e = this.getNearestHour();
        this.setData({
            sendAtFuture: true,
            sendTime: a.N.formatTime(e, 'YYYY/MM/dd hh:mm'),
            minSendTime: a.N.formatTime(e, 'YYYY/MM/dd hh:mm'),
            maxSendTime: a.N.formatTime(e + 604800000, 'YYYY/MM/dd hh:mm')
        });
    },
    getNearestHour() {
        var e = (0, a.cX)();
        return (0, a.dA)(e.year, e.month, e.date, e.hours + 1);
    },
    changeSendTime(e) {
        var { value: t } = (0, a.g)(e);
        var i = t.replace(/-/g, '/');
        this.setData({
            sendTime: i
        });
    },
    openBalanceExplainModal() {
        this.$showModal({
            content: '历史发送失败的短信条数会归还到账户余额',
            showCancel: false,
            confirmText: '我知道了',
            isInPage: true
        });
    },
    frowardSmsLog() {
        (0, a.O)({
            url: a.L.smsRechargeLog
        });
    }
});
</script>
<style>
.gje {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 112rpx;
    padding: 0 32rpx;
}
.gje .lj {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.gje .eok {
    color: #58595b;
    flex: auto;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-left: 48rpx;
    transform: translateY(-1px);
}
.jv {
    background-color: #fff;
    line-height: 1;
    margin-top: 24rpx;
}
.jv .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    padding: 32rpx;
}
.jv .dd {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 28rpx 32rpx;
}
.jv .lj {
    color: #58595b;
    font-size: 30rpx;
}
.jv .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    padding-top: 16rpx;
}
.gjf {
    background-color: #fff;
    margin: 24rpx 0;
}
.gjf .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 1;
    padding: 32rpx;
}
.gjf .t .gjg {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.gjf .t .fly {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-top: 16rpx;
}
.gjf .gjh .gji {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
    position: relative;
}
.gjf .gjh .gji .cw7 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-left: 12rpx;
}
.gjf .gjh .gji ._l {
    align-items: center;
    display: flex;
}
.gjf .gjh .gji .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c209.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    transform: rotate(90deg);
    width: 20rpx;
}
.gjf .gjh .gji .ev.gu {
    transform: rotate(270deg);
}
.gjf .gjh .gji .gjj {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    padding: 32rpx 32rpx 32rpx 40rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.gjf .gjh .gjk .gjl {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx 32rpx 32rpx 80rpx;
}
.gjf .gjh .gjk .gjl .gjm {
    margin-left: 12rpx;
}
.gjn {
    background-color: #fff;
    margin-top: 24rpx;
}
.gjn .gjo {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 1;
    padding: 32rpx;
}
.gjn .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.gjn .h1 {
    color: #9c9c9c;
    font-size: 26rpx;
    padding-top: 16rpx;
}
.gjn .w_ {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gjn .w_,
.gjn .w_ .gjp {
    align-items: center;
    display: flex;
}
.gjn .w_ .gjp {
    flex: 1;
    justify-content: center;
}
.gjn .w_ .tab-item {
    color: #58595b;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
}
.gjn .w_ .tab-item.lz {
    border-bottom: 4rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.gjn .gjq {
    align-items: center;
    display: flex;
    height: 96rpx;
    margin-left: 32rpx;
}
.gjn .gjq:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gjn .gjq .lj {
    width: 218rpx;
}
.gjn .gjq .ciz,
.gjn .gjq .lj {
    color: #58595b;
    font-size: 30rpx;
    line-height: 30rpx;
}
.gjn .gjq .ciz {
    width: 420rpx;
}
.gjn .gjq .ciz.g5 {
    color: #ff6722;
}
.gjn .gjq .c {
    color: #9c9c9c;
}
.gjn .ash {
    align-items: center;
    display: flex;
    height: 96rpx;
    margin-left: 32rpx;
}
.gjn .ash:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gjn .ash .j2 {
    line-height: 30rpx;
    width: 218rpx;
}
.gjn .ash .dd,
.gjn .ash .j2 {
    color: #58595b;
    font-size: 30rpx;
}
.gjn .ash .dd.c3m {
    width: 420rpx;
}
.gjn .ash .c {
    color: #9c9c9c;
}
.gjn .ash .ah4,
.gjn .ash .ckq {
    align-items: center;
    display: flex;
}
.gjn .ash .ckq {
    border: 2rpx solid rgba(0, 0, 0, 0.12);
    border-radius: 8rpx;
    height: 64rpx;
    justify-content: space-between;
    padding: 0 16rpx;
    width: 226rpx;
}
.gjn .ash .ckq.c3o {
    margin-left: 16rpx;
}
.gjn .ash .ckq .ctk {
    color: #ff6722;
    flex-grow: 1;
    font-size: 30rpx;
    height: 64rpx;
    line-height: 64rpx;
    width: 90rpx;
}
.gjn .ash .ckq text {
    color: #636466;
    font-size: 30rpx;
    line-height: 64rpx;
}
.gjn .ash .ckq .kn {
    margin-right: 16rpx;
}
.gjr {
    background-color: #fff;
    margin-top: 24rpx;
}
.gjr .des {
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.gjr .des.gjs {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gjr .des .gjt {
    display: flex;
}
.gjr .des .gjt .gju {
    align-items: center;
    display: flex;
}
.gjr .des .gjt .gju.gjv {
    margin-left: 48rpx;
}
.gjr .des .gjt .gju .gjw {
    margin-left: 12rpx;
}
.gjr .des .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.gjr .des .dl,
.gjr .des .lj {
    font-size: 30rpx;
    line-height: 30rpx;
}
.gjr .des .lj {
    color: #151516;
}
.gjr .des .dl {
    color: #9c9c9c;
}
.gjr .des .gh_ {
    align-items: center;
    display: flex;
}
.gjr .des .d7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c209.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 8rpx;
    width: 20rpx;
}
.gjx {
    background-color: #fff;
    line-height: 1;
    margin-top: 24rpx;
}
.gjx .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    padding: 32rpx;
}
.gjx .gjy {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.gjx .gjy .gjz {
    overflow: hidden;
    position: relative;
}
.gjx .gjy .gjz:not(:first-child)::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 1px;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}
.gjx .gjy .eqj {
    align-items: center;
    display: flex;
    overflow: hidden;
    padding: 32rpx 0;
}
.gjx .gjy .eqj .gp {
    position: relative;
}
.gjx .gjy .eqj .gp::after {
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
.gjx .gjy .eqj .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6599.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin: 0 24rpx 0 32rpx;
    width: 36rpx;
}
.gjx .gjy .eqj .gp.b4- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/28b4.png.slim.png');
}
.gjx .gjy .eqj .gp.b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7d43.png.slim.png');
}
.gjx .gjy .eqj .gj0 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
}
.gjx .gjy .eqj .gj0 .nf {
    border: 1px solid rgba(255, 103, 34, 0.5);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 22rpx;
    line-height: 22rpx;
    margin-left: 4rpx;
    padding: 2rpx;
}
.gjx .gjy .eqj .gj0 .gj1 {
    color: #ff6722;
    font-size: 26rpx;
    margin-left: 4rpx;
}
.gjx .gjy .eqj .gj2 {
    color: #9c9c9c;
    font-size: 26rpx;
    padding-top: 12rpx;
}
.gjx .gjy .eqj .ezc {
    position: relative;
}
.gjx .gjy .eqj .ezc::after {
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
.gjx .gjy .eqj .ezc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0819.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 32rpx;
}
.gjx .gjy .gj3 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-bottom: 18rpx;
    margin-left: 92rpx;
    width: 616rpx;
}
.gjx .gjy .gj3 .gj4 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 36rpx;
    padding: 24rpx 24rpx 10rpx;
}
.gjx .gjy .gj3 .gj5 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: flex-end;
    line-height: 1;
    padding: 0 24rpx 24rpx;
    text-align: center;
}
.gjx .gjy .gj3 .gj5 .d7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c209.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 8rpx;
    width: 20rpx;
}
.gjx .gjy .gj6 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-left: 92rpx;
    padding: 0 0 26rpx;
}
.gjx .gjy .gj6 .ezc {
    position: relative;
}
.gjx .gjy .gj6 .ezc::after {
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
.gjx .gjy .gj6 .ezc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0819.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin: 0 0 0 4rpx;
    width: 32rpx;
}
.gjx .gjy .gj6 v,
.gjx .gjy .gj6 view {
    align-items: center;
    display: flex;
}
.gjx .gjy .gj6 text {
    color: #ff6722;
}
.gjx .gjy .gj7 {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    margin: -8rpx 0 32rpx 92rpx;
    padding: 12rpx 0;
    width: 210rpx;
}
.gjx .gjy .gj7 .c4- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/948a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    width: 30rpx;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.cy5 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
}
.gj8 {
    background-color: #333;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/376a.png.slim.png');
    background-position: 50%;
    background-position: bottom;
    background-repeat: no-repeat;
    background-size: contain;
    background-size: 100%auto;
    bottom: 0;
    height: 100%;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    width: 100%;
    z-index: 2000;
}
.vu {
    padding: 48rpx 0 32rpx !important;
}
.vu .vv {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
}
.vu .vw {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
}
.vu .vx {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
    padding: 0 32rpx;
}
.vu .dh {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 32rpx;
    padding: 32rpx;
    width: 516rpx;
}
.vu .dh .vy {
    display: flex;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 18rpx;
    text-align: left;
}
.vu .dh .vy:first-child {
    margin-top: 0;
}
.vu .dh .vy .lj {
    color: #9c9c9c;
    flex: none;
    width: 160rpx;
}
.vu .dh .vy .dl {
    color: #151516;
    word-break: break-word;
}
.vu .dh .vy .dl.gfm {
    color: #ff6722;
}
.vu .dh .vy .dl.gj9 {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.vu .dh .vy .dl.gj9 .d3_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ade8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 36rpx;
    margin-left: 8rpx;
    width: 36rpx;
}
.vu .dh .vy .dl.gj9 .ghf {
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    margin-left: 16rpx;
}
.ca2 {
    opacity: 0;
    position: absolute;
    width: 1rpx !important;
}
button,
button::after {
    border: none;
    border-radius: 0;
}
</style>
