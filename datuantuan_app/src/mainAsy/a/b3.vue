<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="sub-tab-item" v-if="false">
            <v>{{ JSON.stringify(currentTab) }}</v>
            <v
                @tap.native="handleTapSubTab($event, { subTab: subTabItem })"
                :class="'a9- ' + (currentTab.subId === subTabItem.subId ? 'lz' : '') + ' ' + (util.getSubTabList(currentTab.id, orderTabList).length === 3 ? 'btm' : '')"
                :data-sub-tab="subTabItem"
                v-for="(subTabItem, index) in util.getSubTabList(currentTab.id, orderTabList)"
                :key="index"
            >
                {{ subTabItem.title }}

                <text>{{ util.formatCount(orderTabNumMap[subTabItem.shippingId]) }}</text>
            </v>
        </block>
        <v class="a93" :style="'top: ' + kttHeader.navBarHeight + 'px'">
            <scroll-view scrollX class="a94">
                <v class="a95">
                    <v
                        @tap.native="handleTapTab($event, { tab: orderTab })"
                        :class="'a96 ' + (currentTab.id === orderTab.id ? 'lz' : '')"
                        :data-tab="orderTab"
                        v-for="(orderTab, index) in orderTabList"
                        :key="index"
                    >
                        <v class="a97">
                            <v class="a98">
                                <b4 pureText :content="orderTabNumMap[orderTab.id] > 99 ? '99+' : orderTabNumMap[orderTab.id]">{{ orderTab.title }}</b4>
                            </v>
                        </v>
                    </v>
                </v>
            </scroll-view>
        </v>
        <scroll-view scrollX class="a99" v-if="util.getSubTabList(currentTab.id, orderTabList).length > 0">
            <v class="a9_">
                <!-- parse <template is="sub-tab-item" :data="subTabList:util.getSubTabList(currentTab.id,orderTabList),ORDER_TAB_MAP:ORDER_TAB_MAP,currentTab:currentTab,orderTabNumMap:orderTabNumMap"></template> -->
                <block name="sub-tab-item">
                    <v>{{ JSON.stringify(currentTab) }}</v>
                    <v
                        @tap.native="handleTapSubTab($event, { subTab: subTabItem })"
                        :class="'a9- ' + (currentTab.subId === subTabItem.subId ? 'lz' : '') + ' ' + (util.getSubTabList(currentTab.id, orderTabList).length === 3 ? 'btm' : '')"
                        :data-sub-tab="subTabItem"
                        v-for="(subTabItem, index) in util.getSubTabList(currentTab.id, orderTabList)"
                        :key="index"
                    >
                        {{ subTabItem.title }}

                        <text>{{ util.formatCount(orderTabNumMap[subTabItem.shippingId]) }}</text>
                    </v>
                </block>
            </v>
        </scroll-view>
    </view>
</template>

<script>
import b4 from '../../e/p/a';
import __wtu_imp_a from '../../e/bv/e';
var a = require('../../@babel/runtime/w');
var s = require('../../c');
require('../../n/bh/a');
(0, s.p)({
    b: [s.Z],
    p: {
        currentTab: [3, {}],
        orderTabNumMap: [3, {}]
    },
    d: {
        ORDER_TAB_MAP: s.cE,
        orderTabList: s.fs
    },
    m: {
        handleTapTab(a) {
            var { currentTab: t } = this;
            var { tab: b } = (0, s.g)(a);
            var r = {};
            Object.assign(r, b);
            this.$click({
                page_el_sn: s.cL[b.id]
            });
            if (t.id !== r.id) {
                if (b.subTabList && b.subTabList.length > 0) {
                    r = b.subTabList[0];
                }
                this.t('onTabChange', {
                    tab: r,
                    isFirstTab: true
                });
            }
        },
        handleTapSubTab: (0, s.bX)(function (a) {
            var { currentTab: t } = this;
            var { subTab: b } = (0, s.g)(a);
            if (b.subId !== t.subId || b.canSort) {
                this.$click({
                    page_el_sn: s.cL[b.subId]
                });
                var r = false;
                var i = false;
                if (b.subId === t.subId && b.canSort) {
                    i = !(0, s.k)(b, 'fetchParams.sortOrder');
                    r = true;
                    (0, s.c5)(b, 'fetchParams.sortOrder', i);
                    this._updateSubTab(b);
                    this.$showToast({
                        title: '按时间' + (i ? '从近到远' : '从远到近') + '排序',
                        mask: true
                    });
                }
                this.t('onTabChange', {
                    tab: b,
                    hasToast: r
                });
            }
        }, 800),
        _updateSubTab(s) {
            var { orderTabList: t } = this;
            var b = t.map((t) => (t.id === s.id && (t.subTabList = (t.subTabList || []).map((t) => (t.subId === s.subId && (t = a(a({}, t), s)), t))), t));
            this.s({
                orderTabList: b
            });
        },
        _setTabCount(a, s) {
            var { orderTabList: t } = this;
            t.forEach((t) => {
                t.subTabList.forEach((t) => {
                    if (t.subId === a) {
                        t.count = s;
                    }
                });
            });
            this.s({
                orderTabList: t
            });
        }
    }
});
</script>
<style>
.a93 {
    position: sticky;
    position: -webkit-sticky;
    z-index: 20;
}
.a94 {
    background: #fff;
    width: 750rpx;
}
.a95 {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.a95 .a96 {
    display: flex;
    flex: 1;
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
    padding: 0 24rpx;
    width: 750rpx;
}
.a99 .a9_ {
    height: 96rpx;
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
    flex-shrink: 0;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    margin-right: 20rpx;
    padding: 0 32rpx;
    position: relative;
    white-space: nowrap;
}
.a99 .a9- text {
    color: #9c9c9c;
    font-size: 24rpx;
}
.a99 .a9-.lz {
    background-color: rgba(7, 193, 96, 0.12);
}
.a99 .a9-.lz,
.a99 .a9-.lz text {
    color: var(--theme-color-green, #07c160);
}
@import '@/mainAsy/a/b3.css';
</style>
