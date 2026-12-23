<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="sub-tab-item" v-if="false">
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
                    <v class="a96">
                        <v class="a97">
                            <v class="a98">
                                <b4 pureText content="">1</b4>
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
import b4 from '../../p/a';
import __wtu_imp_a from '../../bv/e';
var a = require('../../../@babel/runtime/w');
var s = require('../../../c');
require('../../../n/bh/a');
(0, s.p)({
    b: [s.Z],
    p: {
        currentTab: [3, {}],
        orderTabNumMap: [3, {}]
    },
    d: {
        ORDER_TAB_MAP: s.cE,
        orderTabList: s.cF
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
@import '@/e/i/f/a.css';
</style>
