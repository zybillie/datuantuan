<template>
    <view>
        <block v-if="showTabList.length > 1 || (cateInfoListMap[tab].list && cateInfoListMap[tab].list.length)">
            <e
                longObserver
                @onEnter="Mv($event, { tagId: 'tab-observer' })"
                @onImpr="Mw($event, { tagId: 'tab-observer' })"
                @onLeave="Mu($event, { tagId: 'tab-observer' })"
                id="tab-observer"
                :rootTop="-navBarHeightRpx"
            ></e>
            <v :class="'a1f __' + pageContentBgClass + (tab == 1 ? '1' : '') + ' switch-tab'" :style="'top: ' + (navBarHeight - 1) + 'px;'">
                <v class="ibv" v-if="showTabList.length > 1">
                    <v
                        @tap.native="onTabSelect($event, { tab: tabItem.tabCode })"
                        :class="(tab === tabItem.tabCode ? 'h7' : '') + ' tab-item ' + (showTabList.length > 3 ? 'iby' : '')"
                        :data-tab="tabItem.tabCode"
                        v-for="(tabItem, index) in showTabList"
                        :key="index"
                    >
                        <g :externalStyle="tabItem.tabBgImgStyle" :src="tabItem.tabBgImg" v-if="tabItem.tabBgImg"></g>

                        <g externalClass="a0n" mode="heightFix" :src="tabItem.icon" v-else-if="tabItem.icon"></g>

                        <block v-else>{{ tabItem.tabLabel }}</block>

                        <v class="ib0" :style="tabItem.activeTabStyle" v-if="tab === tabItem.tabCode"></v>

                        <block v-if="tabItem.tabCode === HomeFeedsTabs.DISCOVER">
                            <e @onImpr="Mx"></e>
                            <b4 pureText :content="tabItem.tabHint" externalClass="ibz" v-if="freqShowStore.showDiscoverNewV2.show && tabItem.tabHint"></b4>
                        </block>

                        <block v-if="tabItem.tabCode === HomeFeedsTabs.SUPPLYGOODSFEEDS">
                            <e @onImpr="My"></e>
                            <b4 pureText :content="tabItem.tabHint" externalClass="ibz" v-if="freqShowStore.supplyFeedsTips.show && tabItem.tabHint"></b4>
                        </block>
                    </v>
                    <e useNew @tap.native="Mz" log="9706135" observerClass="ibw"></e>
                </v>
                <xe
                    :active="cateInfoListMap[tab].active"
                    @impr="Mt"
                    @select="Ms"
                    :list="cateInfoListMap[tab].list"
                    :scrollLeft="scrollLeft"
                    :tab="tab"
                    v-if="tab !== 1 && cateInfoListMap[tab].list && cateInfoListMap[tab].list.length"
                ></xe>
            </v>
            <xe
                :active="cateInfoListMap[tab].active"
                @impr="Mt"
                @select="Ms"
                :list="cateInfoListMap[tab].list"
                :scrollLeft="scrollLeft"
                :tab="tab"
                v-if="tab === 1 && cateInfoListMap[tab].list && cateInfoListMap[tab].list.length"
            ></xe>
        </block>
    </view>
</template>

<script>
import g from '../../../../../e/bz/d';
import e from '../../../../../e/b1/b';
import b4 from '../../../../../e/p/a';
import xe from '../d/b';
import a from '../../../../../e/bv/e';
var t = require('../../../../../c');
(0, t.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    p: {
        showTabList: [4, []],
        tab: [1, t.fM.ALL],
        cateInfoListMap: [3, {}],
        scrollLeft: [1, 0],
        pageContentBgClass: [0, ''],
        navBarHeight: [1, 0],
        navBarHeightRpx: [1, 0],
        freqShowStore: [3, {}]
    },
    d: {
        HomeFeedsTabs: t.fM
    },
    m: {
        onTabSelect(e) {
            var { tab: s } = (0, t.g)(e);
            this.t('tabSelect', {
                tab: s
            });
        },
        Ms(t) {
            this.t('secondTabSelect', t.detail);
        },
        Mt(t) {
            this.t('secondTabImpr', t.detail);
        },
        Mu() {
            this.t('sticky');
        },
        Mv() {
            this.t('unSticky');
        },
        Mw() {
            this.t('tabBarImpr');
        },
        Mx() {
            this.t('discoverTipsImpr');
        },
        My() {
            this.t('supplyFeedsTipsImpr');
        },
        Mz() {
            this.t('receiveCoupon');
        }
    }
});
</script>
<style></style>
