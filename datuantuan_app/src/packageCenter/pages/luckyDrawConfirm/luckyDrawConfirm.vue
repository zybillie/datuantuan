<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="drawRecord" v-if="false">
            <v class="vc" v-if="verifyData.list.length">
                <s @loadMore="loadVerifyRecord" :hasMore="verifyData.hasMore" :loading="loading" noMoreText="" :rootMargin="200">
                    <v class="item-wrap" v-for="(item, index) in verifyData.list" :key="index">
                        <kd
                            @changeStatus="changeSelectStatus"
                            :item="item"
                            :selected="!!selectMap[item.recordSn]"
                            :showSelect="PRIZE_STATUS.verify !== item.customPrize.prizeStatus"
                            :showTag="searchValue && PRIZE_STATUS.verify === item.customPrize.prizeStatus"
                        ></kd>
                    </v>
                </s>
            </v>
            <v class="tt" v-else-if="!verifyData.hasMore">
                <bw content="请输入正确的兑换码或中奖序号(如“X782392”或“10”)" hintText="暂无搜索结果" type="search" v-if="searchValue"></bw>
                <v class="c8m" v-else>暂无已核销的商品</v>
            </v>
        </block>
        <r style="display: contents">
            <el usePlace title="奖品核销"></el>
            <v class="c8g">
                <v class="byr" v-if="hasRecord">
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
                    <!-- parse <template is="drawRecord" :data="{verifyData:verifyData,selectMap:selectMap,PRIZE_STATUS:PRIZE_STATUS,searchValue:searchValue}"></template> -->
                    <block name="drawRecord">
                        <v class="vc" v-if="verifyData.list.length">
                            <s @loadMore="loadVerifyRecord" :hasMore="verifyData.hasMore" :loading="loading" noMoreText="" :rootMargin="200">
                                <v class="item-wrap" v-for="(item, index) in verifyData.list" :key="index">
                                    <kd
                                        @changeStatus="changeSelectStatus"
                                        :item="item"
                                        :selected="!!selectMap[item.recordSn]"
                                        :showSelect="PRIZE_STATUS.verify !== item.customPrize.prizeStatus"
                                        :showTag="searchValue && PRIZE_STATUS.verify === item.customPrize.prizeStatus"
                                    ></kd>
                                </v>
                            </s>
                        </v>
                        <v class="tt" v-else-if="!verifyData.hasMore">
                            <bw content="请输入正确的兑换码或中奖序号(如“X782392”或“10”)" hintText="暂无搜索结果" type="search" v-if="searchValue"></bw>
                            <v class="c8m" v-else>暂无已核销的商品</v>
                        </v>
                    </block>
                </v>
                <block v-else-if="hasRecord">
                    <v class="c8j">
                        <v class="t">待核销</v>
                        <v class="vc" v-if="waitData.list.length">
                            <v class="item-wrap" v-for="(item, index) in waitData.list" :key="index">
                                <kd showSelect @changeStatus="changeSelectStatus" :item="item" :selected="!!selectMap[item.recordSn]"></kd>
                            </v>
                        </v>
                        <v class="c8m" v-else>暂无待核销的商品</v>
                        <v @tap.native="loadWaitRecord" class="c8n" v-if="waitData.hasMore">
                            <v class="bvn c8o">查看更多</v>
                            <a src="/static/packageCenter/pages/luckyDrawConfirm/wx/045e.png"></a>
                        </v>
                    </v>
                    <v class="c8j c8l">
                        <v class="t">已核销</v>
                        <!-- parse <template is="drawRecord" :data="{verifyData:verifyData,selectMap:selectMap,PRIZE_STATUS:PRIZE_STATUS,searchValue:searchValue}"></template> -->
                        <block name="drawRecord" v-if="false">
                            <v class="vc" v-if="verifyData.list.length">
                                <s @loadMore="loadVerifyRecord" :hasMore="verifyData.hasMore" :loading="loading" noMoreText="" :rootMargin="200">
                                    <v class="item-wrap" v-for="(item, index) in verifyData.list" :key="index">
                                        <kd
                                            @changeStatus="changeSelectStatus"
                                            :item="item"
                                            :selected="!!selectMap[item.recordSn]"
                                            :showSelect="PRIZE_STATUS.verify !== item.customPrize.prizeStatus"
                                            :showTag="searchValue && PRIZE_STATUS.verify === item.customPrize.prizeStatus"
                                        ></kd>
                                    </v>
                                </s>
                            </v>
                            <v class="tt" v-else-if="!verifyData.hasMore">
                                <bw content="请输入正确的兑换码或中奖序号(如“X782392”或“10”)" hintText="暂无搜索结果" type="search" v-if="searchValue"></bw>
                                <v class="c8m" v-else>暂无已核销的商品</v>
                            </v>
                        </block>
                    </v>
                </block>
                <v class="tt" v-else-if="!loading">
                    <bw hintText="暂无可核销商品"></bw>
                </v>
                <t></t>
                <v class="aya" v-if="hasRecord">
                    <v @tap.native.stop.prevent="handleConfirm" :class="'btn ' + (selectList.length ? '' : 'c8p')">奖品核销（{{ selectList.length || 0 }}）</v>
                    <t></t>
                </v>
            </v>
            <i @cancel="handleCancel" @confirm="handleSubmit" cancelText="取消" confirmText="确认" contentClass="lt" v-if="showConfirm">
                <v class="b0e">
                    <v class="t">确认核销以下奖品？</v>
                    <scroll-view scrollY class="a6q">
                        <v class="ack" v-for="(item, index) in selectList" :key="index">
                            <kd externalClass="b6k" :item="selectMap[item]"></kd>
                        </v>
                    </scroll-view>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
class i extends e.B {
    constructor(e) {
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gameplay/lottery/bis/page_verify_record',
                    $c: true
                },
                e
            ),
            pageSizeKey: 'size',
            pageNumberKey: 'page',
            pageSize: 20,
            key: 'recordSn',
            name: 'DrawRecordsModel'
        });
    }
    formatData(t) {
        var { records: e = [], serverTime: a, hasMore: i } = t.result || {};
        this.hasMore = i;
        return e.map((t) => (0, r.br)(t, a));
    }
}
(0, a.p)({
    pageProperties: r.bp,
    data: {
        waitData: {
            total: 0,
            hasMore: true,
            list: []
        },
        verifyData: {
            total: 0,
            hasMore: true,
            list: []
        },
        loading: true,
        hasRecord: false,
        PRIZE_STATUS: r.bq,
        selectMap: {},
        showConfirm: false
    },
    onLoad() {
        var { lottery_id: t } = this.$query;
        this.lotteryId = t;
        this.loadWaitRecord();
        this.loadVerifyRecord();
    },
    getVerifyModel() {
        this.verifyModel ||
            (this.verifyModel = new i({
                data: {
                    lottery_id: this.lotteryId,
                    verify_status_list: [1]
                }
            }));
        return this.verifyModel;
    },
    getWaitModel() {
        this.waitModel ||
            (this.waitModel = new i({
                data: {
                    lottery_id: this.lotteryId,
                    verify_status_list: [0]
                }
            }));
        return this.waitModel;
    },
    loadWaitRecord() {
        this.getWaitModel()
            .getNextPage()
            .then((t) => {
                var { list: e, pageNumber: a, abort: r, hasMore: i } = t;
                if (!r) {
                    var { waitData: s, hasRecord: o } = this;
                    this.setData({
                        waitData: {
                            hasMore: i,
                            list: 1 === a ? e : s.list.concat(e)
                        },
                        hasRecord: o || e.length > 0
                    });
                }
            })
            .catch(() => {
                this.setData({
                    'waitData.hasMore': false
                });
            });
    },
    loadVerifyRecord() {
        var t = this.getVerifyModel();
        this.setData({
            loading: true
        });
        t.getNextPage()
            .then((t) => {
                var { list: e, pageNumber: a, abort: r, hasMore: i } = t;
                if (!r) {
                    var { verifyData: s, hasRecord: o } = this;
                    this.setData({
                        verifyData: {
                            hasMore: i,
                            list: 1 === a ? e : s.list.concat(e)
                        },
                        loading: false,
                        hasRecord: o || e.length > 0
                    });
                }
            })
            .catch(() => {
                this.setData({
                    loading: false,
                    'verifyData.hasMore': false
                });
            });
    },
    handleSearch(t) {
        var { value: a } = (0, e.g)(t);
        this.setData({
            searchValue: a,
            verifyData: {
                hasMore: true,
                list: []
            }
        });
        var r = this.getVerifyModel();
        r.reset();
        r.updateRequestParams({
            data: {
                search_keyword: a,
                verify_status_list: a ? [1, 0] : [1]
            }
        });
        this.loadVerifyRecord();
    },
    changeSelectStatus(t) {
        var { selectStatus: a, item: r } = (0, e.g)(t);
        var { recordSn: i } = r;
        var { selectMap: s } = this;
        a ? (s[i] = r) : delete s[i];
        var o = Object.keys(s).filter((t) => s[t]);
        this.setData({
            selectMap: s,
            selectList: o
        });
    },
    handleConfirm() {
        var { selectList: t } = this;
        if (t.length) {
            this.setData({
                showConfirm: true
            });
        }
    },
    handleCancel() {
        this.setData({
            showConfirm: false
        });
    },
    handleSubmit: (0, e._)(function () {
        var that = this;
        var { selectList: a } = that;
        return (0, e.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gameplay/lottery/bis/verify_win_record',
                    $c: true,
                    data: {
                        record_sn_list: a
                    }
                })
                .catch(e.e),
            function (a) {
                return (0, e.D)(function () {
                    if (a && a.success) {
                        return (0, e.f)(
                            (0, e.aj)({
                                title: '核销成功'
                            }),
                            function () {
                                that.setData({
                                    showConfirm: false,
                                    selectList: [],
                                    selectMap: {}
                                });
                                that.initData();
                            }
                        );
                    }
                });
            }
        );
    }),
    initData() {
        this.getVerifyModel().reset();
        this.getWaitModel().reset();
        this.loadWaitRecord();
        this.loadVerifyRecord();
    }
});
</script>
<style>
.c8g {
    padding-bottom: 162rpx;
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
.c8g .c8j .c8n image {
    height: 14rpx;
    margin-left: 8rpx;
    width: 22rpx;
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
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.c8g .aya .btn.c8p {
    background: rgba(7, 193, 96, 0.6);
}
.lt {
    background: #fff;
    border-radius: 16rpx;
    padding: 0;
}
.lt .b0e .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    padding-bottom: 48rpx;
    text-align: center;
}
.lt .b0e .a6q {
    max-height: 900rpx;
}
.lt .b0e .a6q .ack {
    padding: 24rpx 32rpx;
    position: relative;
}
.lt .b0e .a6q .ack:not(:last-child)::after {
    background: rgba(0, 0, 0, 0.02);
    bottom: 0;
    content: '';
    height: 2rpx;
    left: 32rpx;
    position: absolute;
    right: 32rpx;
    z-index: 9;
}
.lt .b0e .a6q .ack .b6k {
    max-width: 160rpx;
}
@import '@/packageCenter/pages/luckyDrawConfirm/luckyDrawConfirm.css';
</style>
