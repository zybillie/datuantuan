<template>
    <view>
        <r style="display: contents">
            <el hideHeader :showHeader="false"></el>
            <v class="gl"></v>
            <v class="g2o">
                <v class="g2p">
                    <v class="g2q">仅展示已关注团长的团购</v>
                    <s
                        @loadMore="loadActivityList"
                        :hasMore="hasMore"
                        :loadMoreError="loadMoreError"
                        :loading="loading"
                        noMoreText=""
                        :rootMargin="300"
                        v-if="activityList.length > 0"
                    >
                        <v class="f78">
                            <v
                                @tap.native="forwardActivity($event, { activityInfo: item })"
                                class="fi"
                                :data-activity-info="item"
                                v-for="(item, index) in activityList"
                                :key="index"
                            >
                                <e useNew @onImpr="handleActivityImpr($event, { activityInfo: item })" :data-activity-info="item">
                                    <v class="alu">
                                        <v class="h">
                                            <j mode="aspectFill" :src="item.ownerAvatar"></j>
                                        </v>
                                        <v class="j">{{ item.ownerNickName }}</v>
                                    </v>
                                    <v class="ef">
                                        <v class="fj">
                                            <j mode="aspectFill" :src="item.goodsPic"></j>
                                        </v>
                                        <v class="g2r">
                                            <v class="apx">
                                                <v class="ek">{{ item.activityTitle }}</v>
                                                <v class="em" v-if="item.participateCount > 0">
                                                    <text>{{ item.participateCount || 0 }}人跟团中</text>
                                                    <text class="fl"></text>
                                                    <text>{{ item.visitCount || 0 }}人看过</text>
                                                </v>
                                                <v class="em" v-else>一群人正赶来跟团</v>
                                            </v>
                                            <v class="s-">
                                                <v class="ep">
                                                    ¥
                                                    <text>{{ item.fmtPrice }}</text>
                                                </v>
                                                <v class="fn">立即跟团</v>
                                            </v>
                                        </v>
                                    </v>
                                </e>
                            </v>
                        </v>
                    </s>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var e = require('../../$/a5');
var r = require('../../c');
var s = {
    url: '/api/ktt_rec/customer/recommend/query_order_list_rec_feeds_list',
    $c: true,
    $s: true
};
var a = {
    ACTIVITY_CARD: 7791561
};
(0, e.p)({
    pageProperties: r.z,
    pageNumber: 1,
    pageSize: 10,
    listId: '',
    requestId: '',
    listHelper: null,
    recommndSn: '',
    clickActivityNo: '',
    data: {
        tracking: a,
        activityList: [],
        loading: false,
        hasMore: false,
        loadMoreError: false
    },
    onSignIn() {
        var { hot_sell_recommend_sn: t, activity_no: i } = this.$query;
        this.recommndSn = t;
        this.clickActivityNo = i;
        this.loadActivityList();
    },
    loadActivityList: (0, i._)(function () {
        var that = this;
        var r = !that.requestId;
        that.setData({
            loading: true
        });
        return (0, i.f)(
            that
                .$baseRequest(
                    t(
                        t({}, s),
                        {},
                        {
                            data: Object.assign(
                                {
                                    pageSize: that.pageSize,
                                    tab: 3
                                },
                                r
                                    ? {
                                          recommendSn: that.recommndSn,
                                          clickActivityNo: that.clickActivityNo || null
                                      }
                                    : {
                                          listId: that.listId,
                                          previousRequestId: that.requestId
                                      }
                            )
                        }
                    )
                )
                .catch(i.e),
            function (s) {
                if (null == s ? void 0 : s.success) {
                    var { listId: a = '', requestId: o = '', activityFeeds: c = [] } = (null == s ? void 0 : s.result) || {};
                    var l = c.map((e) =>
                        t(
                            t({}, (0, i.fX)(e)),
                            {},
                            {
                                goodsPic: (0, i.k)(e.goodsPicList || [], '0.picUrl') || (0, i.ed)()
                            }
                        )
                    );
                    var d = that
                        .getListHelper(r)
                        .formatListData(l)
                        .map((i) =>
                            t(
                                t({}, i),
                                {},
                                {
                                    requestId: o
                                }
                            )
                        );
                    that.listId || (that.listId = a);
                    that.requestId = o;
                    that.setData({
                        loading: false,
                        loadMoreError: false,
                        hasMore: c.length > 0,
                        activityList: (r ? [] : that.activityList).concat(d)
                    });
                } else {
                    that.setData(
                        t(
                            {
                                loading: false,
                                loadMoreError: true
                            },
                            r
                                ? {
                                      activityList: []
                                  }
                                : {}
                        )
                    );
                }
            }
        );
    }),
    getListHelper(t) {
        if (void 0 === t) {
            t = false;
        }
        this.listHelper ||
            (this.listHelper = new i.ap({
                uniqueKey: 'activityNo'
            }));
        if (t) {
            this.listHelper.reset();
        }
        return this.listHelper;
    },
    forwardActivity(t) {
        var { activityNo: e, displayType: r, isCoronaGroup: s, requestId: o } = (0, i.g)(t, 'activityInfo');
        this.$click({
            page_el_sn: a.ACTIVITY_CARD,
            extParams: {
                collection_activity_no: e,
                request_id: o
            }
        });
        (0, i.bK)(e, {
            displayType: r,
            isCoronaGroup: s
        });
    },
    handleActivityImpr(t) {
        var { activityNo: e, requestId: r } = (0, i.g)(t, 'activityInfo');
        this.$impr({
            page_el_sn: a.ACTIVITY_CARD,
            extParams: {
                collection_activity_no: e,
                request_id: r
            }
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.gl {
    background-position: 50%;
    background-position: top;
    background-size: contain;
    background-size: cover;
    flex-shrink: 0;
    height: 294rpx;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 10;
}
.g2o,
.gl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/97e1.png.slim.png');
    background-repeat: no-repeat;
    width: 100%;
}
.g2o {
    background-position: 50%;
    background-position: center -294rpx;
    background-size: contain;
    background-size: 100%auto;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    height: auto;
}
.g2o .g2p {
    background-image: linear-gradient(hsla(0, 0%, 100%, 0.91), #eaeaea 268rpx, #eaeaea);
    border-radius: 36rpx 36rpx 0 0;
    border-top: 1px solid #fff;
    flex-grow: 1;
    overflow: hidden;
    width: 100%;
}
.g2o .g2p .g2q {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    line-height: 28rpx;
    padding: 22rpx 0 18rpx;
}
.g2o .g2p .g2q:before {
    background-image: linear-gradient(90deg, transparent, #000);
    margin-right: 6rpx;
}
.g2o .g2p .g2q:after,
.g2o .g2p .g2q:before {
    content: '';
    height: 4rpx;
    opacity: 0.3;
    width: 36rpx;
}
.g2o .g2p .g2q:after {
    background-image: linear-gradient(270deg, transparent, #000);
    margin-left: 6rpx;
}
.g2o .g2p .f78 .fi {
    background-color: #fff;
    border-radius: 16rpx;
    box-shadow: 0-2rpx 0 0#f4f4f4;
    margin-left: 24rpx;
    margin-right: 24rpx;
    overflow: hidden;
    padding: 24rpx 16rpx;
}
.g2o .g2p .f78 .fi:not(:first-child) {
    margin-top: 16rpx;
}
.g2o .g2p .f78 .fi .alu {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.g2o .g2p .f78 .fi .alu .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.g2o .g2p .f78 .fi .alu .j {
    color: #58595b;
    font-size: 26rpx;
    line-height: 48rpx;
    margin-left: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g2o .g2p .f78 .fi .ef {
    align-items: stretch;
    display: flex;
    margin-top: 20rpx;
}
.g2o .g2p .f78 .fi .ef .fj {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 272rpx;
    margin-right: 16rpx;
    overflow: hidden;
    width: 272rpx;
}
.g2o .g2p .f78 .fi .ef .g2r {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
}
.g2o .g2p .f78 .fi .ef .g2r .apx {
    width: 100%;
}
.g2o .g2p .f78 .fi .ef .g2r .apx .ek {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.g2o .g2p .f78 .fi .ef .g2r .apx .em {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.g2o .g2p .f78 .fi .ef .g2r .apx .em .fl {
    background-color: rgba(0, 0, 0, 0.05);
    display: inline-block;
    height: 24rpx;
    margin: 0 12rpx;
    vertical-align: top;
    width: 4rpx;
}
.g2o .g2p .f78 .fi .ef .g2r .s- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
}
.g2o .g2p .f78 .fi .ef .g2r .s- .ep {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.g2o .g2p .f78 .fi .ef .g2r .s- .ep text {
    font-family: ktt-number;
    font-size: 40rpx;
    font-weight: 400;
}
.g2o .g2p .f78 .fi .ef .g2r .s- .fn {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    width: 140rpx;
}
</style>
