<template>
    <view>
        <r style="display: contents">
            <el usePlace title="批量退款"></el>
            <v class="gsf">
                <v class="fwn">
                    <v @tap.native="openSiteSelector" class="tab-item">
                        <v class="btd">{{ selectSite.displayName }}</v>
                        <v class="duq"></v>
                    </v>
                    <v @tap.native="openGoodsPanel" class="tab-item">
                        <v class="btd">{{ selectGoods.displayName }}</v>
                        <v class="duq"></v>
                    </v>
                </v>
                <v class="list-container">
                    <s @loadMore="loadMoreData" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="1000" v-if="listData.length">
                        <v class="ack" v-for="(item, index) in listData" :key="index">
                            <r8 @click="handleClickCard" :item="item" :select="selectMap[item.parentOrderSn]"></r8>
                        </v>
                    </s>
                </v>
                <v class="fe">
                    <v class="bsd">
                        <v @tap.native.stop.prevent="handleSelectAll" class="es0">
                            <m :select="selectAll"></m>
                            <v class="c2o">{{ selectNum > 0 ? '已选' + selectNum + '条' : '全选' }}</v>
                        </v>
                        <v @tap.native="handleConfirm" class="lm">批量退款</v>
                    </v>
                    <t></t>
                </v>
            </v>
            <t deltaHeight="160"></t>
            <i wxModal cancelText="取消" confirmText="确定退款" id="confirmModal">
                <v class="c52">
                    <v class="gsh">
                        共选择
                        <text class="lz">{{ orderCount }}</text>
                        单，共计
                        <text class="lz">{{ totalRefundAmountStr }}</text>
                        元
                    </v>
                    <v class="gsh">是否确认批量退款？</v>
                </v>
            </i>
            <uo
                isCommunity
                :activityNo="activityNo"
                @change="onAddressSiteChange"
                @close="closeSiteSelector"
                :expressList="expressList"
                :selectExpress="selectSite"
                :show="siteSelectorVisible"
                title="选择小区退款"
            ></uo>
            <gy :activityNo="activityNo" @change="handleGoodsChange" @close="closeGoodsPanel" :selectGoods="selectGoods" :show="goodsPanelVisible" v-if="activityNo"></gy>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
require('../../../n/bh/a');
var s = require('../../c');
(0, a.p)({
    pageProperties: s.c0,
    data: {
        hasMore: false,
        isLoading: false,
        listData: [],
        selectMap: {},
        selectSite: {
            displayName: '全部小区',
            siteNo: ''
        },
        selectGoods: {
            displayName: '全部商品',
            skuId: ''
        },
        selectGoodsPanelVisible: false,
        expressList: [
            {
                expressType: 20
            }
        ],
        selectAll: false,
        selectNum: 0
    },
    onSignIn() {
        this.cacheOrderMap = {};
        var { activity_no: t } = this.$query;
        this.setData({
            activityNo: t
        });
        this.initData();
    },
    initData: (0, e._)(function () {
        this.pageNumber = 1;
        return (0, e.a8)(this.loadListData(true));
    }),
    onPullDownRefresh() {
        this.refresh();
        setTimeout(() => {
            uni.stopPullDownRefresh();
        });
    },
    refresh() {
        this.cacheOrderMap = {};
        this.setData({
            selectMap: {},
            selectAll: false,
            selectNum: 0,
            totalRefundAmountStr: '',
            orderCount: 0
        });
        this.initData();
    },
    loadMoreData() {
        this.loadListData();
    },
    getListParams() {
        var { selectSite: t, activityNo: e, selectGoods: a } = this;
        return {
            activityNo: e,
            skuIdList: a.skuId ? [a.skuId] : [],
            selfSiteNoList: t.siteNo ? [t.siteNo] : []
        };
    },
    loadListData(a) {
        if (void 0 === a) {
            a = false;
        }
        if (a) {
            this.$showLoading();
        }
        var { isLoading: i } = this;
        i ||
            this.setData({
                isLoading: true
            });
        var r = {
            hasMore: false,
            firstLoaded: true,
            isLoading: false
        };
        var l = 1 === this.pageNumber;
        return this.$baseRequest(
            t(
                t({}, s.c1),
                {},
                {
                    data: t(
                        {
                            pageSize: 30,
                            pageNumber: this.pageNumber
                        },
                        this.getListParams()
                    )
                }
            )
        )
            .then((t) => {
                if (a) {
                    this.$hideLoading();
                }
                var s = (0, e.k)(t, 'result.list');
                if (s && s.length) {
                    this.pageNumber++;
                    r.hasMore = true;
                    var i = l ? s : this.listData.concat(s);
                    r.listData = i;
                } else {
                    if (l) {
                        r.listData = [];
                    }
                }
                this.setData(r);
                setTimeout(() => {
                    this.updateSelectAllStatus();
                }, 0);
            })
            .catch(() => {
                if (a) {
                    this.$hideLoading();
                }
                this.setData(r);
            });
    },
    handleClickCard(t) {
        var { item: a } = (0, e.g)(t);
        var { selectMap: s } = this;
        this.cacheOrderMap[a.parentOrderSn] = a;
        var i = s[a.parentOrderSn];
        s[a.parentOrderSn] = !i;
        this.setData({
            selectMap: s
        });
        this.updateSelectAllStatus();
    },
    getSelectOrderList() {
        var { selectMap: t, selectGoods: e } = this;
        return Object.keys(t)
            .filter((e) => t[e])
            .map((t) => {
                var a = this.cacheOrderMap[t].supportBatchRefundList;
                var s = e.skuId ? a.filter((t) => t.skuId === e.skuId) : a;
                return {
                    parentOrderSn: t,
                    description: '',
                    needRefundShippingFee: !e.skuId,
                    subOrderList: s.map((t) => ({
                        subOrderSn: t.subOrderSn,
                        refundGoodsAmount: t.refundableGoodsAmount,
                        cancelNumber: t.availableCancelNumber
                    }))
                };
            });
    },
    calculateRefund(e) {
        return this.$baseRequest(
            t(
                t({}, s.c2),
                {},
                {
                    data: {
                        activityNo: this.activityNo,
                        parentOrderList: e
                    }
                }
            )
        );
    },
    handleConfirm: (0, e._)(function () {
        var that = this;
        var a = that.getSelectOrderList();
        if (0 !== a.length) {
            if (!(a.length > 100)) {
                return (0, e.f)(that.calculateRefund(a), function (s) {
                    return (0, e.D)(function () {
                        if (s && s.success) {
                            var { totalRefundAmount: i } = s.result || {};
                            var r = a.length;
                            that.setData({
                                totalRefundAmountStr: e.N.price(i, 100),
                                orderCount: r
                            });
                            return (0, e.f)(
                                that.$showModal({
                                    id: 'confirmModal',
                                    confirmText: '确定退款'
                                }),
                                function (e) {
                                    if (e.confirm) {
                                        that.doRefund(a);
                                    }
                                }
                            );
                        }
                    });
                });
            }
            that.$showToast({
                title: '批量退款最多一次选中100条'
            });
        }
    }),
    doRefund: (0, e._)(function (a) {
        var that = this;
        return (0, e.f)(
            that.$baseRequest(
                t(
                    t({}, s.c3),
                    {},
                    {
                        data: {
                            activityNo: that.activityNo,
                            parentOrderList: a
                        }
                    }
                )
            ),
            function (t) {
                return (0, e.D)(function () {
                    if (t && t.success) {
                        return (0, e.f)(
                            that.$showModal({
                                title: '您的批量退款任务已提交，完成退款需要一定时间，请耐心等待。',
                                showCancel: false,
                                confirmText: '知道了',
                                confirmColor: '#07C160'
                            }),
                            function () {
                                setTimeout(() => {
                                    that.refresh();
                                }, 800);
                            }
                        );
                    }
                });
            }
        );
    }),
    openSiteSelector() {
        this.setData({
            siteSelectorVisible: true
        });
    },
    closeSiteSelector() {
        this.setData({
            siteSelectorVisible: false
        });
    },
    onAddressSiteChange(t) {
        var e = t.detail;
        this.setData(
            {
                selectSite: e
            },
            () => {
                this.refresh();
            }
        );
    },
    openGoodsPanel() {
        this.setData({
            goodsPanelVisible: true
        });
    },
    closeGoodsPanel() {
        this.setData({
            goodsPanelVisible: false
        });
    },
    handleGoodsChange(t) {
        var { goods: a } = (0, e.g)(t);
        this.setData(
            {
                selectGoods: a
            },
            () => {
                this.refresh();
            }
        );
    },
    getCanSelectList() {
        var { listData: t } = this;
        return t.filter((t) => t.supportGoodsBatchRefund);
    },
    updateSelectAllStatus() {
        var { selectMap: t } = this;
        var e = Object.keys(t).filter((e) => t[e]).length;
        var a = this.getCanSelectList();
        this.setData({
            selectNum: e,
            selectAll: e === a.length
        });
    },
    handleSelectAll() {
        var { selectAll: t, selectMap: e } = this;
        var a = this.getCanSelectList();
        var s = !t;
        s
            ? (a.forEach((t) => {
                  e[t.parentOrderSn] = true;
                  this.cacheOrderMap[t.parentOrderSn] = t;
              }),
              this.setData({
                  selectMap: e,
                  selectAll: s
              }),
              this.updateSelectAllStatus())
            : ((this.cacheOrderMap = {}),
              this.setData({
                  selectMap: {},
                  selectAll: s
              }),
              this.updateSelectAllStatus());
    }
});
</script>
<style>
.gsf .fwn {
    background: #fff;
    border-bottom: 2rpx solid #f4f4f4;
    color: #151516;
    font-size: 32rpx;
    height: 98rpx;
}
.gsf .fwn,
.gsf .fwn .tab-item {
    display: flex;
    justify-content: center;
}
.gsf .fwn .tab-item {
    align-items: center;
    flex-shrink: 0;
    padding: 32rpx;
    width: 50%;
}
.gsf .fwn .tab-item .duq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b546.png');
    background-size: contain;
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.gsf .fwn .btd {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gsf .list-container {
    padding: 24rpx;
}
.gsf .list-container .ack {
    margin-bottom: 24rpx;
}
.gsf .fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 100;
}
.gsf .fe .bsd {
    justify-content: space-between;
    overflow: hidden;
    padding: 24rpx;
    width: 100%;
}
.gsf .fe .bsd,
.gsf .fe .bsd .es0 {
    align-items: center;
    display: flex;
}
.gsf .fe .bsd .es0 .c2o {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.gsf .fe .bsd .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 456rpx;
}
.c52,
.gsf .fe .bsd .lm {
    align-items: center;
    display: flex;
}
.c52 {
    flex-direction: column;
}
.c52 .gsh {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 50rpx;
}
.c52 .gsh .lz {
    color: #ff6722;
}
</style>
