<template>
    <view>
        <v class="htq">
            <scroll-view scrollWithAnimation scrollX :class="'htr ' + (!showCategory ? 'htt' : '') + ' ' + (groupFeedsFixedFilterVisible ? 'hts' : '')" :scrollLeft="scrollLeft">
                <v class="htu">
                    <v
                        @tap.native="nn($event, { index, log: trackTabInfo[item.queryType], value: item.queryType })"
                        class="tab-container"
                        :data-index="index"
                        :data-log="trackTabInfo[item.queryType]"
                        :data-value="item.queryType"
                        v-for="(item, index) in tabs"
                        :key="index"
                    >
                        <v :class="'tab-item ' + (item.isActive ? 'bs2' : '')">{{ item.tabName }}</v>
                    </v>
                    <v class="htv"></v>
                </v>
            </scroll-view>
            <v class="cy3" v-if="groupFeedsFixedFilterVisible">
                <v
                    @tap.native="handleSwitchOpenedActivityTabs($event, { log: trackFixTabInfo[item.type], type: item.type })"
                    :class="'cy4 ' + (item.isActive ? 'lz' : '')"
                    :data-log="trackFixTabInfo[item.type]"
                    :data-type="item.type"
                    v-for="(item, index) in openedActivityTabsConfigs"
                    :key="index"
                >
                    {{ item.name }}
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../@babel/runtime/a');
var i = require('../../../../c');
require('../../../../n/bh/a');
var a = (0, i.b4)().windowWidth;
(0, i.p)({
    b: [i.cd],
    p: {
        tabs: [4, []],
        groupFeedsFixedFilterVisible: [2, false],
        showCategory: [2, false],
        activeOpenedActivityTabType: [1, -122],
        openedActivityTabsConfigs: [4, []]
    },
    domInfo: {},
    d: {
        scrollLeft: 0,
        trackTabInfo: e(e(e(e(e({}, '-1', '7331318'), '1', '7331365'), '2', '7331412'), '3', '7331413'), '4', '7331414'),
        trackFixTabInfo: e(e(e({}, -122, '7331455'), -1, '7331456'), 3, '7331457')
    },
    lifetimes: {
        ready() {
            this.getLeft();
        }
    },
    m: {
        getLeft() {
            uni.createSelectorQuery()
                .in(this)
                .selectAll('.tab-container')
                .boundingClientRect((i) => {
                    if (i) {
                        i.map((i) => {
                            var { width: a, left: s } = i;
                            var n = i.dataset.value;
                            this.domInfo = t(
                                t({}, this.domInfo),
                                {},
                                e({}, n, {
                                    tabWidth: a,
                                    tabLeft: s
                                })
                            );
                        });
                    }
                })
                .exec();
        },
        nn(t) {
            var { value: e } = (0, i.g)(t);
            this.standardLogClick(t);
            if (this.domInfo && this.domInfo[e]) {
                var { tabWidth: s, tabLeft: n } = this.domInfo[e];
                this.s({
                    scrollLeft: n + s / 2 - a / 2
                });
                this.t('onTabSelect', {
                    type: e
                });
            }
        },
        handleSwitchOpenedActivityTabs(t) {
            var { type: e } = (0, i.g)(t);
            var { openedActivityTabsConfigs: a = [] } = this;
            this.standardLogClick(t);
            a.forEach((t) => {
                t.isActive = t.type === e;
            });
            var s = ((a || []).find((t) => t.isActive) || {}).type;
            this.s({
                openedActivityTabsConfigs: a
            });
            this.t('onTabSelect', {
                openedActivityType: s
            });
            this.t('updateOpenedActivityTabsConfigs', {
                type: s
            });
        },
        changeTabType(t) {
            this.nn({
                currentTarget: {
                    dataset: {
                        value: t
                    }
                }
            });
        }
    }
});
</script>
<style></style>
