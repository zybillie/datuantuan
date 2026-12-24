<template>
    <view>
        <r style="display: contents">
            <block v-if="showPageDouble11">
                <el hideHome :showHeader="false" title="帮卖龙虎榜列表" :usePlace="false"></el>
                <a externalStyle="width:100%;height:444rpx;display:block;" mode="widthFix" src="wx/768a"></a>
            </block>
            <el usePlace title="帮卖龙虎榜列表" v-else></el>
            <v class="esf">
                <v class="ese" :style="'top: ' + kttHeader.navBarHeight + 'px'">
                    <v class="di7">
                        <!-- parse <include src="../../g/c/a.wxml"></include> -->
                        <block>
                            <v class="tab-wrap">
                                <v @tap.native="changeTab($event, { value: false })" :class="'a1f ' + (isGroupLhbTab ? '' : 'a0l')" :data-value="false">周期龙虎榜</v>
                                <v data-value @tap.native="changeTab" :class="'a1f ' + (isGroupLhbTab ? 'a0l' : '')">团购龙虎榜</v>
                            </v>
                        </block>
                        <v @tap.native="handelRecord" class="kx">
                            <v>历史记录</v>
                        </v>
                    </v>
                    <v class="tab-container">
                        <v
                            @tap.native="handleSwitchFilter($event, { key: item.key })"
                            :class="'tab-item ' + (tabKey === item.key ? 'eqw' : '')"
                            :data-key="item.key"
                            v-for="(item, index) in TAB_LIST"
                            :key="index"
                        >
                            {{ item.name }}
                        </v>
                    </v>
                </v>
                <v class="list-container">
                    <s @loadMore="loadSupplyReward" :hasMore="hasMore" :loading="isLoading" noMoreText="" v-if="lhbList.length">
                        <oe :isFromDetail="isFromDetail" :isGroupLhb="isGroupLhbTab" :item="item" v-for="(item, index) in lhbList" :key="index"></oe>
                    </s>
                </v>
                <v class="bux" v-if="lhbList.length">仅展示近3个月开始的龙虎榜</v>
            </v>
            <v class="tt" v-if="!lhbList.length && !hasMore">
                <bw hintText="近3个月暂无可参与的帮卖龙虎榜"></bw>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var a = require('../../../c');
var r = require('../../c');
require('../../../n/bh/a');
(0, e.p)({
    mixins: [r.ai, a.gf],
    pageProperties: r.aj,
    rewardModel: null,
    groupRewardModel: null,
    data: {
        TAB_LIST: [
            {
                name: '全部',
                key: 1
            },
            {
                name: '正在帮卖',
                key: 2
            },
            {
                name: '可领奖',
                key: 3
            }
        ],
        tabKey: 1,
        filterCanReward: false,
        showPageDouble11: false
    },
    onLoad() {
        var { award_act_id: e } = this.$query;
        this.setData({
            isFromDetail: !!e
        });
        this.loadSupplyReward();
        this.$baseRequest({
            url: '/api/ktt_gateway/dragon_tiger_billboard/has_entrance/by_seller',
            $c: true,
            data: {}
        }).then((e) => {
            if ((0, a.k)(e, 'result.hasEntrance')) {
                this.setData({
                    showPageDouble11: true
                });
            }
        });
    },
    handleSwitchFilter(e) {
        var { key: r } = (0, a.g)(e);
        if (this.tabKey !== r) {
            this.setData({
                tabKey: r
            });
            this.getGroupRewardModel().updateRequestParams({
                data: {
                    filter_can_reward: 3 === r,
                    filter_on_help_sell: 2 === r
                }
            });
            this.getRewardModel().updateRequestParams({
                data: {
                    awardable: 3 === r,
                    help_award_status: 2 === r ? 1 : null
                }
            });
            this.tabReload();
        }
    },
    getRewardModel() {
        this.rewardModel || (this.rewardModel = new r.ak());
        return this.rewardModel;
    },
    getGroupRewardModel() {
        this.groupRewardModel ||
            (this.groupRewardModel = new r.al({
                data: {
                    query_type: 1
                }
            }));
        return this.groupRewardModel;
    },
    handelRecord() {
        (0, a.O)({
            url: a.L.lhbRecordToC
        });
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
.ese {
    background-color: #fff;
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.ese .tab-container {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.ese .tab-container .tab-item {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 218rpx;
}
.ese .tab-container .tab-item.eqw {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.di7 {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 48rpx 0 32rpx;
}
.di7 .tab-wrap {
    border: none;
    padding: 0;
}
.di7 .tab-wrap .a1f {
    margin-right: 49rpx;
}
.di7 .kx {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
}
.di7 .kx::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/016c.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    margin-right: 2rpx;
    width: 36rpx;
}
.esf {
    padding-bottom: 40rpx;
}
.list-container {
    margin: 16rpx 24rpx;
}
.bux {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 8rpx;
}
.bux:after,
.bux:before {
    background-color: rgba(0, 0, 0, 0.08);
    content: '';
    height: 4rpx;
    margin: 15rpx;
    width: 42rpx;
}
</style>
