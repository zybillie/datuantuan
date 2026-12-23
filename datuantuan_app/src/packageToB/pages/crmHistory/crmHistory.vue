<template>
    <view>
        <r style="display: contents">
            <el usePlace title="运营记录"></el>
            <v class="acj" v-if="operationPlanList.length">
                <s @loadMore="loadOperationPlan" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" noMoreText="没有更多了~" :rootMargin="100">
                    <v>
                        <v
                            @tap.native="navToProjectDetail($event, { planId: item.planId })"
                            class="ack"
                            :data-plan-id="item.planId"
                            v-for="(item, index) in operationPlanList"
                            :key="index"
                        >
                            <v class="fs3">
                                <v class="gke">{{ item.planName }}</v>
                                <v :class="'em6 ' + (item.status === PLAN_STATUS_ENUM.PAY_FAILED || item.status === PLAN_STATUS_ENUM.PAYING ? 'bw8' : '')">
                                    {{ PLAN_STATUS_MAP[item.status] }}
                                </v>
                            </v>

                            <v class="di5">{{ item.planUserPkgName }}(共{{ item.planUserPkgCount }}人)</v>

                            <v class="gkd">
                                <v class="d1">{{ item.createTime }}</v>
                                <v class="ah-">
                                    <v>查看详情</v>
                                    <v class="gkf"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                </s>
            </v>
            <v class="tt" v-else>
                <bw hintText="暂无数据" type="default"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var a = require('../../../c');
var e = require('../../$/a5');
var t = require('../../c');
(0, e.p)({
    pageProperties: t.aj,
    page: 1,
    data: {
        PLAN_STATUS_ENUM: t.ak,
        PLAN_STATUS_MAP: t.al,
        hasMore: true,
        loading: false,
        operationPlanList: [],
        helpSellRecall: false
    },
    onLoad() {
        (0, a.g2)();
        this.initQuery();
        this.initData();
        if (this._createSuccess) {
            this.$showToast({
                title: '运营计划创建成功'
            });
        }
    },
    onShow() {
        if (this.hasShow) {
            this.initData();
        }
    },
    initQuery() {
        var { help_sell_other: a, create_success: e } = this.$query;
        this._createSuccess = !!parseInt(e);
        this.setData({
            helpSellRecall: !!a
        });
    },
    initData() {
        this.loadOperationPlanFirstPage();
    },
    loadOperationPlanFirstPage() {
        this.page = 1;
        this.setData({
            hasMore: true
        });
        this.loadOperationPlan();
    },
    loadOperationPlan: (0, a._)(function () {
        var that = this;
        var { hasMore: i, loading: l, helpSellRecall: r } = that;
        if (i && !l) {
            that.setData({
                loading: true
            });
            return (0, a.f)(
                (0, t.am)({
                    data: {
                        page: that.page,
                        size: 10,
                        operation_type_list: r ? [2, 3, 6, 7] : [0, 1, 4, 5]
                    }
                }),
                function (t) {
                    if (t && t.success) {
                        var i = 1 === that.page;
                        var { operationPlanList: l = [] } = t.result || {};
                        var r = (function (e) {
                            if (void 0 === e) {
                                e = [];
                            }
                            e.map((e) => ((e.createTime = a.N.formatTime(e.createdAt, 'YYYY/MM/dd hh:mm')), e));
                            return e;
                        })(l);
                        that.page++;
                        that.setData({
                            operationPlanList: (i ? [] : that.operationPlanList).concat(r),
                            loading: false,
                            hasMore: l.length
                        });
                    } else {
                        that.setData({
                            loading: false
                        });
                    }
                }
            );
        }
    }),
    navToProjectDetail(e) {
        var { planId: t } = (0, a.g)(e);
        this.helpSellRecall
            ? (0, a.O)({
                  url: a.L.operationPlanDetail,
                  params: {
                      operation_plan_id: t
                  }
              })
            : (0, a.O)({
                  url: a.L.crmProjectDetail,
                  params: {
                      plan_id: t
                  }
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
.acj,
.ack {
    padding: 24rpx;
}
.ack {
    background: #fff;
    border-radius: 8rpx;
    overflow: hidden;
}
.ack:not(:first-child) {
    margin-top: 24rpx;
}
.ack .fs3,
.ack .gkd {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.ack .gke {
    color: #151516;
    flex: auto;
    font-size: 30rpx;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ack .em6 {
    color: #07c160;
    flex: none;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-left: 24rpx;
    text-align: right;
}
.ack .em6.bw8 {
    color: #ff6722;
}
.ack .ah- {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 28rpx;
}
.ack .gkf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3937.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin: -7rpx 0-7rpx 8rpx;
    width: 20rpx;
}
.ack .di5 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    padding-top: 16rpx;
}
.ack .gkd {
    padding-top: 22rpx;
}
.ack .d1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.tt {
    background-color: #fff;
}
</style>
