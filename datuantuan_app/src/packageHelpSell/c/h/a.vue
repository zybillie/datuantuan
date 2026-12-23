<template>
    <view>
        <v class="elk" v-if="showDetailTab">
            <v class="baf">评价明细</v>
            <v class="w_">
                <v @tap.native="handleTabSelect($event, { tab })" :class="'a1f ' + (activeTab === tab ? 'lz' : '')" :data-tab="tab" v-for="(tab, index) in tabList" :key="index">
                    {{ tabMap[tab].label }}({{ tabMap[tab].count }})
                </v>
            </v>
        </v>
        <s @loadMore="loadMore" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" :rootMargin="300" v-if="listData.length">
            <e useNew :log="tracking.cardEle" v-for="(item, index) in listData" :key="index">
                <nx
                    @updateMessageList="updateMessageList"
                    :externalClass="'ek7 ' + (index === 0 ? 'a82' : '')"
                    :index="index"
                    :isHelpSeller="isHelpSeller"
                    :item="item"
                    :supplyActivityNo="supplyActivityNo"
                    :tracking="tracking"
                ></nx>

                <slot></slot>
            </e>
        </s>
        <v class="tt" v-if="!hasMore && !listData.length">
            <bw hintText="你还未评价过该团长，快去评价吧" v-if="!showDetailTab && showToComment"></bw>
            <bw :hintText="'暂无' + (tabMap[activeTab].hint || tabMap[activeTab].label)" v-else></bw>
        </v>
    </view>
</template>

<script>
import s from '../../../e/b4/h/b';
import bw from '../../../e/b4/f/c';
import __wtu_imp_e from '../../../e/b1/b';
import nx from '../g/a';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
require('../../../n/bh/a');
var o = require('..');
class i extends a.B {
    constructor(t) {
        super({
            requestConfig: e(
                {
                    url: t.url,
                    convertRequestToSnake: true,
                    convertToCamel: true
                },
                t
            ),
            pageNumberKey: 'cursorId',
            key: 'contentNo',
            name: 'CommentListModel'
        });
    }
    formatData(t) {
        var e = t.result || {};
        var { activityScoreResponseList: a = [], totalCount: i, praiseCount: r, mediumCount: s, poorCount: l } = e;
        Object.assign(this, {
            hasMore: !!a.length,
            statistics: {
                totalCount: i,
                praiseCount: r,
                mediumCount: s,
                poorCount: l
            },
            activity: (0, o.e)(e.activity)
        });
        return a.map(o.g);
    }
    formatNextPage(t) {
        this.pageNumber = (0, a.k)(t, 'result.cursorId') || this.pageNumber;
    }
}
var r = {
    all: -1,
    good: 1,
    middle: 4,
    poor: 5
};
(0, a.p)({
    p: {
        supplyActivityNo: [0, ''],
        isHelpSeller: [2, false],
        supplierUserNo: [0, ''],
        showToComment: [2, false]
    },
    d: {
        activeTab: r.all,
        tabList: [r.all, r.good, r.middle, r.poor],
        tabMap: t(
            t(
                t(
                    t({}, r.all, {
                        label: '全部',
                        prop: 'totalCount',
                        count: 0,
                        hint: '评价'
                    }),
                    r.good,
                    {
                        label: '好评',
                        prop: 'praiseCount',
                        count: 0
                    }
                ),
                r.middle,
                {
                    label: '中评',
                    prop: 'mediumCount',
                    count: 0
                }
            ),
            r.poor,
            {
                label: '差评',
                prop: 'poorCount',
                count: 0
            }
        ),
        hasMore: true,
        loading: false,
        listData: [],
        showDetailTab: false,
        tracking: {}
    },
    lifetimes: {
        attached() {
            var e = this.$currentPage;
            if (e) {
                var a = e.pageProperties.page_sn;
                this.s({
                    tracking:
                        t(
                            t(
                                t(
                                    t(
                                        {},
                                        o.E.page_sn,
                                        t(
                                            t(
                                                t(
                                                    t(
                                                        {
                                                            cardEle: 6712048
                                                        },
                                                        r.all,
                                                        6712053
                                                    ),
                                                    r.good,
                                                    6712054
                                                ),
                                                r.notGood,
                                                6712055
                                            ),
                                            'toActBtn',
                                            6712048
                                        )
                                    ),
                                    o.H.page_sn,
                                    {
                                        replyIcon: 7175127,
                                        chatIcon: 7175126,
                                        cardEle: 7175114,
                                        toActBtn: 7175113
                                    }
                                ),
                                o.I.page_sn,
                                {
                                    toActBtn: 7175111,
                                    cardEle: 7175110,
                                    replyIcon: 7175104,
                                    chatIcon: 7175103
                                }
                            ),
                            o.C.page_sn,
                            {
                                toActBtn: 7175082,
                                replyEle: 7175086
                            }
                        )[a] || {}
                });
            }
        }
    },
    m: {
        handleTabSelect(t) {
            var { tab: e } = (0, a.g)(t);
            var { tracking: o, activeTab: i } = this;
            if (e !== i) {
                if (o[e]) {
                    this.$click({
                        page_el_sn: o[e]
                    });
                }
                this.s({
                    activeTab: e
                });
                this.reloadCommentList();
            }
        },
        reloadCommentList: (0, a._)(function () {
            return (0, a.a8)(
                this.loadMore({
                    isFirstPage: true
                })
            );
        }),
        ahb() {
            return this.$getCurrentProxyUserNo() || (0, a.ae)() || '';
        },
        getListModel() {
            var { supplyActivityNo: t, isHelpSeller: e } = this;
            return (
                this.commentListModel ||
                (this.commentListModel = new i({
                    url: e ? o.l.url : t ? '/api/supplier/query_supplier_activity_score' : '/api/supplier/query_supplier_score'
                }))
            );
        },
        loadMore: (0, a._)(function (t) {
            var { isFirstPage: e = false } = void 0 === t ? {} : t;
            var that = this;
            var { supplyActivityNo: i, activeTab: r, hasMore: s, loading: l, supplierUserNo: n } = that;
            if (!l) {
                that.s({
                    loading: true,
                    hasMore: s || e
                });
                var p = that.getListModel();
                var c = {
                    data: {
                        supplyActivityUid: that.ahb(),
                        parseLevel: r,
                        supplyActivityNo: i || void 0,
                        supplierUserNo: n || ''
                    }
                };
                if (e) {
                    p.reset();
                    c.data.cursorId = void 0;
                }
                return (0, a.f)(
                    p.getNextPage(c).catch(() => {
                        that.s({
                            hasMore: false,
                            loading: false
                        });
                    }),
                    function (t) {
                        if (t && !t.abort) {
                            var i = p.statistics || {};
                            var { list: r, hasMore: s } = t;
                            var { tabList: l, tabMap: n, showDetailTab: c } = that;
                            var { listData: u } = that;
                            if (e) {
                                u = [];
                            }
                            if (r.length > 0) {
                                l.forEach((t) => {
                                    n[t].count = a.N.sales(i[n[t].prop] || 0);
                                });
                                if (e && p.activity) {
                                    that.t('activityLoad', p.activity);
                                }
                            }
                            that.s({
                                tabMap: n,
                                listData: u.concat(r),
                                hasMore: !!s,
                                loading: false,
                                showDetailTab: c || r.length > 0
                            });
                        }
                    }
                );
            }
        }),
        updateMessageList(e) {
            var { replyMessageList: o, index: i } = (0, a.g)(e);
            this.s(t({}, 'listData[' + i + '].replyMessageList', o));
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
.elk {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.baf {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.w_ {
    display: flex;
    margin-top: 24rpx;
}
.w_ .a1f {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 26rpx;
    height: 58rpx;
    line-height: 58rpx;
    margin-left: 16rpx;
    padding: 0 16rpx;
}
.w_ .a1f:first-child {
    margin-left: 0;
}
.w_ .a1f.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.ek7 {
    margin-top: 24rpx;
}
.ek7.a82 {
    margin-top: 0;
}
</style>
