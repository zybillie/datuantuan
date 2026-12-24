<template>
    <view>
        <r style="display: contents">
            <el usePlace title="奖品核销"></el>
            <v class="c8g">
                <v @tap.native.stop.prevent="navToConfirm" class="c8h" v-if="hasGoodsPrize">
                    <text class="dl">实物奖品请前往订单管理页核销</text>
                    <v class="lm">去核销</v>
                </v>
                <v class="byr" v-if="waitData.total || verifyData.total">
                    <cq
                        backStyle="background-color: rgba(0,0,0,0.03);"
                        @onSearch="handleSearch"
                        externalClass="c8i"
                        placeholder="搜索兑换码/中奖序号"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="searchValue"
                    ></cq>
                </v>
                <v class="c8j c8k" v-if="searchValue">
                    <v class="t">搜索结果</v>
                    <v class="vc" v-if="searchData.total">
                        <s @loadMore="searchRecord" :hasMore="searchData.hasMore" :loading="loading" noMoreText="" :rootMargin="200">
                            <v class="item-wrap" v-for="(item, index) in searchData.list" :key="index">
                                <kd
                                    isSearch
                                    @changeStatus="changeSelectStatus"
                                    :confirmed="hasConfirmMap[item.recordSn]"
                                    :item="item"
                                    :selected="!!selectMap[item.recordSn]"
                                    :showSelect="PRIZE_STATUS.received !== item.prizeStatus"
                                ></kd>
                            </v>
                        </s>
                    </v>
                    <v class="d_9" v-else>
                        <v class="k1"></v>
                        <v class="tz">暂无搜索结果</v>
                        <v class="d__">请输入正确的兑换码或中奖序号</v>
                        <v class="d__">(如“X782392”或“10”)</v>
                    </v>
                </v>
                <block v-else-if="waitData.total || verifyData.total">
                    <v class="c8j">
                        <v class="t">待核销（{{ waitData.total }}）</v>
                        <v class="vc" v-if="waitData.total">
                            <v class="item-wrap" v-if="!hasConfirmMap[item.recordSn]" v-for="(item, index) in waitData.list" :key="index">
                                <kd showSelect @changeStatus="changeSelectStatus" :item="item" :selected="!!selectMap[item.recordSn]"></kd>
                            </v>
                        </v>
                        <v class="c8m" v-else>暂无待核销的商品</v>
                        <v @tap.native="queryWaitRecord" class="c8n" v-if="waitData.hasMore">
                            <v class="bvn c8o">查看更多</v>
                            <a src="/static/packageCreate/pages/luckyWheelConform/wx/045e.png" vClass="dv7"></a>
                        </v>
                    </v>
                    <v class="c8j c8l">
                        <v class="t">已核销（{{ verifyData.total }}）</v>
                        <v class="vc" v-if="verifyData.total">
                            <s @loadMore="queryVerifyRecord" :hasMore="verifyData.hasMore" :loading="loading" noMoreText="" :rootMargin="200">
                                <v class="item-wrap" v-for="(item, index) in verifyData.list" :key="index">
                                    <kd :item="item" :showTag="false"></kd>
                                </v>
                            </s>
                        </v>
                        <v class="c8m" v-else>暂无已核销的商品</v>
                    </v>
                </block>
                <v class="d_9 acr" v-else>
                    <v class="k1 bl4"></v>
                    <v class="tz">暂无可核销的商品</v>
                </v>
                <t></t>
                <v class="aya" v-if="waitData.total || verifyData.total">
                    <v @tap.native.stop.prevent="handleConfirm" :class="'btn ' + (selectList.length ? '' : 'c8p')">奖品核销（{{ selectList.length }}）</v>
                    <t></t>
                </v>
            </v>
            <ms @cancel="cancelShowModal" @confirm="submit" :selectList="selectList" :selectMap="selectMap" v-if="showConfirmModal"></ms>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
(0, a.p)({
    pageProperties: r.dp,
    waitNumber: 1,
    verifyNumber: 1,
    searchNumber: 1,
    data: {
        searchValue: '',
        waitData: {
            list: [],
            total: '',
            hasMore: true
        },
        verifyData: {
            list: [],
            total: '',
            hasMore: true
        },
        searchData: {
            list: [],
            hasMore: true
        },
        loading: false,
        selectList: [],
        selectMap: {},
        hasConfirmMap: {},
        PRIZE_STATUS: r.dm,
        showConfirmModal: false
    },
    onLoad: (0, e._)(function () {
        var that = this;
        var { wheel_id: a, collection_activity_no: r, lw_has_goods_prize: s } = that.$query;
        that.setData({
            wheelId: a,
            collectionActivityNo: r,
            hasGoodsPrize: !!parseFloat(s)
        });
        that.queryWaitRecord();
        that.queryVerifyRecord();
        return (0, e.f)();
    }),
    queryWaitRecord: (0, e._)(function () {
        var that = this;
        var a = that.waitNumber;
        var r = {
            page: a,
            verify_status_list: [0]
        };
        return (0, e.f)(that.queryRecordList(r), function (e) {
            if (e && e.result) {
                that.waitNumber++;
                var { waitData: r } = that;
                var { totalCount: s, records: i = [] } = e.result || {};
                var o = that.formatRecords(i);
                var l = 1 === a ? o : (r.list || []).concat(o);
                that.setData({
                    waitData: {
                        hasMore: l.length < s,
                        list: l,
                        total: r.total || 0 === r.total ? r.total : s
                    }
                });
            }
        });
    }),
    queryVerifyRecord: (0, e._)(function () {
        var that = this;
        var a = that.verifyNumber;
        var r = {
            page: a,
            verify_status_list: [1]
        };
        return (0, e.f)(that.queryRecordList(r), function (e) {
            if (e && e.result) {
                that.verifyNumber++;
                var { totalCount: r, records: s = [] } = e.result || {};
                var i = that.formatRecords(s);
                var o = 1 === a ? i : (that.verifyData.list || []).concat(i);
                that.setData({
                    verifyData: {
                        hasMore: o.length < r,
                        list: o,
                        total: r
                    }
                });
            }
        });
    }),
    queryRecordList: (0, e._)(function (a) {
        var that = this;
        var { wheelId: i } = that;
        that.setData({
            loading: true
        });
        return (0, e.f)(
            (0, e.b)(
                t(
                    t({}, r.dq),
                    {},
                    {
                        data: t(
                            {
                                wheel_id: i,
                                size: 20
                            },
                            a
                        )
                    }
                )
            ).catch(e.e),
            function (t) {
                t = t || {};
                that.setData({
                    loading: false
                });
                return t;
            }
        );
    }),
    formatRecords: (e) =>
        (e || [])
            .filter((t) => t.prizeType === r.d7.self)
            .map((e) => {
                var { customPrize: a, userInfo: s } = e;
                return t(
                    t(t(t({}, e), a), s),
                    {},
                    {
                        statusName: r.dm.received === a.prizeStatus ? '已核销' : ''
                    }
                );
            }),
    handleSearch(t) {
        var { value: e } = t.detail;
        this.setData({
            searchValue: e
        });
        if (e) {
            this.searchNumber = 1;
            this.searchRecord();
        }
    },
    searchRecord: (0, e._)(function () {
        var that = this;
        var { searchValue: a } = that;
        var r = that.searchNumber;
        var s = {
            page: r,
            verify_status_list: [1, 0],
            search_keyword: a
        };
        return (0, e.f)(that.queryRecordList(s), function (e) {
            if (e && e.result) {
                that.searchNumber++;
                var { totalCount: a, records: s = [] } = e.result || {};
                var i = that.formatRecords(s);
                var o = 1 === r ? i : (that.searchData.list || []).concat(i);
                that.setData({
                    searchData: {
                        hasMore: o.length < a,
                        list: o,
                        total: a
                    }
                });
            }
        });
    }),
    changeSelectStatus(t) {
        var { item: e, selectStatus: a } = t.detail;
        var { selectList: r, selectMap: s } = this;
        var { recordSn: i } = e;
        var o = [];
        a ? ((s[i] = Object.assign({}, e)), (o = r.concat(i))) : (delete s[i], (o = r.filter((t) => t !== i)));
        this.setData({
            selectMap: s,
            selectList: o
        });
    },
    handleConfirm() {
        var { selectList: t } = this;
        t.length
            ? this.setData({
                  showConfirmModal: true
              })
            : this.showToast('请选择需要核销的商品');
    },
    cancelShowModal() {
        this.setData({
            showConfirmModal: false
        });
    },
    submit: (0, e._)(function () {
        var that = this;
        var { selectList: s, wheelId: i, hasConfirmMap: o, waitData: l } = that;
        that.$showLoading({
            title: '正在核销'
        });
        return (0, e.f)(
            (0, e.b)(
                t(
                    t({}, r.dr),
                    {},
                    {
                        data: {
                            wheel_id: i,
                            record_sn_list: s
                        }
                    }
                )
            ).catch(e.e),
            function (e) {
                that.$hideLoading();
                if (e && e.result) {
                    s.forEach((t) => {
                        o[t] = true;
                    });
                    var { total: r } = l;
                    var i = s.length >= r ? 0 : r - s.length;
                    that.cancelShowModal();
                    that.setData({
                        hasConfirmMap: o,
                        selectList: [],
                        selectMap: {},
                        waitData: t(
                            t({}, l),
                            {},
                            {
                                total: i
                            }
                        )
                    });
                    that.verifyNumber = 1;
                    that.queryVerifyRecord();
                }
            }
        );
    }),
    showToast(t) {
        (0, e.h)({
            title: t,
            icon: 'none'
        });
    },
    navToConfirm() {
        var { collectionActivityNo: t } = this;
        (0, e.O)({
            url: e.L.orderManage,
            params: {
                collection_activity_no: t || '',
                is_lw_virtual_group: 1
            }
        });
    }
});
</script>
<style>
.c8g {
    padding-bottom: 162rpx;
}
.c8g .c8h {
    align-items: center;
    background: #fff9e4;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.c8g .c8h .dl {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 26rpx;
}
.c8g .c8h .lm {
    background: var(--theme-color-green, #07c160);
    border-radius: 4rpx;
    color: #fff;
    font-size: 26rpx;
    height: 46rpx;
    line-height: 46rpx;
    text-align: center;
    width: 102rpx;
}
.c8g .byr {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 32rpx;
}
.c8g .byr .c8i {
    width: 686rpx;
}
.c8g .c8j {
    background: #fff;
}
.c8g .c8j.c8k {
    min-height: 1160rpx;
}
.c8g .c8j.c8l {
    margin-top: 24rpx;
}
.c8g .c8j .t {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 500;
    height: 96rpx;
}
.c8g .c8j .t,
.c8g .c8j .vc {
    padding-left: 32rpx;
}
.c8g .c8j .vc .item-wrap {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 32rpx 24rpx 0;
}
.c8g .c8j .vc .item-wrap:first-child {
    border-top: none;
}
.c8g .c8j .c8m {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
    padding: 64rpx 0;
    text-align: center;
}
.c8g .c8j .c8n {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: center;
    padding: 32rpx 0;
}
.c8g .c8j .c8n .c8o {
    color: #9c9c9c;
}
.c8g .c8j .c8n .dv7 {
    height: 14rpx;
    margin-left: 8rpx;
    width: 22rpx;
}
.c8g .d_9 {
    align-items: center;
    display: flex;
    flex-direction: column;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
}
.c8g .d_9 .k1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fbcd.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 260rpx;
    width: 260rpx;
}
.c8g .d_9 .k1.bl4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/30b9.png.slim.png');
}
.c8g .d_9 .tz {
    color: #151516;
    font-size: 32rpx;
    font-weight: 400;
    line-height: 32rpx;
    margin-bottom: 20rpx;
}
.c8g .d_9 .d__ {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 40rpx;
}
.c8g .aya {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 99;
}
.c8g .aya .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.c8g .aya .btn.c8p {
    background: rgba(7, 193, 96, 0.6);
}
</style>
