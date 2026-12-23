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
            <el hiddenBorder usePlace>
                <v @tap.native.stop.prevent="toggleHeaderSelect" class="cbt">
                    <v class="df7">
                        {{ headerText }}
                        <v class="aor" v-if="canSwitch"></v>
                    </v>
                </v>
            </el>
            <v @touchend.native="$onPageViewTouchEnd" class="all-order-manage-page">
                <v class="e5e" id="top-tips-container" :style="topTipsFixed ? 'position:fixed;top:' + kttHeader.navBarHeight + 'px' : ''">
                    <!-- parse <template is="star-order-tips" data v-if="showStarOrderTip"></template> -->
                    <block name="star-order-tips" v-if="showStarOrderTip">
                        <v class="t-">
                            <v class="dd">您有明星团订单即将逾期发货，请尽快处理</v>
                            <v @tap.native.stop.prevent="ee" class="btn">去处理</v>
                        </v>
                    </block>
                    <v :class="'e5g ' + (showStarOrderTip !== false ? 't6' : '')">
                        <cs @closeDialog="ec" @update="ec" :publicNumber="ACTION_PROP.ALL_ORDER_MANAGE" :userNo="userInfo.userNo"></cs>
                    </v>
                </v>
                <v class="e5f" :style="'height: ' + topTipsHeight + 'px'" v-if="topTipsFixed"></v>
                <o3
                    id="order-list"
                    :noTips="showStarOrderTip"
                    :query="query"
                    :topTipsHeight="topTipsHeight"
                    :trackingData="trackingData"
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
            </v>
            <cs :publicNumber="ACTION_PROP.ALL_ORDER_MANAGE_DIALOG" :userNo="userInfo.userNo"></cs>
            <an id="_wxModal"></an>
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
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../c');
var a = require('../../$/a5');
var { navBarHeight: l } = (0, t.H)();
var i = {
    TO_B: 'b',
    TO_B_ACG: 'b_acg'
};
var r = e(e({}, i.TO_B_ACG, '拼谷订单管理'), i.TO_B, '常规订单管理');
(0, a.p)({
    mixins: [t.h9, t.gf, t.jw],
    pageProperties: t.dm,
    listComp: null,
    data: {
        ACTION_PROP: t.bJ,
        PAGE_TYPE: i,
        userInfo: {},
        trackingData: {
            orderCard: {
                addExpressBtn: 3461831,
                foldAmountBtn: 4265060,
                orderDetailBtn: 4725680,
                moreOperationBtn: 4725679,
                afterSalesDetailBtn: 4696260,
                copyWholeOrderBtn: 4767328,
                copyOrderFilterCancelBtn: 4767327
            },
            shipGuide: {
                learnBtn: 4554386
            },
            selectActivityPanel: {
                panelShowEle: 5460292,
                allTabBtn: 5460293,
                myPublishTabBtn: 5460295,
                myHelpSellTabBtn: 5460297
            },
            pushReceiveBtn: 7884930
        },
        selectedPage: '',
        headerText: '',
        pageList: [],
        canSwitch: false,
        pageSelectPanelVisible: false,
        navBarHeight: l
    },
    onSignIn() {
        var e;
        (0, t.g2)();
        this.queryPageList();
        this.queryMyAdminPerm();
        this.setData({
            query: this.$query,
            ready: true
        });
        null === (e = this.ed) || void 0 === e || e.call(this);
    },
    queryPageList: (0, t._)(function () {
        var that = this;
        var a = [
            {
                type: i.TO_B,
                text: r[i.TO_B]
            }
        ];
        return (0, t.f)(
            that
                .h()
                .then((e) => {
                    var { isAcgCapt: t } = e;
                    return t;
                })
                .catch(() => false),
            function (t) {
                if (t) {
                    a.unshift({
                        type: i.TO_B_ACG,
                        text: r[i.TO_B_ACG]
                    });
                }
                var l = a[0].type;
                that.setData({
                    pageList: a,
                    selectedPage: l,
                    headerText: r[l],
                    canSwitch: a.length > 1
                });
            }
        );
    }),
    getListComp() {
        this.listComp || (this.listComp = this.zpSelectComponent('#order-list'));
        return this.listComp;
    },
    onPullDownRefresh: (0, t._)(function () {
        var e;
        var a;
        return (0, t.f)(null === (a = null === (e = this.getListComp()) || void 0 === e ? void 0 : e.onPullDownRefresh) || void 0 === a ? void 0 : a.call(e), function () {
            setTimeout(() => {
                uni.stopPullDownRefresh();
            });
        });
    }),
    onPageScroll(e) {
        var t;
        var a;
        var l;
        var { scrollTop: i } = e;
        null === (t = this.eb) ||
            void 0 === t ||
            t.call(this, {
                scrollTop: i
            });
        null === (l = null === (a = this.getListComp()) || void 0 === a ? void 0 : a.onPageScroll) ||
            void 0 === l ||
            l.call(a, {
                scrollTop: i
            });
    },
    onShareAppMessage(e) {
        var a = (0, t.g)(e, 'info') || t.gx;
        return t.gk.call(
            this,
            {},
            {
                shareinfo: a
            }
        );
    },
    toggleHeaderSelect() {
        var { canSwitch: e } = this;
        if (e) {
            this.setData({
                pageSelectPanelVisible: !this.pageSelectPanelVisible
            });
        }
    },
    handlePageSelect(e) {
        var { page: a } = (0, t.g)(e);
        this.setData({
            selectedPage: a.type,
            headerText: a.text
        });
        this.toggleHeaderSelect();
        uni.pageScrollTo({
            scrollTop: 0
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.e5e,
.e5f,
page {
    width: 100%;
}
.e5g.t6 {
    display: none;
}
.cbt {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    width: 100%;
}
.cbt,
.cbt .df7 {
    position: relative;
}
.cbt .aor {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 22rpx;
    margin-left: 10rpx;
    position: absolute;
    right: -28rpx;
    top: 15rpx;
    transform: rotate(90deg);
    width: 22rpx;
}
.t- {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.t- .btn,
.t- .dd {
    font-size: 26rpx;
}
.t- .btn {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 4rpx;
    color: #fff;
    height: 46rpx;
    line-height: 46rpx;
    text-align: center;
    width: 102rpx;
}
.df8 {
    background-color: #fff;
}
.df8 .df9 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 34rpx;
    height: 112rpx;
    justify-content: center;
}
.df8 .df9 .df_ {
    line-height: 1;
    position: relative;
}
.df8 .df9 .df_ .e5h {
    position: absolute;
    right: -8rpx;
    top: 50%;
}
.aj8 {
    background-color: rgba(0, 0, 0, 0.5);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 2000;
}
@import '@/packageToB/pages/allOrderManage/index.css';
</style>
