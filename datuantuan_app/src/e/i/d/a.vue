<template>
    <view>
        <v class="btc tabs-class">
            <block v-for="(filterType, index) in filterList" :key="index">
                <v @tap.native="showActivityPanel" class="tab-item tab-item-class" v-if="filterType === FILTER_TYPE.ACTIVITY">
                    <v class="btd">
                        <text v-if="selectActivity.displayType === DISPLAY_TYPE.mall">(店铺)</text>
                        {{ selectActivity.tagName }}
                    </v>
                    <v :class="'bte ' + (changeActivityPanelVisible ? 'lz' : '')"></v>
                </v>

                <v @tap.native="showTimePanel" class="tab-item tab-item-class" v-if="filterType === FILTER_TYPE.TIME">
                    <v class="btd">
                        <text v-if="timeLabel">{{ timeLabel }}</text>
                        <v class="fwo" v-else-if="startDateStr || endDateStr">
                            <v class="cnc">{{ startDateStr }}-</v>
                            <v class="bl_">{{ endDateStr }}</v>
                        </v>
                    </v>
                    <v :class="'bte ' + (changeTimePanelVisible ? 'lz' : '')"></v>
                </v>

                <v @tap.native="openRemarkPopover" class="tab-item tab-item-class" v-if="filterType === FILTER_TYPE.REMARK">
                    <v class="btd">{{ selectedRemarkFilter.title }}</v>
                    <v :class="'bte ' + (showRemarkPopover ? 'lz' : '')"></v>
                    <bq arrowClass="btg" @close="nQ" popoverClass="btf" v-if="showRemarkPopover">
                        <v class="bth">
                            <v
                                @tap.native.stop.prevent="handleRemarkFilterChange($event, { item })"
                                :class="'bti ' + (selectedRemarkFilter.title === item.title ? 'lz' : '')"
                                :data-item="item"
                                v-for="(item, index1) in REMARK_FILTER_LIST"
                                :key="index1"
                            >
                                {{ item.filterDisplayTitle || item.title }}
                            </v>
                        </v>
                    </bq>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import bq from '../../c6/a';
import a from '../../bv/e';
var e = require('../../../c');
var t = {
    ACTIVITY: 'ACTIVITY',
    TIME: 'TIME',
    REMARK: 'REMARK'
};
(0, e.p)({
    externalClasses: ['tabs-class', 'tab-item-class'],
    p: {
        filterList: [4, [t.ACTIVITY, t.TIME, t.REMARK]],
        selectActivity: [3, {}],
        changeActivityPanelVisible: [2, false],
        changeTimePanelVisible: [2, false],
        timeLabel: [0, ''],
        startDateStr: [0, ''],
        endDateStr: [0, ''],
        selectedRemarkFilter: [3, {}]
    },
    d: {
        REMARK_FILTER_LIST: e.cI,
        showRemarkPopover: false,
        DISPLAY_TYPE: e.bG,
        FILTER_TYPE: t
    },
    m: {
        showActivityPanel() {
            this.t('showActivityPanel');
        },
        showTimePanel() {
            this.t('showTimePanel');
        },
        openRemarkPopover() {
            this.s({
                showRemarkPopover: true
            });
        },
        nQ() {
            this.s({
                showRemarkPopover: false
            });
        },
        handleRemarkFilterChange(t) {
            var { item: i } = (0, e.g)(t);
            this.nQ();
            this.t('handleRemarkFilterChange', {
                item: i
            });
        }
    }
});
</script>
<style></style>
