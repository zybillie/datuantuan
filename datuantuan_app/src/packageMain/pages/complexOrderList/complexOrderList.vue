<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="star-order-tips" v-if="false">
            <v class="t-">
                <v class="dd">您有明星团订单即将逾期发货，请尽快处理</v>
                <v @tap.native.stop.prevent="ee" class="btn">去处理</v>
            </v>
        </block>
        <r style="display: contents">
            <el hiddenBorder hideHome usePlace>
                <v @tap.native.stop.prevent="toggleHeaderSelect" class="cbt">
                    <v class="df7">
                        {{ headerText }}
                        <v class="aor" v-if="canSwitch"></v>
                    </v>
                </v>
            </el>
            <v class="tt" v-if="noOrderAuth && isAdminManager">
                <e :log="toBTracingData.noPermissionEmptyBlock">
                    <bw content="可联系团长开启" title="暂无相关权限" type="order"></bw>
                </e>
            </v>
            <v @touchend.native="$onPageViewTouchEnd" class="cb8" :style="'min-height: calc(100vh - ' + kttHeader.navBarHeight + 'px)'" v-else>
                <o5 :message="pushMessage" :show="showPushNoticePop"></o5>
                <v class="e5e" id="top-tips-container" :style="topTipsFixed ? 'position:fixed;top:' + kttHeader.navBarHeight + 'px' : ''">
                    <!-- parse <template is="star-order-tips" data v-if="showStarOrderTip"></template> -->
                    <block name="star-order-tips" v-if="showStarOrderTip">
                        <v class="t-">
                            <v class="dd">您有明星团订单即将逾期发货，请尽快处理</v>
                            <v @tap.native.stop.prevent="ee" class="btn">去处理</v>
                        </v>
                    </block>
                    <v :class="'e5g ' + (showStarOrderTip !== false ? 't6' : '')">
                        <cs
                            @closeDialog="ec"
                            @update="ec"
                            externalClass="aj5"
                            :publicNumber="ACTION_PROP.COMPLEX_ORDER_SUBSCRIBE"
                            :subscribeScene="ACTION_PROP.COMPLEX_ORDER_SUBSCRIBE"
                        ></cs>
                    </v>
                </v>
                <v class="e5f" :style="'height: ' + topTipsHeight + 'px'" v-if="topTipsFixed"></v>
                <o2 showHotSell id="order-list-c" :query="query" :topTipsHeight="topTipsHeight" :trackingData="toCTracingData" v-if="selectedPage === PAGE_TYPE.TO_C"></o2>
                <o3
                    id="order-list-b"
                    :noTips="showStarOrderTip"
                    :query="query"
                    :topTipsHeight="topTipsHeight"
                    :trackingData="toBTracingData"
                    v-if="selectedPage === PAGE_TYPE.TO_B"
                ></o3>
                <o4
                    id="order-list-b-acg"
                    :noTips="showStarOrderTip"
                    :query="query"
                    :topTipsHeight="topTipsHeight"
                    :trackingData="toBTracingData"
                    v-if="selectedPage === PAGE_TYPE.TO_B_ACG"
                ></o4>
                <cs @closeDialog="eV" :publicNumber="publicNumber" :refresh="publicNumberDialogShow" :userNo="userInfo.userNo" v-if="publicNumberDialogShow"></cs>
            </v>
            <v
                @tap.native.stop.prevent="toggleHeaderSelect"
                @touchmove.native.stop.prevent="preventTouchMove"
                class="aj8"
                :style="'top: ' + navBarHeight + 'px'"
                v-if="pageSelectPanelVisible"
            >
                <v class="df8">
                    <v @tap.native.stop.prevent="handlePageSelect($event, { page: item })" class="df9" :data-page="item" v-for="(item, index) in pageList" :key="index">
                        <v class="df_">
                            {{ item.text }}
                            <b4
                                pureText
                                :content="badgeData[BADGE_ID.COMPLEXT_ORDER_LIST].number"
                                externalClass="e5h"
                                v-if="item.type === PAGE_TYPE.TO_B && badgeData[BADGE_ID.COMPLEXT_ORDER_LIST].number"
                            ></b4>
                        </v>
                    </v>
                </v>
            </v>
            <o6 v-if="selectedPage === PAGE_TYPE.TO_C"></o6>
            <an id="_wxModal"></an>
            <!-- parse <include src="../../../e/db/a.wxml"></include> -->
            <block>
                <c2
                    @close="closeProfileDialog"
                    @fail="profileFail"
                    @success="profileSuccess"
                    :isModal="profileDialogIsModal"
                    :scene="profileScene"
                    :text="profileText"
                    :title="profileTitle"
                    v-if="showProfilePickDlg"
                ></c2>
            </block>
            <e7 :pageSn="pageSn"></e7>
            <c useDefaultBg @close="Lt" closeType="inner" v-if="orderConfirmDialogVisible">
                <v class="ak3">
                    <v class="t">温馨提示</v>
                    <v class="d4">自提类订单，建议引导团员扫码核销或者确认收货</v>
                    <v @tap.native="Lt" class="btn">我知道了</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
import b4 from '../../../e/p/a';
import an from '../../../e/ep/b';
import el from '../../../e/b5/c';
import bw from '../../../e/b4/f/c';
import cs from '../../../mainAsy/a/ci';
import o2 from '../../../e/co/c';
import e7 from '../../../d/e/c';
import o3 from '../../../e/i/a';
import o4 from '../../../mainAsy/a/b2';
import o5 from '../../../mainAsy/a/bx';
import c2 from '../../../e/db/c';
import __wtu_imp_e from '../../../e/b1/b';
import c from '../../../e/b4/e/a';
import o6 from '../../../mainAsy/a/a/a';
import __wtu_imp_r from '../../../e/c2/a';
import __wtu_imp_a from '../../../e/bv/e';
e = require('../../../@babel/runtime/a');
var t = require('../../../c');
require('../../../n/bh/a');
var { navBarHeight: r } = (0, t.H)();
var a = {
    TO_B: 'b',
    TO_C: 'c',
    TO_B_ACG: 'b_acg'
};
var i = e(e(e({}, a.TO_B_ACG, '我售出的拼谷订单'), a.TO_B, '我售出的常规订单'), a.TO_C, '我购买的订单');
(0, t.f_)({
    MAIN_TAB: true,
    pageProperties: t.dk,
    behaviors: [
        (0, t.bI)({
            mapState: {
                userInfo: t.bL,
                badgeData: t.iD
            }
        }),
        t.c1,
        t.cc,
        t.iz,
        t.eg,
        t.Z,
        t.iA,
        t.ic,
        t.eb
    ],
    data: {
        navBarHeight: r,
        publicNumber: t.bJ.COMPLEX_ORDER_DIALOG,
        publicNumberDialogShow: true,
        ACTION_PROP: t.bJ,
        query: {},
        pageSn: t.dk.page_sn,
        BADGE_ID: t.iB,
        toCTracingData: {
            tabBar: 8495137,
            submitRefundBtn: 5307763,
            callOwnerBtn: 5307762,
            groupBuyShareBtn: 5307761,
            shareOrderDetailBtn: 5307760,
            publishShareOrderBtn: 5307759,
            closeOrderBtn: 5307758,
            goPayBtn: 5307757,
            closeOrderReason: 5307756,
            buyOneMoreOrder: 5489513,
            orderCardEle: 5307753,
            orderAreaEle: 7479756,
            confirmReceiveBtn: 5715259,
            removeOrderBtn: 5978065
        },
        toBTracingData: {
            tabBar: 8495138,
            orderCard: {
                addExpressBtn: 5308112,
                foldAmountBtn: 5308121,
                orderDetailBtn: 4725680,
                moreOperationBtn: 5308122,
                copyWholeOrderBtn: 5308123,
                copyOrderFilterCancelBtn: 5308124,
                orderCardEle: 5308044,
                supplyPurchaseOrderBtn: 6165822
            },
            shipGuide: {
                learnBtn: 5307754
            },
            pushReceiveBtn: 7884930,
            noPermissionEmptyBlock: 8501904
        },
        noOrderAuth: false,
        PAGE_TYPE: a,
        selectedPage: '',
        headerText: '',
        pageList: [],
        pageSelectPanelVisible: false,
        canSwitch: false,
        toBOrderNumber: 0
    },
    initProperties: {
        hasInit: false,
        defaultPageType: ''
    },
    methods: {
        onSign() {
            (0, t.g2)();
            this.s({
                query: this.$query
            });
            this.hasInit || (this.firstInit(), (this.defaultPageType = this.defaultPageType || this.$query.page_type), (this.hasInit = true), this.Ls(this.userInfo));
            this.ed();
            this.aC('facePopup');
        },
        onShow() {
            var e;
            this.$hasShow ||
                this.checkShowProfileDialog({
                    profileScene: 'complexOrderListOnShow'
                });
            if (this.selectedPage === a.TO_B) {
                this.Lv();
            }
            null === (e = this.updateStoreRedPoint) || void 0 === e || e.call(this);
        },
        onCurrentProxyChange() {
            this.B3();
        },
        onUnload() {
            t.J.cancel(144);
        },
        firstInit() {
            t.J.listen(144, (e) => {
                var t;
                var r;
                var { pageType: s, tabToShip: l, pageTab: o } = e;
                if (l) {
                    if (this.selectedPage === a.TO_B) {
                        null === (r = null === (t = this.getListComp()) || void 0 === t ? void 0 : t.changeTabToShip) || void 0 === r || r.call(t);
                        this.Lv();
                    }
                } else {
                    this.hasInit
                        ? this.s({
                              selectedPage: s,
                              headerText: i[s]
                          })
                        : (this.defaultPageType = s);
                }
                if (o) {
                    this.$query.page_tab = o;
                    this.s({
                        query: this.$query
                    });
                }
            });
            if (this.$query.from_menu) {
                (0, t.iC)();
            }
        },
        Lr() {
            this.queryMyAdminPerm(false, () => {
                this.s({
                    noOrderAuth: !this.checkPerm('order_management', false)
                });
            });
        },
        Ls: (0, t._)(function (e) {
            var that = this;
            var s = [];
            var l = false;
            var o = e.hasOrder;
            var n = e.isB;
            return (0, t.f)(
                that
                    .h()
                    .then((e) => {
                        var { isAcgCapt: t } = e;
                        return t;
                    })
                    .catch(() => false),
                function (e) {
                    if (that.$getCurrentProxyUserNo()) {
                        l = true;
                        that.defaultPageType = '';
                        that.Lr();
                    }
                    if (e) {
                        s.push({
                            type: a.TO_B_ACG,
                            text: i[a.TO_B_ACG],
                            id: 1
                        });
                    }
                    l
                        ? s.push({
                              type: a.TO_B,
                              text: i[a.TO_B],
                              id: 2
                          })
                        : (s.push({
                              type: a.TO_C,
                              text: i[a.TO_C],
                              id: 3
                          }),
                          o &&
                              s.push({
                                  type: a.TO_B,
                                  text: i[a.TO_B],
                                  id: 2
                              }));
                    s.sort((e, t) => (e.id > t.id ? 1 : -1));
                    var t = n || l ? s[0].type : a.TO_C;
                    if (that.defaultPageType) {
                        t = that.defaultPageType;
                    }
                    if (t === a.TO_B) {
                        that.Lv();
                    }
                    var h = s.length >= 2;
                    that.s({
                        pageList: s,
                        canSwitch: h,
                        pageSelectPanelVisible: false,
                        isAdminManager: l,
                        selectedPage: t,
                        headerText: i[t]
                    });
                }
            );
        }),
        Lt() {
            this.s({
                orderConfirmDialogVisible: false
            });
        },
        Lu() {
            var e;
            null === (e = this.updateStoreRedPoint) || void 0 === e || e.call(this);
        },
        getListComp() {
            var { selectedPage: e } = this;
            var t = 'order-list-c';
            if (e === a.TO_B) {
                t = 'order-list-b';
            }
            if (e === a.TO_B_ACG) {
                t = 'order-list-b-acg';
            }
            return this.zpSelectComponent('#' + t);
        },
        onPullDownRefresh: (0, t._)(function () {
            var e;
            var r;
            var that = this;
            return (0, t.f)(null === (r = null === (e = that.getListComp()) || void 0 === e ? void 0 : e.onPullDownRefresh) || void 0 === r ? void 0 : r.call(e), function () {
                that.Lu();
                setTimeout(() => {
                    uni.stopPullDownRefresh();
                });
            });
        }),
        onPageScroll(e) {
            var t;
            var r;
            var a;
            var { scrollTop: i } = e;
            null === (t = this.eb) ||
                void 0 === t ||
                t.call(this, {
                    scrollTop: i
                });
            null === (a = null === (r = this.getListComp()) || void 0 === r ? void 0 : r.onPageScroll) ||
                void 0 === a ||
                a.call(r, {
                    scrollTop: i
                });
        },
        onShareAppMessage(e) {
            var r = (0, t.g)(e, 'info') || t.gx;
            return t.gk.call(
                this,
                {},
                {
                    shareinfo: r
                }
            );
        },
        B3() {
            this.s(
                {
                    selectedPage: ''
                },
                () => {
                    this.Ls(this.userInfo);
                }
            );
        },
        toggleHeaderSelect() {
            var { canSwitch: e } = this;
            if (e) {
                this.s({
                    pageSelectPanelVisible: !this.pageSelectPanelVisible
                });
            }
        },
        preventTouchMove() {},
        handlePageSelect(e) {
            var { page: r } = (0, t.g)(e);
            if (r.type === a.TO_B) {
                this.Lv();
            }
            this.s({
                selectedPage: r.type,
                headerText: r.text
            });
            this.toggleHeaderSelect();
            t.w.pageScrollTo({
                scrollTop: 0
            });
        },
        eV() {
            this.s({
                publicNumberDialogShow: false
            });
        },
        Lv() {
            this.$baseRequest({
                url: '/api/ktt_order/business/after_sales/tips',
                $c: true,
                $s: true
            }).then((e) => {
                var { result: r = {} } = e || {};
                var { display: a, tips: i } = r;
                if (a) {
                    this.$showModal({
                        content: i,
                        confirmText: '去处理',
                        showCancel: false
                    }).then((e) => {
                        var { confirm: r } = e;
                        if (r) {
                            (0, t.O)({
                                url: t.L.afterSalesList
                            });
                        }
                    });
                }
            });
        }
    }
});
</script>
<style>
@import '@/packageMain/pages/complexOrderList/complexOrderList.css';
</style>
