<template>
    <view>
        <p slow @close="close" :show="show" title="请选择团购">
            <v class="tp" slot="body" v-if="hasShowed">
                <v class="a9m" v-if="showSelectedTab">
                    <v
                        @tap.native="handleTapTab($event, { item })"
                        :class="'a9n ' + (item.id === selectedTab ? 'lz' : '')"
                        :data-item="item"
                        v-for="(item, index) in FILTER_TAB_LIST"
                        :key="index"
                    >
                        {{ item.text }}
                    </v>
                </v>
                <scroll-view scrollWithAnimation scrollY class="scroll-container" :scrollTop="scrollTop">
                    <s @loadMore="loadMore" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="#fff" noMoreText="没有更多了" :rootMargin="100">
                        <v class="tq">
                            <v @tap.native="uc($event, { item })" class="tr" :data-item="item" v-for="(item, index) in activityList" :key="index">
                                <v class="j2">
                                    <v class="l_">{{ item.displayType === DISPLAY_TYPE.mall ? '(店铺)' : '' }}{{ item.activityTitle }}</v>
                                    <v class="d1" v-if="item.createAt">
                                        {{ item.createAt }}发布
                                        <v class="a9o" v-if="toRefundMap[item.activityNo] > 0">待处理</v>
                                    </v>
                                </v>

                                <v v-if="item.id === selectActivity.id">
                                    <v class="gu"></v>
                                </v>
                            </v>
                        </v>
                    </s>
                    <t></t>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import __wtu_imp_s from '../../e/b4/h/b';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var i = require('../../c');
var a = function (a) {
    if (void 0 === a) {
        a = {};
    }
    return t(
        t({}, a),
        {},
        {
            id: a.activityNo,
            tagName: a.activityTitle,
            createAt: i.N.formatTime(a.activityCreatedAt / 1000, 'YYYY/MM/dd hh:mm'),
            fetchParams: {
                activityNo: a.activityNo
            }
        }
    );
};
(0, i.p)({
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.t9();
                    this.hasShowed ||
                        this.s({
                            hasShowed: true
                        });
                }
            }
        ],
        selectActivity: [3, {}],
        trackingData: [3, {}],
        showLocalLifeServerOption: [2, false],
        onlyQueryAcgAct: [2, false],
        showSelectedTab: [2, true]
    },
    d: {
        DISPLAY_TYPE: i.bG,
        defaultActivity: {
            activityNo: '',
            activityTitle: '全部团购'
        },
        FILTER_TAB_LIST: i.fg,
        FILTER_TAB_MAP: i.fh,
        activityList: [],
        hasMore: false,
        isLoading: false,
        toRefundMap: {},
        selectedTab: i.fh.ALL,
        hasShowed: false,
        scrollTop: 0
    },
    pageNumber: 1,
    componentId: i.al.activitySelectPanel,
    attached() {
        this.initData();
    },
    m: {
        close() {
            this.t('close');
        },
        _t8() {
            this.s({
                activityList: [],
                hasMore: false,
                isLoading: false,
                toRefundMap: {},
                selectedTab: i.fh.ALL
            });
            this.initData();
        },
        t9() {
            var { trackingData: t } = this;
            if (t && t.panelShowEle) {
                this.$impr({
                    page_el_sn: t.panelShowEle
                });
            }
        },
        t_(t) {
            var { trackingData: a } = this;
            if (a) {
                var e = a.allTabBtn;
                if (t === i.fh.OWN) {
                    e = a.myPublishTabBtn;
                } else {
                    if (t === i.fh.HELP_SELL) {
                        e = a.myHelpSellTabBtn;
                    }
                }
                if (e) {
                    this.$click({
                        page_el_sn: e
                    });
                }
            }
        },
        handleTapTab(t) {
            var a = (0, i.g)(t, 'item');
            this.s({
                selectedTab: a.id,
                scrollTop: 0
            });
            this.t_(a.id);
            this.initData({
                loading: true
            });
        },
        getListParams() {
            var { FILTER_TAB_LIST: i, selectedTab: a, onlyQueryAcgAct: e } = this;
            var s = i.find((t) => t.id === a) || {
                fetchParams: {}
            };
            var r = t(
                {
                    pageNumber: this.pageNumber,
                    pageSize: 10
                },
                s.fetchParams
            );
            if (e) {
                r.onlyQueryAcgAct = true;
            }
            return r;
        },
        initData(t) {
            var { loading: e = false } = void 0 === t ? {} : t;
            this.pageNumber = 1;
            this.s({
                isLoading: true
            });
            if (e) {
                this.$showLoading();
            }
            (0, i.cB)({
                data: this.getListParams(),
                noErrorToast: true
            })
                .then((t) => {
                    if (e) {
                        this.$hideLoading();
                    }
                    var i = t && t.result;
                    var s = (null == i ? void 0 : i.map(a)) || [];
                    var r = [this.ua(), this.ub()].filter((t) => !!t).concat(s);
                    i && i.length > 0
                        ? (this.pageNumber++,
                          this.qK(s || []),
                          this.s({
                              isLoading: false,
                              hasMore: true,
                              activityList: r
                          }))
                        : this.s({
                              isLoading: false,
                              hasMore: false,
                              activityList: r
                          });
                })
                .catch((t) => {
                    if (e) {
                        this.$hideLoading();
                    }
                    this.$showToast({
                        title: t.erroMsg
                    });
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        ua() {
            var { selectedTab: t } = this;
            return i.fi[t];
        },
        ub() {
            var { showLocalLifeServerOption: t, selectedTab: a } = this;
            return t && a === i.fh.ALL ? i.cJ : null;
        },
        loadMore() {
            var { isLoading: t } = this;
            t ||
                (this.s({
                    isLoading: true
                }),
                (0, i.cB)({
                    data: this.getListParams()
                })
                    .then((t) => {
                        var i = t && t.result;
                        var { activityList: e = [] } = this;
                        if (i && i.length > 0) {
                            this.pageNumber++;
                            var s = i.map(a) || [];
                            this.qK(s);
                            this.s({
                                isLoading: false,
                                activityList: e.concat(s),
                                hasMore: true
                            });
                        } else {
                            this.s({
                                isLoading: false,
                                hasMore: false
                            });
                        }
                    })
                    .catch(() => {
                        this.s({
                            isLoading: false,
                            hasMore: false
                        });
                    }));
        },
        qK: (0, i._)(function (a) {
            var that = this;
            var s = a.map((t) => t.activityNo).filter((t) => !!t);
            if (0 !== s.length) {
                return (0, i.f)(
                    (function (a) {
                        if (void 0 === a) {
                            a = {};
                        }
                        return (0, i.b)(
                            t(
                                {
                                    url: '/api/ktt_order/business/statistics/batch_activity_after_sales',
                                    $c: true
                                },
                                a
                            )
                        );
                    })({
                        data: {
                            activity_no_list: s
                        },
                        noErrorToast: true
                    }).catch(i.e),
                    function (t) {
                        var { toRefundMap: a } = that;
                        var r = (0, i.k)(t, 'result.items') || [];
                        s.forEach((t) => {
                            var i = r.find((i) => i.activityNo === t);
                            a[t] = i ? i.refundOrderNumber : 0;
                        });
                        that.s({
                            toRefundMap: a
                        });
                    }
                );
            }
        }),
        uc(t) {
            var { item: a } = (0, i.g)(t);
            this.t('changeActivity', {
                activity: a
            });
            this.close();
        }
    }
});
</script>
<style>
.tp {
    background: #fff;
    overflow: hidden;
    width: 100%;
}
.tp .a9m {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 18rpx 32rpx;
}
.tp .a9m .a9n {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    width: 218rpx;
}
.tp .a9m .a9n.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.tp .scroll-container {
    height: calc(80vh - 108rpx - 96rpx);
}
.tp .scroll-container .tq {
    padding-left: 32rpx;
}
.tp .tr {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: auto;
    justify-content: space-between;
    min-height: 110rpx;
    padding: 26rpx 32rpx 26rpx 0;
}
.tp .tr .j2 .l_ {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    max-height: 42rpx;
    max-width: 622rpx;
    overflow: hidden;
}
.tp .tr .j2 .d1 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 36rpx;
    margin-top: 4rpx;
}
.tp .tr .j2 .d1 .a9o {
    background-color: rgba(255, 103, 34, 0.12);
    border-radius: 4rpx;
    color: #ff6722;
    font-size: 24rpx;
    line-height: 36rpx;
    margin-left: 18rpx;
    padding: 0 8rpx;
}
.tp .tr .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 32rpx;
}
</style>
