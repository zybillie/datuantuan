<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="sub-tab-item" v-if="false">
            <v
                @tap.native="handleTapSubTab($event, { subTab: subTabItem })"
                :class="
                    'a9- ' +
                    (subTabItem.id === 'acg_unpay' ? 'heb' : '') +
                    ' ' +
                    (currentTab.subId === subTabItem.subId ? 'lz' : '') +
                    ' ' +
                    (util.getSubTabList(currentTab.id, orderTabList).length === 3 ? 'btm' : '')
                "
                :data-sub-tab="subTabItem"
                v-for="(subTabItem, index) in util.getSubTabList(currentTab.id, orderTabList)"
                :key="index"
            >
                {{ subTabItem.title }}{{ showCount && subTabItem.count && currentTab.subId === subTabItem.subId ? util.formatCount(subTabItem.count) : '' }}

                <v class="hec" v-if="subTabItem.canSort">
                    <v :class="'hed zt ' + (subTabItem.fetchParams.sortOrder && 'lz')"></v>
                    <v :class="'hed x1 ' + (!subTabItem.fetchParams.sortOrder && 'lz')"></v>
                </v>
            </v>
        </block>
        <v class="a93" :style="'top: ' + kttHeader.navBarHeight + 'px'">
            <v class="a95">
                <v
                    @tap.native="handleTapTab($event, { tab: orderTab })"
                    :class="'a96 ' + (currentTab.id === orderTab.id ? 'lz' : '')"
                    :data-tab="orderTab"
                    :style="'width: ' + 100 / orderTabList.length + '%'"
                    v-for="(orderTab, index) in orderTabList"
                    :key="index"
                >
                    <v class="a97">
                        <v class="a98">
                            <b4 pureText :dot="orderTab.id === ORDER_TAB_MAP.AFTER_SALES && afterSalesTotalCount > 0">{{ orderTab.title }}</b4>
                        </v>
                        <v class="ev" v-if="orderTab.id === ORDER_TAB_MAP.AFTER_SALES"></v>
                    </v>
                </v>
            </v>
        </v>
        <scroll-view enableFlex scrollX class="a99" v-if="util.getSubTabList(currentTab.id, orderTabList).length > 0">
            <v class="a9_">
                <!-- parse <template is="sub-tab-item" :data="subTabList:util.getSubTabList(currentTab.id,orderTabList),ORDER_TAB_MAP:ORDER_TAB_MAP,currentTab:currentTab,showCount:showCount"></template> -->
                <block name="sub-tab-item">
                    <v
                        @tap.native="handleTapSubTab($event, { subTab: subTabItem })"
                        :class="
                            'a9- ' +
                            (subTabItem.id === 'acg_unpay' ? 'heb' : '') +
                            ' ' +
                            (currentTab.subId === subTabItem.subId ? 'lz' : '') +
                            ' ' +
                            (util.getSubTabList(currentTab.id, orderTabList).length === 3 ? 'btm' : '')
                        "
                        :data-sub-tab="subTabItem"
                        v-for="(subTabItem, index) in util.getSubTabList(currentTab.id, orderTabList)"
                        :key="index"
                    >
                        {{ subTabItem.title }}{{ showCount && subTabItem.count && currentTab.subId === subTabItem.subId ? util.formatCount(subTabItem.count) : '' }}

                        <v class="hec" v-if="subTabItem.canSort">
                            <v :class="'hed zt ' + (subTabItem.fetchParams.sortOrder && 'lz')"></v>
                            <v :class="'hed x1 ' + (!subTabItem.fetchParams.sortOrder && 'lz')"></v>
                        </v>
                    </v>
                </block>
            </v>
        </scroll-view>
    </view>
</template>

<script>
import b4 from '../../e/p/a';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var a = require('../../c');
var s = require('../c');
var i = {
    id: a.cE.GROUP_BUY,
    title: '拼团',
    isGroupBuy: true,
    subTabList: [
        {
            subId: a.cE.GROUP_BUY_ONGOING,
            id: a.cE.GROUP_BUY,
            title: '拼团中',
            count: 0,
            isGroupBuy: true,
            fetchParams: {
                groupStatus: a.ds.ONGOING
            }
        },
        {
            subId: a.cE.GROUP_BUY_SUCCESS,
            id: a.cE.GROUP_BUY,
            title: '拼团成功',
            count: 0,
            isGroupBuy: true,
            fetchParams: {
                groupStatus: a.ds.COMPLETED
            }
        },
        {
            subId: a.cE.GROUP_BUY_FAIL,
            id: a.cE.GROUP_BUY,
            title: '拼团失败',
            count: 0,
            isGroupBuy: true,
            fetchParams: {
                groupStatus: a.ds.EXPIRED
            }
        }
    ]
};
var r = {
    id: a.cE.ACG_UNPAY,
    title: '未支付',
    subTabList: [
        {
            subId: a.cE.PART_SHIP,
            id: a.cE.ACG_UNPAY,
            title: '全部',
            fetchParams: {
                acgOrderPayStatus: 0
            }
        },
        {
            subId: a.cE.ACG_ORDER_PAYMENT_PROOF_1,
            id: a.cE.ACG_UNPAY,
            title: '已上传支付凭证',
            fetchParams: {
                acgOrderPayStatus: 0,
                acgOrderPaymentProof: 1
            }
        },
        {
            subId: a.cE.ACG_ORDER_PAYMENT_PROOF_0,
            id: a.cE.ACG_UNPAY,
            title: '未上传支付凭证',
            showShipTips: true,
            fetchParams: {
                acgOrderPayStatus: 0,
                acgOrderPaymentProof: 0
            }
        }
    ]
};
(0, a.p)({
    b: [a.Z],
    p: {
        isJoinOrderRecordExist: [
            2,
            false,
            function (t) {
                if (t) {
                    this.oB();
                }
            }
        ],
        subActivityType: [
            1,
            void 0,
            function (t) {
                if (9 === t) {
                    this.oA(t);
                }
            }
        ],
        activityNo: String,
        canAfterSales: [2, true],
        showCount: [2, true],
        currentTab: [3, {}],
        canToShipSort: [2, false]
    },
    d: {
        ORDER_TAB_MAP: a.cE,
        orderTabList: [],
        afterSalesTotalCount: 0
    },
    hasInitGroupBuy: false,
    lifetimes: {
        attached() {
            var { subActivityType: t } = this;
            this.oA(t);
        }
    },
    m: {
        oA(t) {
            var { canToShipSort: s } = this;
            var i = [];
            if (9 === t) {
                a.dt.forEach((t) => {
                    if (t.id === a.cE.ALL) {
                        i.push(t);
                        i.push(r);
                    } else {
                        if (t.id !== a.cE.VERIFICATION) {
                            i.push(t);
                        }
                    }
                });
            } else {
                i = [...a.dt];
            }
            if (s) {
                i.forEach((t) => {
                    if (t.id === a.cE.LOGISTICS) {
                        t.subTabList.forEach((t) => {
                            if (t.subId === a.cE.TO_SHIP) {
                                Object.assign(t, {
                                    canSort: true
                                });
                            }
                        });
                    }
                });
            }
            this.s({
                orderTabList: i
            });
            this.nF();
        },
        oB() {
            if (!this.hasInitGroupBuy) {
                this.hasInitGroupBuy = true;
                var { orderTabList: t } = this;
                t.splice(1, 0, i);
                this.s({
                    orderTabList: t
                });
            }
        },
        nG() {
            var t;
            var { activityNo: s, subActivityType: i } = this;
            this.$click({
                page_el_sn: a.cL[a.cE.AFTER_SALES_LIST]
            });
            null === (t = this.$currentPage) ||
                void 0 === t ||
                t.$addNextShowCallback(() => {
                    this.nF();
                });
            (0, a.O)({
                url: a.L.afterSalesList,
                params: {
                    activity_no: s,
                    sub_activity_type: i
                }
            });
        },
        handleTapTab(t) {
            var { currentTab: s } = this;
            var { tab: i } = (0, a.g)(t);
            var r = {};
            Object.assign(r, i);
            this.$click({
                page_el_sn: a.cL[i.id]
            });
            if (r.id !== a.cE.AFTER_SALES) {
                if (s.id !== r.id) {
                    i.subTabList && i.subTabList.length > 0 && (r = i.subTabList[0]),
                        this.t('onTabChange', {
                            tab: r
                        });
                }
            } else {
                this.nG();
            }
        },
        handleTapSubTab: (0, a.bX)(function (t) {
            var { currentTab: s } = this;
            var { subTab: i } = (0, a.g)(t);
            if (i.subId !== s.subId || i.canSort) {
                this.$click({
                    page_el_sn: a.cL[i.subId]
                });
                var r = false;
                var e = false;
                if (i.subId === s.subId && i.canSort) {
                    e = !(0, a.k)(i, 'fetchParams.sortOrder');
                    r = true;
                    (0, a.c5)(i, 'fetchParams.sortOrder', e);
                    this._updateSubTab(i);
                    this.$showToast({
                        title: '按时间' + (e ? '从近到远' : '从远到近') + '排序',
                        mask: true
                    });
                }
                this.t('onTabChange', {
                    tab: i,
                    hasToast: r
                });
            }
        }, 800),
        _updateSubTab(a) {
            var { orderTabList: s } = this;
            var i = s.map((s) => (s.id === a.id && (s.subTabList = (s.subTabList || []).map((s) => (s.subId === a.subId && (s = t(t({}, s), a)), s))), s));
            this.s({
                orderTabList: i
            });
        },
        _setTabCount(t, a) {
            var { orderTabList: s } = this;
            s.forEach((s) => {
                s.subTabList.forEach((s) => {
                    if (s.subId === t) {
                        s.count = a;
                    }
                });
            });
            this.s({
                orderTabList: s
            });
        },
        nF: (0, a._)(function () {
            var that = this;
            var { activityNo: r, canAfterSales: e } = that;
            if (e) {
                return (0, a.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, r ? s.q : a.cT),
                                {},
                                {
                                    noErrorToast: true,
                                    data: {
                                        pageSize: 1,
                                        pageNumber: 1,
                                        onlyRedDot: true,
                                        activityNo: r || null,
                                        queryRole: 4,
                                        applyTimeDescend: false
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (t) {
                        if (null == t ? void 0 : t.result) {
                            that.s({
                                afterSalesTotalCount: t.result.total || 0
                            });
                        }
                    }
                );
            }
        })
    }
});
</script>
<style>
.a93 {
    position: sticky;
    position: -webkit-sticky;
    z-index: 20;
}
.a95 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.a95 .a96 {
    display: flex;
    justify-content: center;
}
.a95 .a96 .a97 {
    align-items: center;
    color: #58595b;
    display: flex;
    height: 96rpx;
}
.a95 .a96 .a97 .a98 {
    font-size: 32rpx;
    line-height: 1;
    position: relative;
}
.a95 .a96 .a97 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.a95 .a96.lz .a97 {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.a95 .a96.lz .a97:after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.a99 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 16rpx;
    width: 100%;
}
.a99 .a9_ {
    min-width: 100%;
    padding: 0 8rpx;
}
.a99 .a9-,
.a99 .a9_ {
    align-items: center;
    display: flex;
}
.a99 .a9- {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    min-width: 164rpx;
    position: relative;
    white-space: nowrap;
}
.a99 .a9-.heb {
    min-width: 260rpx;
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.a99 .a9-:not(:last-of-type) {
    margin-right: 16rpx;
}
.a99 .a9-.btm {
    width: 218rpx;
}
.a99 .a9-.btm:first-child {
    margin-left: 8rpx;
}
.a99 .a9-.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.a99 .a9- .hec {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-left: 8rpx;
}
.a99 .a9- .hec .hed {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cbe8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 10rpx;
    width: 18rpx;
}
.a99 .a9- .hec .hed.zt {
    margin-bottom: 1px;
}
.a99 .a9- .hec .hed.x1 {
    transform: rotate(180deg);
}
.a99 .a9- .hec .hed.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/06e7.png.slim.png');
}
@import '@/packageToB/$/nl.css';
</style>
