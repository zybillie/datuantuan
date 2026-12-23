<template>
    <view>
        <r style="display: contents">
            <el usePlace title="短信明细"></el>
            <v class="sticky-area" :style="'top: ' + kttHeader.navBarHeight + 'px'">
                <v class="gxc">短信退还记录展示存在一定延迟，具体账单实际展示为准</v>
                <v class="gxd">
                    <picker @change="Yv" :end="pickerEnd" fields="month" mode="date" :start="pickerStart" :value="filterDatePickerVal">
                        <v class="ad3">
                            {{ filterDateStr }}
                            <v class="hy"></v>
                        </v>
                    </picker>
                    <v class="gxe">
                        账户短信剩余
                        <text class="ghe">{{ smsBalanceCnt }}条</text>
                    </v>
                </v>
            </v>
            <s
                @loadMore="VS"
                exClsNoMoreClass="bux"
                :hasMore="hasMore"
                :loadMoreError="loadMoreError"
                :loading="loading"
                noMoreBgColor="transparent"
                noMoreText="没有更多数据啦~ 可筛选月份查看对应时间明细"
                :rootMargin="200"
                v-if="logList.length"
            >
                <v class="f1j">
                    <v @tap.native="Yw($event, { item })" class="grl" :data-item="item" v-for="(item, index) in logList" :key="index">
                        <v class="gxf" :style="'background-image: url(' + item.iconSrc + ')'"></v>

                        <v class="gxg">
                            <v class="dl">{{ item.listDesc }}</v>
                            <v class="d1">{{ item.listTimeStr }}</v>
                        </v>

                        <v class="gxh a04" v-if="item.cntIncrease">
                            +
                            <text class="c7t">{{ item.cnt }}</text>
                            条
                        </v>

                        <v class="gxh" v-else>
                            -
                            <text class="c7t">{{ item.cnt }}</text>
                            条
                        </v>
                    </v>
                </v>
            </s>
            <v class="tt" v-else-if="firstLoaded">
                <bw hintText="暂无数据"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var r = require('../../c');
var t = (e) => {
    var r = e.match(/[0-9]+/g);
    return r && 2 === r.length ? (0, a.dA)(Number(r[0]), Number(r[1]) - 1) : Date.now();
};
var i = (e) => {
    var a = e.match(/[0-9]+/g);
    return a && a.length >= 2 ? a[0] + '年' + a[1] + '月' : '';
};
(0, a.f_)({
    pageProperties: r.ed,
    behaviors: [a.Z],
    data: {
        firstLoaded: false,
        filterDateStr: '',
        filterDatePickerVal: '',
        pickerStart: '2021-06-01',
        pickerEnd: '',
        loading: false,
        hasMore: false,
        loadMoreError: false,
        logList: [],
        smsBalanceCnt: 0,
        SMS_OPERATE_TYPE: r.ee
    },
    initProperties: {
        pageNum: 1,
        querySign: null
    },
    methods: {
        onSign: (0, a._)(function () {
            var that = this;
            var r = (0, a.am)();
            that.s({
                filterDateStr: a.N.formatTime(r, 'YYYY年MM月'),
                filterDatePickerVal: a.N.formatTime(r, 'YYYY-MM-dd'),
                pickerEnd: a.N.formatTime(r, 'YYYY-MM-dd')
            });
            that.$showLoading();
            return (0, a.f)(that.Yu(), function () {
                that.$hideLoading();
            });
        }),
        Yu: (0, a._)(function () {
            var that = this;
            that.pageNum = 1;
            that.querySign = null;
            return (0, a.a8)(that.VS());
        }),
        VS: (0, a._)(function () {
            var that = this;
            var { filterDateStr: n } = that;
            var o = 1 === that.pageNum;
            that.s({
                loading: true
            });
            return (0, a.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, r.eg),
                            {},
                            {
                                data: {
                                    queryMonth: t(n),
                                    page: that.pageNum++,
                                    pageSize: 20,
                                    querySign: that.querySign
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (e) {
                    var { smsBalanceCnt: a = 0, transactionList: t = [], hasMore: n = false, querySign: s = null } = (null == e ? void 0 : e.result) || {};
                    var l = {
                        firstLoaded: true,
                        loading: false,
                        hasMore: n && t.length > 0,
                        logList: (o ? [] : that.logList).concat(t.map(r.ef)),
                        loadMoreError: !e
                    };
                    if (o) {
                        Object.assign(l, {
                            smsBalanceCnt: a
                        });
                        that.querySign = s;
                    }
                    that.s(l);
                }
            );
        }),
        Yv(e) {
            var { value: r } = (0, a.g)(e);
            this.s({
                filterDateStr: i(r),
                filterDatePickerVal: r
            });
            a.w.pageScrollTo({
                scrollTop: 0
            });
            this.Yu();
        },
        Yw(e) {
            var { item: r } = (0, a.g)(e);
            if ((null == r ? void 0 : r.transactionId) && (null == r ? void 0 : r.transactionType)) {
                (0, a.O)({
                    url: a.L.smsRechargeLogDetail,
                    params: {
                        transaction_id: r.transactionId,
                        transaction_type: r.transactionType
                    }
                });
            }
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
.sticky-area,
page {
    background-color: #f5f5f5;
}
.sticky-area {
    position: -webkit-sticky;
    position: sticky;
    z-index: 20;
}
.sticky-area .gxc {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding: 0 24rpx;
}
.sticky-area .gxd {
    align-items: center;
    display: flex;
    height: 94rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.sticky-area .gxd .ad3 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 94rpx;
}
.sticky-area .gxd .ad3 .hy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 12rpx;
    transform: rotateZ(90deg);
    transform-origin: center center;
    width: 24rpx;
}
.sticky-area .gxd .gxe {
    color: #9c9c9c;
    font-size: 26rpx;
}
.sticky-area .gxd .gxe .ghe {
    color: #58595b;
    margin-left: 8rpx;
}
.bux {
    color: #9c9c9c !important;
    font-size: 24rpx !important;
    line-height: 1 !important;
    padding-top: 24rpx !important;
}
.f1j {
    background-color: #fff;
}
.f1j .grl {
    display: flex;
    padding: 32rpx;
}
.f1j .grl:not(:last-child) {
    position: relative;
}
.f1j .grl:not(:last-child):after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 120rpx;
    position: absolute;
    right: 0;
}
.f1j .grl .gxf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d04d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 64rpx;
    width: 64rpx;
}
.f1j .grl .gxg {
    flex-grow: 1;
    margin-left: 24rpx;
    overflow: hidden;
}
.f1j .grl .gxg .dl {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.f1j .grl .gxg .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.f1j .grl .gxh {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-left: 24rpx;
}
.f1j .grl .gxh .c7t {
    font-family: ktt-number;
    font-weight: 400;
}
.f1j .grl .gxh.a04 {
    color: #ff6722;
}
</style>
