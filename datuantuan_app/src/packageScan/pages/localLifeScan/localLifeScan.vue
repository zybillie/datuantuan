<template>
    <view>
        <r style="display: contents">
            <el usePlace title="卡券核销"></el>
            <v class="tab-wrap">
                <v
                    @tap.native="changeTab($event, { tabKey: tab.tabKey })"
                    :class="'tab-item ' + (tab.tabKey === activeTab ? 'lz' : '')"
                    :data-tab-key="tab.tabKey"
                    v-for="(tab, index) in TABS"
                    :key="index"
                >
                    {{ tab.title }}
                </v>
            </v>
            <v class="b69" v-if="activeTab === 'scan'">
                <image class="d3t" src="https://promotion.pddpic.com/promo/ktt/wx/efbd.png.slim.png"></image>
                <e useNew @tap.native="handleScan" :log="tracking.scanBtn" observerClass="fpq">
                    <v class="fpr"></v>
                    扫码核销
                </e>
            </v>
            <v class="b69" v-else-if="activeTab === 'input'">
                <v class="ah4">
                    <input
                        focus
                        @blur="changeInput"
                        @input="changeInput"
                        class="cvk"
                        placeholder="请输入卡券核销码"
                        placeholderStyle="color: #9c9c9c"
                        type="number"
                        :value="verifyCode"
                    />
                    <image @tap="handleClear" class="foz" src="https://promotion.pddpic.com/promo/ktt/wx/55a6.png.slim.png" v-if="verifyCode"></image>
                </v>
                <v @tap.native="handleConfirm" :class="'fpq ' + (verifyCode ? '' : 'b')">核销</v>
            </v>
            <v class="fps" v-else>
                <s
                    @loadMore="loadMoreOrderList"
                    :hasMore="hasMore"
                    :loadMoreError="loadMoreError"
                    :loading="isFetching"
                    :noMoreText="orderList.length > 0 ? '没有更多了' : ''"
                    :rootMargin="1000"
                >
                    <b2
                        @refreshPage="refreshList"
                        @updateListItem="updateListItem"
                        @updateListItemWithData="updateListItemWithData"
                        :ignoreEmoji="$gray.orderListIgnoreEmoji"
                        :index="index"
                        :item="item"
                        itemWrapClass="item-wrap"
                        v-for="(item, index) in orderList"
                        :key="index"
                    ></b2>
                </s>
            </v>
            <v class="tt" v-if="!hasMore && orderList.length === 0">
                <bw hintText="暂无订单" type="order"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var r = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
var i = require('../../c');
var n = {
    scanBtn: 7885302
};
(0, t.p)({
    pageProperties: i.L,
    staticData: {
        pageNumber: 1
    },
    data: {
        tracking: n,
        activeTab: 'scan',
        verifyCode: '',
        TABS: [
            {
                tabKey: 'scan',
                title: '扫码核销'
            },
            {
                tabKey: 'input',
                title: '输码核销'
            },
            {
                tabKey: 'appointment',
                title: '预约时间审核'
            }
        ],
        hasMore: true,
        orderList: [],
        isFetching: false,
        loadMoreError: false
    },
    handleScan: (0, a._)(function () {
        var e;
        var that = this;
        that.$click({
            page_el_sn: n.scanBtn
        });
        return (0, a.o)(
            function () {
                return (0, a.f)(
                    a.w.scanCode({
                        onlyFromCamera: true,
                        scanType: ['qrCode']
                    }),
                    function (e) {
                        var t = (null == e ? void 0 : e.result) || '';
                        var { ktt_alias: i, voucher_id: n } = (0, a.bB)(t);
                        if (t.indexOf('/wdrpplbr.html') > -1 && 'ktt_local_life_verify_launch' === i && n) {
                            return (0, a.O)({
                                url: a.L.localLifeVerify,
                                params: {
                                    voucher_id: n
                                }
                            });
                        }
                        that.handleScanFail();
                    }
                );
            },
            function (a) {
                (null === (e = null == a ? void 0 : a.errMsg) || void 0 === e ? void 0 : e.indexOf('cancel')) > -1 || that.handleScanFail(a);
            }
        );
    }),
    handleScanFail(e) {
        if (e) {
            this.$error({
                e: e,
                msg: 'scan local life code fail'
            });
        }
        this.$showToast({
            title: '无法识别，请重试'
        });
    },
    changeTab(e) {
        var { tabKey: r } = (0, a.g)(e);
        this.setData({
            activeTab: r
        });
    },
    changeInput(e) {
        var { value: r } = (0, a.g)(e);
        this.setData({
            verifyCode: r
        });
    },
    handleClear() {
        this.setData({
            verifyCode: ''
        });
    },
    handleConfirm: (0, a.bM)(
        (0, a._)(function () {
            var { verifyCode: e } = this;
            if (e) {
                return (0, a.f)(
                    this.$baseRequest({
                        url: '/api/ktt_order/business/verification/query_order_by_voucher',
                        $c: true,
                        data: {
                            number_voucher: e
                        }
                    }).catch(a.e),
                    function (e) {
                        if (null == e ? void 0 : e.result) {
                            var { voucherId: r } = e.result;
                            (0, a.O)({
                                url: a.L.localLifeVerify,
                                params: {
                                    voucher_id: r
                                }
                            });
                        }
                    }
                );
            }
        })
    ),
    fetchSingleOrderItem: (0, a._)(function (e) {
        var r = false;
        var that = this;
        var { parentOrderSn: i } = e;
        return (0, a.n)(
            (0, a.o)(function () {
                return (0, a.f)(
                    that.$baseRequest({
                        url: '/api/ktt_order/business/query/order_detail',
                        $c: true,
                        $s: true,
                        data: {
                            parentOrderSn: i
                        }
                    }),
                    function (e) {
                        var t = null == e ? void 0 : e.result;
                        if (t) {
                            var i = (0, a.cM)(t);
                            r = true;
                            return i;
                        }
                    }
                );
            }, a.q),
            function (e) {
                return r ? e : {};
            }
        );
    }),
    updateListItemWithData(t) {
        var { index: i, updateInfo: n } = (0, a.g)(t);
        var s = this.orderList[i];
        if (s) {
            this.setData(e({}, 'orderList[' + i + ']', r(r({}, s), n)));
        }
    },
    refreshList() {
        this.setData({
            hasMore: true,
            orderList: [],
            isFetching: false,
            loadMoreError: false
        });
        this.staticData.pageNumber = 1;
        this.loadMoreOrderList({
            showLoading: true
        });
    },
    loadMoreOrderList: (0, a._)(function (e) {
        var { showLoading: r = false } = e;
        var that = this;
        that.setData({
            isFetching: true,
            loadMoreError: false
        });
        if (r) {
            that.$showLoading();
        }
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_order/business/search/search_apply_appointment_time_order',
                    $c: true,
                    $s: true,
                    data: {
                        pageNumber: that.staticData.pageNumber,
                        pageSize: 10
                    }
                })
                .catch(a.e),
            function (e) {
                if (e) {
                    if (r) {
                        that.$hideLoading();
                    }
                    that.staticData.pageNumber += 1;
                    var i = (0, a.k)(e, 'result.list') || [];
                    var n = {
                        isFetching: false,
                        hasMore: !!(0, a.k)(e, 'result.hasNext')
                    };
                    if (i.length > 0) {
                        var s = i.map((e) => (0, a.cM)(e));
                        n.orderList = [...that.orderList, ...s];
                    }
                    that.setData(n);
                } else {
                    that.setData({
                        isFetching: false,
                        hasMore: false,
                        loadMoreError: true
                    });
                }
            }
        );
    })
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
    padding: 0 32rpx;
}
.tab-wrap,
.tab-wrap .tab-item {
    align-items: center;
    display: flex;
    position: relative;
}
.tab-wrap .tab-item {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    line-height: 1;
    width: 30%;
}
.tab-wrap .tab-item.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.tab-wrap .tab-item.lz::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.d3t {
    display: block;
    height: 608rpx;
    margin: 96rpx auto;
    width: 442rpx;
}
.b69 {
    background: #fff;
    height: 100vh;
}
.ah4 {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    height: 82rpx;
    justify-content: space-between;
    margin: 48rpx auto;
    padding: 0 24rpx;
    width: 686rpx;
}
.ah4,
.ah4 .cvk {
    align-items: center;
    display: flex;
}
.ah4 .cvk {
    color: #151516;
    font-size: 34rpx;
    height: 80rpx;
    line-height: 1;
    width: 500rpx;
}
.ah4 .foz {
    height: 42rpx;
    width: 42rpx;
}
.fpq {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 90rpx !important;
    justify-content: center;
    margin: 0 auto;
    width: 686rpx !important;
}
.fpq.b {
    opacity: 0.3;
}
.fpq .fpr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1645.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 24rpx;
    width: 40rpx;
}
.fps .item-wrap {
    border-radius: 16rpx;
    margin: 16rpx 24rpx;
    width: calc(100vw - 2 * 24rpx);
}
.tt {
    width: 100%;
}
</style>
