<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="promotionBlock" v-if="false">
            <v :class="'bqi ' + (sucPopConfig.length > 1 ? 'ah0' : '')" v-if="subPopExtra.localLifeConfig && sucPopConfig.length >= 1">
                <block v-for="(item, index) in sucPopConfig" :key="index">
                    <v @tap.native.stop.prevent="handleGoMyMemberCard" class="bqj" v-if="item.scene === OC_SUC_POP_SCENE.VIP">
                        <e useNew :log="tracking.paySuccessTipOnlyVip" observerClass="dd">
                            <v class="an6">+{{ item.content.convertScore > 999 ? '999…' : item.content.convertScore }}</v>
                            <v>会员成长值</v>
                            <v class="ev"></v>
                        </e>
                    </v>

                    <v @tap.native.stop.prevent="handleGoToPointMall" class="bqj" v-else-if="item.scene === OC_SUC_POP_SCENE.POINT">
                        <e useNew :log="tracking.paySuccessTipOnlyPoint" observerClass="dd">
                            <v class="an6">+{{ item.content.incrPoints > 999 ? '999…' : item.content.incrPoints }}</v>
                            <v>积分</v>
                            <v class="ev"></v>
                        </e>
                    </v>

                    <v @tap.native.stop.prevent="rotate" class="bqj" v-else-if="item.scene === OC_SUC_POP_SCENE.WHEEL">
                        <e useNew :log="tracking.paySuccessTipWheel" observerClass="dd">
                            <v class="an6">+{{ item.content.orderChance }}</v>
                            <v>次抽奖</v>
                            <v class="ev"></v>
                        </e>
                    </v>
                </block>
            </v>
            <block v-else>
                <v class="a3i" v-if="sucPopConfig.length > 1">
                    <block v-for="(item, index) in sucPopConfig" :key="index">
                        <e @onImpr="l8($event, { trackingKey: 'paySuccessTipWheel' })" data-tracking-key="paySuccessTipWheel" v-if="item.scene === OC_SUC_POP_SCENE.WHEEL">
                            <v @tap.native.stop.prevent="rotate" class="bed">
                                <v class="bpu" :style="'background-image: url(' + WHEEL_STYLE_MAP[wheelStyle].payPopIcon + ')'"></v>
                                <v class="bpw">{{ WHEEL_STYLE_MAP[wheelStyle].name }}</v>
                                <v class="bpx">
                                    获得
                                    <text class="bpy">{{ item.content.orderChance }}</text>
                                    次抽奖
                                    <v class="im"></v>
                                </v>
                            </v>
                        </e>

                        <e
                            @onImpr="l8($event, { trackingKey: 'paySuccessTipOnlyPoint' })"
                            data-tracking-key="paySuccessTipOnlyPoint"
                            v-else-if="item.scene === OC_SUC_POP_SCENE.POINT"
                        >
                            <v @tap.native.stop.prevent="handleGoToPointMall" class="bed">
                                <v class="bpv">+{{ item.content.incrPoints > 9999 ? '9999…' : item.content.incrPoints }}</v>
                                <v class="bpw">积分商城</v>
                                <v class="bpx">
                                    去兑换奖品
                                    <v class="im"></v>
                                </v>
                            </v>
                        </e>

                        <e @onImpr="l8($event, { trackingKey: 'paySuccessTipOnlyVip' })" data-tracking-key="paySuccessTipOnlyVip" v-else-if="item.scene === OC_SUC_POP_SCENE.VIP">
                            <v @tap.native.stop.prevent="handleGoMyMemberCard" class="bed">
                                <v class="bpv">+{{ item.content.convertScore > 9999 ? '9999…' : item.content.convertScore }}</v>
                                <v class="bpw">会员成长值</v>
                                <v class="bpx">
                                    当前VIP{{ item.content.vipLevel || 0 }}
                                    <v class="im"></v>
                                </v>
                            </v>
                        </e>
                    </block>
                </v>
                <block v-else-if="sucPopConfig.length === 1">
                    <e @onImpr="l8($event, { trackingKey: 'paySuccessTipOnlyVip' })" data-tracking-key="paySuccessTipOnlyVip" v-if="sucPopConfig[0].scene === OC_SUC_POP_SCENE.VIP">
                        <v @tap.native.stop.prevent="handleGoMyMemberCard" class="bpz">
                            <v class="bp0">
                                <v class="dl">
                                    <text>
                                        会员成长值
                                        <text class="bp1">+{{ sucPopConfig[0].content.convertScore > 99999999 ? '99999999…' : sucPopConfig[0].content.convertScore }}</text>
                                        ，
                                    </text>
                                    <text v-if="sucPopConfig[0].content.isHighestLevel">您已是满级会员</text>
                                    <text v-else-if="!sucPopConfig[0].content.isUpgraded">距下一级还差{{ sucPopConfig[0].content.scoreNextLevel }}</text>
                                    <text v-else>恭喜您已升级!</text>
                                </v>
                                <v class="fq">
                                    <text class="bp2" v-if="sucPopConfig[0].content.vipLevel">
                                        V{{ sucPopConfig[0].content.isHighestLevel ? sucPopConfig[0].content.vipLevel - 1 : sucPopConfig[0].content.vipLevel }}
                                    </text>
                                    <v class="bp4" :style="'width: ' + sucPopConfig[0].content.allWidth + 'rpx'">
                                        <v
                                            class="bp5"
                                            :style="
                                                'width: ' + (sucPopConfig[0].content.isHighestLevel ? sucPopConfig[0].content.allWidth : sucPopConfig[0].content.curWidth) + 'rpx'
                                            "
                                        ></v>
                                    </v>
                                    <text class="bp3">
                                        V{{ sucPopConfig[0].content.isHighestLevel ? sucPopConfig[0].content.vipLevel : (sucPopConfig[0].content.vipLevel || 0) + 1 }}
                                    </text>
                                </v>
                            </v>
                            <a src="wx/dd49" vClass="bp6"></a>
                        </v>
                    </e>
                    <e
                        @onImpr="l8($event, { trackingKey: 'paySuccessTipOnlyPoint' })"
                        data-tracking-key="paySuccessTipOnlyPoint"
                        v-else-if="sucPopConfig[0].scene === OC_SUC_POP_SCENE.POINT"
                    >
                        <v @tap.native.stop.prevent="handleGoToPointMall" class="bqb">
                            <v class="bqc"></v>
                            <v class="bqd">
                                <v class="bqe">
                                    积分商城
                                    <text class="bqf">+{{ sucPopConfig[0].content.incrPoints > 999 ? '999…' : sucPopConfig[0].content.incrPoints }}</text>
                                </v>
                                <v class="bqg">累计积分兑换奖品</v>
                            </v>
                            <v class="bqh">去兑换</v>
                        </v>
                    </e>
                    <e
                        @onImpr="l8($event, { trackingKey: 'paySuccessTipWheel' })"
                        data-tracking-key="paySuccessTipWheel"
                        v-else-if="sucPopConfig[0].scene === OC_SUC_POP_SCENE.WHEEL"
                    >
                        <v class="bp7">
                            <v class="bp8" :style="'background-image: url(' + WHEEL_STYLE_MAP[wheelStyle].payPopIcon + ')'"></v>
                            <v class="bp9">
                                <v class="bp_">{{ WHEEL_STYLE_MAP[wheelStyle].name }}</v>
                                <v class="bp-">
                                    获得
                                    <text class="bpy">{{ sucPopConfig[0].content.orderChance }}</text>
                                    次抽奖机会
                                </v>
                            </v>
                            <v @tap.native="rotate" class="bqa">去抽奖</v>
                        </v>
                    </e>
                </block>
            </block>
        </block>
        <c @close="close($event, { closeTrackKey: 'paySuccessDialogCloseBtn' })" closeType="inner" data-close-track-key="paySuccessDialogCloseBtn">
            <v class="bpa" v-if="hasLadderPriceGoods">
                <f_ :goodsInfo="goodsInfo"></f_>
            </v>
            <v class="bpa" v-else-if="isGroupBuy">
                <gb :orderGroupInfo="orderGroupInfo"></gb>
            </v>
            <v class="bpa" v-else-if="displayType === DISPLAY_TYPE.pointMall">
                <ga></ga>
            </v>
            <v class="bpb" v-else-if="displayType === DISPLAY_TYPE.localLifeServer">
                <gc @goOrderDetail="close"></gc>
            </v>
            <v :class="'bpb ' + (subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS ? 'gc' : '')" v-else>
                <v :class="'bpd ' + (sucPopConfig.length > 0 ? 'has-promotion-block' : '')">
                    <v class="bpc"></v>
                    <v class="bgt">恭喜{{ subActivityType === SUB_ACTIVITY_TYPE.SIGN_UP ? '报名' : '跟团' }}成功</v>
                    <v :class="'bpe ' + (addressInfoVo.showProgress && cmShareData.isFinish ? 'bpj' : '')">
                        <block v-if="addressInfoVo.showProgress">
                            <v class="bpt" v-if="!cmShareData.isFinish">
                                <v class="bbe">
                                    <v class="bo9" :style="'width: ' + cmShareData.progressPercent + '%'"></v>
                                </v>
                                <v class="bo_">{{ cmShareData.progressDesc }}</v>
                            </v>
                        </block>
                        <v class="bpk" v-else-if="subscribeInfo.ownerInfo && showSubscribeBtn">
                            <v class="alu">
                                <a mode="aspectFill" :src="subscribeInfo.ownerInfo.avatar" vClass="g3"></a>
                                <v class="j">{{ formate.ellipsisStr(subscribeInfo.ownerInfo.nickname, 8) }}</v>
                            </v>
                            <e useNew :log="subscribeTracking.subcribeBtn">
                                <v @tap.native="handleSubscribe" class="bj_">订阅团长</v>
                            </e>
                        </v>
                        <block v-else>
                            <j class="bpf" externalClass="bpg">
                                <a :lazyLoad="false" mode="aspectFill" :resizeWidth="130" :src="userInfo.avatar" vClass="bpi"></a>
                            </j>
                            <v class="bph">{{ userInfo.nickName }}</v>
                        </block>
                    </v>
                    <v class="bgv">
                        {{ subActivityType === SUB_ACTIVITY_TYPE.COMMUNITY_PUBLIC ? '分享到群聊，邀请邻居跟团，可以大大提高成团率哦' : '转发到群聊,通知团长你已下单,尽快发货' }}
                    </v>
                    <v class="b-">
                        <button @tap="l7" class="bgw" data-share-position="paysuccess" openType="share">分享到群聊</button>
                        <e
                            class="bpl"
                            :log="tracking.orderSuccessDialogPointEle"
                            v-if="sharePointPopHint && displayType !== DISPLAY_TYPE.mall && subActivityType !== SUB_ACTIVITY_TYPE.ACG_GOODS"
                        >
                            <v>{{ sharePointPopHint }}</v>
                        </e>
                    </v>
                    <v class="bqm" v-if="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS && createOrderRes && createOrderRes.hasFailedSubOrder">
                        <a src="wx/a848" vClass="bqn"></a>
                        <text>商品剩余库存不足，实际下单件数以订单展示为准</text>
                    </v>
                    <!-- parse <template is="promotionBlock" :data="{sucPopConfig:sucPopConfig,WHEEL_STYLE_MAP:WHEEL_STYLE_MAP,OC_SUC_POP_SCENE:OC_SUC_POP_SCENE,wheelStyle:wheelStyle,subPopExtra:subPopExtra}" v-if="subActivityType!==SUB_ACTIVITY_TYPE.ACG_GOODS"></template> -->
                    <block name="promotionBlock" v-if="subActivityType !== SUB_ACTIVITY_TYPE.ACG_GOODS">
                        <v :class="'bqi ' + (sucPopConfig.length > 1 ? 'ah0' : '')" v-if="subPopExtra.localLifeConfig && sucPopConfig.length >= 1">
                            <block v-for="(item, index) in sucPopConfig" :key="index">
                                <v @tap.native.stop.prevent="handleGoMyMemberCard" class="bqj" v-if="item.scene === OC_SUC_POP_SCENE.VIP">
                                    <e useNew :log="tracking.paySuccessTipOnlyVip" observerClass="dd">
                                        <v class="an6">+{{ item.content.convertScore > 999 ? '999…' : item.content.convertScore }}</v>
                                        <v>会员成长值</v>
                                        <v class="ev"></v>
                                    </e>
                                </v>

                                <v @tap.native.stop.prevent="handleGoToPointMall" class="bqj" v-else-if="item.scene === OC_SUC_POP_SCENE.POINT">
                                    <e useNew :log="tracking.paySuccessTipOnlyPoint" observerClass="dd">
                                        <v class="an6">+{{ item.content.incrPoints > 999 ? '999…' : item.content.incrPoints }}</v>
                                        <v>积分</v>
                                        <v class="ev"></v>
                                    </e>
                                </v>

                                <v @tap.native.stop.prevent="rotate" class="bqj" v-else-if="item.scene === OC_SUC_POP_SCENE.WHEEL">
                                    <e useNew :log="tracking.paySuccessTipWheel" observerClass="dd">
                                        <v class="an6">+{{ item.content.orderChance }}</v>
                                        <v>次抽奖</v>
                                        <v class="ev"></v>
                                    </e>
                                </v>
                            </block>
                        </v>
                        <block v-else>
                            <v class="a3i" v-if="sucPopConfig.length > 1">
                                <block v-for="(item, index) in sucPopConfig" :key="index">
                                    <e
                                        @onImpr="l8($event, { trackingKey: 'paySuccessTipWheel' })"
                                        data-tracking-key="paySuccessTipWheel"
                                        v-if="item.scene === OC_SUC_POP_SCENE.WHEEL"
                                    >
                                        <v @tap.native.stop.prevent="rotate" class="bed">
                                            <v class="bpu" :style="'background-image: url(' + WHEEL_STYLE_MAP[wheelStyle].payPopIcon + ')'"></v>
                                            <v class="bpw">{{ WHEEL_STYLE_MAP[wheelStyle].name }}</v>
                                            <v class="bpx">
                                                获得
                                                <text class="bpy">{{ item.content.orderChance }}</text>
                                                次抽奖
                                                <v class="im"></v>
                                            </v>
                                        </v>
                                    </e>

                                    <e
                                        @onImpr="l8($event, { trackingKey: 'paySuccessTipOnlyPoint' })"
                                        data-tracking-key="paySuccessTipOnlyPoint"
                                        v-else-if="item.scene === OC_SUC_POP_SCENE.POINT"
                                    >
                                        <v @tap.native.stop.prevent="handleGoToPointMall" class="bed">
                                            <v class="bpv">+{{ item.content.incrPoints > 9999 ? '9999…' : item.content.incrPoints }}</v>
                                            <v class="bpw">积分商城</v>
                                            <v class="bpx">
                                                去兑换奖品
                                                <v class="im"></v>
                                            </v>
                                        </v>
                                    </e>

                                    <e
                                        @onImpr="l8($event, { trackingKey: 'paySuccessTipOnlyVip' })"
                                        data-tracking-key="paySuccessTipOnlyVip"
                                        v-else-if="item.scene === OC_SUC_POP_SCENE.VIP"
                                    >
                                        <v @tap.native.stop.prevent="handleGoMyMemberCard" class="bed">
                                            <v class="bpv">+{{ item.content.convertScore > 9999 ? '9999…' : item.content.convertScore }}</v>
                                            <v class="bpw">会员成长值</v>
                                            <v class="bpx">
                                                当前VIP{{ item.content.vipLevel || 0 }}
                                                <v class="im"></v>
                                            </v>
                                        </v>
                                    </e>
                                </block>
                            </v>
                            <block v-else-if="sucPopConfig.length === 1">
                                <e
                                    @onImpr="l8($event, { trackingKey: 'paySuccessTipOnlyVip' })"
                                    data-tracking-key="paySuccessTipOnlyVip"
                                    v-if="sucPopConfig[0].scene === OC_SUC_POP_SCENE.VIP"
                                >
                                    <v @tap.native.stop.prevent="handleGoMyMemberCard" class="bpz">
                                        <v class="bp0">
                                            <v class="dl">
                                                <text>
                                                    会员成长值
                                                    <text class="bp1">
                                                        +{{ sucPopConfig[0].content.convertScore > 99999999 ? '99999999…' : sucPopConfig[0].content.convertScore }}
                                                    </text>
                                                    ，
                                                </text>
                                                <text v-if="sucPopConfig[0].content.isHighestLevel">您已是满级会员</text>
                                                <text v-else-if="!sucPopConfig[0].content.isUpgraded">距下一级还差{{ sucPopConfig[0].content.scoreNextLevel }}</text>
                                                <text v-else>恭喜您已升级!</text>
                                            </v>
                                            <v class="fq">
                                                <text class="bp2" v-if="sucPopConfig[0].content.vipLevel">
                                                    V{{ sucPopConfig[0].content.isHighestLevel ? sucPopConfig[0].content.vipLevel - 1 : sucPopConfig[0].content.vipLevel }}
                                                </text>
                                                <v class="bp4" :style="'width: ' + sucPopConfig[0].content.allWidth + 'rpx'">
                                                    <v
                                                        class="bp5"
                                                        :style="
                                                            'width: ' +
                                                            (sucPopConfig[0].content.isHighestLevel ? sucPopConfig[0].content.allWidth : sucPopConfig[0].content.curWidth) +
                                                            'rpx'
                                                        "
                                                    ></v>
                                                </v>
                                                <text class="bp3">
                                                    V{{ sucPopConfig[0].content.isHighestLevel ? sucPopConfig[0].content.vipLevel : (sucPopConfig[0].content.vipLevel || 0) + 1 }}
                                                </text>
                                            </v>
                                        </v>
                                        <a src="wx/dd49" vClass="bp6"></a>
                                    </v>
                                </e>
                                <e
                                    @onImpr="l8($event, { trackingKey: 'paySuccessTipOnlyPoint' })"
                                    data-tracking-key="paySuccessTipOnlyPoint"
                                    v-else-if="sucPopConfig[0].scene === OC_SUC_POP_SCENE.POINT"
                                >
                                    <v @tap.native.stop.prevent="handleGoToPointMall" class="bqb">
                                        <v class="bqc"></v>
                                        <v class="bqd">
                                            <v class="bqe">
                                                积分商城
                                                <text class="bqf">+{{ sucPopConfig[0].content.incrPoints > 999 ? '999…' : sucPopConfig[0].content.incrPoints }}</text>
                                            </v>
                                            <v class="bqg">累计积分兑换奖品</v>
                                        </v>
                                        <v class="bqh">去兑换</v>
                                    </v>
                                </e>
                                <e
                                    @onImpr="l8($event, { trackingKey: 'paySuccessTipWheel' })"
                                    data-tracking-key="paySuccessTipWheel"
                                    v-else-if="sucPopConfig[0].scene === OC_SUC_POP_SCENE.WHEEL"
                                >
                                    <v class="bp7">
                                        <v class="bp8" :style="'background-image: url(' + WHEEL_STYLE_MAP[wheelStyle].payPopIcon + ')'"></v>
                                        <v class="bp9">
                                            <v class="bp_">{{ WHEEL_STYLE_MAP[wheelStyle].name }}</v>
                                            <v class="bp-">
                                                获得
                                                <text class="bpy">{{ sucPopConfig[0].content.orderChance }}</text>
                                                次抽奖机会
                                            </v>
                                        </v>
                                        <v @tap.native="rotate" class="bqa">去抽奖</v>
                                    </v>
                                </e>
                            </block>
                        </block>
                    </block>
                </v>
                <e useNew @onImpr="handleAssistOrderImpr" v-if="subPopExtra.assistOrderFreeContent.hasContent">
                    <v @tap.native="onAssistOrderFree" class="bqk"></v>
                </e>
                <cs externalClass="bql" :onShowRefresh="false" :publicNumber="publicNumber" :userNo="userInfo.userNo" v-if="subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS"></cs>
            </v>
        </c>
        <bp @onSubscribeChange="onSubscribeChange($event, { tagId: 'follow' })" id="follow" :locationSubscribeMessage="$gray.locationSubscribeMessage" useExternal="0"></bp>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import j from '../../e/b6/b';
import __wtu_imp_e from '../../e/b1/b';
import f_ from './na';
import ga from './nc';
import gb from './m9';
import gc from './nb';
import cs from '../../mainAsy/a/ci';
import bp from '../../e/bf/a';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../c');
var r = require('./fe.js');
var t = require('./fr.js');
var s = require('./fu.js');
require('../../n/bh/a');
var a = require('./av.js');
var i = require('./k0.js');
var o = {
    subcribeBtn: 8520834
};
(0, e.p)({
    b: [
        (0, e.bI)({
            mapState: {
                userInfo: e.bL
            }
        })
    ],
    p: {
        ownerUserNo: [0, ''],
        sucPopConfig: [
            4,
            [],
            function (e) {
                e.forEach((e) => {
                    if (e.scene === r.O.POINT && e.content.shareAfterOrderIncrPoints > 0) {
                        this.s({
                            sharePointPopHint: '积分再+' + e.content.shareAfterOrderIncrPoints
                        });
                    } else {
                        if (e.scene === r.O.USER_SUBSCRIBE) {
                            this.s({
                                subscribeInfo: e.content
                            });
                        }
                    }
                });
            }
        ],
        subPopExtra: [3, {}],
        cmShareData: [3, {}],
        isGroupBuy: [2],
        orderGroupInfo: [3, {}],
        wheelStyle: [1, t.W.wheel],
        subActivityType: [1, e.S.NORMAL],
        hasLadderPriceGoods: [2, false],
        goodsInfo: [3, {}],
        displayType: [1],
        addressInfoVo: [3, {}],
        activityNo: [0, ''],
        trackingInfo: [3, {}],
        createOrderRes: [3, {}]
    },
    d: {
        OC_SUC_POP_SCENE: r.O,
        SUB_ACTIVITY_TYPE: e.S,
        DISPLAY_TYPE: e.bG,
        WHEEL_STYLE_MAP: s.W,
        sharePointPopHint: '',
        tracking: a.t,
        showSubscribeBtn: true,
        subscribeInfo: {},
        subscribeTracking: o,
        $gray: {
            locationSubscribeMessage: false
        },
        publicNumber: e.bJ.ACG_PAY_SUCCESS_POP,
        acgInviteDisplay: false
    },
    followComponent: null,
    attached() {
        var { activityNo: r } = this;
        var t = i.g.call(this, 'orderSuccessDialogEle');
        var s = i.g.call(this, 'orderSuccessDialogShareEle');
        if (t) {
            this.$impr({
                page_el_sn: t,
                extParams: {
                    activity_no: r || (0, e.k)(this, '$currentPage.$query.collection_activity_no')
                }
            });
        }
        if (s) {
            this.$impr({
                page_el_sn: s,
                extParams: {
                    activity_no: r || (0, e.k)(this, '$currentPage.$query.collection_activity_no')
                }
            });
        }
    },
    m: {
        close: function (r) {
            var { closeTrackKey: t } = (0, e.g)(r);
            var s = t && i.g.call(this, t);
            this.$click({
                page_el_sn: s
            });
            this.t('close');
        },
        rotate() {
            this.$click({
                page_el_sn: a.t.paySuccessTipWheel
            });
            var { $query: r = {} } = this.$currentPage || {};
            var { displayType: t } = this;
            var s = getCurrentPages() || [];
            var i = (s[s.length - 2] || {}).route || '';
            var o = (s[s.length - 1] || {}).route || '';
            if ('/' + i === e.L.activity || '/' + i === e.L.chainDetail || '/' + o === e.L.activity || '/' + o === e.L.chainDetail) {
                e.J.trigger(208, {
                    showLwPopDialog: true
                }),
                    this.t('back');
            } else {
                (0, e.bK)(r.collection_activity_no, {
                    displayType: t
                });
            }
        },
        handleGoMyMemberCard() {
            this.$click({
                page_el_sn: a.t.paySuccessTipOnlyVip
            });
            var { ownerUserNo: r } = this;
            if (r) {
                (0, e.O)({
                    url: e.L.myMembershipCards,
                    params: {
                        group_owner_user_no: r
                    }
                });
            }
        },
        handleGoToPointMall() {
            this.$click({
                page_el_sn: a.t.paySuccessTipOnlyPoint
            });
            var { ownerUserNo: r } = this;
            if (r) {
                (0, e.T)({
                    pageName: 'ktt_point_mall',
                    params: {
                        owner_user_no: r
                    }
                });
            }
        },
        l8(r) {
            var { trackingKey: t } = (0, e.g)(r);
            this.$impr({
                page_el_sn: a.t[t]
            });
        },
        handleSubscribe() {
            var { $gray: e } = this;
            if (!e.locationSubscribeMessage) {
                return this.onSubscribeChange();
            }
            this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
            if (this.followComponent) {
                this.followComponent.s({
                    isFollow: true,
                    hasFollow: true
                });
                this.followComponent.handleFollow();
            }
            this.$click({
                page_el_sn: o.subcribeBtn
            });
        },
        onSubscribeChange() {
            this.s({
                showSubscribeBtn: false
            });
        },
        l7() {
            this.t('onShareOrderReport');
        },
        handleAssistOrderImpr() {
            var { subPopExtra: e } = this;
            var { parentOrderSn: r } = e.assistOrderFreeContent || {};
            this.$impr({
                page_el_sn: 9667015,
                extParams: {
                    parent_order_sn: r
                }
            });
        },
        onAssistOrderFree() {
            var { subPopExtra: r } = this;
            var { parentOrderSn: t, assistOrderFreeSn: s } = r.assistOrderFreeContent || {};
            this.$click({
                page_el_sn: 9667015,
                extParams: {
                    parent_order_sn: t
                }
            });
            (0, e.O)({
                url: e.L.luckyOrderToC,
                params: {
                    parent_order_sn: t,
                    assist_order_free_sn: s,
                    is_need_start: 1
                }
            });
        }
    }
});
</script>
<style>
@keyframes breath {
    0% {
        transform: scale(1);
    }
    50% {
        transform: scale(0.9);
    }
}
.bpa {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 48rpx 0;
}
.bpa,
.bpb {
    position: relative;
    width: 654rpx;
}
.bpb.gc .bpc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1f42.png.slim.png') !important;
}
.bpb .bpd {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 40rpx;
    width: 100%;
}
.bpb .bpd .bpc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8eda.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
.bpb .bpd .bgt {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    margin: 28rpx 0 40rpx;
    text-align: center;
    width: 100%;
}
.bpb .bpd .bgv {
    color: #58595b;
    font-size: 28rpx;
    text-align: center;
    width: 100%;
}
.bpb .bpd .bpe {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-bottom: 24rpx;
    width: 100%;
}
.bpb .bpd .bpe .bpf {
    margin-right: 16rpx;
}
.bpb .bpd .bpe .bpg {
    display: flex;
    height: 64rpx;
    width: 64rpx;
}
.bpb .bpd .bpe .bph {
    color: #151516;
    font-size: 28rpx;
    max-width: 480rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bpb .bpd .bpe .bpi {
    border-radius: 4rpx;
    height: 64rpx;
    width: 64rpx;
}
.bpb .bpd .bpe.bpj {
    margin-bottom: -12rpx;
}
.bpb .bpd .bpe .bpk {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 4px;
    display: flex;
    font-size: 28rpx;
    height: 72rpx;
    justify-content: space-between;
    padding: 12rpx;
    width: 100%;
}
.bpb .bpd .bpe .bpk .alu {
    align-items: center;
    display: flex;
}
.bpb .bpd .bpe .bpk .alu .g3 {
    border-radius: 2px;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.bpb .bpd .bpe .bpk .bj_ {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 4px;
    color: #fff;
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    text-align: center;
    width: 128rpx;
}
.bpb .bpd .b- {
    position: relative;
    width: 100%;
}
.bpb .bpd .b- .bgw {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    margin: 38rpx auto auto;
    text-align: center;
    width: 100%;
}
.bpb .bpd .b- .bpl {
    background: #ff6722;
    border: 2rpx solid #fff;
    border-radius: 80rpx 100rpx 100rpx 0;
    color: #fff;
    font-size: 24rpx;
    left: 350rpx;
    padding: 0 8rpx;
    position: absolute;
    text-align: center;
    top: 18rpx;
}
.bpt {
    align-items: center;
    display: flex;
}
.bpt .bbe {
    background-color: #ececec;
    border-radius: 14rpx;
    height: 16rpx;
    margin-right: 8rpx;
    overflow: hidden;
    position: relative;
    width: 300rpx;
}
.bpt .bbe .bo9 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 14rpx;
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
}
.bpt .bo_ {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.a3i {
    display: flex;
    height: 188rpx;
    justify-content: center;
    margin-bottom: 16rpx;
    margin-top: 48rpx;
    width: 558rpx;
}
.a3i .bed {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bb18.png.slim.png');
    flex-direction: column;
    height: 188rpx;
    margin: 0 12rpx;
    width: 170rpx;
}
.a3i .bed,
.a3i .bed .bpu {
    align-items: center;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
}
.a3i .bed .bpu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3549.png.slim.png');
}
.a3i .bed .bpu,
.a3i .bed .bpv {
    height: 84rpx;
    justify-content: center;
    margin-top: 10rpx;
    width: 106rpx;
}
.a3i .bed .bpv {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 36rpx;
    font-weight: 500;
    line-height: 40rpx;
}
.a3i .bed .bpw {
    color: #685233;
    font-size: 26rpx;
    font-weight: 500;
    line-height: 26rpx;
    margin-top: 2rpx;
}
.a3i .bed .bpx {
    align-items: center;
    color: #685233;
    display: flex;
    font-size: 22rpx;
    font-weight: 400;
    line-height: 22rpx;
    margin-top: 14rpx;
}
.a3i .bed .bpx .bpy {
    color: #ff6722;
    font-weight: 500;
    margin: 0rpx 2rpx;
}
.a3i .bed .bpx .im {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/932b.png.slim.png');
    background-position: 50%;
    height: 36rpx;
    width: 20rpx;
}
.a3i .bed .bpx .im,
.bpz {
    background-repeat: no-repeat;
    background-size: contain;
}
.bpz {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/346a.png.slim.png');
    display: flex;
    height: 128rpx;
    justify-content: space-between;
    margin-top: 32rpx;
    padding: 0 20rpx 0 36rpx;
    width: 558rpx;
}
.bpz .bp0 .dl {
    color: #6a4f3d;
    font-size: 28rpx;
    font-weight: 500;
    height: 32rpx;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 472rpx;
}
.bpz .bp0 .dl .bp1 {
    color: #ff6722;
    font-weight: 500;
    margin: 0rpx 4rpx;
}
.bpz .bp0 .fq {
    align-items: center;
    display: flex;
    margin-top: 14rpx;
}
.bpz .bp0 .fq text {
    color: #685233;
    font-size: 24rpx;
    font-weight: 500;
}
.bpz .bp0 .fq .bp2 {
    color: #6a4f3d;
}
.bpz .bp0 .fq .bp3 {
    color: #765945;
    opacity: 0.4;
}
.bpz .bp0 .fq .bp4 {
    background: rgba(0, 0, 0, 0.08);
    border-radius: 12rpx;
    height: 12rpx;
    margin-left: 8rpx;
    margin-right: 8rpx;
}
.bpz .bp0 .fq .bp4 .bp5 {
    background: #9b7948;
    border-radius: 12rpx;
    height: 12rpx;
}
.bpz .bp6 {
    height: 40rpx;
    width: 20rpx;
}
.bp7 {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8c41.png.slim.png');
    background-size: 558rpx 128rpx;
    border-radius: 8rpx;
    display: flex;
    margin-top: 32rpx;
    position: relative;
    width: 558rpx;
}
.bp7,
.bp7 .bp8 {
    background-repeat: no-repeat;
    height: 128rpx;
}
.bp7 .bp8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2079.png.slim.png');
    background-position: 50%;
    background-size: contain;
    width: 154rpx;
}
.bp7 .bp9 {
    color: #685233;
    display: flex;
    flex-direction: column;
    margin-left: 12rpx;
}
.bp7 .bp9 .bp_ {
    font-size: 30rpx;
    font-weight: 500;
}
.bp7 .bp9 .bp- {
    font-size: 28rpx;
    font-weight: 400;
}
.bp7 .bp9 .bp- .bpy {
    color: #ff6722;
    font-weight: 500;
    margin: 0rpx 4rpx;
}
.bp7 .bqa {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5664.png.slim.png');
    background-size: contain;
    color: #fff;
    font-size: 26rpx;
    font-weight: 500;
    height: 52rpx;
    justify-content: center;
    position: absolute;
    right: 24rpx;
    top: 50%;
    transform: translateY(-50%);
    width: 128rpx;
}
.bp7 .bqa,
.bqb {
    align-items: center;
    background-repeat: no-repeat;
    display: flex;
}
.bqb {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f046.png.slim.png');
    background-size: 100% 100%;
    border-radius: 8rpx;
    height: 128rpx;
    margin-top: 32rpx;
    width: 558rpx;
}
.bqb .bqc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c650.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 128rpx;
    width: 154rpx;
}
.bqb .bqd {
    color: #685233;
    display: flex;
    flex-direction: column;
    margin-left: 12rpx;
}
.bqb .bqd .bqe {
    font-size: 30rpx;
    font-weight: 500;
}
.bqb .bqd .bqe .bqf {
    color: #ff6722;
    margin-left: 4rpx;
}
.bqb .bqd .bqg {
    font-size: 28rpx;
    font-weight: 400;
}
.bqb .bqh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3d4a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    color: #fff;
    font-size: 26rpx;
    font-weight: 500;
    height: 52rpx;
    justify-content: center;
    margin-left: 20rpx;
    width: 128rpx;
}
.bqb .bqh,
.bqi {
    align-items: center;
    display: flex;
}
.bqi {
    justify-content: space-between;
    margin-top: 24rpx;
    width: 100%;
}
.bqi .bqj {
    background-color: #fcf6e6;
    border-radius: 8rpx;
    height: 58rpx;
    width: 100%;
}
.bqi .bqj .dd {
    align-items: center;
    color: #685233;
    display: flex;
    font-size: 26rpx;
    font-weight: 700;
    justify-content: center;
    white-space: nowrap;
}
.bqi .bqj .dd .an6 {
    color: #ff6722;
}
.bqi .bqj .dd .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/31a5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 2rpx;
    width: 18rpx;
}
.bqi.ah0 .bqj {
    width: calc((100% - 16rpx) / 2);
}
.bqk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8b48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
    height: 136rpx;
    margin: 24rpx auto 0;
}
.bqk,
.bql {
    width: 654rpx;
}
.bql {
    margin: 16rpx auto 0;
}
.bqm {
    align-items: center;
    display: flex;
    margin-top: 26rpx;
}
.bqm .bqn {
    display: block;
    height: 30rpx;
    margin-right: 2rpx;
    width: 30rpx;
}
.bqm text {
    color: #ff6722;
    font-size: 22rpx;
    font-weight: 500;
}
@import '@/packageToC/$/l6.css';
</style>
