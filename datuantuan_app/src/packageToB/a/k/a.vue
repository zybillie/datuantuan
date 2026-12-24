<template>
    <view>
        <p slow @close="close" :show="show" :title="title ? title : isOnlyMention ? '选择' + siteLabel : '选择物流方式'">
            <v class="ge7" slot="body">
                <v class="ge8" v-if="isSecondStep">
                    <v @tap.native="ahI" class="bz3 arl">全部物流方式</v>
                    <v class="second-select arl lz">
                        到店自提
                        <v class="b8a"></v>
                    </v>
                </v>
                <v class="tab-container">
                    <v class="ge9" v-if="!isSecondStep && !isOnlyMention">
                        <v @tap.native="selectExpress($event, { express: item })" class="y_" :data-express="item" v-for="(item, index) in showExpressList" :key="index">
                            <v class="amm">
                                {{ item.expressName }}
                                <text v-if="item.orderCnt > 0">({{ item.orderCnt }})</text>
                            </v>

                            <v v-if="selectExpress.expressType === item.expressType">
                                <v class="gu"></v>
                            </v>
                        </v>
                    </v>
                    <v class="ge_" v-else>
                        <eg @onSearch="handleSearch" exClsSearchClass="ge-" :placeholder="'搜索' + siteLabel + '名称'" placeholderStyle="color: #9C9C9C"></eg>
                        <scroll-view scrollY class="scroll-container">
                            <s @loadMore="loadMoreSite" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="#fff" :noMoreText="'仅展示已有订单的' + siteLabel" :rootMargin="100">
                                <v @tap.native="changeSite($event, { index })" class="ads" :data-index="index" v-for="(item, index) in mentionAddressList" :key="index">
                                    <v class="j2">
                                        <text class="aki">{{ item.siteName }}</text>
                                        <text class="y5" v-if="item.orderCnt > 0 && !helpSellUserNo">
                                            ({{ showSiteCancelNumber ? item.orderCnt - item.orderCancelNumber : item.orderCnt }})
                                        </text>
                                    </v>

                                    <v v-if="selectExpress.siteNo === item.siteNo">
                                        <v class="gu"></v>
                                    </v>
                                </v>
                            </s>
                        </scroll-view>
                    </v>
                </v>
                <v class="a_4"></v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import __wtu_imp_s from '../../../e/b4/h/b';
import eg from '../../../e/b4/k/b';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
var t = require('../../c');
(0, e.p)({
    p: {
        activityNo: [
            0,
            '',
            function () {
                if (this.fetched) {
                    this.initData();
                } else {
                    this.fetched = true;
                }
            }
        ],
        helpSellActivityNo: [
            0,
            '',
            function () {
                this.initData();
            }
        ],
        helpSellUserNo: [
            0,
            '',
            function () {
                this.initData();
            }
        ],
        show: [2, false],
        showSiteCancelNumber: [2, false],
        selectExpress: [
            3,
            {
                expressType: '',
                expressName: '全部物流方式'
            }
        ],
        expressList: [4, []],
        isCommunity: Boolean,
        title: String
    },
    d: {
        show: false,
        hasMore: false,
        searchKey: '',
        isLoading: false,
        isOnlyMention: false,
        noMentionExpress: false,
        isSecondStep: false,
        showExpressList: [],
        mentionAddressList: [],
        siteLabel: '自提点'
    },
    lifetimes: {
        attached() {
            this.currentUserNo = this.$getCurrentProxyUserNo() || (0, e.ae)();
        },
        ready() {
            var { isCommunity: e } = this;
            this.s({
                siteLabel: e ? '小区' : '自提点'
            });
            this.ahG();
        }
    },
    m: {
        move() {},
        close() {
            this.t('close');
        },
        ahG() {
            var { expressList: t } = this;
            var s = t.find((t) => t.expressType === e.bE.mention);
            this.s({
                showExpressList: [
                    {
                        expressName: '全部物流方式',
                        expressType: ''
                    }
                ].concat(t),
                isOnlyMention: s && 1 === t.length,
                noMentionExpress: !!s
            });
            if (s) {
                this.initSiteData();
            }
        },
        refresh() {
            this.s({
                isSecondStep: false
            });
        },
        getListHelper() {
            this.listHelper ||
                (this.listHelper = new e.ap({
                    uniqueKey: 'siteNo'
                }));
            return this.listHelper;
        },
        initData: (0, e.bV)(function () {
            this.s({
                isSecondStep: false
            });
            this.initExpressData();
            this.initSiteData();
        }),
        initExpressData: (0, e._)(function () {
            var that = this;
            var { activityNo: i, helpSellActivityNo: a, helpSellUserNo: n, showExpressList: r } = that;
            var o = n === that.currentUserNo;
            var h = {
                activity_no: a || i,
                share_help_sell_no: o ? '0' : n,
                filter_help_sell: i === a || o ? 1 : 0
            };
            return (0, e.G)(
                (0, e.o)(function () {
                    return (0, e.f)(
                        (0, t.c)({
                            data: h
                        }),
                        function (e) {
                            var { expressStatsList: t = [] } = e || {};
                            var i = r.map((e) => {
                                var s = t.find((t) => t.expressType === e.expressType);
                                e.orderCnt = s ? s.orderCnt : 0;
                                return e;
                            });
                            that.s({
                                showExpressList: i
                            });
                        }
                    );
                }, e.q)
            );
        }),
        initSiteData: (0, e._)(function () {
            var that = this;
            var s = [
                {
                    siteName: '全部' + that.siteLabel,
                    siteNo: ''
                }
            ];
            var i = that.getListHelper();
            i.reset();
            that.pageNumber = 1;
            return (0, e.n)(
                (0, e.o)(function () {
                    return (0, e.f)(that.ahH(), function (e) {
                        that.pageNumber++;
                        var a = i.formatListData(e);
                        s = s.concat(a);
                    });
                }, e.q),
                function () {
                    that.s({
                        mentionAddressList: s,
                        hasMore: s.length > 1
                    });
                }
            );
        }),
        loadMoreSite: (0, e._)(function () {
            var that = this;
            var { isLoading: s, hasMore: i } = that;
            if (!s && i) {
                that.s({
                    isLoading: true
                });
                var a = that.getListHelper();
                var { mentionAddressList: n = [] } = that;
                return (0, e.G)(
                    (0, e.o)(
                        function () {
                            return (0, e.f)(that.ahH(), function (e) {
                                if (e && e.length > 0) {
                                    that.pageNumber++;
                                    var s = a.formatListData(e);
                                    that.s({
                                        mentionAddressList: n.concat(s),
                                        hasMore: true
                                    });
                                } else {
                                    that.s({
                                        hasMore: false
                                    });
                                }
                                that.s({
                                    isLoading: false
                                });
                            });
                        },
                        function () {
                            that.s({
                                isLoading: false,
                                hasMore: false
                            });
                        }
                    )
                );
            }
        }),
        ahH: (0, e._)(function () {
            var { activityNo: s, searchKey: i, helpSellActivityNo: a, showSiteCancelNumber: n } = this;
            var r = {
                page: this.pageNumber,
                size: 10,
                activity_no: a || s,
                site_name: i,
                filter_help_sell: !!a
            };
            if (n) {
                r.aggregate_cancel = true;
            }
            return (0, e.f)(
                (0, t.g)({
                    data: r
                }),
                function (e) {
                    return (0, t.f)((e || {}).siteStatsList || []);
                }
            );
        }),
        changeSite(t) {
            var { index: s } = (0, e.g)(t);
            var { mentionAddressList: i } = this;
            var a = i[s];
            if (a) {
                var n = {
                    displayName: a.siteName,
                    expressType: e.bE.mention,
                    siteNo: a.siteNo
                };
                this.t('change', n);
                this.close();
            }
        },
        handleSearch: (0, e.bV)(function (t) {
            var { value: s } = (0, e.g)(t);
            if (s !== this.searchKey) {
                this.s(
                    {
                        searchKey: s
                    },
                    () => {
                        this.initSiteData();
                    }
                );
            }
        }, 1000),
        selectExpress(t) {
            var { express: s } = (0, e.g)(t);
            if (s.expressType !== e.bE.mention) {
                var i = {
                    displayName: s.expressName,
                    expressType: s.expressType,
                    siteNo: ''
                };
                this.t('change', i);
                this.close();
            } else {
                this.selectMention();
            }
        },
        selectMention() {
            this.s({
                isSecondStep: true
            });
        },
        ahI() {
            this.s({
                isSecondStep: false
            });
        }
    }
});
</script>
<style>
.ge7 {
    background: #fff;
    overflow: hidden;
    width: 100%;
}
.ge7 .ge8 {
    border-bottom: 2rpx solid #f5f5f5;
    display: flex;
    font-size: 28rpx;
    height: 112rpx;
    line-height: 1;
    padding-left: 32rpx;
}
.ge7 .ge8 .arl {
    color: #9c9c9c;
    height: 100%;
    margin-right: 32rpx;
    padding-top: 50rpx;
    position: relative;
}
.ge7 .ge8 .lz {
    color: var(--theme-color-green, #07c160);
}
.ge7 .ge8 .b8a {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 2rpx;
    bottom: 0;
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.ge7 .ge9 {
    height: 544rpx;
}
.ge7 .scroll-container {
    height: 600rpx;
}
.ge7 .ge_ {
    height: 728rpx;
}
.ge7 .ads {
    background: #fff;
    border-bottom: 2rpx solid #f4f4f4;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.ge7 .ads,
.ge7 .ads .j2 {
    align-items: center;
    display: flex;
}
.ge7 .ads .j2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 400;
    line-height: 1;
}
.ge7 .ads .j2 .aki {
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.ge7 .ads .j2 .y5 {
    flex-shrink: 0;
}
.ge7 .ads .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 32rpx;
    width: 32rpx;
}
.ge7 .a_4 {
    height: 68rpx;
    height: calc(env(safe-area-inset-bottom) + 20rpx);
}
.y_ {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.y_:last-child {
    border-bottom: none;
}
.y_ {
    line-height: 1;
}
.y_ .j2 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 30rpx;
}
.y_ .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 32rpx;
}
.ge- {
    padding: 24rpx 32rpx !important;
}
</style>
