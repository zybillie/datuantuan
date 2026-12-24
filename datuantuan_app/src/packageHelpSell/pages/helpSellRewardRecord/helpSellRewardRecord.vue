<template>
    <view>
        <r style="display: contents">
            <el usePlace title="历史记录"></el>
            <v :class="'c28 ' + (isGroupLhbTab ? 'group-lhb' : '')">
                <!-- parse <include src="../../g/c/a.wxml"></include> -->
                <block>
                    <v class="tab-wrap">
                        <v @tap.native="changeTab($event, { value: false })" :class="'a1f ' + (isGroupLhbTab ? '' : 'a0l')" :data-value="false">周期龙虎榜</v>
                        <v data-value @tap.native="changeTab" :class="'a1f ' + (isGroupLhbTab ? 'a0l' : '')">团购龙虎榜</v>
                    </v>
                </block>
                <s @loadMore="loadMyReward" :hasMore="hasMore" :loading="isLoading" noMoreText="">
                    <v @tap.native="handleToDetail($event, { actId: item.awardActId })" class="l7" :data-act-id="item.awardActId" v-for="(item, index) in lhbList" :key="index">
                        <v class="c3b">
                            <block v-if="isGroupLhbTab">
                                <v class="dl">
                                    <v class="cz_">{{ item.activityTitle }}</v>
                                </v>
                                <v class="dl d1">活动时间：{{ item.startTime }}-{{ item.endTime }}</v>
                            </block>
                            <block v-else>
                                <v class="dl">第{{ item.term }}期龙虎榜</v>
                                <v class="dl d1">活动时间：{{ item.startTime }}-{{ item.endTime }}</v>
                            </block>
                        </v>

                        <v class="by2 b2h" v-if="item.status === 0">未开始</v>

                        <v class="by2 esi" v-else-if="item.status === 1">进行中</v>

                        <v class="by2" v-else-if="item.status === 3">已取消</v>

                        <v class="by2" v-else>已结束</v>

                        <v class="c3c"></v>
                    </v>
                </s>
            </v>
            <v class="tt" v-if="!lhbList.length && !hasMore">
                <bw hintText="当前暂无帮卖龙虎榜"></bw>
            </v>
            <hw @confirm="handleCreateNew" :okDisable="!lhbList.length && isLoading" okText="创建"></hw>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var r = require('../../$/a5');
require('../../../n/bh/a');
var t = require('../../c');
class i extends a.B {
    constructor(a) {
        if (void 0 === a) {
            a = {};
        }
        super({
            requestConfig: e(e({}, t.ac), a),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'awardActId',
            name: 'SupplyModel'
        });
    }
    formatData(r) {
        var { awardActivityVolist: t } = r.result;
        return t.map((r) =>
            e(
                e({}, r),
                {},
                {
                    startTime: a.N.formatTime(r.startTime, 'MM/dd'),
                    endTime: a.N.formatTime(r.endTime, 'MM/dd')
                }
            )
        );
    }
}
class s extends a.B {
    constructor(a) {
        if (void 0 === a) {
            a = {};
        }
        super({
            requestConfig: e(e({}, t.am), a),
            pageNumberKey: 'page',
            pageSizeKey: 'size',
            pageSize: 20,
            key: 'dragonTigerSn',
            name: 'GroupLhbModel'
        });
    }
    formatData(a) {
        var { billboardList: r = [] } = a.result;
        return r.map((a) =>
            e(
                e({}, a),
                {},
                {
                    awardActId: a.dragonTigerSn
                }
            )
        );
    }
}
(0, r.p)({
    pageProperties: t.ah,
    rewardModel: null,
    groupRewardModel: null,
    data: {
        hasMore: true,
        lhbList: [],
        isLoading: false,
        isGroupLhbTab: false
    },
    onLoad() {
        this.loadMyReward();
    },
    getGlobalModel() {
        this.rewardModel ||
            (this.rewardModel = new i({
                data: {
                    type: 1
                }
            }));
        return this.rewardModel;
    },
    getGroupModel() {
        this.groupRewardModel || (this.groupRewardModel = new s());
        return this.groupRewardModel;
    },
    getModel() {
        return this.isGroupLhbTab ? this.getGroupModel() : this.getGlobalModel();
    },
    loadMyReward() {
        var e = this.getModel();
        this.setData({
            isLoading: true
        });
        return e
            .getNextPage()
            .then((e) => {
                var { originList: a = [], list: r = [], pageNumber: t } = e;
                this.setData({
                    hasMore: a.length > 0,
                    lhbList: 1 === t ? r : this.lhbList.concat(r),
                    isLoading: false
                });
            })
            .catch(() => {
                this.setData({
                    isLoading: false,
                    hasMore: false
                });
            });
    },
    handleToDetail(e) {
        var { actId: r } = (0, a.g)(e);
        var { isGroupLhbTab: i } = this;
        (0, a.k)(this.$query, 'refer_page_name') === t.ab.page_name
            ? (this.$eventChannel.emitPromise(226, {
                  awardActId: r,
                  isGroupLhb: i
              }),
              (0, a.dy)())
            : (0, a.O)({
                  url: a.L.helpSellRewardDetail,
                  params: {
                      award_act_id: r,
                      is_group_lhb: i ? '1' : ''
                  }
              });
    },
    changeTab: (0, a._)(function (e) {
        var that = this;
        var { value: t } = (0, a.g)(e);
        if (t !== that.isGroupLhbTab) {
            that.setData({
                isGroupLhbTab: t,
                hasMore: true,
                lhbList: []
            });
            that.$showLoading({
                title: '加载中...'
            });
            that.getModel().reset();
            return (0, a.f)(that.loadMyReward(), function () {
                that.$hideLoading();
            });
        }
    }),
    handleCreateNew() {
        var { isGroupLhbTab: e, lhbList: r, isLoading: i } = this;
        if (e) {
            (0, a.O)({
                url: a.L.setHelpSellReward,
                params: {
                    is_group_lhb: 1
                }
            });
        } else {
            if (!r.length && i) {
                return;
            }
            r.some((e) => -1 !== [t.R.unStart, t.R.start].indexOf(e.status))
                ? this.$showToast({
                      title: '您已有周期龙虎榜在进行中，结束后可创建新周期龙虎榜'
                  })
                : (0, a.O)({
                      url: a.L.setHelpSellReward
                  });
        }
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
.c28 .l7 {
    align-items: center;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.c28 .l7:first-child {
    border-top: none;
}
.c28 .l7 .dl {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 16rpx;
}
.c28 .l7 .dl.d1 {
    color: #9c9c9c;
    margin-bottom: 0;
}
.c28 .l7 .dl .cz_ {
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c28 .c3b {
    flex-grow: 1;
}
.c28 .by2 {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 28rpx;
    line-height: 1;
    margin-right: 8rpx;
}
.c28 .by2.b2h {
    color: #fa9d3b;
}
.c28 .by2.esi {
    color: var(--theme-color-green, #07c160);
}
.c28 .c3c {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/da49.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    width: 24rpx;
}
</style>
