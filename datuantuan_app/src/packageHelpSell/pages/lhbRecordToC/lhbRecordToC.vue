<template>
    <view>
        <r style="display: contents">
            <el usePlace title="历史龙虎榜"></el>
            <!-- parse <include src="../../g/c/a.wxml"></include> -->
            <block>
                <v class="tab-wrap">
                    <v @tap.native="changeTab($event, { value: false })" :class="'a1f ' + (isGroupLhbTab ? '' : 'a0l')" :data-value="false">周期龙虎榜</v>
                    <v data-value @tap.native="changeTab" :class="'a1f ' + (isGroupLhbTab ? 'a0l' : '')">团购龙虎榜</v>
                </v>
            </block>
            <v class="c28" v-if="lhbList.length">
                <s @loadMore="loadSupplyReward" :hasMore="hasMore" :loading="isLoading" noMoreText="没有更多了~">
                    <op :isFromDetail="isFromDetail" :isGroupLhb="isGroupLhbTab" :item="item" v-for="(item, index) in lhbList" :key="index"></op>
                </s>
                <t></t>
            </v>
            <v class="tt" v-if="!lhbList.length && !hasMore">
                <bw hintText="当前暂无帮卖龙虎榜记录"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var r = require('../../c');
(0, e.p)({
    mixins: [r.ai],
    pageProperties: r.bm,
    userNo: '',
    rewardModel: null,
    groupRewardModel: null,
    data: {},
    onLoad() {
        var { user_no: e, award_act_id: r } = this.$query;
        this.userNo = e;
        this.setData({
            isFromDetail: !!r
        });
        this.loadSupplyReward();
    },
    getRewardModel() {
        this.rewardModel ||
            (this.rewardModel = new r.ak({
                data: {
                    history: true,
                    owner_user_no: this.userNo || ''
                }
            }));
        return this.rewardModel;
    },
    getGroupRewardModel() {
        this.groupRewardModel ||
            (this.groupRewardModel = new r.al({
                data: {
                    query_type: 2
                }
            }));
        return this.groupRewardModel;
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.tab-wrap {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 0 108rpx;
}
.tab-wrap,
.tab-wrap .a1f {
    align-items: center;
    display: flex;
}
.tab-wrap .a1f {
    color: #58595b;
    font-family: PingFangSC-Regular;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
}
.tab-wrap .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-family: PingFangSC-Medium;
    font-weight: 500;
    position: relative;
}
.tab-wrap .a1f.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
</style>
