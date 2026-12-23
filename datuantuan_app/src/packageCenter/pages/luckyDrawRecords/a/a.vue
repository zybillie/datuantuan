<template>
    <view>
        <v class="hmg">
            <v class="b4s">
                <text class="baf">抽奖记录</text>
                <v class="ctq">
                    <text>{{ lotteryStatsData.winCnt }}</text>
                    /{{ lotteryStatsData.participateCnt }}人已中奖
                </v>
                <v @tap.native="handleShowOp" class="b8c" v-if="canFetchDrawRecord">
                    <v>{{ currentOp.name }}</v>
                    <v :class="'dlp ' + (showOp ? 'hmh' : '')"></v>
                </v>
                <v class="cxm" v-if="showOp">
                    <v @tap.native="handleSelect($event, { index })" class="by1" :data-index="index" v-for="(item, index) in OP_INFO" :key="index">{{ item.name }}</v>
                </v>
            </v>
            <v class="ctr">
                <cq
                    backStyle="background-color: rgba(0,0,0,0.03);"
                    @onSearch="handleSearch"
                    externalClass="hmi"
                    placeholder="搜索兑换码/序号"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchKeyword"
                    v-if="(listData.length || searchKeyword) && currentOp.type === OP_TYPE.WIN"
                ></cq>
                <block v-if="listData.length">
                    <v :class="'l7 ' + (index === 0 ? 'uh' : '')" v-for="(item, index) in listData" :key="index">
                        <v class="left">
                            <v class="aic" v-if="currentOp.type === OP_TYPE.WIN">{{ item.serialNo || '' }}</v>
                            <v class="h">
                                <a :src="item.userInfo.avatar"></a>
                            </v>
                            <v class="j">{{ item.userInfo.nickname }}</v>
                            <v class="d1" v-if="drawMethod === 1">{{ item.createdAtStr }}</v>
                            <v class="d1" v-else-if="drawMethod === 2">(抽奖码：{{ item.lotteryCode }})</v>
                        </v>

                        <v class="right">
                            <block v-if="showController.isCustomPrize({ prizeType: item.prizeType, LUCKY_DRAWING_PRIZE_TYPE: LUCKY_DRAWING_PRIZE_TYPE })">
                                <v class="f6">
                                    <v :class="'bd ' + (item.customPrize.prizeStatus === PRIZE_STATUS.verify ? 'hmj' : '')">{{ item.customPrize.customPrizeName }}</v>
                                    <v class="ct0" v-if="item.customPrize.prizeStatus === PRIZE_STATUS.verify">已核销</v>
                                </v>
                                <v class="bw">兑换码：{{ item.customPrize.redeemCode }}</v>
                            </block>
                            <v class="bd" v-else-if="showController.isReductionCoupon({ prizeType: item.prizeType, LUCKY_DRAWING_PRIZE_TYPE: LUCKY_DRAWING_PRIZE_TYPE })">
                                满{{ item.couponPrize.minAmountYuan }}减{{ item.couponPrize.discountAmountYuan }}(满减券)
                            </v>
                            <v class="bd" v-else-if="showController.isNormalCoupon({ prizeType: item.prizeType, LUCKY_DRAWING_PRIZE_TYPE: LUCKY_DRAWING_PRIZE_TYPE })">
                                {{ item.couponPrize.discountAmountYuan }}元(无门槛券)
                            </v>
                            <v class="hmk" v-else>未中奖</v>
                        </v>
                    </v>
                    <v @tap.native="loadMore" class="am-" v-if="hasMore">查看更多</v>
                </block>
                <v class="tt" v-else-if="!loading">
                    <bw exClsExternalClass="acb" :hintText="currentOp.type === OP_TYPE.DRAW ? '暂无抽奖记录' : searchKeyword ? '暂无搜索结果' : '暂无中奖记录'" type="order"></bw>
                    <v class="hml"></v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import cq from '../../../../e/dq/a';
import bw from '../../../../e/b4/f/c';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var a = require('../../../c');
var r = {
    WIN: 1,
    DRAW: 2
};
var s = [
    {
        name: '只看中奖记录',
        type: r.WIN
    },
    {
        name: '只看抽奖记录',
        type: r.DRAW
    }
];
class o extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gameplay/lottery/bis/page_win_record',
                    $s: true,
                    $c: true
                },
                t
            ),
            pageSizeKey: 'size',
            pageNumberKey: 'page',
            pageSize: 10,
            key: 'recordSn',
            name: 'WinRecordsModel'
        });
    }
    formatData(e) {
        var { records: t = [], serverTime: r, hasMore: s } = e.result || {};
        this.hasMore = s;
        return t.map((e) => (0, a.br)(e, r));
    }
}
class i extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gameplay/lottery/bis/page_draw_record',
                    $s: true,
                    $c: true
                },
                t
            ),
            pageSizeKey: 'size',
            pageNumberKey: 'page',
            pageSize: 10,
            key: 'winRecord.recordSn',
            allowEmptyKey: true,
            name: 'DrawRecordsModel'
        });
    }
    formatData(t) {
        var { records: r = [], serverTime: s, hasMore: o } = t.result || {};
        this.hasMore = o;
        return r.map((t) => {
            var { userInfo: r, createdAt: o, winRecord: i, lotteryCode: d } = t;
            var l = e(
                {
                    userInfo: r,
                    createdAt: o,
                    lotteryCode: d
                },
                i || {}
            );
            return (0, a.br)(l, s);
        });
    }
}
(0, t.p)({
    p: {
        lotteryId: [
            0,
            '',
            function (e) {
                if (e) {
                    this.resetData();
                }
            }
        ],
        drawMethod: [1, 1],
        lotteryStatsData: [3, {}],
        canFetchDrawRecord: [2, false]
    },
    listModel: null,
    drawModel: null,
    d: {
        LUCKY_DRAWING_PRIZE_TYPE: a.L,
        searchKeyword: '',
        listData: [],
        hasMore: true,
        loading: false,
        OP_INFO: s,
        showOp: false,
        currentOp: s[0],
        OP_TYPE: r,
        PRIZE_STATUS: a.bq
    },
    m: {
        resetData() {
            var { currentOp: e } = this;
            if (e.type === r.WIN) {
                this.DT({
                    isFirstPage: true
                });
            } else {
                this.DU().reset();
                this.DV();
            }
        },
        handleSearch(e) {
            var { value: a } = (0, t.g)(e);
            if (a !== this.searchKeyword) {
                this.s({
                    searchKeyword: a
                });
                this.resetData();
            }
        },
        getListModel() {
            this.listModel || (this.listModel = new o());
            return this.listModel;
        },
        DT: (0, t._)(function (e) {
            var { isFirstPage: a = false } = void 0 === e ? {} : e;
            var that = this;
            that.s({
                loading: true
            });
            var { lotteryId: s, searchKeyword: o } = that;
            if (a) {
                that.getListModel().reset();
            }
            that.getListModel().updateRequestParams({
                data: {
                    lotteryId: s,
                    searchKeyword: o
                }
            });
            return (0, t.f)(
                that
                    .getListModel()
                    .getNextPage()
                    .catch(() => {
                        that.s({
                            hasMore: false,
                            loading: false
                        });
                    }),
                function (e) {
                    if (e && !e.abort) {
                        var { list: t, pageNumber: a } = e;
                        that.s({
                            listData: (1 === a ? [] : that.listData).concat(t),
                            hasMore: that.getListModel().hasMore,
                            loading: false
                        });
                    }
                }
            );
        }),
        handleShowOp() {
            this.s({
                showOp: !this.showOp
            });
        },
        handleSelect(e) {
            var { index: a } = (0, t.g)(e);
            var { currentOp: r } = this;
            var o = s[a];
            o.type === r.type
                ? this.handleShowOp()
                : (this.s({
                      currentOp: o,
                      showOp: false
                  }),
                  this.resetData());
        },
        DU() {
            var { lotteryId: e } = this;
            this.drawModel ||
                (this.drawModel = new i({
                    data: {
                        lotteryId: e
                    }
                }));
            return this.drawModel;
        },
        DV() {
            var e = this.DU();
            this.s({
                loading: true
            });
            e.getNextPage()
                .then((e) => {
                    var { list: t, pageNumber: a, abort: r, hasMore: s } = e;
                    r ||
                        this.s({
                            hasMore: s,
                            listData: 1 === a ? t : this.listData.concat(t),
                            loading: false
                        });
                })
                .catch(() => {
                    this.s({
                        loading: false,
                        hasMore: false
                    });
                });
        },
        loadMore() {
            var { currentOp: e } = this;
            e.type === r.WIN ? this.DT() : this.DV();
        }
    }
});
</script>
<style>
.hmg {
    background-color: #fff;
}
.b4s {
    align-items: center;
    display: flex;
    line-height: 1;
    min-height: 96rpx;
    padding: 0 32rpx;
    position: relative;
}
.b4s .baf {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.b4s .ctq {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 28rpx;
    margin-left: 8rpx;
}
.b4s .b8c,
.b4s .ctq text {
    color: #58595b;
}
.b4s .b8c {
    align-items: center;
    display: flex;
    font-size: 28rpx;
}
.b4s .b8c .dlp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c608.png.slim.png');
    margin-left: 4rpx;
}
.b4s .b8c .dlp,
.b4s .b8c .dlp.hmh {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    width: 28rpx;
}
.b4s .b8c .dlp.hmh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0057.png.slim.png');
}
.b4s .cxm {
    background: #fff;
    border-radius: 8rpx;
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.2);
    padding: 0 24rpx;
    position: absolute;
    right: 32rpx;
    top: 80rpx;
    z-index: 99999;
}
.b4s .cxm .by1 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 84rpx;
    justify-content: center;
    width: 192rpx;
}
.b4s .cxm .by1:first-child {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.b4s .cxm::after {
    border-bottom: 12rpx solid #fff;
    border-left: 12rpx solid transparent;
    border-right: 12rpx solid transparent;
    content: '';
    position: absolute;
    right: 16rpx;
    top: -12rpx;
}
.hmi {
    margin: 0 32rpx;
    width: 686rpx;
}
.l7 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 1;
    margin-left: 32rpx;
    min-height: 90rpx;
    padding-right: 32rpx;
}
.l7.uh {
    border-top: none;
}
.l7 .left {
    align-items: center;
    display: flex;
    margin-right: 32rpx;
}
.l7 .left .aic {
    text-align: center;
    width: 72rpx;
}
.l7 .left .h {
    border-radius: 4rpx;
    height: 40rpx;
    overflow: hidden;
    position: relative;
    width: 40rpx;
}
.l7 .left .h::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.l7 .left .h {
    margin-right: 12rpx;
}
.l7 .left .h image {
    display: block;
    height: 40rpx;
    width: 40rpx;
}
.l7 .left .j {
    line-height: 40rpx;
    max-width: 130rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.l7 .left .d1 {
    color: #9c9c9c;
    margin-left: 4rpx;
    white-space: nowrap;
}
.l7 .right {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
    justify-content: center;
    line-height: 38rpx;
    width: 286rpx;
}
.l7 .right .f6,
.l7 .right .f6 .ct0 {
    align-items: center;
    display: flex;
}
.l7 .right .f6 .ct0 {
    background: rgba(7, 193, 96, 0.1);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 24rpx;
    height: 32rpx;
    margin-left: 8rpx;
    padding: 0 4rpx;
}
.l7 .right .bd {
    color: #151516;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.l7 .right .bd.hmj {
    max-width: 194rpx;
}
.l7 .right .hmk {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.l7 .right .bw {
    color: #9c9c9c;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.am- {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    height: 76rpx;
    justify-content: center;
}
.am-::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8c80.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 14rpx;
    margin-left: 8rpx;
    width: 22rpx;
}
.acb {
    position: static;
}
.hml {
    height: 50rpx;
}
</style>
