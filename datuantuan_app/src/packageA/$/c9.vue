<template>
    <view>
        <v @tap.native.stop.prevent="handleNavToActivity" :class="'can-sell-act ' + (noMarginTop ? 'ac2' : '')">
            <slot></slot>
            <co :item="item" :showStarActivityTag="item.showStarActivityTag"></co>
            <v class="ac3" v-if="btnUtil.showBtns(item)">
                <v class="ac4">
                    <v class="ac5" v-if="item.helpSellCopyActivity && item.helpSellCopyActivity.alreadyHelpSellCount">
                        <text>{{ item.helpSellCopyActivity.alreadyHelpSellCount }}</text>
                        位团长正在帮卖
                    </v>
                </v>
                <v class="jr" v-if="item.isCopyHelpSell">
                    <block v-if="item.canCopyHelpSell">
                        <v
                            @tap.native.stop.prevent="
                                afj($event, {
                                    activityNo: item.activityNo,
                                    log: trackingData.editHelpSell,
                                    logActivity_no: item.activityNo,
                                    logKtt_idx: index,
                                    logRequest_id: item.requestId
                                })
                            "
                            class="ac6 rl"
                            :data-activity-no="item.activityNo"
                            :data-log="trackingData.editHelpSell"
                            :data-log-activity_no="item.activityNo"
                            :data-log-ktt_idx="index"
                            :data-log-request_id="item.requestId"
                        >
                            <e
                                @onImpr="onImpr($event, { log: trackingData.editHelpSell, logActivity_no: item.activityNo, logKtt_idx: index, logRequest_id: item.requestId })"
                                :data-log="trackingData.editHelpSell"
                                :data-log-activity_no="item.activityNo"
                                :data-log-ktt_idx="index"
                                :data-log-request_id="item.requestId"
                            >
                                编辑后帮卖
                            </e>
                        </v>
                        <v
                            @tap.native.stop.prevent="
                                afk($event, {
                                    activityNo: item.activityNo,
                                    activitySrc,
                                    log: trackingData.directHelpSell,
                                    logActivity_no: item.activityNo,
                                    logKtt_idx: index,
                                    logRequest_id: item.requestId
                                })
                            "
                            class="ac6 ac7"
                            :data-activity-no="item.activityNo"
                            :data-activity-src="activitySrc"
                            :data-log="trackingData.directHelpSell"
                            :data-log-activity_no="item.activityNo"
                            :data-log-ktt_idx="index"
                            :data-log-request_id="item.requestId"
                            v-if="item.canOneCreateHelpSell"
                        >
                            <e
                                @onImpr="onImpr($event, { log: trackingData.directHelpSell, logActivity_no: item.activityNo, logKtt_idx: index, logRequest_id: item.requestId })"
                                :data-log="trackingData.directHelpSell"
                                :data-log-activity_no="item.activityNo"
                                :data-log-ktt_idx="index"
                                :data-log-request_id="item.requestId"
                            >
                                一键帮卖
                            </e>
                        </v>
                    </block>
                    <v @tap.native.stop.prevent="afi" class="ac6 ac8" v-if="item.alreadyCopyHelpSell">前往我的帮卖团</v>
                </v>
            </v>
            <v class="ac_" v-else></v>
        </v>
        <aa isHelpSell @close="hideAuthPhoneDialog" @success="bn" :showAuthPhoneInfo="showAuthPhoneInfo" v-if="showAuthPhoneDialog"></aa>
        <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
    </view>
</template>

<script>
import co from './da';
import __wtu_imp_e from '../../e/b1/b';
import aa from '../../d/f/a';
import a1 from '../../mainAsy/a/d';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    b: [e.dQ, e.cd],
    p: {
        activitySrc: [0, ''],
        item: [3, {}],
        index: [1, 0],
        trackingData: [3],
        sortType: [1, -1],
        noMarginTop: [2, false]
    },
    d: {},
    pageLifetimes: {
        show() {
            if (this.needReload) {
                this.needReload = false;
                this.t('updateFeedsItem');
            }
        }
    },
    m: {
        emptyFunction: e.e,
        refreshNextShow() {},
        handleNavToActivity() {
            var {
                item: { activityNo: i, displayType: t }
            } = this;
            this.needReload = true;
            (0, e.bK)(i, {
                displayType: t,
                activityParams: (0, e.r)(
                    {
                        _x_rec_universal_src: this.recUniversalSrc
                    },
                    {
                        clearEmptyString: true
                    }
                )
            });
        },
        onImpr(e) {
            this.bh(e);
        },
        afi() {
            var { helpSellActivityNo: i } = this.item;
            (0, e.O)({
                url: e.L.chainDetail,
                params: {
                    collection_activity_no: i
                }
            });
        },
        afj(i) {
            (0, e.K)({
                type: 'live_help_sell_click',
                tags: {
                    liveHelpSellClick: true
                }
            });
            this.navToCreate(i);
        },
        afk(i) {
            (0, e.K)({
                type: 'live_help_sell_click',
                tags: {
                    liveHelpSellClick: true
                }
            });
            this.handleCreateHelpSell(i);
        }
    }
});
</script>
<style>
.can-sell-act {
    background-color: #fff;
    border-radius: 20rpx;
    margin: 24rpx auto 0;
    width: 702rpx;
}
.can-sell-act.ac2 {
    border-radius: 0 0 20rpx 20rpx;
    margin: 0 auto;
}
.can-sell-act .ac3 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 32rpx 24rpx;
}
.can-sell-act .ac3,
.can-sell-act .ac3 .ac4 {
    align-items: center;
    display: flex;
}
.can-sell-act .ac3 .ac4 .ac5 {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
}
.can-sell-act .ac3 .jr {
    display: flex;
}
.can-sell-act .ac3 .jr .ac6 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
    height: 56rpx;
    padding: 0 16rpx;
}
.can-sell-act .ac3 .jr .rl {
    background: #fff;
    border: 2rpx solid hsla(0, 0%, 61%, 0.5);
    color: #151516;
}
.can-sell-act .ac3 .jr .ac7,
.can-sell-act .ac3 .jr .ac8 {
    margin-left: 16rpx;
}
.can-sell-act .ac_ {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 24rpx;
}
</style>
