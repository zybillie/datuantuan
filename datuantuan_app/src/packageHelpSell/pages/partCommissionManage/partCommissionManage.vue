<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="helpSellFeeds" v-if="false">
            <hy
                firstNoMargin
                hadPromiseTag
                isNeedQuery
                sortGrayEnable
                @handleShare="handleShare($event, { tagId: 'helpSellFeeds' })"
                @toggleEmpty="toggleEmpty($event, { tagId: 'helpSellFeeds' })"
                :canCreateModifyGroup="canCreateModifyGroup"
                :currentTab="currentTab"
                helpSellScene="partCommissionManage"
                id="helpSellFeeds"
                :queryParams="queryParams"
                :recUniversalSrc="queryParams.keyword ? recUniversalSrcObj.search : showTabList.length ? recUniversalSrcObj[helpSellFeedsSort] : recUniversalSrcObj.default"
                :showAuthor="false"
                :tab="'can'"
                :trackingData="trackingData"
            ></hy>
        </block>
        <r style="display: contents">
            <el usePlace title="供货团长详情"></el>
            <cs refresh guideContainerStyle="border-radius: 0;" :publicNumber="ACTION_PROP.PART_COMMISSION_MANAGER" :userNo="userNo"></cs>
            <v class="ezv">
                <v class="bun">
                    <v class="dy">
                        <j externalClass="bb8" :src="supplyUserInfo.avatar"></j>
                        <v class="right">
                            <v class="bb-">
                                <text class="j">{{ supplyUserInfo.remark || supplyUserInfo.nickname }}</text>
                                <v class="abm bb7" v-if="isDedicated">专属</v>
                                <v @tap.native="Kf" class="ezw" v-if="supplyUserInfo.remark"></v>
                            </v>
                            <v class="bca" v-if="supplyUserInfo.beHelpSellSourceStr">来源：{{ supplyUserInfo.beHelpSellSourceStr }}</v>
                            <v class="amy">
                                <v class="ezy" v-if="supplyUserInfo.remark">昵称：{{ supplyUserInfo.nickname }}</v>
                                <block v-else>
                                    <v class="ezx">设置备注</v>
                                    <v @tap.native="Kf" class="ezw"></v>
                                </block>
                            </v>
                        </v>
                        <v class="dlh">
                            <v
                                @tap.native="bU($event, { log: trackingData.callPhone, sceneType: sceneTypeMp.helpSell, userNo })"
                                class="dli"
                                :data-log="trackingData.callPhone"
                                :data-scene-type="sceneTypeMp.helpSell"
                                :data-user-no="userNo"
                            ></v>
                            <v @tap.native.stop.prevent="goToChat($event, { log: '6236815', userNo })" class="e5" data-log="6236815" :data-user-no="userNo"></v>
                            <v @tap.native.stop.prevent="Ki" class="nr">常用功能</v>
                        </v>
                        <v class="d2v" v-if="freqShowStore[FREQUENCY_SHOW_KEY.normalFuncTips]"></v>
                    </v>
                    <v class="b9l" v-if="mainCategory.length">
                        主营：
                        <v class="b9m" v-for="(item, index) in mainCategory" :key="index">{{ item.cateName }}</v>
                    </v>
                    <v class="a29" v-if="showMarkExt">
                        <v @tap.native="cL($event, { userNo })" class="a81" :data-user-no="userNo">
                            <v class="eoz">
                                <a mode="heightFix" :src="showMarkInfo.icon" vClass="a2_" :webp="false"></a>
                                <swiper autoplay circular vertical class="a8z" duration="300" easingFunction="easeInOutCubic" interval="3000">
                                    <swiper-item>
                                        <v class="eo0">
                                            已超越同期
                                            <text>{{ showMarkInfo.rate }}</text>
                                            的团长
                                        </v>
                                    </swiper-item>
                                    <swiper-item>
                                        <v class="eo0">
                                            <a src="wx/016a" vClass="q3" :webp="false"></a>
                                            已开启订单保护期
                                        </v>
                                    </swiper-item>
                                </swiper>
                            </v>
                            <v class="eo1">
                                <v class="b9p">
                                    <v class="b9q">72小时发货率:</v>
                                    <v class="gq">
                                        <text>{{ shpRto }}</text>
                                        %
                                    </v>
                                </v>
                                <v class="b9p">
                                    <v class="b9q">好评率:</v>
                                    <v class="gq">
                                        <text>{{ posEvalRto }}</text>
                                        %
                                    </v>
                                </v>
                                <v class="b9p">
                                    <v class="b9q">售后率排名:</v>
                                    <v class="gq">
                                        前
                                        <text>{{ weightedCrtAfsRto }}</text>
                                        %
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="Kj" class="t">
                        供货团长数据
                        <v class="cqr"></v>
                    </v>
                    <v class="dt">
                        <v class="bz6">
                            <v class="g5">
                                {{ aftrgrpRto30d }}
                                <text>%</text>
                            </v>
                            <v class="kn">帮卖复团率</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">
                                {{ rfndRto60d }}
                                <text>%</text>
                            </v>
                            <v class="kn">订单退款率</v>
                        </v>
                        <v class="bz6" v-if="ngtiveScrRto || ngtiveScrRto === 0">
                            <v class="g5">
                                {{ ngtiveScrRto }}
                                <text>%</text>
                            </v>
                            <v class="kn">帮卖差评率</v>
                        </v>
                        <v class="bz6" v-if="SHP_VL[shpLvl]">
                            <v class="g5">
                                {{ SHP_VL[shpLvl].value }}
                                <text>{{ SHP_VL[shpLvl].desc }}</text>
                            </v>
                            <v class="kn">平均发货时长</v>
                        </v>
                        <v class="bz6" v-if="SHP_VL[afsLvl]">
                            <v class="g5">
                                {{ SHP_VL[afsLvl].value }}
                                <text>{{ SHP_VL[afsLvl].desc }}</text>
                            </v>
                            <v class="kn">售后处理时长</v>
                        </v>
                    </v>
                    <v class="t ezz">我的帮卖数据</v>
                    <v class="dt">
                        <v class="bz6">
                            <v class="g5">
                                <text>¥</text>
                                {{ helpSellCommIn }}
                            </v>
                            <v class="kn">帮卖佣金</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">
                                <text>¥</text>
                                {{ helpSellOrderAmt }}
                            </v>
                            <v class="kn">帮卖金额</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">{{ helpSellOrderCnt }}</v>
                            <v class="kn">帮卖订单数</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">
                                <text>¥</text>
                                {{ recHelpSellCommIn }}
                            </v>
                            <v class="kn">推荐佣金</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">
                                {{ recCommissionRate }}
                                <text>%</text>
                            </v>
                            <v class="kn">推荐佣金比例</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">{{ recForOwnerCnt }}</v>
                            <v class="kn">推荐团长数</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">
                                <text>¥</text>
                                {{ extSupplyCommIn }}
                            </v>
                            <v class="kn">专属佣金</v>
                        </v>
                        <v class="bz6">
                            <v class="g5">
                                {{ extSupplyRate }}
                                <text>%</text>
                            </v>
                            <v class="kn">专属佣金比例</v>
                        </v>
                    </v>
                    <v class="dct">
                        <v @tap.native="handleLookDetail" class="a30">
                            <v class="bkl">龙虎榜</v>
                            <v class="nd" v-if="helpSellRewardInfo.show">
                                {{ helpSellRewardInfo.curGmvYuan }}/{{ helpSellRewardInfo.ladderAmountYuan }}
                                <v class="ez2"></v>
                            </v>
                            <v class="nd evr" v-else>团长未开启</v>
                            <v class="ez3"></v>
                        </v>
                        <v @tap.native="helpSellEvalutaion" class="a30">
                            <v class="bkl">帮卖评价</v>
                            <v class="nd evr">
                                <v class="ez0 ez1" v-if="helpNotReadNum">+{{ helpNotReadNum }}条新回复</v>
                                <v class="ez0" v-else-if="bubbleList.length">
                                    <text v-if="bubbleList[bubbleIndex].showCount">{{ bubbleList[bubbleIndex].count }}人</text>
                                    <text v-else>团长们</text>
                                    <text>评价他“{{ bubbleList[bubbleIndex].name }}”</text>
                                </v>
                                <v class="ez0" v-else>去评价供货团长</v>
                                <v class="ez2"></v>
                            </v>
                            <v class="ez3 elf"></v>
                        </v>
                    </v>
                </v>
                <v class="byr">
                    <v @tap.native="b8($event, { log: '7200738', userNo, value: searchValue })" class="ar4" data-log="7200738" :data-user-no="userNo" :data-value="searchValue">
                        <v class="epk"></v>
                        <block v-if="searchValue">
                            <v class="lk">{{ searchValue }}</v>
                            <v @tap.native.stop.prevent="b8($event, { log: '7200738' })" class="ar_" data-log="7200738"></v>
                        </block>
                        <text class="v4" v-else>搜索团购名称/关键词</text>
                    </v>
                </v>
                <v class="ez4" id="top-observer"></v>
            </v>
            <v :class="'eu8 ' + (searchStickied ? 'ez5' : '')" :style="'top: ' + $appData.headerInfo.navBarHeight + 'px'">
                <v class="tab-container">
                    <v @tap.native="switchTab($event, { log: '5132345', tab: TABS.canTab })" class="tab-item" data-log="5132345" :data-tab="TABS.canTab">
                        <text :class="currentTab === TABS.canTab ? 'ez9' : ''">可帮卖的团购</text>
                    </v>
                    <v @tap.native="switchTab($event, { log: '3137846', tab: TABS.alreadyTab })" class="tab-item" data-log="3137846" :data-tab="TABS.alreadyTab">
                        <text :class="currentTab === TABS.alreadyTab ? 'ez9' : ''">已帮卖的团购</text>
                    </v>
                </v>
                <scroll-view enableFlex scrollX class="ez6" v-if="currentTab === TABS.canTab && showTabList.length > 1">
                    <v
                        @tap.native="Kh($event, { id: item.tabCode })"
                        :class="'ez7 ' + (helpSellFeedsSort === item.tabCode ? 'lz' : '')"
                        :data-id="item.tabCode"
                        :style="helpSellFeedsSort === item.tabCode ? item.activeTabStyle : item.tabStyle"
                        v-for="(item, index) in showTabList"
                        :key="index"
                    >
                        <a :externalStyle="item.iconStyle" :src="item.icon" vClass="ez8" :webp="false" v-if="item.icon"></a>

                        <text>{{ item.tabLabel }}</text>
                    </v>
                </scroll-view>
            </v>
            <v class="tt" v-if="emptyVisible">
                <bw :hintText="'您暂时还没有' + (currentTab === TABS.canTab ? '可' : '已') + '帮卖的团'" type="search"></bw>
            </v>
            <v :style="emptyVisible ? '' : 'min-height: 100vh;'" v-if="queryParams.supplyOwnerUserNo">
                <!-- parse <template is="helpSellFeeds" :data="currentTab:currentTab,queryParams:queryParams,trackingData:trackingData,tab:'can',canCreateModifyGroup:canCreateModifyGroup,recUniversalSrc:queryParams.keyword?recUniversalSrcObj.search:showTabList.length?recUniversalSrcObj[helpSellFeedsSort]:recUniversalSrcObj.default" v-if="currentTab===TABS.canTab"></template> -->
                <block name="helpSellFeeds" v-if="currentTab === TABS.canTab">
                    <hy
                        firstNoMargin
                        hadPromiseTag
                        isNeedQuery
                        sortGrayEnable
                        @handleShare="handleShare($event, { tagId: 'helpSellFeeds' })"
                        @toggleEmpty="toggleEmpty($event, { tagId: 'helpSellFeeds' })"
                        :canCreateModifyGroup="canCreateModifyGroup"
                        :currentTab="currentTab"
                        helpSellScene="partCommissionManage"
                        id="helpSellFeeds"
                        :queryParams="queryParams"
                        :recUniversalSrc="queryParams.keyword ? recUniversalSrcObj.search : showTabList.length ? recUniversalSrcObj[helpSellFeedsSort] : recUniversalSrcObj.default"
                        :showAuthor="false"
                        :tab="'can'"
                        :trackingData="trackingData"
                    ></hy>
                </block>
                <!-- parse <template is="helpSellFeeds" :data="{currentTab:currentTab,queryParams:queryParams,trackingData:trackingData,tab:'already'}" v-else></template> -->
                <block name="helpSellFeeds" v-if="false" v-else>
                    <hy
                        firstNoMargin
                        hadPromiseTag
                        isNeedQuery
                        sortGrayEnable
                        @handleShare="handleShare($event, { tagId: 'helpSellFeeds' })"
                        @toggleEmpty="toggleEmpty($event, { tagId: 'helpSellFeeds' })"
                        :canCreateModifyGroup="canCreateModifyGroup"
                        :currentTab="currentTab"
                        helpSellScene="partCommissionManage"
                        id="helpSellFeeds"
                        :queryParams="queryParams"
                        :recUniversalSrc="queryParams.keyword ? recUniversalSrcObj.search : showTabList.length ? recUniversalSrcObj[helpSellFeedsSort] : recUniversalSrcObj.default"
                        :showAuthor="false"
                        :tab="'can'"
                        :trackingData="trackingData"
                    ></hy>
                </block>
            </v>
            <t></t>
            <eu @close="hideShare" :shareInfo="commisionShareInfo" :shareParams="shareParams" :shareTrackingInfo="sharePanelShareTrackingInfo" :show="showShare"></eu>
            <en
                @close="Ck"
                @openRecommendHelpSellSharePanel="JD"
                :owner="supplyUserInfo"
                :recommendCommissionRate="recCommissionRate"
                :show="recommendHelpSellDialogVisible"
                v-if="recommendHelpSellDialogVisible"
            ></en>
            <!-- parse <include src="../../g/a/a.wxml"></include> -->
            <block>
                <i customWXContentSlot highlightBtn overDialog showClose wxModal id="blackHelpsellerModal">
                    <v class="ln">
                        <a src="wx/61f3" vClass="lo"></a>
                        <a src="wx/8d09" vClass="lp"></a>
                        <v class="lq">*可以帮你更快定位到想看到的帮卖团哦</v>
                    </v>
                </i>
                <i customWXContentSlot overDialog wxModal contentClass="lt" id="blackHelpSellerEarlyDialog">
                    <v class="lr">
                        <v class="dd">确认后，TA的帮卖团不再出现在本页如需重新看到TA的帮卖团，可在供货团长详情页点击【显示TA的帮卖团】</v>
                        <a src="wx/d829" vClass="ls"></a>
                    </v>
                </i>
            </block>
            <an id="_wxModal"></an>
            <eb @close="cL" :publicPraiseInfo="publicPraiseInfo" :showPublicPraisePopup="freqShowStore[FREQUENCY_SHOW_KEY.showPublicPraisePopup]" v-if="showPublicPraise"></eb>
            <oq @close="Kf" @update="Kg" :supplyInfo="supplyUserInfo" v-if="showRemarkModal"></oq>
            <p @close="Ki" :show="showNormalModal" title="常用功能">
                <v class="ez_" slot="body">
                    <e useNew :log="trackingData.recoCommBtn" v-if="canRec">
                        <v @tap.native="openRecommendHelpSellSharePanel" class="b4r">
                            <a src="wx/93e8" vClass="dlp" :webp="false"></a>
                            推荐赚佣金
                        </v>
                    </e>
                    <v @tap.native="Ke" class="b4r" v-if="showXcMaterialEntry">
                        <a src="wx/d248" vClass="dlp" :webp="false"></a>
                        相册素材号
                    </v>
                    <v @tap.native="Kc" class="b4r">
                        <a src="wx/abbb" vClass="dlp" :webp="false"></a>
                        {{ supplyUserInfo.banActivity ? '显示' : '不看' }}TA的团
                    </v>
                    <v @tap.native="parseEventDynamicCode($event, isDedicated ? 'Kb' : 'Ka')" class="b4r">
                        <a src="wx/9adb" vClass="dlp" :webp="false"></a>
                        解除{{ isDedicated ? '专属' : '帮卖' }}
                    </v>
                    <v @tap.native="Cw" class="b4r">
                        <a src="wx/f8ea" vClass="dlp" :webp="false"></a>
                        帮卖介绍
                    </v>
                </v>
            </p>
            <i customWXContentSlot overDialog wxModal id="supplyDataIntr">
                <v class="d24">
                    <v class="ez-">
                        <text>复团率：</text>
                        上个30天为他帮卖的团长，有多少比例的团长在近30天内继续帮卖
                    </v>
                    <v class="ez-">
                        <text>订单退款率：</text>
                        最近60天内全额退款订单数/最近60天内总订单数
                    </v>
                    <v class="ez-" v-if="ngtiveScrRto || ngtiveScrRto === 0">
                        <text>团长差评率：</text>
                        最近60天的1星差评数/最近60天的总评价数（评价数需≥25条解锁）
                    </v>
                    <v class="ez-" v-if="SHP_VL[shpLvl]">
                        <text>平均发货时长：</text>
                        60天内已发货订单的平均发货时长（多多商品库订单不计入内）
                    </v>
                    <v class="ez-" v-if="SHP_VL[afsLvl]">
                        <text>售后处理时长：</text>
                        60天内团员发起售后订单，供货团长平均处理时长（帮卖团长处理时长不计入内）
                    </v>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var e;
var t;
var a = require('../../../@babel/runtime/w');
var r = require('../../../@babel/runtime/a');
var s = require('../../../c');
var l = require('../../c');
var i = require('../../$/v');
var o = require('../../$/l');
var n = require('../../$/h');
var c = require('../../$/d');
var h = require('../../$/kc');
var u = require('../../$/gw');
var p = (0, s.b$)({
    m: {
        gK: (0, s._)(function (e, t) {
            if (void 0 === t) {
                t = true;
            }
            var that = this;
            if (t) {
                return (0, s.f)(that.checkFrequencyShow('blackHelpSellerEarlyDialog'), function () {
                    var { blackHelpSellerEarlyDialog: { show: r } = {} } = that.freqShowStore || {};
                    if (r) {
                        that.$showModal({
                            id: 'blackHelpSellerEarlyDialog',
                            title: '确认不看TA的帮卖团了吗？',
                            cancelText: '我再想想',
                            confirmText: '确认不看'
                        }).then(function (r) {
                            var { confirm: s } = void 0 === r ? {} : r;
                            that.hideFrequencyShow('blackHelpSellerEarlyDialog');
                            if (s) {
                                that.gL(e, +t);
                            }
                        });
                    } else {
                        that.$showModal({
                            title: '确认不看TA的帮卖团了吗？',
                            content: '确认后，TA的帮卖团不再出现在本页',
                            cancelText: '我再想想',
                            confirmText: '确认不看'
                        }).then(function (r) {
                            var { confirm: s } = void 0 === r ? {} : r;
                            if (s) {
                                that.gL(e, +t);
                            }
                        });
                    }
                });
            }
            that.gL(e, +t);
        }),
        gL: (0, s._)(function (e, t) {
            var that = this;
            return (0, s.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/help_sell/ban_activity',
                        $e: true,
                        data: {
                            owner_user_no: e,
                            op: t
                        }
                    })
                    .catch(s.e),
                function (t) {
                    t && t.success
                        ? (that.$showToast({
                              title: '操作成功'
                          }),
                          that.blackHelpSellerCallback && that.blackHelpSellerCallback(e),
                          s.J.trigger(305))
                        : that.$showToast({
                              title: (t || {}).error_msg || '操作失败，请稍后重试'
                          });
                }
            );
        })
    }
});
(t = e || (e = {}))[(t.HOME = 1)] = 'HOME';
t[(t.HELP_SELL = 2)] = 'HELP_SELL';
var d = {
    navToActivityEle: 5988501,
    directHelpSell: 5132347,
    editHelpSell: 5132346,
    helpSellQuitModal: 5161512,
    helpSellQuitBtn: 5161514,
    helpSellQuitCancel: 5161515,
    recoCommBtn: 5161509,
    moreBtn: 5161510,
    callPhone: 5214676,
    evaluateBtn: 6078272,
    lhbBtn: 6078271,
    helpSellIntrBtn: 6078270,
    disableLookBtn: 5837249,
    exHelpSellBtn: 6088905,
    canOneCreateHelpSell: 5132347
};
var m = '小时内';
var S = '天内';
var v = {
    0: {
        value: '--',
        desc: ''
    },
    1: {
        value: '24',
        desc: m
    },
    2: {
        value: '48',
        desc: m
    },
    3: {
        value: '56',
        desc: m
    },
    4: {
        value: '72',
        desc: m
    },
    5: {
        value: '5',
        desc: S
    },
    6: {
        value: '7',
        desc: S
    },
    7: {
        value: '10',
        desc: S
    },
    8: {
        value: '15',
        desc: S
    },
    9: {
        value: '≥15',
        desc: '天'
    },
    10: {
        value: '6',
        desc: m
    },
    11: {
        value: '12',
        desc: m
    },
    12: {
        value: '36',
        desc: m
    }
};
(0, s.f_)({
    behaviors: [i.p, s.cj, p, s.g8, o.h, s.cd, l.s, n.e, c.b, l.t, s.hT],
    pageProperties: l.by,
    initProperties: {
        pending: false,
        page: 1,
        listControl: null,
        scene: '',
        shareActivityNo: ''
    },
    data: {
        queryParams: {},
        FEED_SORT_TYPE: e,
        SORT_TYPE: l.J,
        helpSellFeedsSort: l.J.comprehensive,
        trackingData: d,
        TABS: l.F,
        currentTab: l.F.canTab,
        freqShowStore: {
            blackHelpSellerEarlyDialog: {
                show: false,
                showCount: 5
            },
            27: false,
            normalFuncTips: false
        },
        FREQUENCY_SHOW_KEY: {
            blackHelpSellerEarlyDialog: 'blackHelpSellerEarlyDialog',
            showPublicPraisePopup: 27,
            normalFuncTips: 'normalFuncTips'
        },
        showShare: false,
        shareParams: null,
        userNo: '',
        recommendHelpSellDialogVisible: false,
        showRemarkPopup: false,
        commisionShareInfo: {},
        supplyUserInfo: {},
        helpSellCommIn: '0',
        helpSellOrderAmt: '0',
        extSupplyCommIn: '0',
        recHelpSellCommIn: '0',
        helpSellOrderCnt: '0',
        extSupplyRate: '0',
        recCommissionRate: '0',
        recForOwnerCnt: '0',
        aftrgrpRto30d: '0',
        ngtiveScrRto: '',
        rfndRto60d: '0',
        shpLvl: 0,
        afsLvl: 0,
        isDedicated: false,
        showXcMaterialEntry: false,
        showMarkExt: false,
        showMarkInfo: {},
        shpRto: 0,
        weightedCrtAfsRto: 0,
        posEvalRto: 0,
        ACTION_PROP: s.bJ,
        showRemarkModal: false,
        bubbleList: [],
        showTabList: [],
        showNormalModal: false,
        canRec: false,
        recUniversalSrcObj: r(
            r(
                {
                    search: '65',
                    default: '19'
                },
                l.J.comprehensive,
                '57'
            ),
            l.J.new,
            '56'
        ),
        searchValue: '',
        mainCategory: [],
        SHP_VL: v,
        shareOwnerUserNo: ''
    },
    methods: {
        onPullDownRefresh() {
            var e = this.getListControl();
            return e
                ? (this.$showLoading({
                      title: ''
                  }),
                  e.initData().finally(() => {
                      this.$hideLoading();
                      s.w.stopPullDownRefresh();
                  }))
                : s.w.stopPullDownRefresh();
        },
        getListControl() {
            this.listControl || (this.listControl = this.zpSelectComponent('#helpSellFeeds'));
            return this.listControl;
        },
        onSign() {
            var { keyword: e = '', user_no: t } = this.$query;
            this.s({
                userNo: t,
                searchValue: e,
                queryParams: {
                    supplyOwnerUserNo: t,
                    userNo: t,
                    keyword: e,
                    sortType: l.J.comprehensive
                }
            });
            this.Ig();
            this.am();
            this.bq({
                userNo: t
            });
            this.Kd();
            this.stickySearchObserve();
            this.initContactUrl(t);
            this.getScoreReplyMsgNum(t);
            this.J9(t);
            this.checkFrequencyShow('normalFuncTips');
        },
        J9: (0, s._)(function (e) {
            var that = this;
            return (0, s.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_rec/rec_feeds/query_supply_detail_can_hsell_activity_show_tab_list',
                        $c: true,
                        $e: true,
                        data: {
                            supply_owner_user_no: e
                        }
                    })
                    .catch(s.e),
                function (e) {
                    var r = (0, s.k)(e, 'result.showTabList') || [];
                    var i = Object.values(l.J);
                    that.s({
                        showTabList: r
                            .filter((e) => -1 !== i.indexOf(e.tabCode))
                            .map((e) => {
                                var { tabCode: t } = e;
                                return a(a({}, e), l.L[t]);
                            })
                    });
                    that.J_();
                }
            );
        }),
        J_() {
            var { showTabList: e, queryParams: t } = this;
            if (e.length) {
                var r = l.J.comprehensive;
                if (e.findIndex((e) => e.tabCode === r) < 0) {
                    r = (0, s.k)(e, '0.tabCode');
                }
                if (t.sortType !== r) {
                    this.s({
                        queryParams: a(
                            a({}, this.queryParams),
                            {},
                            {
                                sortType: r
                            }
                        ),
                        helpSellFeedsSort: r
                    });
                }
            }
        },
        searchStickyObserverCancel() {},
        onUnload() {
            s.J.trigger(252, this.supplyUserInfo.banActivity);
            if (this.searchStickyObserverCancel) {
                this.searchStickyObserverCancel();
            }
        },
        switchTab(e) {
            var { tab: t } = (0, s.g)(e);
            var { currentTab: a, queryParams: r } = this;
            if (t !== a) {
                this.standardLogClick(e);
                this.s({
                    currentTab: t,
                    queryParams: r
                });
            }
        },
        toggleEmpty(e) {
            var { visible: t } = (0, s.g)(e);
            this.s({
                emptyVisible: t
            });
        },
        handleShare(e) {
            var { item: t = {} } = (0, s.g)(e);
            var r = (0, s.k)(t, 'displayImageList[0].picUrl');
            this.s({
                showShare: true,
                sharePanelShareTrackingInfo: {
                    poster: 3137848,
                    share: 3137847,
                    activityNo: t.activityNo
                },
                shareParams: {
                    shareScene: 1,
                    collectionActivityNo: t.activityNo,
                    path: s.L.activity,
                    title: t.title,
                    imageUrl: r,
                    transparentParams: a(
                        a({}, this.k()),
                        {},
                        {
                            collection_activity_no: t.activityNo || '',
                            _x_group_user_no: this.$getCurrentProxyUserNo() || (0, s.ae)() || ''
                        }
                    )
                }
            });
            this.scene = 1;
            this.shareActivityNo = t.activityNo;
        },
        hideShare() {
            this.s({
                showShare: false,
                shareParams: null
            });
        },
        onShareAppMessage(e) {
            var t = (0, s.g)(e, 'info') || s.gx;
            var { shareOwnerUserNo: r } = this;
            var l = r || (0, s.ae)();
            var { shareResult: i = {} } = t;
            var o = a(
                a({}, t),
                {},
                {
                    params: {
                        collection_activity_no: this.shareActivityNo || '',
                        userNo: l || '',
                        ticket: i.ticket || ''
                    }
                }
            );
            return s.gk.call(
                this,
                {},
                {
                    shareinfo: o,
                    scene: this.scene
                }
            );
        },
        Ck() {
            this.s({
                recommendHelpSellDialogVisible: false
            });
        },
        openRecommendHelpSellSharePanel() {
            this.$click({
                page_el_sn: this.trackingData.recoCommBtn
            });
            this.s({
                recommendHelpSellDialogVisible: true
            });
        },
        JD() {
            var { userNo: e } = this;
            this.s({
                shareParams: {
                    ownerUserNo: e,
                    shareScene: 20,
                    shareType: s.ef.TIMELINE,
                    path: s.L.captain
                },
                showShare: true,
                showNormalModal: false,
                sharePanelShareTrackingInfo: {
                    ownerUserNo: e
                },
                shareOwnerUserNo: e
            });
            this.Ck();
            this.scene = 20;
        },
        Ig: (0, s._)(function () {
            var that = this;
            var { userNo: t } = that;
            return (0, s.f)(
                that
                    .$baseRequest(
                        a(
                            a({}, l.w),
                            {},
                            {
                                data: {
                                    user_no: t
                                }
                            }
                        )
                    )
                    .catch(s.e),
                function (a) {
                    if (a && a.result) {
                        var { userInfo: r, statInfo: l, scoreLabelInfo: i } = a.result;
                        var {
                            extSupplyRate: o,
                            recCommissionRate: n,
                            recForOwnerCnt: c,
                            nickname: h,
                            avatar: u,
                            unContactMsg: p,
                            banActivity: d,
                            beHelpSellSourceStr: m,
                            isDedicated: S,
                            supplyRepuInfo: v,
                            remark: y,
                            mainCategory: g = [],
                            canRec: f
                        } = r;
                        var b = {
                            nickname: h,
                            avatar: u,
                            unContactMsg: p,
                            banActivity: d,
                            beHelpSellSourceStr: m,
                            userNo: t,
                            remark: y
                        };
                        var { labelList: w, minDisplayLabelCount: _ } = i || {};
                        var {
                            helpSellCommIn: k,
                            helpSellOrderAmt: C,
                            helpSellOrderCnt: R,
                            extSupplyCommIn: T,
                            recHelpSellCommIn: N,
                            aftrgrpRto30d: L = 0,
                            rfndRto60d: $ = 0,
                            ngtiveScrRto: I,
                            shpLvl: P,
                            afsLvl: q
                        } = l;
                        var { shpRto: x, weightedCrtAfsRto: F = 0, posEvalRto: O, marked: E, subType: D } = v || {};
                        var H = E ? (w || []).map((e) => ((e.showCount = e.count >= _), e)) : [];
                        that.s({
                            supplyUserInfo: b,
                            helpSellCommIn: s.N.price(k, 100),
                            helpSellOrderAmt: s.N.price(C, 100),
                            extSupplyCommIn: s.N.price(T, 100),
                            recHelpSellCommIn: s.N.price(N, 100),
                            helpSellOrderCnt: R,
                            extSupplyRate: parseFloat((o / 1000).toFixed(1)),
                            recCommissionRate: parseFloat((n / 1000).toFixed(1)),
                            recForOwnerCnt: c,
                            isDedicated: S,
                            showMarkExt: E,
                            showMarkInfo: s.cp[D] || {},
                            shpRto: x ? (100 * x).toFixed(1) : 0,
                            weightedCrtAfsRto: parseFloat((100 * F).toFixed(1)),
                            posEvalRto: O ? (100 * O).toFixed(1) : 0,
                            bubbleList: H,
                            aftrgrpRto30d: parseFloat((100 * L).toFixed(1)),
                            rfndRto60d: parseFloat((100 * $).toFixed(1)),
                            ngtiveScrRto: I ? parseFloat((100 * I).toFixed(1)) : I,
                            shpLvl: P,
                            afsLvl: q,
                            mainCategory: g,
                            canRec: f
                        });
                        if (H.length) {
                            that.initBubbleInterval();
                        }
                    }
                }
            );
        }),
        Ka: (0, s._)(function () {
            var that = this;
            var { trackingData: t } = that;
            that.$impr({
                page_el_sn: t.helpSellQuitModal
            });
            return (0, s.f)(
                that.$showModal({
                    title: '是否解除该团长供货团长身份？',
                    content: '解除后不可撤销，且无法再赚取佣金，谨慎操作',
                    cancelText: '再想想',
                    confirmText: '解除关系'
                }),
                function (r) {
                    return (0, s.D)(function () {
                        if (r.confirm) {
                            that.$click({
                                page_el_sn: t.helpSellQuitBtn
                            });
                            var { userNo: i } = that;
                            return (0, s.f)(
                                that
                                    .$baseRequest(
                                        a(
                                            a({}, l.bz),
                                            {},
                                            {
                                                data: {
                                                    user_no: i
                                                }
                                            }
                                        )
                                    )
                                    .catch(s.e),
                                function (t) {
                                    return (0, s.D)(function () {
                                        if (t && t.serverTime) {
                                            return (0, s.f)(
                                                (0, s.aj)({
                                                    title: '已解除帮卖关系'
                                                }),
                                                function () {
                                                    that.$eventChannel.emit(206);
                                                    (0, s.dy)();
                                                }
                                            );
                                        }
                                    });
                                }
                            );
                        }
                        that.$click({
                            page_el_sn: t.helpSellQuitCancel
                        });
                    });
                }
            );
        }),
        Kb: (0, s._)(function () {
            var that = this;
            that.$click({
                page_el_sn: d.exHelpSellBtn
            });
            return (0, s.f)(
                that.$showModal({
                    title: '是否解除该团长的专属帮卖？',
                    content: '解除后不可撤销，且无法再赚取专属佣金，谨慎操作',
                    cancelText: '再想想',
                    confirmText: '解除关系'
                }),
                function (t) {
                    return (0, s.D)(function () {
                        if (t.confirm) {
                            var { userNo: r } = that;
                            return (0, s.f)(
                                that
                                    .$baseRequest(
                                        a(
                                            a({}, h.c),
                                            {},
                                            {
                                                data: {
                                                    type: 2,
                                                    target_user_no: r
                                                }
                                            }
                                        )
                                    )
                                    .catch(s.e),
                                function (t) {
                                    return (0, s.D)(function () {
                                        if (t && t.success) {
                                            return (0, s.f)(
                                                (0, s.aj)({
                                                    title: '已解除专属帮卖关系'
                                                }),
                                                function () {
                                                    that.$eventChannel.emit(206, {
                                                        isDedicated: true
                                                    });
                                                    that.s({
                                                        isDedicated: false
                                                    });
                                                }
                                            );
                                        }
                                    });
                                }
                            );
                        }
                    });
                }
            );
        }),
        goToChat(e) {
            var { userNo: t } = (0, s.g)(e);
            this.standardLogClick(e);
            s.gr.call(this, {
                toUserNo: t,
                contactUrl: this.enterpriseWeChatContactUrl
            });
        },
        Kc() {
            var {
                userNo: e,
                supplyUserInfo: { banActivity: t }
            } = this;
            this.$click({
                page_el_sn: d.disableLookBtn
            });
            this.gK(e, !t);
        },
        blackHelpSellerCallback() {
            var {
                supplyUserInfo: { banActivity: e },
                currentTab: t,
                queryParams: a
            } = this;
            var r = {
                'supplyUserInfo.banActivity': !e
            };
            if (t === l.F.canTab) {
                r.queryParams = a;
            }
            this.s(r);
        },
        handleLookDetail() {
            this.$click({
                page_el_sn: d.lhbBtn
            });
            var { helpSellRewardInfo: e, userNo: t } = this;
            e.show
                ? (0, s.O)({
                      url: s.L.helpSellRewardToC,
                      params: {
                          award_act_id: e.awardActId,
                          user_no: t
                      }
                  })
                : this.$showToast({
                      title: '团长未开启'
                  });
        },
        Kd() {
            this.$baseRequest({
                url: '/api/ktt_gateway/moments/show_moments_entry',
                $c: true,
                $e: true,
                data: {
                    owner_user_no: this.userNo
                }
            }).then((e) => {
                var {
                    result: { result: t }
                } = e;
                if (t) {
                    this.s({
                        showXcMaterialEntry: true
                    });
                }
            });
        },
        Ke() {
            (0, s.O)({
                url: s.L.xcPersonalCenter,
                params: {
                    user_no: this.userNo
                }
            });
        },
        helpSellEvalutaion() {
            this.$click({
                page_el_sn: d.evaluateBtn
            });
            this.$addNextShowCallback(() => {
                this.getScoreReplyMsgNum(this.userNo);
            });
            (0, s.O)({
                url: s.L.evaluateSingleSupply,
                params: {
                    user_no: this.userNo,
                    need_back: 1
                }
            });
        },
        stickySearchObserve() {
            this.searchStickyObserverCancel = (0, s.gR)({
                target: '#top-observer',
                context: this,
                slideIn: () => {
                    this.s({
                        searchStickied: false
                    });
                },
                slideOut: () => {
                    this.s({
                        searchStickied: true
                    });
                }
            });
        },
        Kf() {
            this.s({
                showRemarkModal: !this.showRemarkModal
            });
        },
        Kg(e) {
            var { remark: t } = (0, s.g)(e);
            this.s({
                'supplyUserInfo.remark': t,
                showRemarkModal: false
            });
        },
        Kh(e) {
            var { id: t } = (0, s.g)(e);
            var { queryParams: r } = this;
            this.s({
                queryParams: a(
                    a({}, r),
                    {},
                    {
                        sortType: t
                    }
                ),
                helpSellFeedsSort: +t
            });
        },
        Ki() {
            this.hideFrequencyShow('normalFuncTips');
            this.s({
                showNormalModal: !this.showNormalModal
            });
        },
        Cw() {
            this.$click({
                page_el_sn: d.helpSellIntrBtn
            });
            (0, s.O)({
                url: s.L.helpSellIntroduceToC,
                params: {
                    user_no: this.userNo,
                    intro_show_type: u.I.HELPSELL,
                    need_back: 1
                }
            });
        },
        Kj() {
            this.$showModal({
                title: '供货团长数据',
                confirmText: '知道了',
                showCancel: false,
                id: 'supplyDataIntr'
            });
        }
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
.ln {
    text-align: left;
}
.ln .lo,
.ln .lp {
    margin-left: -32rpx;
    width: 580rpx;
}
.ln .lo {
    height: 352rpx;
}
.ln .lp {
    height: 360rpx;
}
.ln .lq {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 14rpx;
    text-align: left;
}
.lr,
.lr .dd {
    text-align: center;
}
.lr .dd {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin: 0 auto 8rpx;
    width: 516rpx;
}
.lr .ls {
    height: 312rpx;
    width: 540rpx;
}
.lt {
    padding: 48rpx 0 32rpx !important;
}
.abm {
    border-radius: 4rpx;
    font-size: 22rpx;
    height: 30rpx;
    line-height: 30rpx;
    margin-left: 4px;
    min-width: 30rpx;
    overflow: hidden;
    text-align: center;
}
.bb7 {
    background: rgba(255, 103, 34, 0.16);
    color: #ff6722;
    flex-shrink: 0;
    padding: 0 4rpx;
}
.ezv,
.ezv .bun {
    position: relative;
}
.ezv .bun {
    background: #fff;
}
.ezv .bun .dlh {
    align-items: center;
    display: flex;
    position: absolute;
    right: 24rpx;
    top: 22rpx;
}
.ezv .bun .d2v {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0084.png.slim.png');
    height: 74rpx;
    position: absolute;
    right: 24rpx;
    top: 80rpx;
    width: 210rpx;
}
.ezv .bun .d2v,
.ezv .bun .dli {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.ezv .bun .dli {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e7a6.png.slim.png');
}
.ezv .bun .dli,
.ezv .bun .e5 {
    height: 40rpx;
    margin-right: 28rpx;
    width: 40rpx;
}
.ezv .bun .e5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4a46.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.ezv .bun .nr {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    padding: 0 12rpx;
}
.ezv .bun .dy {
    display: flex;
    padding: 32rpx 32rpx 0;
    position: relative;
}
.ezv .bun .dy .bb8 {
    border-radius: 8rpx;
    height: 112rpx;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
    width: 112rpx;
}
.ezv .bun .dy .right {
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
    justify-content: space-between;
    margin: -2rpx 0;
}
.ezv .bun .dy .right .bb- {
    align-items: center;
    display: flex;
    height: 32rpx;
    width: 288rpx;
}
.ezv .bun .dy .right .bb- .j {
    flex: 1 0 1;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.ezv .bun .dy .right .bb- .j,
.ezv .bun .dy .right .bca {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ezv .bun .dy .right .bca {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 28rpx;
    margin-top: 4rpx;
    max-width: 410rpx;
}
.ezv .bun .dy .right .ezw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d4c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.ezv .bun .dy .right .amy {
    align-items: center;
    display: flex;
    height: 32rpx;
}
.ezv .bun .dy .right .amy .ezx {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 28rpx;
}
.ezv .bun .dy .right .amy .ezy {
    color: #58595b;
    font-size: 24rpx;
    line-height: 28rpx;
}
.ezv .b9l {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    line-height: 36rpx;
    margin: 24rpx 32rpx 0;
    padding: 10rpx 24rpx;
}
.ezv .b9l,
.ezv .b9l .b9m {
    color: #58595b;
    font-size: 24rpx;
}
.ezv .b9l .b9m {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    line-height: 1;
    margin-right: 8rpx;
    padding: 4rpx 8rpx;
}
.ezv .a29 {
    margin-top: 40rpx;
    padding: 0 32rpx;
}
.ezv .a29 .a81 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4a69.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 8rpx;
    height: 136rpx;
    padding: 28rpx 24rpx 0;
    width: 686rpx;
}
.ezv .a29 .a81 .eoz {
    align-items: center;
    display: flex;
}
.ezv .a29 .a81 .a2_ {
    height: 32rpx;
    width: auto;
}
.ezv .a29 .a81 .a8z {
    flex-grow: 1;
    height: 32rpx;
}
.ezv .a29 .a81 .eo0 {
    align-items: center;
    color: rgba(0, 0, 0, 0.66);
    display: flex;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-left: 16rpx;
}
.ezv .a29 .a81 .eo0 text {
    color: #151516;
    font-size: 28rpx;
}
.ezv .a29 .a81 .eo0 .q3 {
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.ezv .a29 .a81 .eo1 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 20rpx;
}
.ezv .a29 .a81 .b9p {
    align-items: center;
    color: #000;
    display: flex;
}
.ezv .a29 .a81 .b9p .gq {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 28rpx;
}
.ezv .a29 .a81 .b9p .gq text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
    line-height: 1;
}
.ezv .a29 .a81 .b9p .b9q {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 1;
}
.ezv .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 32rpx;
    padding-left: 32rpx;
}
.ezv .t.ezz {
    margin-top: 24rpx;
}
.ezv .t .cqr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e7bc.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 32rpx;
}
.ezv .dt {
    align-items: center;
    background: #fff;
    display: flex;
    flex-wrap: wrap;
    margin-top: 20rpx;
    padding: 0 0 0 24rpx;
}
.ezv .dt .bz6 {
    padding: 24rpx 0;
    text-align: center;
    width: 176rpx;
}
.ezv .dt .bz6 .g5 {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
    line-height: 28rpx;
}
.ezv .dt .bz6 .g5 text {
    font-size: 24rpx;
}
.ezv .dt .bz6 .kn {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 12rpx;
}
.ezv .dct {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 28rpx;
    padding: 0 24rpx 24rpx;
}
.ezv .dct .a30 {
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    box-shadow: 0 0 8rpx 0 rgba(0, 0, 0, 0.04);
    padding: 24rpx;
    position: relative;
    width: 344rpx;
}
.ezv .dct .a30 .bkl {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.ezv .dct .a30 .nd {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.ezv .dct .a30 .nd.evr {
    color: #9c9c9c;
}
.ezv .dct .a30 .nd .ez0 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    max-width: 276rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ezv .dct .a30 .nd .ez0.ez1 {
    color: #ff6722;
}
.ezv .dct .a30 .nd .ez2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2948.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 16rpx;
}
.ezv .dct .a30 .ez3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/de43.png.slim.png');
    bottom: 0;
    position: absolute;
    right: 0;
}
.ezv .dct .a30 .ez3,
.ezv .dct .a30 .ez3.elf {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 92rpx;
    width: 80rpx;
}
.ezv .dct .a30 .ez3.elf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8f4b.png.slim.png');
}
.ezv .ez4 {
    height: 2rpx;
    margin: auto;
    width: 100%;
}
.ezv .byr,
.ezv .ez4 {
    background-color: #fff;
    width: 702rpx;
}
.ezv .byr {
    border-top-left-radius: 16rpx;
    border-top-right-radius: 16rpx;
    margin: 16rpx auto 0;
    overflow: hidden;
    padding: 20rpx 24rpx 0;
}
.ezv .byr .ar4 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    color: #151516;
    display: flex;
    flex: 1;
    font-size: 32rpx;
    justify-content: center;
    line-height: 48rpx;
    overflow: hidden;
    padding: 16rpx;
}
.ezv .byr .ar4 .epk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1400.png.slim.png');
    background-size: contain;
    margin-right: 16rpx;
}
.ezv .byr .ar4 .ar_,
.ezv .byr .ar4 .epk {
    background-repeat: no-repeat;
    flex-shrink: 0;
    height: 48rpx;
    width: 48rpx;
}
.ezv .byr .ar4 .ar_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dab.png.slim.png');
    background-position: 50%;
    background-size: 32rpx 32rpx;
    margin-left: 8rpx;
}
.ezv .byr .ar4 .v4 {
    color: #9c9c9c;
}
.ezv .byr .ar4 .lk {
    flex-grow: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ezv .list-container {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
}
.eu8 {
    background-color: #fff;
    margin: 0 auto;
    position: -webkit-sticky;
    position: sticky;
    width: 702rpx;
    z-index: 99;
}
.eu8.ez5 {
    width: 100%;
}
.eu8 .tab-container {
    align-items: center;
    justify-content: flex-start;
}
.eu8 .ez6,
.eu8 .tab-container {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
}
.eu8 .ez6 {
    justify-content: space-between;
    padding: 18rpx 24rpx;
}
.eu8 .ez7 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: inline-flex;
    flex-grow: 1;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    margin-left: 14rpx;
    min-width: 208rpx;
}
.eu8 .ez7:first-child {
    margin-left: 0;
}
.eu8 .ez7 .ez8 {
    height: 36rpx;
    margin-right: 2rpx;
    width: 34rpx;
}
.eu8 .ez7.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.eu8 .tab-item {
    color: #9c9c9c;
    flex: 1;
    font-size: 32rpx;
    line-height: 92rpx;
    position: relative;
    text-align: center;
}
.eu8 .ez9 {
    border-bottom: 4rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-weight: 700;
    height: 96rpx;
}
.tt {
    background-color: #fff;
    border-bottom-left-radius: 16rpx;
    border-bottom-right-radius: 16rpx;
    margin: auto;
    width: 702rpx;
}
.ez_ {
    background: #fff;
    flex-wrap: wrap;
    padding: 32rpx 0 72rpx 32rpx;
}
.ez_,
.ez_ .b4r {
    align-items: center;
    display: flex;
}
.ez_ .b4r {
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #151516;
    font-size: 28rpx;
    height: 120rpx;
    margin-bottom: 16rpx;
    margin-right: 18rpx;
    padding: 0 18rpx;
    width: 334rpx;
}
.ez_ .b4r .dlp {
    height: 64rpx;
    margin-right: 6rpx;
    width: 64rpx;
}
.ez- {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
    text-align: left;
}
.ez- text {
    color: #151516 !important;
    font-weight: 700;
}
.ez-:first-child {
    margin-top: 0;
}
@import '@/packageHelpSell/pages/partCommissionManage/partCommissionManage.css';
</style>
