<template>
    <view>
        <r style="display: contents">
            <el usePlace title=""></el>
            <v class="agg-container">
                <v class="fo">
                    <v class="czs">
                        <a @tap.native="handle2Captain" :src="captainData.avatar" vClass="h"></a>
                        <v class="all">
                            <v class="gz8">
                                <v class="amt">{{ captainData.nickName }}</v>
                                <v class="gz9">
                                    <v class="er">成员{{ captainData.followerCount }}</v>
                                    <v class="_w"></v>
                                    <v class="part-num">跟团人次{{ captainData.orderCount }}</v>
                                </v>
                            </v>
                            <v class="gz_">
                                我发布了
                                <text class="hh">{{ totalNum >= 20 ? '20+' : totalNum }}</text>
                                个新的{{ isHelpSellAggrMsg ? '帮卖' : '' }}团购
                                <v class="gz-"></v>
                                <v class="g0a"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="b6j" v-if="listData.length">
                    <s @loadMore="loadMoreListData" :hasMore="hasMore" :loading="isLoading" noMoreText="">
                        <block v-for="(pageList, pageIndex) in listData" :key="pageIndex">
                            <h0
                                showSubscribe
                                showVipTag
                                @onClick="handleItemClick($event, { index, key: 'listData', pageIndex })"
                                @onShare="handleShare($event, { index, key: 'listData', pageIndex })"
                                :canCreateModifyGroup="canCreateModifyGroup"
                                :data-index="index"
                                data-key="listData"
                                :data-page-index="pageIndex"
                                externalClass="g0b"
                                goodsBottomBarClass="g0c"
                                :item="item"
                                :showAuthor="false"
                                :trackingInfo="trackingInfo"
                                v-for="(item, index) in pageList"
                                :key="index"
                            ></h0>
                        </block>
                    </s>
                </v>
                <v class="rec-feeds" v-if="recList.length">
                    <v class="g0d">
                        <v class="me"></v>
                        <v class="alw">
                            “
                            <text class="b__">{{ captainData.nickName }}</text>
                            ”的更多好团
                        </v>
                        <v class="a8u"></v>
                    </v>
                    <s @loadMore="loadMoreRecFeeds" :hasMore="hasMoreRec" :loading="isLoadingRec" noMoreText="没有更多了">
                        <block v-for="(pageList, pageIndex) in recList" :key="pageIndex">
                            <h0
                                @onClick="handleItemClick($event, { index, key: 'recList', pageIndex })"
                                @onShare="handleShare($event, { index, key: 'recList', pageIndex })"
                                :canCreateModifyGroup="canCreateModifyGroup"
                                :data-index="index"
                                data-key="recList"
                                :data-page-index="pageIndex"
                                externalClass="g0b"
                                goodsBottomBarClass="g0c"
                                :item="item"
                                :showAuthor="false"
                                :trackingInfo="trackingInfo"
                                v-for="(item, index) in pageList"
                                :key="index"
                            ></h0>
                        </block>
                    </s>
                </v>
                <t :deltaHeight="24"></t>
            </v>
            <eu @close="hideShare" :shareInfo="shareInfo" :show="showShare"></eu>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var e = require('../../../c');
var t = require('../../$/a5');
var i = require('../../c');
var s = require('../../$/jp');
var r = {
    feedsItemEle: 5115854,
    moreActivity: 5115846
};
(0, t.p)({
    mixins: [e.gy],
    pageProperties: i.e,
    data: {
        listData: [],
        isLoading: false,
        hasMore: true,
        trackingInfo: r,
        isHelpSellAggrMsg: false,
        hasMoreRec: true,
        isLoadingRec: false,
        recList: [],
        shareInfo: null,
        captainData: {},
        totalNum: 0
    },
    pageSize: 20,
    pageNum: 1,
    pageNumForRec: 1,
    listId: '',
    requestId: '',
    aggrId: '',
    captainUserNo: '',
    informUserLabels: '',
    scene: null,
    onLoad() {
        (0, e.g2)();
    },
    onSignIn: (0, e._)(function () {
        var that = this;
        var { aggr_id: t, user_no: i, inform_user_labels: s, agg_info_type: r } = that.$query;
        that.aggrId = t;
        that.captainUserNo = i;
        that.informUserLabels = s;
        if (that.captainUserNo) {
            that.getCaptainData();
        }
        return (0, e.f)(e.E.call(that).getStore().catch(e.e), function () {
            var e = r && 2 == +r;
            that.setData({
                hasLogin: true,
                isHelpSellAggrMsg: e
            });
            that.loadMoreListData({
                isInit: true
            });
            that.am();
        });
    }),
    getCaptainData: (0, e._)(function () {
        var that = this;
        return (0, e.G)(
            (0, e.o)(function () {
                return (0, e.f)(
                    that.$baseRequest(
                        a(
                            a({}, s.p),
                            {},
                            {
                                data: {
                                    userNo: decodeURIComponent(that.captainUserNo)
                                }
                            }
                        )
                    ),
                    function (a) {
                        if (null == a ? void 0 : a.result) {
                            var { avatar: i, nickName: s, orderCount: r, followerCount: o } = a.result;
                            that.setData({
                                captainData: {
                                    avatar: i,
                                    nickName: (null == s ? void 0 : s.length) > 6 ? (0, e.eK)(s, 6) + '…' : s,
                                    orderCount: e.N.sales(r),
                                    followerCount: e.N.sales(o)
                                }
                            });
                        }
                    }
                );
            }, e.q)
        );
    }),
    loadMoreListData(t) {
        var { isInit: s = false } = t;
        var { isLoading: o, hasMore: n, isHelpSellAggrMsg: l, totalNum: g } = this;
        var h = 1 === this.pageNum;
        if (n && !o) {
            if (this.aggrId || !s) {
                this.setData({
                    isLoading: true
                });
                var c = {
                    aggr_id: this.aggrId,
                    page: this.pageNum,
                    size: this.pageSize
                };
                if (this.informUserLabels) {
                    c.inform_user_labels = this.informUserLabels;
                }
                this.$baseRequest(
                    a(
                        a({}, i.l),
                        {},
                        {
                            data: c
                        }
                    )
                )
                    .then((a) => {
                        var { feeds: t, end: i } = a.result || {};
                        var s = (t || []).map((a) => (0, e.fX)(a));
                        var o = {
                            isLoading: false,
                            hasMore: !i
                        };
                        s.length
                            ? ((o['listData[' + (this.pageNum - 1) + ']'] = s),
                              h &&
                                  this.$impr({
                                      page_el_sn: r.moreActivity
                                  }),
                              (o.totalNum = g + s.length),
                              this.pageNum++)
                            : h &&
                              this.forWardCaptainHomePage({
                                  reload: true
                              });
                        o.hasMore || l || this.loadMoreRecFeeds();
                        this.setData(o);
                    })
                    .catch((a) => {
                        this.forWardCaptainHomePage({
                            reload: true
                        });
                        this.$error({
                            err: a,
                            msg: 'load aggr activity fail'
                        });
                        this.setData({
                            isLoading: false,
                            hasMore: false
                        });
                    });
            } else {
                (0, e.dz)({
                    url: e.L.index
                });
            }
        }
    },
    loadMoreRecFeeds() {
        var { hasMoreRec: t, isLoadingRec: s } = this;
        if (t && !s) {
            this.setData({
                isLoadingRec: true
            });
            this.$baseRequest(
                a(
                    a({}, i.f),
                    {},
                    {
                        data: {
                            list_id: this.listId,
                            target_capt_user_no: this.captainUserNo,
                            page_size: this.pageSize,
                            previous_request_id: this.requestId
                        }
                    }
                )
            )
                .then((a) => {
                    var { hasMore: t, listId: i, requestId: s, activityFeeds: r = [] } = (null == a ? void 0 : a.result) || {};
                    var o = (r || []).map((a) => (0, e.fX)(a));
                    this.listId = i;
                    this.requestId = s;
                    var n = {
                        hasMoreRec: t,
                        isLoadingRec: false
                    };
                    if (o.length) {
                        n['recList[' + (this.pageNumForRec - 1) + ']'] = o;
                        this.pageNumForRec++;
                    }
                    this.setData(n);
                })
                .catch((a) => {
                    console.log('err', a);
                    this.setData({
                        isLoadingRec: false
                    });
                });
        }
    },
    forWardCaptainHomePage(a) {
        var { reload: t = false } = a;
        var i = t ? e.dz : e.O;
        t ||
            this.$click({
                page_el_sn: r.moreActivity
            });
        i({
            url: e.L.captain,
            params: {
                userNo: this.captainUserNo
            }
        });
    },
    handleItemClick(a) {
        var { key: t, index: i, pageIndex: s } = (0, e.g)(a);
        var r = this[t][s][i];
        (0, e.bK)(r.activityNo, {
            isSelf: (0, e.cf)(r.ownerUserNo),
            displayType: r.displayType,
            activityParams: {
                is_mock: r.mock ? 1 : 0
            }
        });
    },
    handleShare(a) {
        var { key: t, index: i, pageIndex: s } = (0, e.g)(a);
        var r = this[t][s][i];
        var o = (0, e.k)(r, 'displayImageList[0].picUrl');
        this.setData({
            showShare: true,
            shareInfo: {
                shareScene: 9,
                activityNo: r.activityNo,
                title: r.title || e.g1.title,
                path: e.L.activity,
                imageUrl: o || e.g1.imageUrl,
                params: {
                    collection_activity_no: r.activityNo || ''
                }
            }
        });
        this.scene = 9;
    },
    onShareAppMessage(t) {
        var i = (0, e.g)(t, 'info') || this.shareInfo || e.gx;
        return e.gk.call(
            this,
            {},
            {
                scene: this.scene,
                shareinfo: a(a({}, this.shareInfo), i)
            }
        );
    },
    handle2Captain() {
        (0, e.O)({
            url: e.L.captain,
            params: {
                user_no: this.captainUserNo
            }
        });
    }
});
</script>
<style>
.fo {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a7ab.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 278rpx;
    margin-bottom: -56rpx;
    padding: 60rpx 0 0 36rpx;
}
.fo .czs {
    display: flex;
}
.fo .all {
    margin-left: 20rpx;
}
.fo .h {
    border: 4rpx solid hsla(0, 0%, 100%, 0.2);
    border-radius: 12rpx;
    height: 120rpx;
    width: 120rpx;
}
.fo .gz8 {
    display: flex;
}
.fo .gz8 .amt {
    color: #fff;
    font-size: 32rpx;
    font-weight: 700;
    max-width: 224rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.fo .gz8 .gz9 {
    align-items: center;
    color: hsla(0, 0%, 100%, 0.8);
    display: flex;
    font-size: 24rpx;
    margin-left: 28rpx;
}
.fo .gz8 .gz9 ._w {
    background-color: #e8e8e8;
    height: 22rpx;
    margin: 0 10rpx;
    width: 4rpx;
}
.fo .gz_ {
    color: #fff;
    display: inline-block;
    font-size: 32rpx;
    margin-top: 30rpx;
    padding: 0 28rpx;
    position: relative;
}
.fo .gz_ .hh {
    font-weight: 700;
}
.fo .gz_ .gz- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/46aa.png.slim.png');
    left: 0;
}
.fo .gz_ .g0a,
.fo .gz_ .gz- {
    background-repeat: no-repeat;
    background-size: contain;
    height: 15rpx;
    position: absolute;
    top: 10rpx;
    width: 24rpx;
}
.fo .gz_ .g0a {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1cb2.png.slim.png');
    right: 0;
}
.g0b {
    padding-top: 8rpx;
}
.g0c {
    height: 104rpx !important;
}
.g0d {
    color: #151516;
    font-size: 28rpx;
    line-height: 44rpx;
    margin: 36rpx 0;
}
.g0d,
.g0d .alw {
    align-items: center;
    display: flex;
    justify-content: center;
}
.g0d .alw {
    margin: 0 16rpx;
}
.g0d .alw .b__ {
    display: inline-block;
    max-width: 280rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.g0d .a8u,
.g0d .me {
    background-image: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.14));
    height: 4rpx;
    width: 109rpx;
}
.g0d .a8u {
    transform: scaleX(-1);
}
</style>
