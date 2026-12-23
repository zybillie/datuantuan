<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="sub-tab-item" v-if="false">
            <v
                @tap.native="handleTapSubTab($event, { tab: subTabItem })"
                :class="'a9- ' + (currentTab.subId === subTabItem.subId ? 'lz' : '') + ' ' + (subTabItem.small ? 'j5' : '')"
                :data-tab="subTabItem"
                v-for="(subTabItem, index) in currentTab.subTabList"
                :key="index"
            >
                {{ subTabItem.title }}

                <text class="h2d" v-if="tabCountMap[subTabItem.subId]">({{ tabCountMap[subTabItem.subId] }})</text>
            </v>
        </block>
        <scroll-view scrollX class="h18" :style="'top: ' + kttHeader.navBarHeight + 'px'" v-if="isAll">
            <v class="a95">
                <v
                    @tap.native="handleTapTab($event, { tab: item })"
                    :class="'h1_ ' + (item.subId === currentTab.subId && 'lz')"
                    :data-tab="item"
                    v-for="(item, index) in newTabList"
                    :key="index"
                >
                    <b4 noExtra pureText :content="tabCountMap[item.subId] > 99 ? '99+' : tabCountMap[item.subId]" externalClass="h1-">{{ item.title }}</b4>
                </v>
                <v class="h19"></v>
            </v>
        </scroll-view>
        <block v-else>
            <v class="gm a93" :style="'top: ' + kttHeader.navBarHeight + 'px'">
                <v @tap.native="handleTapTab($event, { tab: item })" class="tab-item" :data-tab="item" v-for="(item, index) in orderTabList" :key="index">
                    <v :class="'bvn ' + (item.id === currentTab.id && 'lz')">
                        <b4 pureText :dot="item.id === ORDER_TAB_MAP_NEW.TO_REFUND && toRefundTotal > 0" externalClass="a97">
                            <v class="t">{{ item.title }}</v>
                            <v class="fwy" v-if="tabCountMap[item.id]">({{ tabCountMap[item.id] }})</v>
                        </b4>
                        <v class="btv" v-if="item.id === currentTab.id"></v>
                    </v>
                </v>
            </v>
            <v class="h2a" v-if="currentTab.hasSubTab">
                <v class="ux">
                    <scroll-view>
                        <v class="h2b">
                            <v class="h2c"></v>
                            <v class="bvu">
                                <!-- parse <template is="sub-tab-item" :data="{subTabList:currentTab.subTabList,currentTab:currentTab,tabCountMap:tabCountMap}"></template> -->
                                <block name="sub-tab-item">
                                    <v
                                        @tap.native="handleTapSubTab($event, { tab: subTabItem })"
                                        :class="'a9- ' + (currentTab.subId === subTabItem.subId ? 'lz' : '') + ' ' + (subTabItem.small ? 'j5' : '')"
                                        :data-tab="subTabItem"
                                        v-for="(subTabItem, index) in currentTab.subTabList"
                                        :key="index"
                                    >
                                        {{ subTabItem.title }}

                                        <text class="h2d" v-if="tabCountMap[subTabItem.subId]">({{ tabCountMap[subTabItem.subId] }})</text>
                                    </v>
                                </block>
                            </v>
                            <v class="h2c"></v>
                        </v>
                    </scroll-view>
                </v>
                <v @tap.native.stop.prevent="changeTimeSort" class="gij" v-if="!isAll && currentTab.id === ORDER_TAB_MAP_NEW.TO_REFUND">
                    <v class="gik">申请时间</v>
                    <v :class="'dk8 ' + (applyTimeDescend ? 'c3z' : 'bsc')"></v>
                </v>
            </v>
        </block>
    </view>
</template>

<script>
import b4 from '../../../../e/p/a';
import __wtu_imp_a from '../../../../e/bv/e';
var a = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
require('../../../../n/bh/a');
var t = require('../../../c');
(0, e.p)({
    b: [e.Z],
    p: {
        currentTab: [3, {}],
        tabCountMap: [3, {}],
        toRefundTotal: [1, 0],
        isAll: [2, false],
        applyTimeDescend: [2, false],
        hadOpenAcgGroup: [2, false, function (a) {}],
        newTabList: [3, []],
        orderTabList: [3, []]
    },
    d: {
        orderTabList: [],
        newTabList: [],
        ORDER_TAB_MAP_NEW: t.O
    },
    m: {
        ahL(b) {
            this.$click({
                page_el_sn: b.pageElSn
            });
            var i = a({}, (0, e.dB)(b));
            if (b.hasSubTab && b.subTabList) {
                i.subId = b.subTabList[0].subId;
            }
            var r = t.P[i.subId || i.id];
            this.t('onTabChange', {
                tab: a(
                    a({}, i),
                    {},
                    {
                        fetchParams: r
                    }
                )
            });
        },
        handleTapTab(a) {
            var t = (0, e.g)(a, 'tab');
            this.ahL(t);
        },
        handleTapSubTab(b) {
            var i = (0, e.g)(b, 'tab');
            var { orderTabList: r } = this;
            this.$click({
                page_el_sn: i.pageElSn
            });
            var s = {};
            (s = (0, e.dB)(r.find((a) => a.id === i.id))).subId = i.subId;
            var n = t.P[s.subId];
            this.t('onTabChange', {
                tab: a(
                    a({}, s),
                    {},
                    {
                        fetchParams: n
                    }
                )
            });
        },
        changeTimeSort() {
            this.t('changeTimeSort');
        }
    }
});
</script>
<style>
.h18 {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    width: 750rpx;
}
.h18 .a95 {
    align-items: center;
    display: flex;
    padding-left: 32rpx;
}
.h18 .h19 {
    flex-shrink: 0;
    height: 32rpx;
    width: 32rpx;
}
.h18 .h1_ {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-shrink: 0;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 1;
    margin-left: 64rpx;
    position: relative;
}
.h18 .h1_:first-of-type {
    margin-left: 0;
}
.h18 .h1_.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.h18 .h1_.lz::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.h18 .h1_ .h1- {
    align-items: center;
    display: flex;
    justify-content: center;
}
.gm {
    align-items: stretch;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    width: 100%;
}
.gm .tab-item {
    align-items: center;
    display: flex;
    justify-content: center;
    position: relative;
    width: 50%;
}
.gm .tab-item .t {
    white-space: nowrap;
}
.gm .tab-item .bvn {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 100%;
    justify-content: center;
    line-height: 1;
    position: relative;
}
.gm .tab-item .bvn.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.gm .tab-item .bvn.lz .fwy {
    color: var(--theme-color-green, #07c160);
    font-weight: 400;
}
.gm .tab-item .bvn .a97 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.gm .tab-item .bvn .fwy {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-left: 4rpx;
}
.gm .tab-item .bvn .btv {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    height: 4rpx;
    left: 0;
    position: absolute;
    right: 0;
}
.h2a {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    width: 100%;
}
.h2a .ux {
    flex-grow: 1;
    height: 100%;
    overflow: hidden;
}
.h2a .gij {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    height: 100%;
    justify-content: flex-end;
    padding-right: 32rpx;
    position: relative;
    width: 174rpx;
}
.h2a .gij::before {
    background-image: linear-gradient(90deg, hsla(0, 0%, 100%, 0), #fff);
    content: '';
    height: 100%;
    left: 0;
    position: absolute;
    transform: translateX(-100%);
    width: 20rpx;
}
.h2a .gij .gik {
    color: #58595b;
    flex-shrink: 0;
    font-size: 28rpx;
    white-space: nowrap;
}
.h2a .gij .dk8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8046.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 20rpx;
    margin-left: 8rpx;
    width: 14rpx;
}
.h2a .gij .dk8.c3z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9c89.png.slim.png');
}
.h2a .gij .dk8.bsc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb4a.png.slim.png');
}
.h2b {
    align-items: center;
    display: flex;
}
.h2b .h2c {
    flex-shrink: 0;
    height: 60rpx;
    width: 24rpx;
}
.h2b .bvu {
    padding: 18rpx 0;
}
.h2b .bvu,
.h2b .bvu .a9- {
    align-items: center;
    display: flex;
    flex-grow: 1;
    flex-shrink: 0;
}
.h2b .bvu .a9- {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    min-width: 138rpx;
    padding: 0 16rpx;
    position: relative;
    white-space: nowrap;
}
.h2b .bvu .a9-:not(:last-of-type) {
    margin-right: 16rpx;
}
.h2b .bvu .a9-.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.h2b .bvu .a9- .h2d {
    font-size: 24rpx;
    margin-left: 4rpx;
}
.a93 {
    position: -webkit-sticky;
    position: sticky;
    z-index: 20;
}
@import '@/packageToB/pages/afterSalesList/c/a.css';
</style>
