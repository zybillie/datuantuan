<template>
    <view>
        <r style="display: contents">
            <el usePlace title="幸运抽奖管理"></el>
            <v class="c8q">
                <block v-if="lotteryInfoList.length">
                    <v class="c8r" v-for="(item, index) in lotteryInfoList" :key="index">
                        <v class="c8s">
                            <v class="a8x">
                                <v class="t">
                                    {{ LUCKY_DRAWING_METHODS_MAP[item.drawMethod].label }}-
                                    <block v-if="item.lotteryStatus === LOTTERY_STATUS.using">进行中</block>
                                    <block v-else-if="item.lotteryStatus === LOTTERY_STATUS.editing">已暂停</block>
                                    <block v-if="item.lotteryStatus === LOTTERY_STATUS.creating">未开始</block>
                                </v>
                                <v @tap.native="handleClose($event, { lotteryId: item.lotteryId })" class="g0" :data-lottery-id="item.lotteryId">
                                    <v class="bq"></v>
                                    <v>关闭抽奖</v>
                                </v>
                            </v>
                            <v :class="'c8t ' + (item.lotteryStatus !== LOTTERY_STATUS.using ? 'c8u' : '')">
                                <v class="c8x">
                                    <v class="c8v">{{ item.participateCnt || '-' }}</v>
                                    <v class="c8w">抽奖人次</v>
                                </v>
                                <v class="c8x">
                                    <v class="c8v">{{ item.winCnt || '-' }}</v>
                                    <v class="c8w">中奖人次</v>
                                </v>
                                <v class="c8x">
                                    <v class="c8v">
                                        {{ item.restPrizeQuantity }}
                                        <text>/{{ item.allPrizeQuantity }}</text>
                                    </v>
                                    <v class="c8w">剩余奖品</v>
                                </v>
                            </v>
                            <v class="c8y ab1">
                                <v class="c8z">抽奖名称：</v>
                                <v class="bzx">{{ item.lotteryName || '默认活动名称' }}</v>
                            </v>
                            <v class="c8y">
                                <v class="c8z">抽奖资格：</v>
                                <v class="bzx">{{ item.participateUserTypeText }}</v>
                            </v>
                            <v class="c8y">
                                <v class="c8z">截止时间：</v>
                                <v class="bzx">{{ item.expiredAtTime }}</v>
                            </v>
                        </v>

                        <v class="cxm">
                            <v @tap.native="handleModify($event, { index })" :class="'by1 ' + (item.lotteryStatus === LOTTERY_STATUS.creating ? 'c80' : '')" :data-index="index">
                                修改抽奖
                            </v>
                            <block v-if="item.lotteryStatus !== LOTTERY_STATUS.creating">
                                <v @tap.native="xa($event, { lotteryId: item.lotteryId })" class="by1" :data-lottery-id="item.lotteryId">中奖记录</v>
                                <v @tap.native="DR($event, { lotteryId: item.lotteryId })" class="by1 c80" :data-lottery-id="item.lotteryId">去抽奖页</v>
                            </block>
                        </v>
                    </v>
                </block>
                <v class="c81" v-else>
                    <v class="c82 tt">
                        <bw bottomMarginRatio="0" hintText="" type="order"></bw>
                    </v>
                    <v class="c83">暂无进行中的抽奖</v>
                    <v class="c83">快点击底部按钮创建吧～</v>
                </v>
                <v class="kv" v-if="lotteryList.length">
                    <v class="t">历史抽奖记录</v>
                    <s @loadMore="DQ" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="#ffffff" noMoreText="">
                        <v class="l7" v-for="(item, index) in lotteryList" :key="index">
                            <v class="l8">
                                <v class="b8d">{{ LUCKY_DRAWING_METHODS_MAP[item.drawMethod].label }}</v>
                                <v @tap.native="xa($event, { lotteryId: item.lotteryId })" class="c84" :data-lottery-id="item.lotteryId">
                                    <v>中奖记录</v>
                                    <v class="b8g"></v>
                                </v>
                            </v>

                            <v class="c85">{{ item.createdAtTime }}创建，{{ item.finishedAtTime }}{{ item.finishedReasonText }}</v>

                            <v class="c85 b8c" v-if="item.statsData">{{ item.statsData.participateCnt }}次参与，{{ item.statsData.winCnt }}次中奖</v>
                        </v>
                    </s>
                </v>
                <v class="jr">
                    <v @tap.native="handleCreate" :class="'ac7 ' + (lotteryInfoList.length && !hasMultiLotteryEntry ? 'c86' : '')">创建新抽奖</v>
                    <t></t>
                </v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var r = require('../../../c');
var i = require('../../c');
var a = {
    creating: 1,
    editing: 10,
    using: 20,
    end: 30
};
var s = e(
    e(e(e(e({}, i.bs.anyone, '任意用户'), i.bs.subscriber, '已订阅团长用户'), 3, '已下单团员'), i.bs.specify, '指定微信群成员或指定用户'),
    i.bs.partCustomer,
    '下单团员可参与'
);
var o = {
    0: '结束',
    1: '手动结束',
    2: '过期自动结束',
    3: '达到最大抽奖人次结束'
};
var n = {
    1: '摇一摇',
    2: '九宫格'
};
function l(e) {
    var { finishedAt: i, createdAt: a, playStyle: s, finishedReason: l } = e;
    return t(
        t({}, e),
        {},
        {
            finishedAtTime: r.N.formatTime(i, 'YYYY/M/d hh:mm'),
            createdAtTime: r.N.formatTime(a, 'YYYY/M/d hh:mm'),
            playStyleText: n[s] || '',
            finishedReasonText: o[l] || ''
        }
    );
}
class y extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(t({}, i.by), e),
            pageNumberKey: 'page',
            pageSizeKey: 'size',
            pageSize: 10,
            key: 'lotteryId',
            name: 'LotteryModel'
        });
    }
    formatData(t) {
        var { lotteryList: e } = t.result;
        this.setHasMore(t.result);
        return e.map(l);
    }
}
(0, r.f_)({
    pageProperties: i.bt,
    initProperties: {
        lotteryModel: null
    },
    data: {
        LOTTERY_STATUS: a,
        FINISHED_REASON: o,
        LUCKY_DRAWING_METHODS_MAP: i.bu,
        PLAY_STYLE: n,
        drawMethod: 1,
        lotteryList: [],
        hasMore: false,
        isLoading: false,
        hasMultiLotteryEntry: false,
        lotteryInfoList: []
    },
    methods: {
        onSign() {
            this.initData();
        },
        onShow() {
            if (this.$hasShow) {
                this.DP();
            }
        },
        initData() {
            this.getModel().reset();
            this.DQ();
            this.DP();
        },
        DP: (0, r._)(function () {
            var that = this;
            return (0, r.f)(that.$baseRequest(i.bw).catch(r.e), function (a) {
                if (a && a.result) {
                    var { lotteryInfoList: o, hasMultiLotteryEntry: n } = a.result;
                    that.s({
                        hasMultiLotteryEntry: n,
                        lotteryInfoList: (o || []).map((e) => {
                            var { participateUserType: a, expiredAt: o, statsData: n, orderTimeType: l } = e;
                            return t(
                                t(t({}, e), n),
                                {},
                                {
                                    participateUserTypeText: (a === i.bs.partCustomer ? i.bv[l].value : '') + (s[a] || ''),
                                    expiredAtTime: r.N.formatTime(o, 'YYYY/M/d hh:mm')
                                }
                            );
                        })
                    });
                }
            });
        }),
        getModel() {
            this.lotteryModel || (this.lotteryModel = new y());
            return this.lotteryModel;
        },
        DQ() {
            var t = this.getModel();
            this.s({
                isLoading: true
            });
            t.getNextPage()
                .then((e) => {
                    var { list: r, pageNumber: i, abort: a } = e;
                    if (!a) {
                        var s = t.hasMore;
                        this.s({
                            hasMore: s,
                            lotteryList: 1 === i ? r : this.lotteryList.concat(r),
                            isLoading: false
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        handleClose: (0, r._)(function (e) {
            var that = this;
            var { lotteryId: s } = (0, r.g)(e);
            return (0, r.f)(
                that.$showModal({
                    title: '确认关闭当前抽奖吗？',
                    content: '团员已抽中的奖品不会退回',
                    confirmText: '再想想',
                    cancelText: '确认'
                }),
                function (e) {
                    if (!e.confirm) {
                        return (0, r.f)(
                            that
                                .$baseRequest(
                                    t(
                                        t({}, i.bx),
                                        {},
                                        {
                                            data: {
                                                lottery_id: s
                                            }
                                        }
                                    )
                                )
                                .catch(r.e),
                            function (t) {
                                if (t && t.result) {
                                    that.$showToast({
                                        title: '已关闭'
                                    });
                                    that.initData();
                                }
                            }
                        );
                    }
                }
            );
        }),
        handleModify: (0, r._)(function (t) {
            var that = this;
            var { index: s } = (0, r.g)(t);
            var { lotteryInfoList: o } = that;
            var { winCnt: n, lotteryStatus: l, lotteryId: y, participateUserType: d } = o[s] || {};
            if (n > 0) {
                that.$showModal({
                    content: '当前已有奖品被抽中，不可修改抽奖设置',
                    confirmText: '知道了',
                    showCancel: false
                });
            } else {
                var h = (o || []).some((t) => t.participateUserType !== i.bs.specify);
                var u = () => {
                    that.$addNextShowCallback(() => {
                        that.DP();
                    });
                    (0, r.O)({
                        url: r.L.luckyDrawSet,
                        params: {
                            lottery_id: y,
                            is_modify: 1,
                            only_specify_type: h && d === i.bs.specify ? '1' : ''
                        }
                    });
                };
                if (l === a.using) {
                    return (0, r.f)(
                        that.$showModal({
                            title: '修改过程中，抽奖会被暂停',
                            content: '你修改过程中团员无法参与抽奖，修改完成后恢复',
                            confirmText: '去修改',
                            cancelText: '取消'
                        }),
                        function (t) {
                            if (t.confirm) {
                                u();
                            }
                        }
                    );
                }
                u();
            }
        }),
        xa(t) {
            var { lotteryId: e } = (0, r.g)(t);
            (0, r.O)({
                url: r.L.luckyDrawRecords,
                params: {
                    lottery_id: e
                }
            });
        },
        DR(t) {
            var { lotteryId: e } = (0, r.g)(t);
            (0, r.O)({
                url: r.L.myLuckyLottery,
                params: {
                    lottery_id: e
                }
            });
        },
        handleCreate() {
            var { lotteryInfoList: t, hasMultiLotteryEntry: e } = this;
            (t.length && !e) ||
                (0, r.O)({
                    url: r.L.luckyDrawSet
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
.c8q {
    padding-bottom: 138rpx;
}
.t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.c8r {
    margin-bottom: 24rpx;
}
.c8r,
.c8s {
    background: #fff;
}
.c8s {
    padding: 32rpx 0;
}
.c8s .a8x {
    justify-content: space-between;
    padding: 0 32rpx;
}
.c8s .a8x,
.c8s .a8x .g0 {
    align-items: center;
    display: flex;
}
.c8s .a8x .g0 {
    color: #58595b;
    font-size: 28rpx;
}
.c8s .a8x .g0 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7ddf.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 4rpx;
    width: 36rpx;
}
.c8s .c8t {
    background: #ff8d00;
    border-radius: 8rpx;
    display: flex;
    margin: 30rpx auto 0;
    width: 686rpx;
}
.c8s .c8t.c8u {
    background: #f0f0f0;
}
.c8s .c8t.c8u .c8v {
    color: #151516;
}
.c8s .c8t.c8u .c8w {
    color: #9c9c9c;
    opacity: 1;
}
.c8s .c8t .c8x {
    align-items: center;
    color: #fff;
    display: flex;
    flex-direction: column;
    height: 146rpx;
    justify-content: center;
    width: 228rpx;
}
.c8s .c8t .c8x .c8v {
    font-family: ktt-number;
    font-size: 40rpx;
    line-height: 1;
}
.c8s .c8t .c8x .c8v text {
    font-size: 24rpx;
}
.c8s .c8t .c8x .c8w {
    opacity: 0.8;
}
.c8s .c8t .c8x .c8w,
.c8s .c8y {
    font-size: 26rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.c8s .c8y {
    align-items: center;
    display: flex;
    padding: 0 32rpx;
}
.c8s .c8y.ab1 {
    margin-top: 32rpx;
}
.c8s .c8y .c8z {
    color: #9c9c9c;
    flex-grow: 1;
}
.c8s .c8y .bzx {
    color: #58595b;
}
.cxm {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 108rpx;
    justify-content: flex-end;
    padding-right: 32rpx;
}
.cxm,
.cxm .by1 {
    align-items: center;
    display: flex;
}
.cxm .by1 {
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 60rpx;
    margin-left: 24rpx;
    padding: 0 12rpx;
}
.cxm .by1.c80 {
    background: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
}
.c81 {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    padding: 22rpx 0 42rpx;
}
.c81 .c82 {
    height: 260rpx;
    width: 260rpx;
}
.c81 .tt {
    min-height: 0;
}
.c81 .c83 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
}
.kv {
    background: #fff;
    padding: 32rpx;
}
.kv,
.kv .l7 {
    margin-top: 24rpx;
}
.kv .l7 {
    background: rgba(0, 0, 0, 0.04);
    border-radius: 8rpx;
    padding: 32rpx 24rpx;
    width: 686rpx;
}
.kv .l7:first-child {
    margin-top: 32rpx;
}
.kv .l7 .l8 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
}
.kv .l7 .l8 .b8d {
    color: #151516;
    flex-grow: 1;
}
.kv .l7 .l8 .c84 {
    align-items: center;
    display: flex;
}
.kv .l7 .l8 .b8g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.kv .l7 .c85 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.kv .l7 .c85.b8c {
    margin-top: 16rpx;
}
.jr {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 11;
}
.jr .ac7 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.jr .ac7.c86 {
    background: rgba(7, 193, 96, 0.5);
}
</style>
