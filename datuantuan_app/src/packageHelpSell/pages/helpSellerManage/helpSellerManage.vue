<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团长管理"></el>
            <v class="eu7" :style="activeTab === TopTabType.OWN ? 'flex: 1;' : ''">
                <v class="eu8">
                    <v @tap.native="switchTab($event, { currentTab: TopTabType.OWN })" class="tab-wrap" :data-current-tab="TopTabType.OWN">
                        <v :class="activeTab === TopTabType.OWN ? 'eu9' : 'tab-item'">
                            我的帮卖团长
                            <text>({{ helpSellTotal }})</text>
                        </v>
                    </v>
                    <v @tap.native="switchTab($event, { currentTab: TopTabType.ASSIST })" class="tab-wrap" :data-current-tab="TopTabType.ASSIST">
                        <v :class="activeTab === TopTabType.ASSIST ? 'eu9' : 'tab-item'">
                            我的供货团长
                            <text>({{ applyerTotal }})</text>
                        </v>
                    </v>
                </v>
                <block v-if="activeTab === TopTabType.OWN">
                    <v class="eva">
                        <v @tap.native="Jn" class="a2y">
                            <b4 :content="waitAuditCnt > 999 ? '999+' : waitAuditCnt">
                                <v class="evb evd"></v>
                            </b4>
                            <v>团长审核</v>
                        </v>
                        <v @tap.native="Cw" class="a2y">
                            <v class="evb evc"></v>
                            <v>帮卖介绍</v>
                        </v>
                        <v @tap.native="handleSetRate" class="a2y">
                            <b4 :dot="freqShowStore[FREQUENCY_SHOW_KEY.setRecoRedPoint]">
                                <v class="evb eve"></v>
                            </b4>
                            <e useNew log="5280700">
                                <v>推荐赚佣金设置</v>
                            </e>
                            <block v-if="freqShowStore.entryRecommendToast">
                                <v class="gt" v-if="recCommissionRate === 0">快速增加帮卖团长</v>
                                <v class="gt" v-else-if="recommendCommissionOrderAmt > 0">点击查看收益情况</v>
                            </block>
                        </v>
                        <v @tap.native="Jj" class="a2y">
                            <v class="evb evf"></v>
                            <v>专属佣金</v>
                        </v>
                        <v @tap.native="I5" class="a2y">
                            <v class="evb evg"></v>
                            <v>帮卖龙虎榜</v>
                        </v>
                        <v @tap.native="Jq" class="a2y">
                            <v class="evb evh"></v>
                            <v>专属帮卖变更</v>
                        </v>
                        <v @tap.native="Jr" class="a2y" v-if="batchDeleteHelpSell">
                            <v class="evb evi"></v>
                            <v>批量取消</v>
                        </v>
                        <v @tap.native="Js" class="a2y">
                            <v class="evb evj"></v>
                            <v>分组管理</v>
                        </v>
                        <v @tap.native="Jx" class="a2y">
                            <v class="evb evk"></v>
                            <v>创建评测团</v>
                        </v>
                        <v @tap.native="Jz" class="a2y" v-if="showMigrationEntry">
                            <v class="evb evl"></v>
                            <v>{{ migrationEntryName }}</v>
                        </v>
                    </v>
                    <v class="evm" v-if="showPlanEntry">
                        <e useNew log="8451738">
                            <v @tap.native="JB" class="evn">
                                <a src="wx/64a7" vClass="evo"></a>
                                <v class="market-info">
                                    <v class="evp">团长运营</v>
                                    <v class="evq">精准运营分层召回</v>
                                </v>
                                <v class="bk4" v-if="showReportIcon">有新动态</v>
                            </v>
                        </e>
                        <e useNew log="7175131" v-if="showWordMouth">
                            <v @tap.native="Jt" class="evn">
                                <block v-if="isUnlocked">
                                    <a src="wx/ed1b" vClass="evo"></a>
                                    <v class="market-info">
                                        <v class="evp">差评率</v>
                                        <v class="evq">当前差评率{{ ngtiveScrRto }}%</v>
                                    </v>
                                </block>
                                <block v-else>
                                    <a src="wx/98bf" vClass="evo"></a>
                                    <v class="market-info">
                                        <v class="evp">帮卖口碑</v>
                                        <v class="evq">
                                            待解锁
                                            <v class="a2_"></v>
                                        </v>
                                    </v>
                                </block>
                            </v>
                        </e>
                        <e useNew log="7175132" v-else>
                            <v @tap.native="Jv" class="evn">
                                <a src="wx/654d" vClass="evo"></a>
                                <v class="market-info">
                                    <v class="evp">帮卖评价</v>
                                    <v class="evq">提升好评解锁口碑</v>
                                </v>
                            </v>
                        </e>
                    </v>
                    <e useNew log="7175131" v-else-if="showWordMouth">
                        <v @tap.native="Jt" class="eld a29">
                            <block v-if="isUnlocked">
                                <v class="evs"></v>
                                <v class="evr">
                                    <v>当前差评率：{{ ngtiveScrRto }}%</v>
                                    <v class="evw">差评率越低越容易出单哦</v>
                                </v>
                            </block>
                            <v class="evt" v-else>
                                <v class="evu">
                                    <v class="evv">帮卖口碑即将解锁</v>
                                    <v class="a2_"></v>
                                </v>
                                <v class="evw">解锁后将会获得更多权益哦</v>
                            </v>
                            <v class="ele">
                                <text>去看看</text>
                                <b4 pureText :content="supplyNotReadNum > 99 ? '99+' : supplyNotReadNum" externalClass="bze" v-if="supplyNotReadNum"></b4>
                            </v>
                        </v>
                    </e>
                    <e useNew log="7175132" v-else>
                        <v @tap.native="Jv" class="eld">
                            <v class="elf"></v>
                            <v class="evr">
                                <v>看看帮卖团长对你的评价</v>
                                <v class="evw">好评越多越容易解锁帮卖口碑哦</v>
                            </v>
                            <v class="ele">
                                <text>去看看</text>
                                <b4 pureText :content="supplyNotReadNum > 99 ? '99+' : supplyNotReadNum" externalClass="bze" v-if="supplyNotReadNum"></b4>
                            </v>
                        </v>
                    </e>
                    <v class="list-container">
                        <og
                            showCargoGrade
                            @onFilterChange="Jl($event, { tagId: 'list-content' })"
                            @onListChange="handleListChange($event, { tagId: 'list-content' })"
                            class="ek3"
                            id="list-content"
                            :ownerUserNo="ownerUserNo"
                            :tracking="tracking"
                        ></og>
                        <t></t>
                    </v>
                    <v class="an9">
                        <v class="ha">
                            <v @tap.native="Jk" class="ewi">
                                <v class="evb ewk"></v>
                                <v class="ewj">管理帮卖团长</v>
                            </v>
                            <button @tap="Jo" class="gx">邀请更多团长帮卖</button>
                        </v>
                        <t></t>
                    </v>
                </block>
                <block v-else-if="activeTab === TopTabType.ASSIST">
                    <v class="a97">
                        <v class="ev-">
                            <v class="ewa">已获佣金</v>
                            <v class="ewb">
                                <v @tap.native="navToDetail($event, { type: AMOUNT_TYPE.HELP_SELL })" class="ewc" :data-type="AMOUNT_TYPE.HELP_SELL">
                                    <v class="ewd">
                                        <text>¥</text>
                                        {{ helpSellCommIn }}
                                    </v>
                                    <v class="ewe">
                                        <text>帮卖佣金</text>
                                        <v class="duq"></v>
                                    </v>
                                </v>
                                <v @tap.native="navToDetail($event, { type: AMOUNT_TYPE.RECOMMEND })" class="ewc" :data-type="AMOUNT_TYPE.RECOMMEND">
                                    <v class="ewd">
                                        <text>¥</text>
                                        {{ recHelpSellCommIn }}
                                    </v>
                                    <v class="ewe">
                                        <text>推荐佣金</text>
                                        <v class="duq"></v>
                                    </v>
                                </v>
                                <v @tap.native="navToDetail($event, { type: AMOUNT_TYPE.EXCLUSIVE })" class="ewc" :data-type="AMOUNT_TYPE.EXCLUSIVE">
                                    <v class="ewd">
                                        <text>¥</text>
                                        {{ extSupplyCommIn }}
                                    </v>
                                    <v class="ewe">
                                        <text>专属佣金</text>
                                        <v class="duq"></v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v @tap.native="JE" class="ewp" v-if="showMakeMoneyBar">
                            <a mode="widthFix" src="wx/04fe" vClass="ewq"></a>
                        </v>
                    </v>
                    <v :class="'evx ' + (lhbAvatarList.length && showMigrationInvite ? 'ev7' : '')" v-if="lhbAvatarList.length || showMigrationInvite">
                        <scroll-view
                            scrollWithAnimation
                            scrollX
                            @scroll="gz"
                            @scrolltolower="gC"
                            @scrolltoupper="gB"
                            @touchcancel="gH"
                            @touchend="gH"
                            @touchstart="gG"
                            class="lhb-hot-scroll"
                            lowerThreshold="20"
                            :scrollLeft="lhbHotAutoScrollLeft"
                            upperThreshold="20"
                        >
                            <v class="evy">
                                <v @tap.native="I6" class="evz" v-if="showMigrationInvite">
                                    <v class="lhb-hot-left">
                                        <v class="ev0">帮卖迁移邀请</v>
                                        <v class="ev2">
                                            <text>{{ migrationInviteInfo.count > 99 ? '99+' : migrationInviteInfo.count }}</text>
                                            条待处理
                                            <a src="wx/b064" vClass="right"></a>
                                        </v>
                                    </v>
                                    <v class="ev4">
                                        <j externalClass="ev3" :src="migrationInviteInfo.avatar"></j>
                                        <v class="ev5">
                                            <text class="ev6" v-if="migrationInviteInfo.count > 99">99+</text>
                                            <text v-else>{{ migrationInviteInfo.count }}</text>
                                        </v>
                                    </v>
                                </v>
                                <v @tap.native="Ik($event, { log: '8696170' })" class="evz" data-log="8696170" v-if="lhbAvatarList.length">
                                    <v class="lhb-hot-left">
                                        <v class="ev0">
                                            <a src="wx/cab9" vClass="ev1"></a>
                                            帮卖龙虎榜
                                        </v>
                                        <v class="ev2">
                                            <block v-if="waitingRewardCount">
                                                <text>{{ waitingRewardCount }}</text>
                                                个即将开奖
                                            </block>
                                            <block v-else-if="newAddAwardCnt">
                                                今日新增
                                                <text>{{ newAddAwardCnt }}</text>
                                                个
                                            </block>
                                            <block v-else-if="pkAwardCnt">
                                                <text>{{ pkAwardCnt }}</text>
                                                个正在PK
                                            </block>
                                            <block v-else>去冲榜拿大奖</block>
                                            <a src="wx/b064" vClass="right"></a>
                                        </v>
                                    </v>
                                    <j externalClass="ev3" :src="lhbAvatarList[0]" v-if="lhbAvatarList.length"></j>
                                </v>
                                <e useNew log="7175133">
                                    <v @tap.native="Ju" class="evz">
                                        <v class="lhb-hot-left">
                                            <v class="ev0">
                                                <a src="wx/c249" vClass="ev1"></a>
                                                评价团长
                                            </v>
                                            <v class="ev2" v-if="helpNotReadNum">
                                                <text>{{ helpNotReadNum }}</text>
                                                个待回复
                                                <a src="wx/b064" vClass="right"></a>
                                            </v>
                                            <v class="ev2" v-else>
                                                去评价供货团长
                                                <a src="wx/b064" vClass="right"></a>
                                            </v>
                                        </v>
                                        <j externalClass="ev3" src="https://promotion.pddpic.com/promo/ktt/wx/6eb2.png.slim.png"></j>
                                    </v>
                                </e>
                            </v>
                        </scroll-view>
                        <v class="ev8" v-if="lhbAvatarList.length && showMigrationInvite">
                            <v :class="'ev9 ' + (lhbHotAutoAnimating ? 'ev_' : '')" :style="'transform: translateX(' + lhbHotIndicatorX + 'rpx)'"></v>
                        </v>
                    </v>
                    <e useNew log="7175133" v-else>
                        <v @tap.native="Ju" class="eld">
                            <v class="elf"></v>
                            <v class="evr">
                                <v>去评价供货团长</v>
                                <v class="evw">评价供货团长的服务好坏</v>
                            </v>
                            <v class="ele">
                                <text>去看看</text>
                                <b4 pureText :content="helpNotReadNum > 99 ? '99+' : helpNotReadNum" externalClass="bze" v-if="helpNotReadNum"></b4>
                            </v>
                        </v>
                    </e>
                    <v class="byr">
                        <eg @onSearch="handleSearch" exClsSearchClass="bys" placeholder="搜索供货团长昵称/备注" placeholderStyle="color: #9C9C9C" :searchValue="searchKeyword"></eg>
                    </v>
                    <v @tap.native="gy($event, { log: '8696568' })" class="eu_" data-log="8696568">
                        {{ showFilterSelector.limitText }}
                        <v class="byw"></v>
                    </v>
                    <v class="eu-" v-if="applyerInfo.list.length > 0">
                        <s @loadMore="Ja" :hasMore="applyerInfo.hasMore" :loadMoreError="loadMoreError" :loading="isSupplyLoading" noMoreText="没有更多了" :rootMargin="200">
                            <oo
                                @handlePromotion="handlePromotion"
                                @handleShowPublicPraise="cL"
                                @onItemChoose="Jc"
                                :index="index"
                                :item="item"
                                :ownerUserNo="ownerUserNo"
                                v-for="(item, index) in applyerInfo.list"
                                :key="index"
                            ></oo>
                        </s>
                        <t></t>
                    </v>
                    <v class="an9">
                        <v class="jr">
                            <v @tap.native="Jw" class="gx">管理供货团长</v>
                        </v>
                        <t></t>
                    </v>
                </block>
            </v>
            <v class="tt" v-if="activeTab === TopTabType.ASSIST && !applyerInfo.list.length && !applyerInfo.hasMore">
                <bw bottomMarginRatio="5" :hintText="activeTab === TopTabType.OWN ? '暂无帮卖团长' : '您暂时还没有供货团长'"></bw>
            </v>
            <eu
                newVersion
                @close="closeSharePanel"
                :shareParams="shareParams"
                :shareTrackingInfo="shareParams.shareScene === ShareScene.HELP_SELL_REC ? null : shareTrackingInfo"
                :show="showShare"
            >
                <v class="ewn" slot="top" v-if="shareParams.shareScene === ShareScene.HELP_SELL_REC ? false : showShare">
                    邀请{{ shareParams.shareScene === ShareScene.EXCLUCSIVE_HELP_SELL ? '专属' : '普通' }}帮卖
                </v>
            </eu>
            <cs refresh :publicNumber="ACTION_PROP.HELP_TO_SELL_DIALOG" :userNo="shareParams.ownerUserNo" v-if="shareParams.shareScene === ShareScene.HELP_SELL_REC"></cs>
            <an id="_wxModal"></an>
            <!-- parse <include src="../../g/b/a.wxml"></include> -->
            <block>
                <c @close="handleHelpSellExplationModal" closeType="inner" v-if="showHelpSellExplation">
                    <v class="em0">
                        <v class="t">主动申请帮卖</v>
                        <v class="dd">该功能仅针对团长出，团长申请后会出现在待审核列表中，记得通过哦</v>
                        <v @tap.native.stop.prevent="handleHelpSellExplationModal" class="fp">我知道了</v>
                    </v>
                </c>
            </block>
            <e7 :pageSn="pageSn"></e7>
            <d2
                show
                @cancel="Jo"
                @chooseChange="onChooseChange"
                :haveBefore="needGuide"
                :haveBeforeBorder="false"
                itemsClass="ewo"
                :options="operateOptions"
                :tips="operateTips"
                v-if="showOperate"
            >
                <v class="ewl" slot="before" v-if="needGuide">
                    邀请新团长帮卖还可获得双重现金奖励哦
                    <v @tap.native="Jf" class="ewm">了解更多</v>
                </v>
            </d2>
            <k7 isInvite @close="Jp" @handleShare="handleExclusiveShare" v-if="showExclusiveInvite"></k7>
            <eb @close="cL" :publicPraiseInfo="publicPraiseInfo" :showPublicPraisePopup="freqShowStore[FREQUENCY_SHOW_KEY.showPublicPraisePopup]" v-if="showPublicPraise"></eb>
            <nu @close="gy" @confirm="handleFilterConfirm" :filterSelector="showFilterSelector" limitPriceText="帮卖佣金" v-if="showFilterSelector.visible"></nu>
            <k9 @close="cm" @promote="JC" :weekReportData="weekReportData" v-if="showWeekReportModal"></k9>
            <en
                @close="Ck"
                @openRecommendHelpSellSharePanel="JD"
                :owner="supplyUserInfo"
                :recommendCommissionRate="supplyUserInfo.commissionRate"
                :show="recommendHelpSellDialogVisible"
                v-if="recommendHelpSellDialogVisible"
            ></en>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../c');
var s = require('../../$/as');
var r = require('../../$/al');
var o = require('../../$/ko');
var l = require('../../$/ad');
var n = {
    url: o.S + '/query_migration_entry',
    convertToCamel: true,
    convertRequestToSnake: true
};
var h = (e) => {
    var a = parseInt(new Date().getTime() / 1000, 10);
    var s = e.lastCreateActivityTime ? i.N.timeSpan(parseInt(e.lastCreateActivityTime / 1000, 10) || 0, a) : '';
    e.extSupplyRatePercent = parseFloat(e.extSupplyRate / 1000, 10);
    return t(
        t({}, e),
        {},
        {
            lastCreateActivityTime: s,
            commissionRate: (e.commissionRate || 0) / 1000,
            showWordMouthTag: (0, i.hR)(e.markExtInfo),
            wordMouthTagInfo: (0, i.f0)(e.markExtInfo)
        }
    );
};
class c extends i.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(t({}, a.a_), e),
            pageNumberKey: 'pageNumber',
            pageSizeKey: 'pageSize',
            pageSize: 10,
            key: 'userNo',
            name: 'SupplyModel'
        });
        this.total = 0;
    }
    formatData(e) {
        var { supplyOwnerInfoVolist: t = [], total: i } = null == e ? void 0 : e.result;
        this.total = i;
        return t.map(h);
    }
}
var u = (0, i.b$)({
    d: {
        showMigrationInvite: false,
        migrationInviteInfo: null
    },
    lifetimes: {
        created: function () {
            this.migInviteReqSeq = 0;
        }
    },
    pageLifetimes: {
        show: function () {
            this.gI();
        }
    },
    m: t(
        {},
        {
            gI: (0, i._)(function () {
                var that = this;
                var s = ++that.migInviteReqSeq;
                return (0, i.f)(that.$baseRequest(t({}, a.a$)).catch(i.e), function (t) {
                    if (s === that.migInviteReqSeq) {
                        var { isDisplay: a = false, inviteCnt: r = 0, latestInviteInfo: o } = (0, i.k)(t, 'result') || {};
                        that.setData({
                            showMigrationInvite: a && r > 0,
                            migrationInviteInfo:
                                a && r > 0
                                    ? {
                                          avatar: (0, i.k)(o, 'avatar') || '',
                                          count: r
                                      }
                                    : null
                        });
                    }
                });
            })
        }
    )
});
var p = {
    OWN: 1,
    ASSIST: 2
};
var m = (0, i.b$)({
    d: {
        lhbHotIndicatorX: 0,
        lhbHotScrollViewWidth: 0,
        lhbHotAutoScrollLeft: 0,
        lhbHotAutoAnimating: false
    },
    observers: {
        'lhbAvatarList, showMigrationInvite, activeTab': function (e, t, i) {
            this.lhbHotAutoEligible = !!e && !!e.length && !!t && i === p.ASSIST;
            this.lhbHotAutoEligible ? this.gD() : this.gE();
        }
    },
    pageLifetimes: {
        show: function () {
            this.lhbHotTouching = false;
            if (this.lhbHotAutoEligible) {
                this.gD();
            }
        },
        hide: function () {
            this.gE();
        },
        resize: function () {
            if (this.lhbHotScrollViewWidth) {
                this.s({
                    lhbHotScrollViewWidth: 0
                });
            }
        }
    },
    lifetimes: {
        created: function () {
            this.lhbHotAutoTimer = null;
            this.lhbHotAutoResumeTimer = null;
            this.lhbHotAutoAnimTimer = null;
            this.lhbHotAutoAtEnd = false;
            this.lhbHotAutoEligible = false;
            this.lhbHotTouching = false;
        },
        detached: function () {
            this.gE();
        }
    },
    m: t(
        {},
        {
            gz: (0, i._)(function (e) {
                var t = false;
                var that = this;
                if (!that.lhbHotAutoAnimating) {
                    var { scrollLeft: s, scrollWidth: r } = (0, i.g)(e);
                    return (0, i.d)(
                        function () {
                            if (!that.lhbHotScrollViewWidth) {
                                return (0, i.f)(
                                    (0, i.eW)({
                                        $this: that,
                                        selector: '.lhb-hot-scroll',
                                        field: 'width'
                                    }),
                                    function (e) {
                                        e
                                            ? that.setData({
                                                  lhbHotScrollViewWidth: e
                                              })
                                            : (t = true);
                                    }
                                );
                            }
                        },
                        function (e) {
                            if (t) {
                                return e;
                            }
                            var i = r - that.lhbHotScrollViewWidth;
                            if (!(i <= 0)) {
                                var o = that.gA(s, i);
                                if (o !== that.lhbHotIndicatorX) {
                                    that.setData({
                                        lhbHotIndicatorX: o
                                    });
                                }
                            }
                        }
                    );
                }
            }),
            gA(e, t) {
                var i;
                i = e <= 20 ? 0 : e >= t - 20 ? 1 : Math.min(Math.max(e / t, 0), 1);
                return Math.round(62 * i);
            },
            gB() {
                this.lhbHotAutoAnimating ||
                    (0 !== this.lhbHotIndicatorX &&
                        this.setData({
                            lhbHotIndicatorX: 0
                        }));
            },
            gC() {
                this.lhbHotAutoAnimating ||
                    (this.lhbHotIndicatorX > 0 &&
                        62 !== this.lhbHotIndicatorX &&
                        this.setData({
                            lhbHotIndicatorX: 62
                        }));
            },
            gD() {
                this.lhbHotTouching || (this.gE(), (this.lhbHotAutoTimer = setInterval(() => this.gF(), 2000)));
            },
            gE() {
                if (this.lhbHotAutoTimer) {
                    clearInterval(this.lhbHotAutoTimer);
                    this.lhbHotAutoTimer = null;
                }
                if (this.lhbHotAutoResumeTimer) {
                    clearTimeout(this.lhbHotAutoResumeTimer);
                    this.lhbHotAutoResumeTimer = null;
                }
                if (this.lhbHotAutoAnimTimer) {
                    clearTimeout(this.lhbHotAutoAnimTimer);
                    this.lhbHotAutoAnimTimer = null;
                }
                if (this.lhbHotAutoAnimating) {
                    this.setData({
                        lhbHotAutoAnimating: false
                    });
                }
            },
            gF() {
                this.lhbHotAutoAtEnd = !this.lhbHotAutoAtEnd;
                this.setData({
                    lhbHotAutoScrollLeft: this.lhbHotAutoAtEnd ? 9999 : 0,
                    lhbHotIndicatorX: this.lhbHotAutoAtEnd ? 62 : 0,
                    lhbHotAutoAnimating: true
                });
                if (this.lhbHotAutoAnimTimer) {
                    clearTimeout(this.lhbHotAutoAnimTimer);
                }
                this.lhbHotAutoAnimTimer = setTimeout(() => {
                    this.lhbHotAutoAnimTimer = null;
                    this.setData({
                        lhbHotAutoAnimating: false
                    });
                }, 600);
            },
            gG() {
                this.lhbHotTouching = true;
                this.gE();
            },
            gH() {
                this.lhbHotTouching = false;
                this.gE();
                this.lhbHotAutoResumeTimer = setTimeout(() => {
                    this.lhbHotAutoResumeTimer = null;
                    if (this.lhbHotAutoEligible) {
                        this.gD();
                    }
                }, 3000);
            }
        }
    )
});
(0, i.f_)({
    pageProperties: a.b0,
    behaviors: [i.c1, a.s, a.t, i.cj, i.cc, l.w, a.f, i.a, a.N, u, m],
    initProperties: {
        supplyerModel: void 0,
        listContent: null
    },
    data: {
        SOURCE_TYPE: a.b1,
        TopTabType: p,
        AMOUNT_TYPE: a.b2,
        activeTab: p.OWN,
        applyerInfo: {
            list: [],
            hasMore: true
        },
        pageSn: a.b0.page_sn,
        shareTrackingInfo: {
            poster: s.t.shareInvitePosterEle,
            share: s.t.shareInviteEle
        },
        waitAuditCnt: 0,
        totalCommission: 0,
        totalRecCnt: 0,
        showShare: false,
        helpSellShareInfo: {},
        showApplyHelpSell: false,
        isShowExtraBonusGra: false,
        hasHelpSeller: false,
        ownerUserNo: '',
        dateRangeVo: {
            isCustomDate: false,
            displayLabel: '全部日期',
            dateType: 10
        },
        ShareScene: {
            HELP_SELL: 6,
            EXCLUCSIVE_HELP_SELL: 59,
            HELP_SELL_REC: 20
        },
        ACTION_PROP: i.bJ,
        tracking: {
            search: 5214157,
            cardDetail: 5214176,
            amountFilter: 5214158,
            memberFilter: 5280711,
            openTimeFilter: 5280712,
            viewTimeFilter: 5280713,
            rangeFilter: 5214175
        },
        helpSellCommIn: '0',
        extSupplyCommIn: '0',
        recHelpSellCommIn: '0',
        isPromoter: false,
        needGuide: false,
        searchKeyword: '',
        applyerTotal: 0,
        helpSellTotal: 0,
        recCommissionRate: '-',
        recommendCommissionOrderAmt: 0,
        operateOptions: ['普通帮卖', '专属帮卖'],
        operateTips: ['', '私域帮卖团长'],
        showOperate: false,
        isUnlocked: false,
        showExclusiveInvite: false,
        ngtiveScrRto: '-',
        freqShowStore: {
            27: false,
            entryRecommendToast: false,
            setRecoRedPoint: false
        },
        FREQUENCY_SHOW_KEY: {
            showPublicPraisePopup: 27,
            entryRecommendToast: 'entryRecommendToast',
            setRecoRedPoint: 'setRecoRedPoint'
        },
        showReportIcon: false,
        showMigrationEntry: false,
        migrationEntryName: '帮卖迁移',
        batchDeleteHelpSell: false,
        loadMoreError: false,
        showPlanEntry: false,
        recommendHelpSellDialogVisible: false,
        supplyUserInfo: {},
        showMakeMoneyBar: false
    },
    methods: {
        onSign() {
            (0, i.g2)();
            var { userNo: e, tab_key: t, from: a } = this.$query;
            var s = parseInt(t, 10);
            var r = {
                ownerUserNo: e,
                'showFilterSelector.limitText': '近30天帮卖佣金不限',
                showMakeMoneyBar: 'makemoney' !== a
            };
            t && -1 !== [p.OWN, p.ASSIST].indexOf(s)
                ? Object.assign(r, {
                      activeTab: s
                  })
                : this.Jh();
            this.s(r);
            this.Ja();
            this.Ig();
            this.Je();
            this.loadExrcsInfo();
            this.I7();
            this.updateAdminPermView();
            this.checkFrequencyShow();
            this.JA();
            this.aC('facePopup');
            this.queryHelpSellLayerManage();
            this.loadSupplyReward();
            this.Jy();
        },
        onShow() {
            this.Jm();
            this.getScoreReplyMsgNum();
        },
        queryHelpSellLayerManage: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/business/statistics/help_sell/layer/manage',
                        $c: true
                    })
                    .catch(i.e),
                function (t) {
                    if (t && t.result) {
                        var { helpSellLayerManageStatVo: i } = t.result;
                        var { effHelpSellCnt: a } = i || {};
                        that.s({
                            showPlanEntry: a >= 100
                        });
                    }
                }
            );
        }),
        I5() {
            (0, i.O)({
                url: i.L.helpSellRewardRecord
            });
        },
        I6() {
            this.$addNextShowCallback(() => {
                this.I_();
            });
            (0, i.fL)('ktt_help_sell_invite');
        },
        updateAdminPermView() {
            this.queryMyAdminPerm(false, () => {
                this.s({
                    batchDeleteHelpSell: this.checkPerm('batch_delete_help_sell', false)
                });
            });
        },
        I7() {
            this.$baseRequest(t({}, a.b3)).then((e) => {
                var {
                    result: { recCommissionRate: t = 0, recommendCommissionOrderAmt: i }
                } = e;
                this.s({
                    recCommissionRate: String(t / 1000),
                    recommendCommissionOrderAmt: i
                });
            });
        },
        loadExrcsInfo: (0, i._)(function () {
            var that = this;
            return (0, i.f)((0, r.q)().catch(i.e), function (t) {
                if (t && t.success) {
                    var { womLvl: i, hasData: a, ngtiveScrRto: s = 0 } = t.result || {};
                    that.s({
                        isUnlocked: i > 0,
                        showWordMouth: a,
                        ngtiveScrRto: (100 * s).toFixed(1)
                    });
                }
            });
        }),
        I8(e) {
            var { activeTab: t } = this;
            if (t !== e) {
                this.s({
                    activeTab: e
                });
                this.Jg();
            }
        },
        switchTab(e) {
            var { currentTab: t } = e.currentTarget.dataset;
            this.I8(t);
        },
        I9() {
            this.supplyerModel || (this.supplyerModel = new c());
            return this.supplyerModel;
        },
        I_: (0, i._)(function () {
            var that = this;
            that.$showLoading({
                title: '加载中...'
            });
            that.I9().reset();
            return (0, i.f)(that.Ja().catch(i.e), function () {
                that.$hideLoading();
            });
        }),
        Ja() {
            var e = this.I9();
            this.s({
                isSupplyLoading: true,
                loadMoreError: false
            });
            var { showFilterSelector: a, searchKeyword: s } = this;
            return e
                .getNextPage({
                    data: t(
                        t(
                            {
                                source: 1,
                                nickname_keyword: s
                            },
                            this.getPriceLimit(a)
                        ),
                        this.gx(a)
                    )
                })
                .then((t) => {
                    var { list: i = [], isFirstPage: a, abort: s, originList: r = [] } = t;
                    s ||
                        this.s({
                            applyerInfo: {
                                hasMore: r.length > 0,
                                list: a ? i : this.applyerInfo.list.concat(i)
                            },
                            applyerTotal: e.total,
                            isSupplyLoading: false
                        });
                })
                .catch((e) => {
                    (0, i.dP)(e);
                    this.s({
                        isSupplyLoading: false,
                        'applyerInfo.hasMore': false,
                        loadMoreError: true
                    });
                });
        },
        onShareAppMessage(e) {
            var { scene: t } = (0, i.g)(e);
            return this.$share({
                type: t
            });
        },
        closeSharePanel() {
            this.s({
                showShare: false
            });
        },
        Jb() {
            this.$click({
                page_el_sn: '5214184'
            });
            var e = this.$getCurrentProxyUserNo() || (0, i.ae)();
            this.s({
                shareParams: {
                    shareScene: 6,
                    path: i.L.captain,
                    params: {
                        user_no: e,
                        paramsFromServer: ['ticket']
                    }
                },
                showShare: true,
                shareTrackingInfo: {
                    poster: 5214190,
                    share: 5214185
                }
            });
        },
        handleDateChange(e) {
            var { startDate: t, endDate: a, isCustomDate: s, displayLabel: r = '', startDateStr: o = '', endDateStr: l = '', type: n, helpSellerType: h } = (0, i.g)(e);
            this.s({
                dateRangeVo: {
                    isCustomDate: s,
                    displayLabel: r.replace(/-/g, '/'),
                    startDateStr: o.replace(/-/g, '/'),
                    endDateStr: l.replace(/-/g, '/'),
                    startDate: t,
                    endDate: a,
                    dateType: n,
                    helpSellerType: h
                }
            });
        },
        navToDetail(e) {
            var { type: t } = (0, i.g)(e);
            this.$click({
                page_el_sn: 5214032
            });
            (0, i.O)({
                url: i.L.recHelpSellerManage,
                params: {
                    amount_type: t
                }
            });
        },
        Jc(e) {
            var that = this;
            var { value: a, index: s } = (0, i.g)(e) || {};
            var { userNo: r } = a;
            i.J.cancel(206);
            this.$eventChannel.on(206, function (e) {
                var { isDedicated: i } = void 0 === e ? {} : e;
                var { applyerInfo: a } = that;
                i ? ((a.list[s] || {}).isDedicated = false) : a.list.splice(s, 1);
                that.s({
                    applyerInfo: a
                });
            });
            this.$click({
                page_el_sn: 5214034
            });
            (0, i.O)({
                url: i.L.partCommissionManage,
                params: {
                    user_no: r
                }
            });
            this.$addNextShowCallback(() => {
                this.Jd(r);
            });
        },
        Jd: (0, i._)(function (s) {
            var that = this;
            if (s) {
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, a.w),
                                {},
                                {
                                    noErrorToast: true,
                                    data: {
                                        user_no: s
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (t) {
                        if (t && t.result) {
                            var { userInfo: i } = t.result;
                            var { remark: a } = i || {};
                            var { applyerInfo: o } = that;
                            var l = (o.list || []).findIndex((e) => e.userNo === s);
                            if (l > -1) {
                                that.s(e({}, 'applyerInfo.list[' + l + '].remark', a || ''));
                            }
                        }
                    }
                );
            }
        }),
        Ig: (0, i._)(function () {
            var that = this;
            var { ownerUserNo: s } = that;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, a.b5),
                            {},
                            {
                                data: {
                                    user_no: s
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    if (t && t.result) {
                        var i = (0, a.b4)(t.result);
                        var { extSupplyCommIn: s, recHelpSellCommIn: r, helpSellCommIn: o } = i;
                        that.s({
                            isPromoter: t.result.isPromoter,
                            helpSellCommIn: o,
                            extSupplyCommIn: s,
                            recHelpSellCommIn: r
                        });
                    }
                }
            );
        }),
        Je: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.$baseRequest(a.b6).catch(i.e), function (t) {
                if (t) {
                    var { needGuide: i } = t;
                    that.s({
                        needGuide: i
                    });
                }
            });
        }),
        Jf() {
            (0, i.O)({
                url: i.L.inviteToMakeMoneyV3
            });
        },
        Jg() {
            var { activeTab: e } = this;
            i.w.setStorage({
                key: '68',
                data: e
            });
        },
        Jh() {
            var e = i.w.getStorageSync('68');
            this.s({
                activeTab: e || p.OWN
            });
        },
        goHelpSell() {
            this.$click({
                page_el_sn: 5214036
            });
            (0, i.O)({
                url: i.L.helpSellActivity
            });
        },
        Ji() {
            (0, i.O)({
                url: i.L.helpSellerPromotion
            });
        },
        handleSearch(e) {
            var { value: t } = (0, i.g)(e);
            if (t) {
                this.$click({
                    page_el_sn: 5214033
                });
            }
            this.s({
                searchKeyword: t
            });
            this.I_();
        },
        Cw() {
            this.$click({
                page_el_sn: 5280699
            });
            (0, i.O)({
                url: i.L.helpSellIntroduce
            });
        },
        handleSetRate() {
            this.$click({
                page_el_sn: 5280700
            });
            this.hideFrequencyShow('setRecoRedPoint');
            this.$addNextShowCallback(() => {
                this.I7();
            });
            this.hideFrequencyShow('entryRecommendToast');
            (0, i.O)({
                url: i.L.setRecoCommison
            });
        },
        Jj() {
            this.$click({
                page_el_sn: 5280701
            });
            (0, i.O)({
                url: i.L.helpSellerExtraBonus
            });
        },
        getListContent() {
            this.listContent || (this.listContent = this.zpSelectComponent('#list-content'));
            return this.listContent;
        },
        Jk() {
            this.$click({
                page_el_sn: 5280710
            });
            this.$eventChannel.emitPromise(47, {
                helpActiveTab: (0, i.k)(this, 'staticData.helpActiveTab'),
                showFilterSelector: (0, i.k)(this, 'staticData.showFilterSelector')
            });
            this.$addNextShowCallback(() => {
                this.getListContent().query();
            });
            (0, i.O)({
                url: i.L.helpSellerBatchManager
            });
        },
        Jl(e) {
            var { helpActiveTab: t, showFilterSelector: a } = (0, i.g)(e);
            (0, i.c5)(this, 'staticData.helpActiveTab', t);
            (0, i.c5)(this, 'staticData.showFilterSelector', a);
        },
        Jm: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.$baseRequest(a.Q).catch(i.e), function (t) {
                if (t && t.result) {
                    var { waitAuditCnt: i = 0 } = t.result || {};
                    that.s({
                        waitAuditCnt: i
                    });
                }
            });
        }),
        Jn() {
            this.$click({
                page_el_sn: 5280698
            });
            this.$addNextShowCallback(() => {
                this.getListContent().query();
            });
            (0, i.O)({
                url: i.L.helpSellWaitReview
            });
        },
        handleListChange(e) {
            var { total: t } = (0, i.g)(e);
            this.s({
                helpSellTotal: t
            });
        },
        onChooseChange(e) {
            var { type: t } = (0, i.g)(e);
            this.Jo();
            '普通帮卖' === t ? this.Jb() : '专属帮卖' === t && this.Jp();
        },
        Jo() {
            this.s({
                showOperate: !this.showOperate
            });
        },
        Jp() {
            this.s({
                showExclusiveInvite: !this.showExclusiveInvite
            });
        },
        handleExclusiveShare(e) {
            var { rateValue: t } = (0, i.g)(e);
            this.Jp();
            var a = this.$getCurrentProxyUserNo() || (0, i.ae)();
            this.s({
                shareParams: {
                    shareScene: 59,
                    path: i.L.captain,
                    params: {
                        user_no: a,
                        paramsFromServer: ['ticket'],
                        owner_user_no: a,
                        extra_supply_rate: Math.round(1000 * t)
                    }
                },
                showShare: true
            });
        },
        Jq() {
            (0, i.O)({
                url: i.L.helpSellChangeHistory
            });
        },
        Jr() {
            this.$addNextShowCallback(() => {
                this.getListContent().query();
            });
            (0, i.O)({
                url: i.L.helpSellerFilter
            });
        },
        Js() {
            (0, i.O)({
                url: i.L.helpSellerGroup
            });
        },
        Jt() {
            this.$click({
                page_el_sn: 7175131
            });
            (0, i.T)({
                pageName: 'ktt_help_sell_word_of_mouth'
            });
        },
        Ju() {
            this.$click({
                page_el_sn: 7175133
            });
            (0, i.O)({
                url: i.L.inviteCommentSupply,
                params: {
                    is_show_tab: '1',
                    is_all: '1'
                }
            });
        },
        Jv() {
            this.$click({
                page_el_sn: 7175132
            });
            (0, i.O)({
                url: i.L.hsAllComments
            });
        },
        Jw() {
            this.$addNextShowCallback(() => {
                this.I_();
            });
            (0, i.O)({
                url: i.L.supplyerManage
            });
        },
        Jx() {
            (0, i.O)({
                url: i.L.createChain,
                params: {
                    sub_activity_type: i.S.TEST
                }
            });
        },
        Jy: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.$baseRequest(t({}, n)).catch(i.e), function (t) {
                var { showEntry: i, iconName: a } = (null == t ? void 0 : t.result) || {};
                that.s({
                    showMigrationEntry: !!i,
                    migrationEntryName: a || '帮卖迁移'
                });
            });
        }),
        Jz() {
            (0, i.O)({
                url: i.L.helpSellMigrate
            });
        },
        handleFilterConfirm(e) {
            var { filterSelector: a } = (0, i.g)(e);
            this.$click({
                page_el_sn: '8696168',
                extParams: {
                    time_type: a.timeLimitIndex
                }
            });
            this.s({
                showFilterSelector: t({}, a)
            });
            this.I_();
        },
        JA() {
            var that = this;
            this.addTaskDependency(
                (0, i._)(function () {
                    return (0, i.f)(Promise.all([that.cl(), that.ck()]).catch(i.e), function () {
                        var { lastWeekHistory: t, weekReportData: a } = that;
                        var s = (0, i.k)(t, 'panelTime') || 0;
                        var r = (0, i.k)(t, 'tipTime') || 0;
                        var o = (0, i.k)(a, 'week');
                        if (o) {
                            that.s({
                                showReportIcon: o > r
                            });
                            if (o > s) {
                                that.addTask('facePopup', 20, () => {
                                    that.s({
                                        showWeekReportModal: true
                                    });
                                    that.cj({
                                        panelTime: o + 1
                                    });
                                });
                            }
                        }
                    });
                })
            );
        },
        JB() {
            var { weekReportData: e, showReportIcon: t } = this;
            if (t) {
                var a = (0, i.k)(e, 'week');
                this.cj({
                    tipTime: a + 1
                });
                this.s({
                    showReportIcon: false
                });
            }
            this.$click({
                page_el_sn: 8451738
            });
            (0, i.O)({
                url: i.L.helpSellerOperationPlan
            });
        },
        JC() {
            (0, i.O)({
                url: i.L.helpSellerOperationPlan
            });
        },
        Ik(e) {
            this.standardLogClick(e);
            (0, i.O)({
                url: i.L.helpSellRewardList
            });
        },
        handlePromotion(e) {
            var { user: a } = (0, i.g)(e) || {};
            var { commissionRate: s } = a;
            if (0 === Number(s)) {
                return this.$showToast({
                    title: '该供货团长暂未设置推荐赚佣金'
                });
            }
            this.s({
                supplyUserInfo: t({}, a),
                recommendHelpSellDialogVisible: true
            });
        },
        Ck() {
            this.s({
                recommendHelpSellDialogVisible: false
            });
        },
        JD() {
            var { supplyUserInfo: e } = this;
            this.Ck();
            this.s({
                showShare: true,
                shareType: 20,
                shareParams: {
                    shareScene: 20,
                    path: i.L.captain,
                    ownerUserNo: e.userNo,
                    params: {
                        paramsFromServer: ['ticket']
                    }
                }
            });
        },
        JE() {
            (0, i.O)({
                url: i.L.inviteToMakeMoneyV3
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
.eu7 {
    display: flex;
    flex-direction: column;
}
.eu7 .eu8 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 32rpx;
    height: 96rpx;
    justify-content: flex-start;
    width: 100%;
}
.eu7 .eu8,
.eu7 .eu8 .tab-wrap {
    align-items: center;
    display: flex;
}
.eu7 .eu8 .tab-wrap {
    justify-content: center;
    width: 50%;
}
.eu7 .eu8 .eu9,
.eu7 .eu8 .tab-item {
    line-height: 96rpx;
    position: relative;
    text-align: center;
}
.eu7 .eu8 .eu9 text,
.eu7 .eu8 .tab-item text {
    font-size: 24rpx;
}
.eu7 .eu8 .tab-item {
    color: #58595b;
}
.eu7 .eu8 .eu9 {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.eu7 .eu8 .eu9::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.eu7 .byr {
    margin-top: 24rpx;
}
.eu7 .bys {
    padding: 16rpx 32rpx;
}
.eu7 .eu_ {
    align-items: center;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 80rpx;
    justify-content: center;
    line-height: 1;
}
.eu7 .eu_ .byw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d43.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.eu7 .eu- {
    padding-bottom: 138rpx;
}
.eva {
    background-color: #fff;
    flex-wrap: wrap;
    padding: 0 32rpx 28rpx;
}
.eva,
.eva .a2y {
    align-items: center;
    display: flex;
}
.eva .a2y {
    color: #58595b;
    flex-direction: column;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 20rpx;
    padding: 12rpx 0 10rpx;
    position: relative;
    white-space: nowrap;
    width: 25%;
}
.eva .a2y .gt {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 4rpx;
    border-radius: 8rpx;
    color: #fff;
    font-size: 24rpx;
    left: 50%;
    line-height: 1;
    padding: 8rpx;
    position: absolute;
    top: -2rpx;
    transform: translate(-50%, -100%);
}
.eva .a2y .gt::before {
    border-color: rgba(0, 0, 0, 0.8) transparent transparent;
    border-style: solid;
    border-width: 8rpx 12rpx 0;
    bottom: -8rpx;
    content: '';
    height: 0;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 0;
}
.eva .evb {
    background-repeat: no-repeat;
    background-size: contain;
    height: 60rpx;
    margin-bottom: 12rpx;
    position: relative;
    width: 60rpx;
}
.eva .evb.evc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a58f.png.slim.png');
}
.eva .evb.evd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aa66.png.slim.png');
}
.eva .evb.eve {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/21e5.png');
}
.eva .evb.evf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1faf.png.slim.png');
}
.eva .evb.evg {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2c38.png.slim.png');
}
.eva .evb.evh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c633.png.slim.png');
}
.eva .evb.evi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7a42.png.slim.png');
}
.eva .evb.evj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fcfc.png.slim.png');
}
.eva .evb.evk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a6f7.png.slim.png');
}
.eva .evb.evl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/bn/e94709.png.slim.png');
}
.tt {
    min-height: 500rpx;
}
.evm {
    background: #fff;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 24rpx;
}
.evm,
.evm .evn {
    align-items: center;
    display: flex;
}
.evm .evn {
    background: #f8f8f8;
    border-radius: 8rpx;
    height: 136rpx;
    padding-left: 24rpx;
    position: relative;
    width: 344rpx;
}
.evm .evn .bk4 {
    align-items: center;
    background: #fa5151;
    border-radius: 16rpx 16rpx 16rpx 0;
    color: #fff;
    display: flex;
    font-size: 20rpx;
    height: 32rpx;
    justify-content: center;
    position: absolute;
    right: 26rpx;
    top: 16rpx;
    width: 96rpx;
}
.evm .evn .evo {
    height: 56rpx;
    margin-right: 20rpx;
    width: 56rpx;
}
.evm .evn .evp {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.evm .evn .evq {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.a2_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d12.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 138rpx;
}
.eld {
    align-items: center;
    background: #fff;
    display: flex;
    margin-top: 24rpx;
    padding-right: 32rpx;
}
.eld.a29 {
    height: 144rpx;
}
.eld.a29,
.eld.a29 .evr {
    padding-left: 24rpx;
}
.eld .elf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/359b.png.slim.png');
    height: 144rpx;
    width: 144rpx;
}
.eld .elf,
.eld .evs {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.eld .evs {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2b62.png.slim.png');
    height: 96rpx;
    width: 96rpx;
}
.eld .evt {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    padding-left: 8rpx;
}
.eld .evt .evu {
    align-items: center;
    display: flex;
}
.eld .evt .evu .evv {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.eld .evt .evw {
    margin-top: 10rpx;
}
.eld .evr {
    color: #151516;
    flex-grow: 1;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    padding-left: 16rpx;
}
.eld .evw {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 38rpx;
    margin-top: 12rpx;
}
.eld .ele {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    position: relative;
    width: 128rpx;
}
.eld .ele .bze {
    position: absolute;
    right: 0;
    top: 0;
}
.evx {
    background: #fff;
    display: flex;
    flex-direction: column;
    margin-top: 24rpx;
    padding: 24rpx;
}
.evx .lhb-hot-scroll {
    width: 100%;
}
.evx .evy,
.evx .evz {
    display: flex;
    justify-content: space-between;
}
.evx .evz {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    flex-shrink: 0;
    height: 118rpx;
    padding: 0 16rpx 0 24rpx;
    width: 340rpx;
}
.evx .evz .ev0 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
}
.evx .evz .ev0 .ev1 {
    height: 34rpx;
    margin-right: 4rpx;
    width: 34rpx;
}
.evx .evz .ev2 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 14rpx;
}
.evx .evz .ev2 text {
    color: #ff6722;
}
.evx .evz .ev2 .right {
    height: 18rpx;
    margin-left: 4rpx;
    margin-top: 3rpx;
    width: 12rpx;
}
.evx .evz .ev3 {
    border-radius: 8rpx;
    height: 86rpx;
    width: 86rpx;
}
.evx .evz .ev4 {
    position: relative;
}
.evx .evz .ev4 .ev5 {
    align-items: center;
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 18rpx;
    box-sizing: border-box;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    line-height: 24rpx;
    position: absolute;
    right: -8rpx;
    top: -8rpx;
    width: 36rpx;
}
.evx .evz .ev4 .ev5 .ev6 {
    font-size: 16rpx;
    line-height: 16rpx;
}
.evx.ev7 {
    padding: 24rpx 0 8rpx;
}
.evx.ev7 .evy {
    justify-content: flex-start;
    padding-left: 24rpx;
}
.evx.ev7 .evy::after {
    content: '';
    flex: 0 0 24rpx;
}
.evx.ev7 .evz {
    width: 334rpx;
}
.evx.ev7 .evy > .evz {
    margin-right: 16rpx;
}
.evx .ev8 {
    background: #f0f0f0;
    margin: 16rpx auto 0;
    position: relative;
    width: 138rpx;
}
.evx .ev8,
.evx .ev8 .ev9 {
    border-radius: 6rpx;
    height: 8rpx;
}
.evx .ev8 .ev9 {
    background: #07c160;
    left: 0;
    position: absolute;
    top: 0;
    transition: transform 50ms linear;
    width: 76rpx;
}
.evx .ev8 .ev9.ev_ {
    transition: transform 0.4s ease-in-out;
}
.list-container {
    display: flex;
    flex: 1;
    flex-direction: column;
    margin-bottom: 138rpx;
    margin-top: 24rpx;
}
.list-container .ek3 {
    display: flex;
    flex: 1;
    flex-direction: column;
}
.ev- {
    background-color: #fff;
}
.ev- .ewa {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
    padding-left: 32rpx;
}
.ev- .ewb {
    align-items: center;
    display: flex;
    justify-content: center;
}
.ev- .ewb .ewc {
    padding: 30rpx 0;
    text-align: center;
    width: 250rpx;
}
.ev- .ewb .ewc .ewd {
    color: #151516;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 36rpx;
    margin-bottom: 12rpx;
}
.ev- .ewb .ewc .ewd text {
    font-size: 24rpx;
}
.ev- .ewb .ewc .ewe {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
}
.ev- .ewb .ewc .ewe .duq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c838.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 4rpx;
    width: 18rpx;
}
.an9 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 11;
}
.an9 .jr {
    display: flex;
    padding: 24rpx;
}
.an9 .gx {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border: none;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.an9 .gx::after {
    content: none;
}
.an9 .ha {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.an9 .ha .gx {
    width: 538rpx;
}
.an9 .ha .ewi {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-direction: column;
    font-size: 22rpx;
    line-height: 1;
    width: 144rpx;
}
.an9 .ha .ewj {
    margin-top: 8rpx;
}
.an9 .ha .evb {
    height: 52rpx;
    width: 52rpx;
}
.an9 .ha .evb,
.an9 .ha .evb.ewk {
    background-repeat: no-repeat;
    background-size: contain;
}
.an9 .ha .evb.ewk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/21d2.png.slim.png');
    background-position: 50%;
    height: 48rpx;
    width: 48rpx;
}
.ewl {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 1;
    padding: 32rpx 0;
}
.ewl .ewm {
    color: var(--theme-color-green, #07c160);
    margin-left: 8rpx;
}
.ewn {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 36rpx;
    padding: 32rpx;
}
.ewo {
    background: transparent !important;
}
.ewp {
    background-color: #fff;
    margin-top: -16rpx;
    padding-bottom: 26rpx;
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.ewp .ewq {
    display: block;
    width: 100%;
}
</style>
