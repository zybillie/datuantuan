<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="bubble-item" v-if="false">
            <v class="q">
                <v class="cwu">
                    <a :src="item.avatar"></a>
                </v>
                <v class="gn">
                    <v class="j2">{{ item.nickName }}</v>
                    <v class="g5">
                        已赚
                        <text>¥{{ item.rewardStr }}</text>
                    </v>
                </v>
            </v>
        </block>
        <r style="display: contents">
            <el :showHeader="false"></el>
            <v class="be5" v-if="pageInited">
                <v class="cbt">
                    <a @tap.native="goRule" src="wx/5a09" vClass="b_4"></a>
                    <v class="c7f">快团团已发出奖金¥{{ totalReward }}</v>
                    <b @bubbleChange="handleBubbleChange" bubbleClass="f" :bubbleList="bubbleList" :turnIntervalTime="100000" v-if="bubbleList.length > 0">
                        <v :class="'g ' + (isSkuEternity ? 'n' : '')">
                            <a :src="curBubble.avatar" vClass="h" v-if="!!curBubble.avatar"></a>
                            <block v-if="!!curBubble.avatarList">
                                <v class="apc" v-for="(item, index) in curBubble.avatarList" :key="index">
                                    <a :src="item" vClass="h"></a>
                                </v>
                            </block>
                            <v class="i">
                                <v class="k" v-if="curBubble.bindTime">{{ curBubble.nickname + ' ' + curBubble.timeStr }}前绑定了1位新团长</v>
                                <v class="k" v-if="curBubble.awardTime">
                                    {{ curBubble.nickname + ' ' + curBubble.timeStr }}前赚了
                                    <text class="c8f">￥{{ curBubble.predictBonus / 100 }}</text>
                                </v>
                                <v class="k" v-if="curBubble.curMonthAwardCount">
                                    本月已有
                                    <text class="c8f">{{ curBubble.curMonthAwardCount }}</text>
                                    人赚得奖励
                                </v>
                            </v>
                        </v>
                    </b>
                    <v class="c7c">
                        <v @tap.native="goRule($event, { section: 'one' })" class="c7d" data-section="one"></v>
                        <v @tap.native="goRule($event, { section: 'two' })" class="c7e" data-section="two"></v>
                    </v>
                </v>
                <block v-if="hasBound === BOUND_STATUS.EMPTY">
                    <v class="c7g">
                        <v class="c7h">
                            <v class="t">
                                <v class="c7i"></v>
                                <v class="d4">{{ totalUserCnt }}名团长正在参与活动赚钱</v>
                                <v class="c7j"></v>
                            </v>
                            <v class="c7k">
                                <v class="h9" v-if="bubblesLine1.length > 0">
                                    <!-- parse <template is="bubble-item" :data="{item:item}" v-for="(item,index) in (bubblesLine1)" :key="index"></template> -->
                                    <block name="bubble-item" v-for="(item, index) in bubblesLine1" :key="index">
                                        <v class="q">
                                            <v class="cwu">
                                                <a :src="item.avatar"></a>
                                            </v>
                                            <v class="gn">
                                                <v class="j2">{{ item.nickName }}</v>
                                                <v class="g5">
                                                    已赚
                                                    <text>¥{{ item.rewardStr }}</text>
                                                </v>
                                            </v>
                                        </v>
                                    </block>
                                </v>
                                <v class="h9" v-if="bubblesLine2.length > 0">
                                    <!-- parse <template is="bubble-item" :data="{item:item}" v-for="(item,index) in (bubblesLine2)" :key="index"></template> -->
                                    <block name="bubble-item" v-if="false" v-for="(item, index) in bubblesLine2" :key="index">
                                        <v class="q">
                                            <v class="cwu">
                                                <a :src="item.avatar"></a>
                                            </v>
                                            <v class="gn">
                                                <v class="j2">{{ item.nickName }}</v>
                                                <v class="g5">
                                                    已赚
                                                    <text>¥{{ item.rewardStr }}</text>
                                                </v>
                                            </v>
                                        </v>
                                    </block>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="c7n"></v>
                    <a mode="widthFix" src="wx/d641" vClass="c7l"></a>
                    <a @tap.native="clickMore" mode="widthFix" src="wx/c27e" vClass="c7m"></a>
                    <t deltaHeight="162"></t>
                </block>
                <block v-if="hasBound === BOUND_STATUS.BOUNDED">
                    <v class="c7o">
                        <v class="c7p">
                            <v class="b_6">
                                <v @tap.native="openReceivedRewardPanel" class="left">
                                    <v class="dl">
                                        已到账奖励
                                        <v class="d"></v>
                                    </v>
                                    <v class="g5">
                                        ¥
                                        <text>{{ arrivedBonusStr }}</text>
                                    </v>
                                </v>
                                <v @tap.native="openMonthRewardPanel" class="right">
                                    <v class="dl">
                                        {{ displayMonth }}月预估新增奖励
                                        <v class="d"></v>
                                    </v>
                                    <v class="g5">
                                        ¥
                                        <text>{{ mergedMonthBonusStr }}</text>
                                    </v>
                                </v>
                            </v>
                            <v>每月月初结算上月奖励，自动打款到账户，数据次日更新</v>
                        </v>
                    </v>
                    <v class="c7q">
                        <v class="t">
                            <v class="bk6">
                                <text>提醒团长卖货，赚更多奖励</text>
                                <a @tap.native="goRule($event, { section: 'one' })" data-section="one" src="wx/33e6"></a>
                            </v>
                            <v class="c7r">
                                累计绑定: {{ historyInviteTotal }}人，{{ displayMonth }}月新增: {{ monthInviteTotal }}人，已解绑: {{ invalidInviteTotal }}人
                                <v @tap.native="showSortRuleDialog" class="c7s"></v>
                            </v>
                        </v>
                        <v class="h6" :style="'top: ' + navBarHeight + 'px'">
                            <v
                                @tap.native="switchTab($event, { type: item })"
                                :class="'tab-item ' + (currentActiceBoundListMemberType === item ? 'lz' : '')"
                                :data-type="item"
                                v-for="(item, index) in TABS"
                                :key="index"
                            >
                                <v class="by5">
                                    <v class="dl">
                                        {{ BOUND_LIST_MEMBER_TYPE[item].text }}
                                        <v class="c7t" v-if="currentActiceBoundListMemberType === item && currentActiceBoundListTotal >= 0">({{ currentActiceBoundListTotal }})</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v class="list-container">
                            <s @loadMore="loadMoreInviteActivityDetailV2" :hasMore="hasMore" noMoreBgColor="#fff" noMoreText="" :rootMargin="200" v-if="list.length > 0">
                                <v class="ack" v-for="(item, index) in list" :key="index">
                                    <v class="gn">
                                        <v class="c7u">
                                            <v class="cwu">
                                                <a :src="item.userInfo.avatar"></a>
                                            </v>
                                            <v class="right">
                                                <v class="j2">
                                                    <text>{{ item.userInfo.nickname }}</text>
                                                    <v @tap.native="goChat($event, { userNo: item.userInfo.userNo })" class="e5" :data-user-no="item.userInfo.userNo"></v>
                                                </v>
                                                <v class="c70" v-if="isIneffectType">
                                                    <v :class="'c71 __' + item.ineffectiveProtectState.type">{{ item.ineffectiveProtectState.tag }}</v>
                                                </v>
                                                <v class="c7v" v-if="!isIneffectType">
                                                    {{ displayMonth }}月预估奖励：
                                                    <text>¥{{ item.totalBonusStr }}</text>
                                                </v>
                                            </v>
                                        </v>
                                        <v class="c7w">
                                            <v class="c79">
                                                <button class="btn c7x" :data-invite-action="inviteAction.LEARNING_ENTER" openType="share">分享课程</button>
                                                <button @tap="handleTabShare" class="btn c7_" v-if="!isExpiredType">提醒卖货</button>
                                            </v>
                                            <v class="c7y">有效期至:{{ item.expireTimeStr }}</v>
                                        </v>
                                    </v>

                                    <v class="c7z" v-if="isIneffectType">
                                        <v class="c70">
                                            <v class="c72">{{ item.ineffectiveProtectState.text }}</v>
                                        </v>
                                    </v>

                                    <v @tap.native="openMissionPanel($event, { missionData: item })" class="ah-" :data-mission-data="item" v-if="isEffective && item.taskStr">
                                        <v>
                                            {{ item.taskStr }}
                                            <text v-if="item.taskAmountStr">{{ item.taskAmountStr }}</text>
                                        </v>
                                        <v class="d"></v>
                                    </v>
                                </v>
                            </s>
                            <v class="tt" v-else>
                                <bw :hintText="'暂无' + BOUND_LIST_MEMBER_TYPE[currentActiceBoundListMemberType].text + '的绑定'" type="order"></bw>
                            </v>
                        </v>
                        <t deltaHeight="162"></t>
                    </v>
                </block>
                <v class="tl">
                    <v class="aut">
                        新团长: 历史未有过售出订单且未被绑定的用户
                        <block v-if="hasBound === BOUND_STATUS.BOUNDED">
                            <a src="wx/1148" vClass="c77"></a>
                            <text @tap="switchShowFindNewOwners" class="c76">如何发掘新团长</text>
                            <a src="wx/8778" vClass="c78"></a>
                        </block>
                    </v>
                    <v class="by5">
                        <button @tap="handleTabShare" class="btn c73">
                            <v class="lq">方式1</v>
                            直接邀请新团长
                        </button>
                        <e @onImpr="handleinviteHelpSellBtnImpr">
                            <button @tap="handleInviteHelpSell" class="btn c73">
                                <v class="lq">方式2</v>
                                推荐供货给新团长
                            </button>
                        </e>
                    </v>
                    <t></t>
                </v>
            </v>
            <ka @close="closeMissionPanel" @innerTabShare="innerTabShare" :displayMonth="displayMonth" :missionData="missionPanelData" :show="showMissionPanel"></ka>
            <kb @close="closeMonthRewardPanel" :displayMonth="displayMonth" :show="showMonthRewardPanel"></kb>
            <kc @close="closeReceivedRewardPanel" :show="showReceivedRewardPanel"></kc>
            <al @close="_hideInviteSuccessDialog" @onInviteMore="showInviteSharePanel" :bizToastData="_latestBindInfo" v-if="_inviteSuccessDialogVisible"></al>
            <eu newVersion @close="hideInviteSharePanel" :shareParams="shareParams" :show="inviteSharePanelVisible"></eu>
            <c @close="hideSortRuleDialog" :showClose="false" v-if="sortRuleDialogVisible">
                <v class="c74">
                    <v class="t">新团长状态说明</v>
                    <scroll-view scrollY class="arz">
                        <v class="b7f">1.已生效</v>
                        <v class="dd">新团长产生过有效的订单，则视为已生效的绑定</v>
                        <v class="b7f">2.未生效</v>
                        <v class="dd">新团长未产生过有效的订单，则视为未生效的绑定</v>
                        <v class="b7f c75">保护期</v>
                        <v class="dd">每个新团长自绑定日起，有7天的保护期，保护期期间不会被别人抢绑；保护期内，新团长若产生有效订单则永久不会被其他人抢绑</v>
                        <v class="b7f c75">非保护期</v>
                        <v class="dd">新团长过了7天保护期后，仍然未产生订单，则处于非保护期。非保护期内团长随时可能被他人抢绑，但只要产生过有效订单则永久不会被其他人抢绑</v>
                        <v class="b7f">3.已失效</v>
                        <v class="dd">产生过有效订单的新团长，绑定90天后视为已失效，不再贡献奖励</v>
                        <v class="b7f">4.已解绑</v>
                        <v class="dd">未产生过有效订单的新团长，绑定7天后可被其他人抢绑，被抢绑后与你解除绑定；绑定90天后仍无订单，也会自动与你解除绑定</v>
                        <v class="v4"></v>
                    </scroll-view>
                    <v @tap.native="hideSortRuleDialog" class="fp">知道了</v>
                </v>
            </c>
            <p @close="switchShowFindNewOwners" :show="showFindNewOwners" title="如何发掘新团长？ ">
                <v class="c7-" slot="body">
                    <v class="c8b">
                        <text class="c8c">1.以下6种类型更容易发展为有潜力的新团长哦</text>
                        <v>
                            <text class="c8c">2.发送邀请链接的同时，也可以分享给TA行业案例，以方便其更好更快得了解快团团优势</text>
                            <text @tap="clickMore" class="c8d">查看行业案例</text>
                            <a src="wx/6d26" vClass="c8e"></a>
                        </v>
                    </v>
                    <a mode="widthFix" src="wx/78c8" vClass="c8a"></a>
                    <hw @confirm="switchShowFindNewOwners" okText="知道了" type="confirm"></hw>
                </v>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
var n = require('../../$/am');
var r = require('../../$/ah');
var { navBarHeight: s } = (0, t.H)();
var o = (i) =>
    e(
        e({}, i),
        {},
        {
            rewardStr: t.N.price(i.reward, 100)
        }
    );
(0, i.p)({
    pageProperties: a.b9,
    mixins: [t.gZ],
    data: {
        navBarHeight: s,
        BOUND_LIST_MEMBER_TYPE: a.ba,
        TABS: Object.keys(a.ba),
        currentActiceBoundListMemberType: 'EFFECTIVE',
        currentActiceBoundListTotal: -1,
        isEffective: false,
        isIneffectType: false,
        isExpiredType: false,
        BOUND_STATUS: a.bb,
        pageInited: false,
        hasBound: a.bb.EMPTY,
        totalReward: 0,
        totalUserCnt: 0,
        bubblesLine1: [],
        bubblesLine2: [],
        arrivedBonus: 0,
        mergedMonthBonus: 0,
        arrivedBonusStr: '',
        mergedMonthBonusStr: '',
        historyInviteTotal: 0,
        monthInviteTotal: 0,
        invalidInviteTotal: 0,
        list: [],
        ladderStatus: a.bc.EMPTY,
        ownerUserNo: '',
        shareSupplyActivityNo: '',
        helpSellTicket: '',
        helpSellShareImage: '',
        helpSellshareText: '',
        missionPanelData: {},
        showMissionPanel: false,
        sharePanelParams: a.bd,
        shareImage: {},
        inviteAction: t.f6,
        inviteSharePanelVisible: false,
        sortRuleDialogVisible: false,
        page: 1,
        hasMore: true,
        displayMonth: '本',
        _inviteSuccessDialogVisible: false,
        _latestBindInfo: {},
        freqShowStore: {
            inviteMakeMoneyV4: false
        },
        hasOfficialRecAuth: false,
        shareParams: {},
        showFindNewOwners: false,
        bubbleList: [],
        curBubble: {}
    },
    captainName: '',
    inviteAction: '',
    fetching: false,
    onLoad() {
        this.initData();
    },
    initData: (0, t._)(function () {
        var that = this;
        (0, t.g4)();
        that.initOwnerUserNo();
        that.getBindRewardTop();
        that.fetchBubble();
        return (0, t.f)(that.getInviteActivityInfoV2(), function () {
            that.initInviteHelpSeller();
            that.fetchOfficialRecAuth();
        });
    }),
    fetchOfficialRecAuth: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/ktt_marketing/bind/official_rec_auth',
                    method: 'POST',
                    $e: true,
                    $c: true
                })
                .catch(() => null),
            function (t) {
                var i = t ? t.result : {};
                var { hasAuth: a } = i || {};
                that.setData({
                    hasOfficialRecAuth: !!a
                });
            }
        );
    }),
    initInviteHelpSeller: (0, t._)(function () {
        var that = this;
        var { shareSupplyActivityNo: i, ownerUserNo: a } = that;
        if (i) {
            return (0, t.f)(
                that.$generalShareTicket(
                    {
                        data: {
                            shareScene: 5,
                            collectionActivityNo: i,
                            params: {
                                _x_group_user_no: a || ''
                            }
                        }
                    },
                    false
                ),
                function (t) {
                    var { result: i } = t || {};
                    if (i) {
                        var { ticket: a, imageUrl: n, shareText: r } = i;
                        that.setData({
                            helpSellTicket: a,
                            helpSellShareImage: n,
                            helpSellshareText: r
                        });
                        that.checkNeedShowSharePanel();
                    }
                }
            );
        }
        that.checkNeedShowSharePanel();
    }),
    checkNeedShowSharePanel() {
        var { is_from_invite_success: e } = this.$query;
        if (parseInt(e, 10)) {
            this.showInviteSharePanel();
        }
    },
    initOwnerUserNo: (0, t._)(function () {
        var that = this;
        var i = (0, t.c7)();
        var a = that.$getCurrentProxyUserNo() || i.userNo || '';
        that.setData({
            ownerUserNo: a
        });
        if (that.$getCurrentProxyUserNo() || !i.nickName) {
            return (0, t.A)(n.g, function (t) {
                var { result: i } = t;
                that.captainName = (i && i.nickName) || '';
            });
        }
        that.captainName = i.nickName;
    }),
    getInviteActivityInfoV2: (0, t._)(function () {
        var that = this;
        return (0, t.G)(
            (0, t.o)(
                function () {
                    return (0, t.f)(that.$baseRequest(e({}, a.bf)), function (e) {
                        var { hasBound: n = a.bb.EMPTY, mergedMonthBonus: r = 0, arrivedBonus: s = 0, shareSupplyActivityNo: o, hasBindRelaBeforeV4: l } = e || {};
                        that.setData({
                            pageInited: true,
                            hasBound: n,
                            mergedMonthBonus: r,
                            arrivedBonus: s,
                            mergedMonthBonusStr: t.N.price(r, 100),
                            arrivedBonusStr: t.N.price(s, 100),
                            shareSupplyActivityNo: o
                        });
                        return (0, t.D)(function () {
                            if (n) {
                                that.loadMoreInviteActivityDetailV2();
                                that.ckeckInitDialog();
                                return (0, t.D)(function () {
                                    if (l) {
                                        return (0, t.f)(that.checkFrequencyShow('inviteMakeMoneyV4'), function () {
                                            if (that.freqShowStore.inviteMakeMoneyV4) {
                                                that.$showModal({
                                                    title: '活动规则更新',
                                                    content:
                                                        '自2024年6月6日起, 活动全新升级, 新活动奖励力度加大, 历史绑新团长奖励以老活动奖励规则为准, 按每个新团长的绑定时间点区分, 详见活动规则',
                                                    showCancel: false,
                                                    confirmText: '知道了'
                                                }).then(() => {
                                                    that.hideFrequencyShow('inviteMakeMoneyV4');
                                                });
                                                that.$impr({
                                                    page_el_sn: 9027983
                                                });
                                            }
                                        });
                                    }
                                });
                            }
                        });
                    });
                },
                function (e) {
                    var { errorMsg: t } = e || {};
                    if (t) {
                        that.$showToast({
                            title: t
                        });
                    }
                }
            )
        );
    }),
    getBindRewardTop() {
        this.$baseRequest(e({}, a.be))
            .then((e) => {
                var { totalReward: t = 0, totalUserCnt: i, bindRewardTopList: a } = e || {};
                var n = {
                    totalReward: parseInt(t + '', 10) || '',
                    totalUserCnt: i
                };
                a.length >= 10 ? ((n.bubblesLine1 = a.splice(0, Math.ceil(a.length / 2)).map(o)), (n.bubblesLine2 = a.map(o))) : (n.bubblesLine1 = a.map(o));
                this.setData(n);
            })
            .catch(t.e);
    },
    loadMoreInviteActivityDetailV2: (0, t._)(function () {
        var that = this;
        var { page: n, hasMore: r, list: s, currentActiceBoundListMemberType: o } = that;
        if (!that.fetching && r) {
            that.fetching = true;
            that.$showLoading();
            return (0, t.n)(
                (0, t.o)(function () {
                    return (0, t.f)(
                        that.$baseRequest(
                            e(
                                e({}, a.bg),
                                {},
                                {
                                    data: {
                                        page: n,
                                        size: a.bh,
                                        member_type: a.ba[o].id,
                                        dimension: a.bi.TIME.id,
                                        order_type: a.bj.DECREASE
                                    }
                                }
                            )
                        ),
                        function (r) {
                            var { serverTime: l, historyInviteTotal: h = 0, monthInviteTotal: c = 0, invalidInviteTotal: u = 0, list: d = [], total: p = 0 } = r || {};
                            var v = (d || []).map((i) =>
                                ((i, n) => {
                                    var r = e(
                                        e({}, i),
                                        {},
                                        {
                                            joinTimeStr: t.N.formatTime((i.joinTime || 0) / 1000, 'YYYY/MM/dd'),
                                            expireTimeStr: t.N.formatTime((i.expiredTime || 0) / 1000, 'YYYY/MM/dd'),
                                            monthGmvStr: t.N.price(i.monthGmv, 100),
                                            monthComssBonusStr: t.N.price(i.monthComssBonus, 100),
                                            totalBonusStr: t.N.price(i.totalBonus, 100),
                                            totalGmvStr: t.N.price(i.totalGmv, 100),
                                            totalComssBonusStr: t.N.price(i.totalComssBonus, 100),
                                            ineffectiveProtectState: (0, a.bk)(i.joinTime / 1000, i.expiredTime / 1000, n)
                                        }
                                    );
                                    if (i.ladderMission) {
                                        i.ladderMission.missionStatus === a.bl.FINISHED
                                            ? (r.taskStr = '现金任务已完成')
                                            : ((r.taskStr = i.ladderMission.curTargetCustomer + '人跟团且交易额达¥' + t.N.price(i.ladderMission.curTargetGmv, 100) + '累计可得'),
                                              (r.taskAmountStr = '¥' + t.N.price(i.ladderMission.curBonusAmount, 100)));
                                    }
                                    return r;
                                })(i, l)
                            );
                            that.setData({
                                historyInviteTotal: h,
                                monthInviteTotal: c,
                                invalidInviteTotal: u,
                                isEffective: 'EFFECTIVE' === o,
                                isIneffectType: 'INEFFECTIVE' === o,
                                isExpiredType: 'EXPIRED' === o,
                                currentActiceBoundListTotal: p || 0,
                                list: 1 === n ? v : s.concat(v),
                                hasMore: v.length >= a.bh,
                                page: n + 1
                            });
                        }
                    );
                }, t.q),
                function () {
                    that.$hideLoading();
                    that.fetching = false;
                }
            );
        }
    }),
    ckeckInitDialog: function () {
        return (0, t.f)();
    },
    switchTab(e) {
        var { type: i } = (0, t.g)(e);
        if (this.currentActiceBoundListMemberType !== i) {
            this.setData(
                {
                    currentActiceBoundListMemberType: i,
                    currentActiceBoundListTotal: -1,
                    page: 1,
                    hasMore: true
                },
                () => {
                    this.loadMoreInviteActivityDetailV2();
                }
            );
        }
    },
    handleInviteHelpSell() {
        this.$click({
            page_el_sn: 9027982
        });
        var { hasOfficialRecAuth: e } = this;
        (0, t.O)(
            e
                ? {
                      url: t.L.helpSellerPromotion,
                      params: {
                          from: 'makemoney'
                      }
                  }
                : {
                      url: t.L.helpSellerManage,
                      params: {
                          tab_key: 2,
                          from: 'makemoney'
                      }
                  }
        );
    },
    handleinviteHelpSellBtnImpr() {
        this.$impr({
            page_el_sn: 9027982
        });
    },
    showInviteSharePanelVisible() {
        this.setData({
            inviteSharePanelVisible: true,
            shareParams: {
                shareScene: 11,
                dataOnly: 0,
                path: t.L.newInviteToMakeMoneyFromC,
                params: {
                    style: r.L.d,
                    share_user_no: this.$getCurrentUserNo()
                }
            }
        });
    },
    handleTabShare() {
        this.showInviteSharePanelVisible();
    },
    innerTabShare(e) {
        var { inviteAction: i } = (0, t.g)(e);
        if (i === t.f6.INVITE) {
            this.$click({
                page_el_sn: 9027986
            });
            this.showInviteSharePanelVisible();
        }
        if (i === t.f6.LEARNING_ENTER) {
            this.$click({
                page_el_sn: 9027985
            });
        }
        this.setData({
            showMissionPanel: false
        });
    },
    openMonthRewardPanel() {
        this.setData({
            showMonthRewardPanel: true
        });
    },
    closeMonthRewardPanel() {
        this.setData({
            showMonthRewardPanel: false
        });
    },
    openReceivedRewardPanel() {
        this.setData({
            showReceivedRewardPanel: true
        });
    },
    closeReceivedRewardPanel() {
        this.setData({
            showReceivedRewardPanel: false
        });
    },
    openMissionPanel(e) {
        var { missionData: i } = (0, t.g)(e);
        this.setData({
            missionPanelData: i,
            showMissionPanel: true
        });
        this.$impr({
            page_el_sn: 9027986
        });
        this.$impr({
            page_el_sn: 9027985
        });
    },
    closeMissionPanel() {
        this.setData({
            missionPanelData: {},
            showMissionPanel: false
        });
    },
    showInviteSharePanel() {
        this.showInviteSharePanelVisible();
    },
    hideInviteSharePanel() {
        this.setData({
            inviteSharePanelVisible: false
        });
    },
    showSortRuleDialog() {
        this.setData({
            sortRuleDialogVisible: true
        });
    },
    hideSortRuleDialog() {
        this.setData({
            sortRuleDialogVisible: false
        });
    },
    onShareAppMessage(e) {
        var { scene: i } = (0, t.g)(e);
        return 11 === i
            ? this.$share({
                  type: 11,
                  defaultShareInfo: {
                      title: '开团超好用，技术服务费最低仅千三还送100元红包！',
                      path: t.L.newInviteToMakeMoneyFromC,
                      imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/e446.png.slim.png',
                      params: {
                          style: r.L.d,
                          share_user_no: this.$getCurrentUserNo()
                      }
                  }
              })
            : this.$share({
                  defaultShareInfo: {
                      title: '团团课堂精选教学，当团长更省心',
                      path: 'pages/web/web?src=wdrpplbr.html&ktt_alias=ktt_learning_center',
                      imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/6349.png.slim.png'
                  }
              });
    },
    goChat(e) {
        var { userNo: i } = (0, t.g)(e);
        (0, t.Y)({
            toUserNo: i
        });
    },
    goRule(e) {
        var { section: i = '' } = (0, t.g)(e);
        (0, t.T)({
            pageName: 'ktt_invite_to_make_money_rule',
            params: {
                section: i
            }
        });
    },
    _checkInviteSuccessData: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (function (i) {
                if (void 0 === i) {
                    i = {};
                }
                return (0, t.b)(
                    e(
                        e(
                            {
                                url: '/api/ktt/driver/activity/latest/bind/user/query',
                                $e: true
                            },
                            i
                        ),
                        {},
                        {
                            $c: true
                        }
                    )
                );
            })().catch(t.e),
            function (e) {
                var { latestBindCount: t = 0, latestBindUsers: a = [], shareSupplyActivityNo: n = '' } = e || {};
                that.setData({
                    _latestBindInfo: {
                        latestBindCount: t,
                        latestBindUsers: a,
                        shareSupplyActivityNo: n
                    },
                    _inviteSuccessDialogVisible: t > 0
                });
            }
        );
    }),
    _showInviteSuccessDialog() {
        this.setData({
            _inviteSuccessDialogVisible: true
        });
    },
    _hideInviteSuccessDialog() {
        this.setData({
            _inviteSuccessDialogVisible: false
        });
    },
    switchShowFindNewOwners() {
        var { showFindNewOwners: e } = this;
        this.setData({
            showFindNewOwners: !e
        });
    },
    clickMore() {
        (0, t.T)({
            pageName: 'ktt_industry_case',
            params: {
                set_share: 1,
                share_title: '行业案例精品分享，见证团长成长',
                share_img: 'https://promotion.pddpic.com/promo/ktt/wx/d3cd.png.slim.png'
            }
        });
    },
    fetchBubble: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest({
                    url: '/api/ktt/driver/activity/latest/award/user/query',
                    method: 'POST',
                    $e: true,
                    $c: true
                })
                .catch(() => null),
            function (a) {
                for (
                    var n = (0, t.k)(a, 'bindLeaderList') || [],
                        r = (0, t.k)(a, 'awardLeaderList') || [],
                        s = (0, t.k)(a, 'curMonthAwardCount'),
                        o = (i) => {
                            if (i) {
                                var n = (0, t.k)(a, 'serverTime');
                                var { bindTime: r, awardTime: s } = i;
                                var o = r || s;
                                var l = t.N.timeSpan(Math.floor((o || 1000) / 1000), n) || '';
                                l = '0秒' === l ? '1秒' : l;
                                return e(
                                    e({}, i),
                                    {},
                                    {
                                        timeStr: l
                                    }
                                );
                            }
                        },
                        l = [],
                        h = r.length,
                        c = Math.max(n.length, h),
                        u = 0,
                        d = 0;
                    u <= c;

                ) {
                    var p = o(n[u]);
                    var v = o(r[u]);
                    var m = d % 2 == 0;
                    var f = [];
                    if (p && v) {
                        f = [p, v];
                        u += 1;
                    } else if (p) {
                        f = [p, p];
                        u += 2;
                    } else {
                        if (!v) {
                            break;
                        }
                        f = [v, v];
                        u += 2;
                    }
                    if (m && s) {
                        var b = h - 3 > u ? u : 0;
                        f = [
                            {
                                curMonthAwardCount: s,
                                avatarList: r.slice(b, 3).map((e) => e.avatar)
                            },
                            ...f
                        ];
                    }
                    l = [...l, ...f];
                    d += 1;
                }
                that.setData({
                    bubbleList: l
                });
            }
        );
    }),
    handleBubbleChange(e) {
        var { bubbleInfo: i } = (0, t.g)(e);
        this.setData({
            curBubble: i
        });
    }
});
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
.d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
button:after {
    border: none;
}
.cbt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c9b5.png.slim.png');
    background-position: 50%;
    background-size: contain;
    height: 908rpx;
    position: relative;
    width: 100%;
}
.cbt .c7c {
    bottom: 56rpx;
    display: flex;
    height: 80rpx;
    position: absolute;
    width: 100%;
}
.cbt .c7c .c7d,
.cbt .c7c .c7e {
    flex: 1;
    height: 100%;
}
.cbt .b_4 {
    height: 44rpx;
    position: absolute;
    right: 0;
    top: 276rpx;
    width: 76rpx;
}
.cbt .c7f {
    background: hsla(0, 0%, 100%, 0.73);
    border: 1rpx solid hsla(0, 0%, 100%, 0.2);
    border-radius: 22rpx;
    color: #eb3f00;
    font-size: 24rpx;
    height: 38rpx;
    left: 50%;
    line-height: 38rpx;
    padding-left: 20rpx;
    padding-right: 20rpx;
    position: absolute;
    top: 244rpx;
    translate: -50%0;
    white-space: nowrap;
}
.c7g {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    margin-top: -24rpx;
    overflow: hidden;
    padding-bottom: 32rpx;
    position: relative;
    width: 100%;
}
.c7g .c7h {
    margin-top: 24rpx;
}
.c7g .c7h .t {
    align-items: center;
    display: flex;
    justify-content: center;
}
.c7g .c7h .t .d4 {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    margin: 0 24rpx;
}
.c7g .c7h .t .c7i,
.c7g .c7h .t .c7j {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 4rpx;
    width: 60rpx;
}
.c7g .c7h .t .c7i {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/872a.png.slim.png');
}
.c7g .c7h .t .c7j {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4e27.png.slim.png');
}
.c7g .c7h .c7k {
    overflow: hidden;
}
@keyframes flow {
    0% {
        transform: translateX(100vw);
    }
    100% {
        transform: translateX(-100%);
    }
}
.c7g .c7h .c7k .h9 {
    align-items: center;
    animation: flow 30s linear 0.1s infinite both;
    display: flex;
    justify-content: flex-start;
    margin-top: 24rpx;
    overflow: auto;
    padding-right: 32rpx;
    width: -webkit-fit-content;
    width: fit-content;
}
.c7g .c7h .c7k .q {
    align-items: center;
    background-image: linear-gradient(90deg, #fffbf4, #fff0e1);
    border: 1rpx solid #ffe4bc;
    border-radius: 42rpx;
    display: flex;
    height: 84rpx;
    justify-self: center;
    margin-left: 32rpx;
    padding: 0 30rpx 0 10rpx;
}
.c7g .c7h .c7k .q .cwu {
    border-radius: 50%;
    height: 64rpx;
    overflow: hidden;
    width: 64rpx;
}
.c7g .c7h .c7k .q .cwu image {
    height: 100%;
    width: 100%;
}
.c7g .c7h .c7k .q .gn {
    align-items: flex-start;
    color: #58595b;
    display: flex;
    flex-direction: column;
    font-size: 26rpx;
    justify-self: center;
    margin-left: 16rpx;
    white-space: nowrap;
}
.c7g .c7h .c7k .q .gn .g5 text {
    color: #ff6722;
    font-family: ktt-number;
    margin-left: 8rpx;
}
.c7l {
    margin-top: 24rpx;
}
.c7l,
.c7m {
    width: 100%;
}
.c7m {
    margin-bottom: 44rpx;
    margin-top: 16rpx;
}
.c7n {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/69be.png.slim.png');
    background-position: 50%;
    background-size: contain;
    height: 1123rpx;
}
.c7n,
.c7o {
    width: 100%;
}
.c7o {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    margin-top: -24rpx;
    padding-bottom: 20rpx;
    padding-top: 32rpx;
    position: relative;
}
.c7o .c7p {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8be9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #9c9c9c;
    flex-direction: column;
    font-size: 22rpx;
    height: 188rpx;
    justify-content: center;
    line-height: 1;
    margin: 0 auto 18rpx;
    width: 702rpx;
}
.c7o .c7p,
.c7o .c7p .b_6 {
    align-items: center;
    display: flex;
}
.c7o .c7p .b_6 {
    justify-content: space-between;
    margin-bottom: 28rpx;
    width: 100%;
}
.c7o .c7p .b_6 .left,
.c7o .c7p .b_6 .right {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 50%;
}
.c7o .c7p .b_6 .right {
    border-left: 2rpx solid #fae2c8;
}
.c7o .c7p .b_6 .dl {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    margin-bottom: 12rpx;
}
.c7o .c7p .b_6 .dl .d {
    height: 38rpx;
    margin-left: 4rpx;
    width: 19rpx;
}
.c7o .c7p .b_6 .g5 {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 28rpx;
}
.c7o .c7p .b_6 .g5 text {
    font-size: 44rpx;
}
.c7q {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
}
.c7q .t {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 112rpx;
    line-height: 1;
    padding: 8rpx 0 24rpx;
    width: 100%;
}
.c7q .t .bk6 {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-bottom: 16rpx;
    width: 100vw;
}
.c7q .t .bk6 text {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.c7q .t .bk6 image {
    height: 38rpx;
    margin-left: 8rpx;
    width: 160rpx;
}
.c7q .t .c7r {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
}
.c7q .t .c7r .c7s {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/244c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-left: 6rpx;
    width: 34rpx;
}
.c7q .h6 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: center;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 1;
}
.c7q .h6 .tab-item {
    color: #58595b;
    height: 96rpx;
    width: 33%;
}
.c7q .h6 .tab-item .by5 {
    height: 100%;
    margin: auto;
    width: -webkit-fit-content;
    width: fit-content;
}
.c7q .h6 .tab-item .by5,
.c7q .h6 .tab-item .dl {
    align-items: center;
    display: flex;
    justify-content: center;
}
.c7q .h6 .tab-item .dl {
    font-size: 32rpx;
}
.c7q .h6 .tab-item .c7t {
    font-size: 24rpx;
}
.c7q .h6 .tab-item.lz {
    color: var(--theme-color-green, #07c160) !important;
    font-weight: 700;
    margin-top: 4rpx;
}
.c7q .h6 .tab-item.lz .by5 {
    border-bottom: 4rpx solid var(--theme-color-green, #07c160);
}
.c7q .list-container {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: flex-start;
    width: 100%;
}
.c7q .list-container .ack {
    background-color: #fff;
    margin-top: 24rpx;
    padding: 32rpx 32rpx 28rpx;
    width: 100%;
}
.c7q .list-container .ack:last-of-type {
    margin-bottom: 50rpx;
}
.c7q .list-container .ack .gn {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.c7q .list-container .ack .gn .c7u {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.c7q .list-container .ack .gn .c7u .cwu {
    border-radius: 8rpx;
    height: 88rpx;
    overflow: hidden;
    width: 88rpx;
}
.c7q .list-container .ack .gn .c7u .cwu image {
    height: 100%;
    width: 100%;
}
.c7q .list-container .ack .gn .c7u .right {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-left: 16rpx;
}
.c7q .list-container .ack .gn .c7u .right .j2 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-start;
    white-space: nowrap;
}
.c7q .list-container .ack .gn .c7u .right .j2 text {
    max-width: 202rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c7q .list-container .ack .gn .c7u .right .j2 .e5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4b32.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 42rpx;
    margin-left: 12rpx;
    width: 42rpx;
}
.c7q .list-container .ack .gn .c7u .right .c7v {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 8rpx;
}
.c7q .list-container .ack .gn .c7u .right .c7v text {
    color: #ff6722;
    font-family: ktt-number;
}
.c7q .list-container .ack .gn .c7w {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.c7q .list-container .ack .gn .c7w .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    margin: 0 0 12rpx;
    padding: 0;
    text-align: center;
    width: 128rpx;
}
.c7q .list-container .ack .gn .c7w .c7x {
    background-color: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.c7q .list-container .ack .gn .c7w .c7y {
    color: #9c9c9c;
    font-size: 24rpx;
    white-space: nowrap;
}
.c7q .list-container .ack .c7z {
    align-items: center;
    border-top: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
    padding-top: 28rpx;
}
.c7q .list-container .ack .c7z .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 50rpx;
    line-height: 50rpx;
    margin: 0;
    padding: 0;
    text-align: center;
    width: 128rpx;
}
.c7q .list-container .ack .ah- {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 78rpx;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 17rpx 0 24rpx;
    width: 686rpx;
}
.c7q .list-container .ack .ah- text {
    color: #ff6722;
    font-family: ktt-number;
}
.c7q .list-container .ack .ah- .d {
    height: 46rpx;
    width: 23rpx;
}
.c7q .list-container .ack:first-child {
    margin-top: 0;
    padding-top: 40rpx;
}
.c7q .tt {
    background-color: #fff;
    height: 100%;
    width: 100%;
}
.c70 {
    align-items: center;
    display: flex;
    justify-content: flex-start;
    margin-top: 4rpx;
}
.c70 .c71 {
    border-radius: 4rpx;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    padding: 0 4rpx;
}
.c70 .c71.__protected {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.c70 .c71.__not_protected {
    background-color: rgba(21, 21, 22, 0.08);
    color: #58595b;
}
.c70 .c71.__will_expire {
    background-color: rgba(255, 103, 34, 0.1);
    color: #ff6722;
}
.c70 .c72 {
    color: #58595b;
    font-size: 26rpx;
    margin-left: 8rpx;
}
.tl {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    line-height: 1;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 2;
}
.tl .by5 {
    justify-content: space-between;
}
.tl .btn,
.tl .by5 {
    align-items: center;
    display: flex;
}
.tl .btn {
    border-radius: 8rpx;
    flex-shrink: 0;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-left: 0;
    margin-right: 0;
    overflow: unset;
    position: relative;
    white-space: nowrap;
    width: 340rpx;
}
.tl .c73 {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.tl .lq {
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 200rpx 200rpx 200rpx 0;
    color: #fff;
    font-family: PingFangSC-Regular;
    font-size: 20rpx;
    height: 32rpx;
    justify-content: center;
    left: 0;
    line-height: 20rpx;
    position: absolute;
    top: -18rpx;
    width: 66rpx;
    z-index: 2;
}
.c74,
.tl .lq {
    align-items: center;
    display: flex;
}
.c74 {
    background-color: #fff;
    border-radius: 20rpx;
    flex-direction: column;
    overflow: hidden;
    width: 580rpx;
}
.c74 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-top: 48rpx;
}
.c74 .arz {
    margin-top: 32rpx;
    max-height: 632rpx;
}
.c74 .arz .v4 {
    height: 48rpx;
}
.c74 .b7f {
    align-self: flex-start;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 24rpx;
    padding: 0 32rpx;
}
.c74 .b7f:first-of-type {
    margin-top: 0;
}
.c74 .b7f.c75 {
    font-size: 30rpx;
    font-weight: 400;
    line-height: 1;
    margin-top: 20rpx;
}
.c74 .dd {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 12rpx;
    padding: 0 32rpx;
}
.aut {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    justify-content: center;
    margin-bottom: 30rpx;
}
.aut,
.aut .c76 {
    font-size: 24rpx;
}
.aut .c76 {
    color: #07c160;
}
.aut .c77 {
    display: inline-block;
    height: 16rpx;
    margin-left: 8rpx;
    margin-right: 8rpx;
    width: 4rpx;
}
.aut .c78 {
    height: 24rpx;
    margin-left: 4rpx;
    width: 12rpx;
}
.fp {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    padding: 40rpx 0;
    text-align: center;
    width: 100%;
}
.c79 {
    display: flex;
}
.c7_ {
    margin-left: 20rpx !important;
}
.c7- {
    background-color: #fff;
}
.c7- .c8a {
    margin: 24rpx 32rpx;
    width: calc(100% - 64rpx);
}
.c7- .c8b {
    display: flex;
    flex-direction: column;
    margin-left: 32rpx;
    margin-right: 32rpx;
    padding-top: 32rpx;
}
.c7- .c8b .c8c {
    color: #58595b;
    font-size: 28rpx;
}
.c7- .c8b .c8d {
    color: #07c160;
    font-size: 28rpx;
}
.c7- .c8b .c8e {
    height: 24rpx;
    margin-left: 4rpx;
    position: relative;
    top: 2rpx;
    width: 14rpx;
}
.f {
    bottom: 260rpx;
    left: 20rpx;
    position: absolute !important;
}
.g {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.4);
    border-radius: 32rpx;
    display: flex;
    height: 48rpx;
    max-width: 452rpx;
    padding-left: 4rpx;
}
.g .apc {
    margin-left: -24rpx;
}
.g .apc:first-of-type {
    margin-left: 0;
}
.g .apc image {
    border: 1px solid hsla(0, 0%, 100%, 0.6);
}
.g .h {
    border-radius: 50%;
    display: block;
    flex-shrink: 0;
    height: 40rpx;
    width: 40rpx;
}
.g .i {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    margin-left: 10rpx;
    padding-right: 16rpx;
    width: 100%;
}
.g .i,
.g .i .k {
    overflow: hidden;
}
.g .i .k {
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g .i .c8f {
    color: #ff6;
    font-size: 12px;
}
.g.n {
    background-color: initial;
    border-radius: 0rpx;
}
@import '@/packageCenter/pages/inviteToMakeMoneyV3/inviteToMakeMoneyV3.css';
</style>
