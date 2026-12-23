<template>
    <view>
        <r style="display: contents">
            <el noHideTitleWithTop :showHeader="false" title="推荐赚佣金"></el>
            <v class="ew9" :style="'padding-top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                <v @tap.native="goDetail" class="exp">
                    <v class="exq">
                        <v class="dl">累计获得佣金(元)</v>
                        <v class="bbm">{{ recHelpSellCommIn }}</v>
                    </v>
                    <v class="exr">
                        <v class="dl">累计推荐人次</v>
                        <v class="bbm">{{ recHelpSellTotCnt }}</v>
                    </v>
                </v>
                <v class="ew_"></v>
                <v class="a4i">
                    <e useNew log="8220004" v-if="$gray.helpSellCircleCrowd && showCircleEntry">
                        <v class="ew-">
                            <a @tap.native="JV" mode="widthFix" :src="hasHelpSellCircle ? 'wx/e218' : 'wx/7c20'" vClass="epc" :webp="false"></a>
                        </v>
                    </e>
                    <v @tap.native="JE" class="ewp" v-if="showMakeMoneyBar">
                        <a mode="widthFix" src="wx/8044" vClass="ewq"></a>
                    </v>
                    <block v-if="$gray.batchHelpSellPromotion">
                        <e longObserver @onEnter="JX" @onLeave="JY" log="8220003" :rootTop="-kttHeader.navBarHeightRpx"></e>
                        <v :class="'exb ' + (tabSticky ? 'exe' : '')" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx;'">
                            <v @tap.native="JK" :class="'exf g-tab-all ' + (currentGTab === NAV_G_TAB.ALL ? 'lz' : '')">可推荐供货团长</v>
                            <v @tap.native="JN" class="exd"></v>
                            <v @tap.native="JL" :class="'exf g-tab-group ' + (currentGTab === NAV_G_TAB.GROUP ? 'lz' : '')">可推荐组</v>
                        </v>
                    </block>
                    <v class="exb exc" v-else>
                        <v class="exf exg">可推荐供货团长</v>
                        <v @tap.native="JN" class="exd"></v>
                    </v>
                    <!-- parse <include src="c.wxml"></include> -->
                    <block>
                        <v class="exh" v-if="showWarning">
                            <text class="exi">请勿冒充官方进行推广（如：使用快团团作为名称、头像对外宣传），违者请及时修改，否则将被封禁账号</text>
                            <v @tap.native="JU" class="fp"></v>
                        </v>
                    </block>
                    <v class="hsp-mine-list" v-if="currentGTab === NAV_G_TAB.ALL">
                        <v @tap.native="JW" class="af-">
                            <a src="wx/3889" vClass="b0t" :webp="false"></a>
                            <v class="c8z">团长设置</v>
                            <v>添加星标团长/隐藏团长</v>
                            <a src="wx/9eed" vClass="exj" :webp="false"></a>
                        </v>
                        <v class="ad1">
                            <v @tap.native.stop.prevent="changeTab($event, { key: item.key })" class="tab-item" :data-key="item.key" v-for="(item, index) in tabList" :key="index">
                                <a :src="sortField === item.key ? item.activeIcon : item.icon" vClass="a0n" :webp="false"></a>

                                <v :class="'j2 ' + (sortField === item.key ? 'ad4' : '')">{{ item.name }}</v>
                            </v>
                        </v>
                        <!-- parse <include src="b.wxml" v-if="supplyRecoList.length>0||mineHasMore"></include> -->
                        <block v-if="supplyRecoList.length > 0 || mineHasMore">
                            <s @loadMore="IO" :hasMore="mineHasMore" :loading="mineLoading" noMoreText="" :rootMargin="300">
                                <v @tap.native="q4($event, { supplyInfo: item })" class="exa" :data-supply-info="item" v-for="(item, index) in supplyRecoList" :key="index">
                                    <j externalClass="h" :src="item.avatar"></j>

                                    <v class="ah-">
                                        <v class="ahj">
                                            <v class="esb">{{ item.nickName }}</v>
                                            <a src="wx/f4d9" vClass="ety" :webp="false" v-if="item.isMarkStar"></a>
                                        </v>
                                        <v class="etz">
                                            <v :class="'et0 ' + (sortField === SORT_FIELD.RATE ? 'et1' : '')" v-if="item.recCommissionRate">
                                                <a
                                                    :src="sortField === SORT_FIELD.RATE ? SORT_ICON[SORT_FIELD.RATE].activeIcon : SORT_ICON[SORT_FIELD.RATE].icon"
                                                    vClass="dk8"
                                                    :webp="false"
                                                ></a>
                                                {{ item.recCommissionRate }}%
                                            </v>
                                            <v :class="'et0 ' + (sortField === SORT_FIELD.AMOUNT ? 'et1' : '')">
                                                <a
                                                    :src="sortField === SORT_FIELD.AMOUNT ? SORT_ICON[SORT_FIELD.AMOUNT].activeIcon : SORT_ICON[SORT_FIELD.AMOUNT].icon"
                                                    vClass="dk8"
                                                    :webp="false"
                                                ></a>
                                                {{ item.totalCommission || 0 }}元
                                            </v>
                                            <v :class="'et0 ' + (sortField === SORT_FIELD.CNT ? 'et1' : '')" v-if="item.orderCnt">
                                                <a
                                                    :src="sortField === SORT_FIELD.CNT ? SORT_ICON[SORT_FIELD.CNT].activeIcon : SORT_ICON[SORT_FIELD.CNT].icon"
                                                    vClass="dk8"
                                                    :webp="false"
                                                ></a>
                                                {{ item.orderCnt }}次
                                            </v>
                                        </v>
                                    </v>

                                    <v
                                        @tap.native.stop.prevent="openRecommendHelpSellSharePanel($event, { supplyInfo: item, supplyType: 'mine' })"
                                        class="btn"
                                        :data-supply-info="item"
                                        data-supply-type="mine"
                                    >
                                        <e useNew :log="tracking.recommendBtn">推荐TA</e>
                                    </v>
                                </v>
                            </s>
                        </block>
                    </v>
                    <v class="exk" v-else-if="currentGTab === NAV_G_TAB.GROUP">
                        <!-- parse <include src="a.wxml"></include> -->
                        <block>
                            <block v-if="supplyOwnerGroupList.length > 0">
                                <v @tap.native="JS($event, { groupInfo: item })" class="ack" :data-group-info="item" v-for="(item, index) in supplyOwnerGroupList" :key="index">
                                    <v class="gn">
                                        <v class="t">
                                            <v class="aiz">{{ item.groupName }}</v>
                                            <v class="d"></v>
                                        </v>
                                        <v class="dl">{{ item.groupDesc }}</v>
                                        <v class="exl">
                                            <a :src="el.avatar" vClass="cwu" :webp="false" v-if="index < 3" v-for="(el, index1) in item.recOwnerUserInfos" :key="index1"></a>
                                            <a mode="aspectFit" src="wx/8b3a" vClass="exm" v-if="item.recOwnerUserInfos.length > 3"></a>
                                        </v>
                                    </v>

                                    <v @tap.native.stop.prevent="JT($event, { groupInfo: item })" class="btn" :data-group-info="item">
                                        <e useNew log="8220005">去推荐</e>
                                    </v>
                                </v>
                            </block>
                            <v class="exn" v-else-if="groupReady">
                                <v class="bl4"></v>
                                <v class="acs">暂无推荐组，快新建一个吧～</v>
                                <v @tap.native="JR" class="b-a">立即新建</v>
                            </v>
                        </block>
                    </v>
                    <block v-if="$gray.batchHelpSellPromotion && supplyRecoList.length > 0 && currentGTab === NAV_G_TAB.GROUP">
                        <t deltaHeight="138"></t>
                        <v class="et2">
                            <v class="eo8">
                                <e useNew log="8220007">
                                    <v @tap.native="handleToRecycle" class="eo9">
                                        <a src="wx/59b5" vClass="eo_" :webp="false"></a>
                                        <v>回收站</v>
                                    </v>
                                </e>
                                <v @tap.native="JR" class="btn">
                                    <e useNew log="8220006">新建推荐组</e>
                                </v>
                            </v>
                            <t></t>
                        </v>
                    </block>
                </v>
            </v>
            <v class="tt" v-if="currentGTab === NAV_G_TAB.ALL && !supplyRecoList.length && !mineHasMore && !mineLoading">
                <bw hintText="暂无数据"></bw>
            </v>
            <en
                @close="Ck"
                @openRecommendHelpSellSharePanel="JD"
                :owner="supplyUserInfo"
                :recommendCommissionRate="recCommissionRate"
                :show="recommendHelpSellDialogVisible"
                v-if="recommendHelpSellDialogVisible"
            ></en>
            <e7 :pageSn="pageSn"></e7>
            <eu newVersion @close="hideShare" :shareParams="shareParams" :show="showSharePanel" :type="shareType"></eu>
            <c @close="JO" closeType="inner" v-if="showRulePanel">
                <v class="drn">
                    <v class="dro">推荐说明</v>
                    <v class="ck9">
                        <text>推荐规则说明：</text>
                        推荐人可以通过分享推荐链接或海报的形式将供货团长推荐给更多新团长，新团长和供货团长搭建帮卖关系并开团卖货，推荐人可获取供货团长发放的一定比例的推荐佣金作为奖励。推荐人数达到一定程度，可以解锁推荐组和推荐主页分享模块。
                    </v>
                    <v class="ck9">
                        <text>推荐佣金发放说明：</text>
                        推荐佣金=新团长帮卖金额*推荐佣金比例。推荐人推荐新团长给供货团长并成功搭建关系开团卖货后，在推荐生效之时起365天（保护期）内，推荐人可获得新团长帮卖订单对应的推荐佣金。保护期内的推荐佣金比例以推荐生效之时的比例为准，不受佣金比例调整影响，不受供货帮卖关系调整影响，保护期外则以实时三方关系的推荐佣金比例进行发放。若相应帮卖订单发生退款，需退还已发放的推荐佣金。
                    </v>
                    <v class="ck9">
                        <text>推荐列表说明：</text>
                        根据你的推荐关系或帮卖关系，智能展示相关度较高且支持发放推荐佣金的团长，你可以选择推荐哦
                    </v>
                </v>
            </c>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" :showClose="false" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../c');
var s = {
    MINE: 'tab-mine',
    TIMELINE: 'timeline'
};
var a = {
    ALL: 'g-tab-all',
    GROUP: 'g-tab-group'
};
(0, t.f_)({
    behaviors: [t.Z, t.c1, t.cj, t.x, t.c2],
    pageProperties: r.ba,
    data: {
        recommendHelpSellDialogVisible: false,
        supplyUserInfo: {},
        recCommissionRate: '0',
        showSharePanel: false,
        shareType: null,
        shareParams: {},
        tracking: {
            recommendBtn: 6689396
        },
        NAV_TAB: s,
        showRulePanel: false,
        recHelpSellCommIn: '0',
        recHelpSellTotCnt: '-',
        currentTab: s.MINE,
        supplyRecoList: [],
        mineLoading: true,
        mineHasMore: false,
        recHasMore: true,
        mineReady: false,
        recReady: false,
        pageSn: r.ba.page_sn,
        $gray: {
            helpSellCircleCrowd: false,
            batchHelpSellPromotion: false
        },
        NAV_G_TAB: a,
        currentGTab: a.ALL,
        supplyOwnerGroupList: [],
        groupLoading: false,
        groupReady: false,
        hasHelpSellCircle: false,
        showWarning: false,
        showCircleEntry: false,
        SORT_FIELD: r.aB,
        SORT_ICON: r.aC,
        sortField: null,
        tabList: r.aD,
        tabSticky: false,
        showMakeMoneyBar: false
    },
    initProperties: {
        minePage: 1,
        recPage: 1,
        lastTabList: [],
        newBtnCount: 0,
        scene: 0,
        recSupplyModel: null
    },
    methods: {
        onLoad() {
            (0, t.g2)();
            this.initData();
            this.JG().then((e) => {
                this.s({
                    showWarning: e
                });
            });
            this.checkFrequencyShow();
            this.$eventChannel.cancel(285);
            this.$eventChannel.on(285, this.loadSupplyGroup.bind(this));
            var e = this.$query.nav_tab;
            var { from: r } = this.$query;
            var {
                $gray: { helpSellCircleCrowd: n }
            } = this;
            try {
                this.newBtnCount = uni.getStorageSync('86') || 0;
                this.lastTabList = e ? [e, a.ALL] : uni.getStorageSync('87') || [n ? s.TIMELINE : s.MINE, a.ALL];
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                this.newBtnCount = 0;
            }
            if (-1 === [s.TIMELINE, s.MINE].indexOf(this.lastTabList[0])) {
                this.lastTabList[0] = n ? s.TIMELINE : s.MINE;
            }
            this.s({
                currentTab: this.lastTabList[0],
                showMakeMoneyBar: 'makemoney' !== r
            });
        },
        JG: function () {
            var that = this;
            return (0, t.f)(
                (0, t.o)(
                    function () {
                        return (0, t.f)(that.getCloudStorage(68), function (e) {
                            var { showWarning: t } = e;
                            return t;
                        });
                    },
                    function () {
                        return true;
                    }
                )
            );
        },
        onShow() {
            if (this.$hasShow) {
                this.loadSupplyGroup();
            }
        },
        initData() {
            this.JP();
            this.IO();
            this.loadSupplyGroup();
            this.JH();
            this.aC('facePopup');
        },
        JH() {
            this.$baseRequest({
                url: '/api/ktt_gateway/rec_owner_group/query_hsell_circle_intro',
                method: 'POST',
                $c: true,
                $e: true
            })
                .then((e) => {
                    var {
                        result: { hasCircle: t }
                    } = e;
                    this.s({
                        hasHelpSellCircle: t,
                        showCircleEntry: true
                    });
                })
                .catch(() => {
                    this.s({
                        showCircleEntry: true
                    });
                });
        },
        goRule() {
            (0, t.T)({
                pageName: 'ktt_helpsell_promotion_rule'
            });
        },
        goDetail() {
            (0, t.O)({
                url: t.L.recHelpSellerManage,
                params: {
                    amount_type: r.b2.RECOMMEND
                }
            });
        },
        JI(e) {
            var { supplyInfo: r } = (0, t.g)(e);
            (0, t.O)({
                url: t.L.helpSellIntroduceToC,
                params: {
                    user_no: r.userNo
                }
            });
        },
        JJ(e) {
            var { nav: r } = (0, t.g)(e);
            if (this.currentTab !== r) {
                this.s(
                    {
                        currentTab: r
                    },
                    () => {
                        this.lastTabList[0] = r;
                        uni.setStorage({
                            key: '87',
                            data: this.lastTabList
                        });
                    }
                );
            }
        },
        JK() {
            this.JM(a.ALL);
        },
        JL() {
            this.JM(a.GROUP);
        },
        JM(e) {
            if (this.currentGTab !== e) {
                this.s(
                    {
                        currentGTab: e
                    },
                    () => {
                        this.lastTabList[1] = e;
                        uni.setStorage({
                            key: '87',
                            data: this.lastTabList
                        });
                    }
                );
            }
        },
        JN() {
            this.s({
                showRulePanel: true
            });
        },
        JO() {
            this.s({
                showRulePanel: false
            });
        },
        JP: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.$baseRequest(r.b5).catch(t.e), function (t) {
                if (t && t.result) {
                    var { recHelpSellCommIn: s, recHelpSellTotCnt: a } = (0, r.b4)(t.result);
                    that.s({
                        recHelpSellCommIn: s,
                        recHelpSellTotCnt: a
                    });
                }
            });
        }),
        loadSupplyGroup: (0, t._)(function () {
            var that = this;
            that.s({
                groupLoading: true
            });
            return (0, t.f)(that.$baseRequest(e({}, r.x)).catch(t.e), function (e) {
                var r = (0, t.k)(e, 'result.recOwnerGroupInfos') || [];
                that.s({
                    groupReady: true,
                    groupLoading: false,
                    supplyOwnerGroupList: r
                });
            });
        }),
        JQ: function (s) {
            var that = this;
            return (0, t.f)(
                (0, t.o)(
                    function () {
                        return (0, t.f)(
                            that.$baseRequest(
                                e(
                                    e({}, r.bb),
                                    {},
                                    {
                                        data: {
                                            owner_user_no: s
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                return e && e.success;
                            }
                        );
                    },
                    function () {
                        return false;
                    }
                )
            );
        },
        q4(e) {
            var { supplyInfo: r } = (0, t.g)(e);
            (0, t.O)({
                url: t.L.captain,
                params: {
                    user_no: r.userNo
                }
            });
        },
        openRecommendHelpSellSharePanel: (0, t._)(function (r) {
            var s = false;
            var that = this;
            var { supplyInfo: n, supplyType: i } = (0, t.g)(r);
            return (0, t.d)(
                function () {
                    if ('rec' === i) {
                        return (0, t.f)(that.JQ(n.userNo), function (e) {
                            e ? (that.scene = 42) : (s = true);
                        });
                    }
                    that.scene = 20;
                },
                function (t) {
                    if (s) {
                        return t;
                    }
                    that.$click({
                        page_el_sn: that.tracking.recommendBtn
                    });
                    that.s({
                        supplyUserInfo: e(
                            e({}, n),
                            {},
                            {
                                nickname: n.nickName
                            }
                        ),
                        recCommissionRate: n.recCommissionRate,
                        recommendHelpSellDialogVisible: true
                    });
                }
            );
        }),
        Ck() {
            this.s({
                recommendHelpSellDialogVisible: false
            });
        },
        JR() {
            this.$click({
                page_el_sn: 8220006
            });
            try {
                uni.setStorageSync('86', this.newBtnCount + 1);
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
            if (this.supplyRecoList.length > 0) {
                (0, t.O)({
                    url: t.L.helpSellerBatchRec
                });
            }
        },
        JS(e) {
            var { $gray: r, showCircleEntry: s, hasHelpSellCircle: a } = this;
            var { groupInfo: n } = (0, t.g)(e);
            this.$eventChannel.cancel(282);
            this.$eventChannel.emitPromise(282, n);
            (0, t.O)({
                url: t.L.helpSellerBatchRecGroup,
                params: {
                    is_from_circle: r.helpSellCircleCrowd && s && a ? '1' : ''
                }
            });
        },
        JT: (0, t._)(function (e) {
            var that = this;
            that.$click({
                page_el_sn: 8220005
            });
            return (0, t.f)(that.signHelpSellProtocol(), function (s) {
                var { success: a } = s;
                if (a) {
                    var { groupInfo: n } = (0, t.g)(e);
                    var { recOwnerUserInfos: i, groupName: l, groupDesc: o, groupId: h } = n;
                    that.s({
                        showSharePanel: true,
                        shareType: 62,
                        shareParams: {
                            shareScene: 62,
                            path: t.L.helpSellerBatchApply,
                            params: {
                                paramsFromServer: ['ticket'],
                                ownerUserNoList: i.map((e) => e.userNo),
                                recGroupId: h,
                                recGroupName: l,
                                recGroupDesc: o
                            }
                        }
                    });
                }
            });
        }),
        JD() {
            var { supplyUserInfo: e } = this;
            this.Ck();
            this.s({
                showSharePanel: true,
                shareType: this.scene,
                shareParams: {
                    shareScene: this.scene,
                    path: t.L.captain,
                    ownerUserNo: e.userNo,
                    params: {
                        paramsFromServer: ['ticket']
                    }
                }
            });
        },
        hideShare() {
            this.s({
                showSharePanel: false,
                shareParams: {}
            });
        },
        onShareAppMessage(e) {
            var { type: r } = (0, t.g)(e);
            return this.$share({
                type: r
            });
        },
        JU() {
            this.s({
                showWarning: false
            });
            this.setCloudStorage({
                scene: 68,
                data: {
                    showWarning: false
                }
            });
        },
        JV() {
            this.$click({
                page_el_sn: 8220008
            });
            this.hasHelpSellCircle
                ? (0, t.O)({
                      url: t.L.helpSellCircleIntro,
                      params: {
                          is_edit: 1
                      }
                  })
                : (0, t.O)({
                      url: t.L.helpSellCircle
                  });
        },
        handleToRecycle() {
            this.$click({
                page_el_sn: 8220007
            });
            (0, t.O)({
                url: t.L.supplyGroupRecycleList
            });
        },
        IN() {
            this.recSupplyModel ||
                (this.recSupplyModel = new r.aE({
                    data: {
                        sortType: r.aF.DOWN
                    }
                }));
            return this.recSupplyModel;
        },
        IO() {
            var e = this.IN();
            this.s({
                mineLoading: true
            });
            e.getNextPage()
                .then((e) => {
                    var { list: t, pageNumber: r, abort: s, originList: a = [] } = e;
                    s ||
                        this.s({
                            mineHasMore: a.length > 0,
                            supplyRecoList: 1 === r ? t : this.supplyRecoList.concat(t),
                            mineLoading: false
                        });
                })
                .catch(() => {
                    this.s({
                        mineLoading: false,
                        mineHasMore: false
                    });
                });
        },
        changeTab(e) {
            var { key: r } = (0, t.g)(e);
            var s = {
                sortField: r
            };
            this.s(s);
            var a = this.IN();
            a.reset();
            a.updateRequestParams({
                data: s
            });
            this.IO();
        },
        JW() {
            (0, t.O)({
                url: t.L.setStarMark
            });
        },
        JX() {
            this.s({
                tabSticky: false
            });
        },
        JY() {
            this.s({
                tabSticky: true
            });
        },
        JE() {
            (0, t.O)({
                url: t.L.inviteToMakeMoneyV3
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
page {
    background-color: #fff !important;
}
.ew9 {
    position: relative;
}
.ew9::before {
    background-image: linear-gradient(27deg, #e3ffb8, #ddfbff);
    background-position: 100%0;
    background-size: 130% 250%;
    content: '';
    height: 488rpx;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.d {
    margin-left: 8rpx;
}
.ew_ {
    height: 24rpx;
    position: relative;
}
.ew_::before {
    backdrop-filter: blur(8px);
    background: linear-gradient(180deg, hsla(0, 0%, 100%, 0.75), #fff 150rpx, #fff);
    border-radius: 24rpx 24rpx 0 0;
    bottom: 0;
    height: 660rpx;
    top: 0;
}
.ew_::after,
.ew_::before {
    content: '';
    left: 0;
    position: absolute;
    right: 0;
}
.ew_::after {
    background: linear-gradient(90deg, hsla(0, 0%, 100%, 0), #fff 50%, hsla(0, 0%, 100%, 0));
    height: 4rpx;
}
.a4i {
    position: relative;
}
.ew- {
    padding: 14rpx 32rpx 4rpx;
}
.ew- .epc {
    display: block;
    width: 100%;
}
.ad1 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 2rpx;
    width: 100%;
}
.ad1,
.ad1 .tab-item {
    align-items: center;
    display: flex;
}
.ad1 .tab-item {
    height: 80rpx;
    justify-content: center;
    width: 250rpx;
}
.ad1 .tab-item .a0n {
    height: 28rpx;
    margin-right: 6rpx;
    width: 28rpx;
}
.ad1 .tab-item .j2 {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    margin-right: 8rpx;
}
.ad1 .tab-item .j2.ad4 {
    color: var(--theme-color-green, #07c160);
}
.exa {
    align-items: flex-start;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
    position: relative;
    width: 100%;
}
.exa .h {
    border-radius: 8rpx;
    height: 76rpx;
    width: 76rpx;
}
.exa .ah- {
    margin-left: 24rpx;
}
.exa .ah- .ahj {
    align-items: center;
    display: flex;
}
.exa .ah- .ahj .ety {
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.exa .ah- .esb {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.exa .ah- .etz {
    align-items: center;
    display: flex;
    margin-top: 8rpx;
}
.exa .ah- .etz .et0 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 24rpx;
}
.exa .ah- .etz .et0 .dk8 {
    height: 28rpx;
    margin-right: 6rpx;
    width: 28rpx;
}
.exa .ah- .etz .et0.et1 {
    color: var(--theme-color-green, #07c160);
}
.exa .ah- .etz .et0:first-child {
    margin-left: 0;
}
.exa .btn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    position: absolute;
    right: 32rpx;
    top: 50%;
    transform: translateY(-50%);
    width: 110rpx;
}
.exa .btn,
.exb {
    align-items: center;
    display: flex;
}
.exb {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 32rpx;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 124rpx 0 76rpx;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    z-index: 10;
}
.exb.exc {
    padding: 0 24rpx;
    position: relative;
}
.exb.exc .exd {
    left: 248rpx;
}
.exb.exe {
    background-color: #fff;
}
.exb .exd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/befb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    left: 300rpx;
    position: absolute;
    top: 30rpx;
    width: 34rpx;
}
.exb .exf {
    align-items: center;
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    height: 100%;
    justify-content: center;
    position: relative;
}
.exb .exf.exg {
    color: #151516;
    font-weight: 700;
}
.exb .exf.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.exb .exf.lz::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 2px;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 100%;
}
.exh {
    align-items: center;
    background-color: #fff9e4;
    display: flex;
    padding: 18rpx 0 18rpx 22rpx;
}
.exh .exi {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
}
.exh .fp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1b45.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 26rpx 26rpx;
    flex-shrink: 0;
    height: 74rpx;
    width: 74rpx;
}
.af- {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.05);
    border-radius: 16rpx;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    height: 88rpx;
    line-height: 1;
    margin: 24rpx auto 0;
    padding: 0 24rpx;
    width: 686rpx;
}
.af- .b0t {
    height: 40rpx;
    width: 40rpx;
}
.af- .c8z {
    color: #151516;
    flex-grow: 1;
    font-size: 30rpx;
    margin-left: 8rpx;
}
.af- .exj {
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.exk {
    background-color: #fff;
    padding-left: 32rpx;
}
.exk .ack {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding-right: 32rpx;
}
.exk .ack .gn {
    margin: 20rpx 0 24rpx;
}
.exk .ack .gn .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: flex-start;
}
.exk .ack .gn .t .aiz {
    max-width: 490rpx;
}
.exk .ack .gn .dl,
.exk .ack .gn .t .aiz {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.exk .ack .gn .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 12rpx;
    max-width: 500rpx;
}
.exk .ack .gn .exl {
    align-items: center;
    display: flex;
    justify-content: flex-start;
    margin-top: 12rpx;
    padding-left: 15rpx;
}
.exk .ack .gn .exl .cwu {
    border: 2rpx solid #fff;
    border-radius: 8rpx;
}
.exk .ack .gn .exl .cwu,
.exk .ack .gn .exl .exm {
    height: 40rpx;
    margin-left: -16rpx;
    width: 40rpx;
}
.exk .ack .btn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 56rpx;
    justify-content: center;
    width: 144rpx;
}
.exk .ack .btn,
.exn {
    align-items: center;
    display: flex;
}
.exn {
    background-color: #fff;
    flex-direction: column;
    justify-content: flex-start;
    padding: 120rpx 0 172rpx;
}
.exn .bl4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8041.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 260rpx;
    width: 260rpx;
}
.exn .acs {
    color: #9c9c9c;
    font-size: 26rpx;
}
.exn .b-a {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin: 24rpx auto 0;
    position: relative;
    text-align: center;
    width: 144rpx;
}
.et2 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
}
.et2,
.et2 .btn {
    background-color: #fff;
    width: 100%;
}
.et2 .btn {
    border: 1px solid rgba(0, 175, 86, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    position: relative;
    text-align: center;
}
.eo8 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.eo8 .eo9 {
    color: #58595b;
    font-size: 22rpx;
    margin-left: -8rpx;
    margin-right: 16rpx;
    text-align: center;
    width: 156rpx;
}
.eo8 .eo9 .eo_ {
    display: block;
    height: 48rpx;
    margin: auto auto 8rpx;
    width: 48rpx;
}
.eo8 .btn {
    flex: 1;
}
.ew9 .exp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/18a9.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #151516;
    font-size: 24rpx;
    height: 228rpx;
    line-height: 1;
    margin: 6rpx 32rpx -60rpx;
    position: relative;
}
.ew9 .exp,
.ew9 .exp .exq,
.ew9 .exp .exr {
    align-items: flex-start;
    display: flex;
    justify-content: center;
}
.ew9 .exp .exq,
.ew9 .exp .exr {
    flex-direction: column;
    height: 156rpx;
    padding-left: 76rpx;
    width: 336rpx;
}
.ew9 .exp .bbm {
    font-family: ktt-number;
    font-size: 40rpx;
    font-weight: 700;
    height: 20rpx;
    margin-top: 16rpx;
}
.drn {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.drn .dro {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 32rpx;
    text-align: center;
}
.drn .ck9 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
}
.drn .ck9 text {
    color: #151516;
    font-weight: 700;
}
.ewp {
    padding: 14rpx 32rpx 4rpx;
}
.ewp .ewq {
    display: block;
    width: 100%;
}
</style>
