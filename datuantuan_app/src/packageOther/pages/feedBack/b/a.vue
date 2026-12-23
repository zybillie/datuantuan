<template>
    <view>
        <p @close="close" :show="show" :title="'选择你要' + typeKeyWord + '的订单'">
            <v class="b3y" slot="body">
                <scroll-view scrollY class="scroll-container" :scrollTop="scrollTop">
                    <v class="arz">
                        <v>
                            <eg
                                @onSearch="handleSearch($event, { tagId: 'search_input' })"
                                exClsSearchClass="ar4"
                                id="search_input"
                                :placeholder="'搜索你要' + typeKeyWord + '的订单'"
                                placeholderStyle="color: #9C9C9C"
                                :searchValue="searchStr"
                                v-if="orderList.length > 0 || typeKeyWord"
                            ></eg>
                            <v class="v7" v-if="userInfo.hasOrder && !activityNo">
                                <v class="cw_">
                                    <v @tap.native="Qe" class="dad">
                                        {{ ORDER_TYPE_TEXT[activeOrderType] }}
                                        <v :class="showOrderTypeSelectPop ? 'x0' : 'hy'"></v>
                                        <bq @close="Qg" popoverClass="aph" :showArrow="false" v-if="showOrderTypeSelectPop">
                                            <v class="hwo">
                                                <v
                                                    @tap.native.stop.prevent="Qf($event, { orderType: item.orderType })"
                                                    class="hwp"
                                                    :data-order-type="item.orderType"
                                                    v-for="(item, index) in ORDER_TYPE_OPTIONS"
                                                    :key="index"
                                                >
                                                    {{ item.desc }}
                                                </v>
                                            </v>
                                        </bq>
                                    </v>
                                </v>
                                <v class="cw_" v-if="activeOrderType === ORDER_TYPES.TO_B_HELP_SELL">
                                    <v @tap.native="showTimePanel" class="dad">
                                        <v class="ad3" v-if="timeLabel">{{ timeLabel }}</v>
                                        <v class="ad3" v-else>
                                            <v class="rt">{{ startDateStr }}-</v>
                                            <v class="rt">{{ endDateStr }}</v>
                                        </v>
                                        <v class="hy"></v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <s
                            @loadMore="loadOrderList"
                            :hasMore="hasMore"
                            :loadMoreError="loadMoreError"
                            :loading="loading"
                            noMoreBgColor="transparent"
                            :rootMargin="200"
                            v-if="orderList.length > 0"
                        >
                            <v class="ach">
                                <v
                                    @tap.native="handleSelectChange($event, { orderSn: item.parentOrderSn })"
                                    class="ads"
                                    :data-order-sn="item.parentOrderSn"
                                    v-for="(item, index) in orderList"
                                    :key="index"
                                >
                                    <v class="ali">
                                        <m :select="item.parentOrderSn === selectedOrderSn"></m>
                                    </v>

                                    <v class="a3d">
                                        <v class="fgt">
                                            <v class="d1">下单时间：{{ item.confirmAtStr || item.createdAtStr }}</v>
                                            <c0 :status="item.aggregateStatus"></c0>
                                        </v>
                                        <v class="fgr">
                                            <v class="alu" v-if="item.ownerAvatar || item.ownerNickName">
                                                <j externalClass="h" :src="item.ownerAvatar"></j>
                                                <v class="alw">{{ item.ownerNickName }}</v>
                                            </v>
                                            <v class="ek">{{ item.activityTitle }}</v>
                                        </v>
                                        <v class="abd">
                                            <v class="abe" v-for="(order, index1) in item.subOrderList" :key="index1">
                                                <j externalClass="fj" :src="order.thumbUrl || DEFAULT_GOODS_IMG"></j>

                                                <v class="ai0">
                                                    <text>{{ order.goodsName }}</text>
                                                    <text v-if="order.goodsSpecification">({{ order.goodsSpecification || '' }})</text>
                                                </v>

                                                <v class="ej5">
                                                    <v class="g5">
                                                        ¥
                                                        <text class="azy">{{ order.orderAmountStr }}</text>
                                                    </v>
                                                    <v class="ame">共{{ order.goodsNumber }}件</v>
                                                </v>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </s>
                        <v class="tt" v-else-if="listInited">
                            <bw hintText="暂无搜索结果" type="search"></bw>
                        </v>
                    </v>
                </scroll-view>
                <v class="fe">
                    <v @tap.native="confirm" class="lm">确定</v>
                    <t></t>
                </v>
            </v>
        </p>
        <b3
            onlyFirstType
            @changeTime="handleTimeChange($event, { tagId: 'change-time-panel' })"
            @close="e8($event, { tagId: 'change-time-panel' })"
            id="change-time-panel"
            :show="changeTimePanelVisible"
        ></b3>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import eg from '../../../../e/b4/k/b';
import __wtu_imp_s from '../../../../e/b4/h/b';
import m from '../../../../e/b4/c/a';
import bw from '../../../../e/b4/f/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import j from '../../../../e/b6/b';
import c0 from '../../../../e/c0/a';
import bq from '../../../../e/c6/a';
import b3 from '../../../../e/i/b/c';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var r = require('../../../../@babel/runtime/a');
var t = require('../../../../c');
var a = require('../../../c');
var s = {
    TO_C: 'to_c',
    TO_B_HELP_SELL: 'to_b_help_sell'
};
var i = r(r({}, s.TO_C, '我购买的'), s.TO_B_HELP_SELL, '我帮卖的');
(0, t.p)({
    b: [
        (0, t.bI)({
            mapState: {
                userInfo: t.bL
            }
        }),
        t.cC
    ],
    p: {
        show: [
            2,
            false,
            function (e) {
                if (e && 0 === this.orderList.length) {
                    this.reloadOrderList();
                }
            }
        ],
        activityNo: [0, ''],
        preSelectedOrderSn: [
            0,
            '',
            function (e) {
                this.s({
                    selectedOrderSn: e
                });
            }
        ],
        typeKeyWord: [0, '']
    },
    d: {
        DEFAULT_GOODS_IMG: (0, t.ed)(),
        searchStr: '',
        loading: false,
        hasMore: false,
        orderList: [],
        listInited: false,
        selectedOrderSn: '',
        showOrderTypeSelectPop: false,
        activeOrderType: s.TO_C,
        ORDER_TYPE_TEXT: i,
        ORDER_TYPES: s,
        ORDER_TYPE_OPTIONS: [
            {
                orderType: s.TO_C,
                desc: i[s.TO_C]
            },
            {
                orderType: s.TO_B_HELP_SELL,
                desc: i[s.TO_B_HELP_SELL]
            }
        ],
        scrollTop: 0
    },
    pageNum: 1,
    lifetimes: {
        ready() {
            this.e6();
        }
    },
    m: {
        close() {
            this.t('close');
        },
        confirm() {
            var { selectedOrderSn: e, orderList: r, typeKeyWord: t } = this;
            var a = r.find((r) => r.parentOrderSn === e);
            if (a) {
                this.t('confirm', {
                    orderInfo: a
                });
                this.close();
            } else {
                this.$showToast({
                    title: '选择你要' + t + '的订单'
                });
            }
        },
        reloadOrderList() {
            this.pageNum = 1;
            this.loadOrderList();
            this.s({
                scrollTop: 0
            });
        },
        handleSearch(e) {
            var { value: r } = (0, t.g)(e);
            this.s({
                searchStr: r
            });
            this.reloadOrderList();
        },
        loadOrderList: (0, t._)(function () {
            var that = this;
            var { activityNo: i, searchStr: d, activeOrderType: o, startDate: l, endDate: c } = that;
            var h = 1 === that.pageNum;
            if (h) {
                that.$showLoading();
            }
            that.s({
                loading: true
            });
            return (0, t.G)(
                (0, t.o)(
                    function () {
                        return (0, t.f)(
                            that
                                .$baseRequest(
                                    o === s.TO_C
                                        ? e(
                                              e({}, a.aL),
                                              {},
                                              {
                                                  data: {
                                                      activityNo: i || null,
                                                      pageSize: 10,
                                                      pageNumber: that.pageNum++,
                                                      keyword: d
                                                  }
                                              }
                                          )
                                        : e(
                                              e({}, a.aM),
                                              {},
                                              {
                                                  data: {
                                                      activityNo: i || null,
                                                      pageSize: 10,
                                                      pageNumber: that.pageNum++,
                                                      keyWord: d,
                                                      character: 2,
                                                      startDate: l,
                                                      endDate: c
                                                  }
                                              }
                                          )
                                )
                                .catch(t.e),
                            function (a) {
                                if (h) {
                                    that.$hideLoading();
                                }
                                var i = (0, t.k)(a, 'result.list') || [];
                                var d = !!(0, t.k)(a, 'result.hasNext');
                                var l = i.map(t.ec).map((r) =>
                                    e(
                                        e({}, r),
                                        {},
                                        {
                                            createdAtStr: r.createdAt ? t.N.formatTime(r.createdAt / 1000, 'YYYY/M/d hh:mm') : '',
                                            isHelpSell: o === s.TO_B_HELP_SELL
                                        }
                                    )
                                );
                                that.s({
                                    listInited: true,
                                    loading: false,
                                    orderList: h ? l : that.orderList.concat(l),
                                    hasMore: d || i.length > 0,
                                    loadMoreError: false
                                });
                            }
                        );
                    },
                    function () {
                        that.s(
                            Object.assign(
                                {
                                    listInited: true,
                                    loading: false,
                                    loadMoreError: true
                                },
                                h
                                    ? {
                                          orderList: []
                                      }
                                    : {}
                            )
                        );
                    }
                )
            );
        }),
        handleSelectChange(e) {
            var { orderSn: r } = (0, t.g)(e);
            if (r !== this.selectedOrderSn) {
                this.s({
                    selectedOrderSn: r
                });
            }
        },
        Qe() {
            this.s({
                showOrderTypeSelectPop: true
            });
        },
        Qf(e) {
            var { orderType: r } = (0, t.g)(e);
            this.activeOrderType !== r
                ? (this.s({
                      activeOrderType: r,
                      showOrderTypeSelectPop: false
                  }),
                  this.reloadOrderList())
                : this.s({
                      showOrderTypeSelectPop: false
                  });
        },
        Qg() {
            this.s({
                showOrderTypeSelectPop: false
            });
        },
        handleTimeChange(e) {
            this.onTimeChange(e);
            this.reloadOrderList();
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
.b3y {
    background-color: #f0f0f0;
    width: 100%;
}
.b3y .scroll-container {
    height: calc(80vh - 108rpx - 138rpx);
    width: 100%;
}
.b3y .arz {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    width: 100%;
}
.b3y .ar4 {
    padding: 16rpx 32rpx;
}
.b3y .v7 {
    background-color: #fff;
    box-shadow: inset 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    display: flex;
    flex-wrap: nowrap;
    width: 100%;
}
.b3y .v7 .cw_ {
    color: #151516;
    font-family: PingFangSC-Regular;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    letter-spacing: -0.4rpx;
    line-height: 32rpx;
    width: 50%;
}
.b3y .cw_ .dad,
.b3y .v7 .cw_ {
    align-items: center;
    display: flex;
}
.b3y .cw_ .dad {
    position: relative;
}
.b3y .cw_ .dad .ad3 {
    display: flex;
    flex-direction: column;
}
.b3y .cw_ .dad .ad3 .rt {
    display: flex;
    flex-wrap: nowrap;
}
.b3y .cw_ .dad .x0 {
    transform: rotateZ(-90deg);
}
.b3y .cw_ .dad .hy,
.b3y .cw_ .dad .x0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 20rpx;
}
.b3y .cw_ .dad .hy {
    transform: rotateZ(90deg);
}
.b3y .cw_ .aph {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/87c8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.1);
    height: 180rpx;
    right: -44rpx;
    top: 36rpx;
    width: 192rpx;
}
.b3y .cw_ .hwo {
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: flex-end;
    width: 100%;
}
.b3y .cw_ .hwo .hwp {
    color: #58595b;
    font-size: 28rpx;
    line-height: 84rpx;
    text-align: center;
    width: 100%;
}
.b3y .cw_ .hwo .hwp:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.b3y .ach {
    width: 100%;
}
.b3y .ach .ads {
    background-color: #fff;
    display: flex;
    overflow: hidden;
    padding: 24rpx 32rpx 32rpx;
    width: 100%;
}
.b3y .ach .ads:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.b3y .ach .ads .ali {
    flex-shrink: 0;
    margin-right: 16rpx;
    padding-top: 10rpx;
}
.b3y .ach .ads .a3d {
    flex-grow: 1;
    overflow: hidden;
}
.b3y .ach .ads .a3d .fgt {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 24rpx;
}
.b3y .ach .ads .a3d .fgt .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
}
.b3y .ach .ads .a3d .fgr {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 48rpx;
}
.b3y .ach .ads .a3d .fgr .alu {
    align-items: center;
    display: flex;
    margin-right: 38rpx;
}
.b3y .ach .ads .a3d .fgr .alu .h {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 12rpx;
    width: 48rpx;
}
.b3y .ach .ads .a3d .fgr .alu .alw {
    max-width: 156rpx;
}
.b3y .ach .ads .a3d .fgr .alu .alw,
.b3y .ach .ads .a3d .fgr .ek {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.b3y .ach .ads .a3d .abd {
    margin-top: 4rpx;
    width: 100%;
}
.b3y .ach .ads .a3d .abd .abe {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
    width: 100%;
}
.b3y .ach .ads .a3d .abd .abe:first-child {
    margin-top: 20rpx;
}
.b3y .ach .ads .a3d .abd .abe .fj {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 96rpx;
    margin-right: 16rpx;
    width: 96rpx;
}
.b3y .ach .ads .a3d .abd .abe .ai0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 378rpx;
    word-break: break-all;
}
.b3y .ach .ads .a3d .abd .abe .ej5 {
    flex-grow: 1;
    text-align: right;
}
.b3y .ach .ads .a3d .abd .abe .ej5 .g5 {
    color: #151516;
    font-size: 20rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 10rpx;
}
.b3y .ach .ads .a3d .abd .abe .ej5 .g5 .azy {
    font-family: ktt-number;
    font-size: 28rpx;
}
.b3y .ach .ads .a3d .abd .abe .ej5 .ame {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.b3y .tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.b3y .fe,
.b3y .tt {
    background-color: #fff;
}
.b3y .fe {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
    width: 100%;
}
.b3y .fe .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
</style>
