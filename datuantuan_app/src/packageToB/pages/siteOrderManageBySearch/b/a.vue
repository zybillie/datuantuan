<template>
    <view>
        <v class="btc">
            <block v-for="(filterType, index) in filterList" :key="index">
                <v @tap.native="showSiteSelectPanel" class="tab-item" v-if="filterType === FILTER_TYPE.SITE">
                    <v class="btd">{{ selectedSite.siteName }}</v>
                    <v :class="'bte ' + (siteSelectPanelVisible ? 'lz' : '')"></v>
                </v>

                <v @tap.native="showTimePanel" class="tab-item" v-if="filterType === FILTER_TYPE.TIME">
                    <v class="btd">
                        <text v-if="timeLabel">{{ timeLabel }}</text>
                        <v class="fwo" v-else-if="startDateStr || endDateStr">
                            <v class="cnc">{{ startDateStr }}-</v>
                            <v class="bl_">{{ endDateStr }}</v>
                        </v>
                    </v>
                    <v :class="'bte ' + (changeTimePanelVisible ? 'lz' : '')"></v>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var e = {
    SITE: 'SITE',
    TIME: 'TIME'
};
(0, require('../../../../c').p)({
    p: {
        selectedSite: [3, {}],
        siteSelectPanelVisible: [2, false],
        changeTimePanelVisible: [2, false],
        timeLabel: [0, ''],
        startDateStr: [0, ''],
        endDateStr: [0, '']
    },
    d: {
        FILTER_TYPE: e,
        filterList: [e.SITE, e.TIME]
    },
    m: {
        showSiteSelectPanel() {
            this.t('showSiteSelectPanel');
        },
        showTimePanel() {
            this.t('showTimePanel');
        }
    }
});
</script>
<style>
.btc {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    width: 100%;
}
.btc,
.btc .tab-item {
    display: flex;
    justify-content: center;
}
.btc .tab-item {
    align-items: center;
    color: #58595b;
    font-size: 28rpx;
    height: 80rpx;
    line-height: 32rpx;
    padding: 0 24rpx;
    position: relative;
    width: 50%;
}
.btc .tab-item .btd {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.btc .tab-item .bte {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/55bf.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 8rpx;
    margin-left: 8rpx;
    width: 14rpx;
}
.btc .tab-item .bte.lz {
    transform: rotateZ(180deg);
}
</style>
