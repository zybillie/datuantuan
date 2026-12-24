<template>
    <view>
        <v class="eik" id="feeds-wrap" v-if="hasRecFeeds">
            <v class="eil" v-if="listData.length">
                <v class="eim"></v>
                <v class="ein">
                    <v class="t">
                        <v class="_w"></v>
                        <v class="alu">
                            <g externalClass="h" :src="captainData.avatar"></g>
                            <v class="xz">
                                <e useNew :log="feedsBlockElsn">团长推荐更多好货</e>
                            </v>
                        </v>
                        <v class="_w"></v>
                    </v>
                    <v class="b6j">
                        <block v-for="(list, pageIdx) in listData" :key="pageIdx">
                            <h0
                                @onClick="goToActivity($event, { idx: index, pageIdx })"
                                @onShare="handleShare($event, { idx: index, pageIdx })"
                                :data-idx="index"
                                :data-page-idx="pageIdx"
                                :item="item"
                                recChainSrc="90"
                                recUniversalSrc="90"
                                :showAuthor="false"
                                :trackingInfo="trackingInfo"
                                v-for="(item, index) in list"
                                :key="index"
                            ></h0>
                        </block>
                    </v>
                    <v @tap.native="aez" class="hb_" v-if="showLoadMoreBtn">
                        <v class="c4n">
                            <v class="load-more-text">查看更多</v>
                            <g externalClass="hb-" src="https://promotion.pddpic.com/promo/ktt/wx/51a9.png.slim.png"></g>
                        </v>
                    </v>
                </v>
                <v class="eiu" v-if="!showLoadMoreBtn">
                    <v class="eiv"></v>
                </v>
                <eu @close="hideShare" :shareInfo="shareInfo" :show="showShare" type="recFeeds"></eu>
            </v>
        </v>
    </view>
</template>

<script>
import h0 from '../../../d/j/c';
import eu from '../../../e/dv/d';
import __wtu_imp_e from '../../../e/b1/b';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
require('../../../n/bh/a');
var { screenHeight: i } = (0, e.b4)();
var s = {
    directHelpSell: 8072610,
    editHelpSell: 8072609,
    feedsItemEle: 8072607
};
var a = {
    directHelpSell: 8072547,
    editHelpSell: 8072548,
    feedsItemEle: 8072549
};
(0, e.p)({
    p: {
        isB: [2, false],
        captainData: [3, {}],
        collectionActivityNo: [
            0,
            '',
            function (t) {
                if (t) {
                    var { isB: e } = this;
                    this.s({
                        trackingInfo: e ? s : a,
                        feedsBlockElsn: e ? 8072605 : 8072487
                    });
                    this.reLoadFeeds();
                }
            }
        ],
        activityIsSoldOut: [2, false]
    },
    pageNum: 1,
    listId: '',
    pageSize: 20,
    requestId: '',
    observer: null,
    restOfFirstPageData: [],
    pendingData: null,
    d: {
        ActivityStatus: e.M,
        feedsNum: 0,
        hasMore: true,
        listData: [],
        isLoading: false,
        loadMoreError: false,
        showLoadMoreBtn: false,
        trackingInfo: {},
        hasRecFeeds: true,
        visible: false
    },
    lifetimes: {
        created() {
            this.pageNum = 1;
            this.listId = '';
            this.pageSize = 20;
            this.requestId = '';
            this.observer = null;
            this.restOfFirstPageData = [];
        },
        ready() {
            this.resetObserver();
        },
        detached() {
            var t;
            null === (t = this.observer) || void 0 === t || t.disconnect();
            this.observer = null;
        }
    },
    m: {
        goToActivity(t) {
            var { pageIdx: i, idx: s } = (0, e.g)(t);
            var a = this.listData[i][s];
            var { activityNo: r } = a;
            (0, e.O)({
                url: e.L.activity,
                params: {
                    collection_activity_no: r,
                    _x_rec_universal_src: '90'
                }
            });
        },
        reLoadFeeds() {
            this.s({
                hasMore: true,
                isLoading: false
            });
            this.pageNum = 1;
            this.listId = '';
            this.requestId = '';
            this.w1();
        },
        w1() {
            var { hasMore: t, isLoading: i, collectionActivityNo: s, activityIsSoldOut: a } = this;
            if (t && !i && s) {
                this.s({
                    isLoading: true
                });
                var r = 1 === this.pageNum;
                this.$baseRequest({
                    url: '/api/ktt_gateway/activity/feeds/rec_in_group',
                    $e: true,
                    $c: true,
                    $s: true,
                    data: {
                        activity_no: s,
                        list_id: this.listId,
                        page_size: this.pageSize,
                        previous_request_id: this.requestId,
                        sold_out: a,
                        city_id: '',
                        show_label_scene: 10106
                    }
                })
                    .then((t) => {
                        var { hasMore: i, listId: s, requestId: a, list: l = [] } = (null == t ? void 0 : t.result) || {};
                        var o = (l || []).map((t) => (0, e.fX)(t));
                        this.listId = s;
                        this.requestId = a;
                        var h = {
                            hasMore: i,
                            isLoading: false
                        };
                        if (o.length) {
                            var d = o;
                            if (r) {
                                var n = o.filter((t) => t.showInGroupByCaptain).length;
                                if (n) {
                                    var c = n;
                                    d = o.slice(0, c);
                                    this.restOfFirstPageData = o.slice(c);
                                    h.showLoadMoreBtn = o.length > c;
                                    h.hasMore = false;
                                }
                            }
                            if (d.length) {
                                h['listData[' + (this.pageNum - 1) + ']'] = d;
                                this.pageNum++;
                            }
                            this.t('handleShowRecFeeds');
                        } else {
                            if (r) {
                                h.hasRecFeeds = false;
                            }
                        }
                        this.visible ? this.s(h) : (this.pendingData = h);
                    })
                    .catch(() => {
                        this.s({
                            isLoading: false,
                            loadMoreError: true
                        });
                    });
            }
        },
        handleShare(t) {
            var { pageIdx: i, idx: s } = (0, e.g)(t);
            var a = this.listData[i][s];
            var r = (0, e.k)(a, 'displayImageList[0].picUrl');
            this.s({
                showShare: true,
                shareInfo: {
                    shareScene: 9,
                    activityNo: a.activityNo,
                    title: a.title || e.g1.title,
                    path: e.L.activity,
                    imageUrl: r || e.g1.imageUrl,
                    params: {
                        collection_activity_no: a.activityNo || ''
                    }
                }
            });
        },
        hideShare() {
            this.s({
                showShare: false,
                shareInfo: null
            });
        },
        aez() {
            var { listData: t } = this;
            this.s({
                hasMore: true,
                showLoadMoreBtn: false,
                'listData[0]': t[0].concat(this.restOfFirstPageData)
            });
            this.restOfFirstPageData = [];
        },
        loadFirstPageData: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that.$setDataAsync(
                    t(
                        {
                            visible: true
                        },
                        that.pendingData
                    )
                ),
                function () {
                    that.pendingData = null;
                }
            );
        }),
        resetObserver() {
            this.observer = uni.createIntersectionObserver(this);
            this.observer
                .relativeToViewport({
                    bottom: 3 * i
                })
                .observe('#feeds-wrap', (t) => {
                    var e;
                    var { intersectionRatio: i } = t || {};
                    if (i > 0) {
                        this.loadFirstPageData();
                        null === (e = this.observer) || void 0 === e || e.disconnect();
                        this.observer = null;
                    }
                });
        }
    }
});
</script>
<style>
.eik {
    margin-top: 24rpx;
    min-height: 1px;
}
.eil {
    position: relative;
}
.eil .eim {
    background-image: linear-gradient(180deg, #fff, #fff 53%, #f5f5f5);
    height: 176rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}
.eil .eiu {
    height: 14rpx;
}
.eil .eiu .eiv {
    background-image: linear-gradient(180deg, #f5f5f5, #fafafa 70%, #fff);
    bottom: 0;
    height: 116rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.ein {
    padding-top: 32rpx;
}
.ein,
.ein .t {
    position: relative;
}
.ein .t {
    align-items: center;
    display: flex;
    justify-content: center;
    padding: 0 32rpx;
}
.ein .t ._w {
    background-color: rgba(0, 0, 0, 0.08);
    height: 1px;
    width: 32rpx;
}
.ein .t .alu {
    align-items: center;
    display: flex;
    margin: 0 16rpx;
}
.ein .t .h {
    border-radius: 8rpx;
    height: calc(48rpx * var(--ktt-font-scale, 1));
    margin-right: 12rpx;
    width: calc(48rpx * var(--ktt-font-scale, 1));
}
.ein .t .xz {
    color: #151516;
    font-size: calc(32rpx * var(--ktt-font-scale, 1));
    line-height: calc(1 * var(--ktt-font-scale, 1));
}
.ein .hb_ {
    align-items: center;
    background-image: linear-gradient(0deg, #fff, #fff 64rpx, #f5f5f5);
    display: flex;
    height: 116rpx;
    justify-content: center;
    margin-top: -40rpx;
    position: relative;
    width: 100%;
}
.b6j {
    margin-top: 32rpx;
}
.c4n {
    align-items: center;
    bottom: 32rpx;
    color: rgba(88, 89, 91, 0.8);
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 1;
    margin: 0 auto;
    position: absolute;
}
.c4n .hb- {
    height: 20rpx;
    width: 32rpx;
}
</style>
