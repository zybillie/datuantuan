<template>
    <view>
        <r style="display: contents">
            <el usePlace title="该团服务评价"></el>
            <v class="aiy ex- comment-detail">
                <v class="e11">
                    <j externalClass="h" :src="supplyAvatar"></j>
                    <v class="right">
                        <v class="g4">{{ supplyUserName }}</v>
                        <v class="gr">已有{{ scoreNum }}人评价过该团长</v>
                    </v>
                </v>
                <v class="e12">
                    <v class="ek7">
                        <v class="e17">服务评价</v>
                        <ef onlyLook :value="levelMap.total"></ef>
                    </v>
                    <block v-if="inputText || imageList.length || !onlyTotalScore">
                        <block v-if="showMoreContent">
                            <block v-if="!onlyTotalScore">
                                <v class="ek7">
                                    <v class="e17">商品质量</v>
                                    <ef onlyLook :value="levelMap.quality"></ef>
                                </v>
                                <v class="ek7">
                                    <v class="e17">发货速度</v>
                                    <ef onlyLook :value="levelMap.speed"></ef>
                                </v>
                                <v class="ek7">
                                    <v class="e17">售后效率</v>
                                    <ef onlyLook :value="levelMap.afterSale"></ef>
                                </v>
                            </block>
                            <v class="fh" v-if="inputText">{{ inputText }}</v>
                            <v class="e13" v-if="imageList.length">
                                <ee
                                    :canEdit="false"
                                    :countOneLine="3"
                                    :galleryUrl="imageList"
                                    :grap="20"
                                    imgClass="comment-img"
                                    itemClass="comment-img"
                                    :itemHeight="216"
                                    :itemWidth="216"
                                    :length="3"
                                ></ee>
                            </v>
                            <v class="e14">
                                <v class="dx">
                                    <m disabled :select="isAnonymous"></m>
                                    <v class="lj">
                                        匿名评价
                                        <text class="lq">团长仅看到你评价的内容</text>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <v @tap.native="toggleBlockShow" class="e15">
                            <block v-if="showMoreContent">
                                收起
                                <v class="e16 aw7"></v>
                            </block>
                            <block v-else>
                                查看详情
                                <v class="e16 aw6"></v>
                            </block>
                        </v>
                    </block>
                </v>
            </v>
            <s
                @loadMore="loadMore"
                :hasMore="hasMore"
                :loadMoreError="loadMoreError"
                :loading="loading"
                noMoreBgColor="transparent"
                :rootMargin="300"
                v-if="listData.length || loadMoreError"
            >
                <v class="e18">
                    <v class="ekm"></v>
                    <text>这些团也在等待评价哦</text>
                    <v class="ekm"></v>
                </v>
                <v :class="'aiy ' + (index === 0 ? 'ex-' : '') + ' dfi'" v-for="(item, index) in listData" :key="index">
                    <v class="e11">
                        <j externalClass="h" :src="item.avatar"></j>
                        <v class="right">
                            <v class="g4">{{ item.nickName }}</v>
                        </v>
                    </v>

                    <v class="e19">
                        <v @tap.native="gotoActivity($event, { supplyActivityNo: item.supplyActivityNo })" class="dzy" :data-supply-activity-no="item.supplyActivityNo">
                            <j externalClass="aco" :src="item.goodsPic"></j>
                            <v class="right">
                                <v class="ek">{{ item.activityTitle }}</v>
                                <v class="em">
                                    跟团{{ item.participateCount }}人
                                    <v class="_w"></v>
                                    帮卖金额¥{{ item.actualIncome }}
                                </v>
                                <v class="g5">¥{{ item.goodsPriceRangeStr }}</v>
                            </v>
                        </v>
                        <v @tap.native="showQuickCommentPanel($event, { index })" class="ekw" :data-index="index">
                            <ef onlyLook :value="item.totalScore"></ef>
                        </v>
                    </v>
                </v>
            </s>
            <v class="tt" v-else-if="!hasMore">
                <bw hintText="暂无更多可评价的团"></bw>
            </v>
            <os @close="hideQuickCommentPanel" @commentSucceed="handleQuickCommentSucceed" :params="activeCommentConfig" :show="showCommentPanel"></os>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var o = require('../../c');
(0, i.p)({
    pageProperties: o.bQ,
    mixins: [a.hV],
    data: {
        supplyAvatar: '',
        supplyUserName: '',
        scoreNum: 0,
        levelMap: {},
        onlyTotalScore: true,
        imageList: [],
        inputText: '',
        isAnonymous: true,
        showMoreContent: false,
        listData: [],
        hasMore: true,
        loading: false,
        showCommentPanel: false,
        activeCommentConfig: {}
    },
    onLoad() {
        var { user_no: t, collection_activity_no: e, supply_activity_id: a } = this.$query;
        Object.assign(this, {
            supplyUserNo: t,
            collectionActivityNo: e,
            supplyActivityId: a
        });
        this.getUserInfo();
        this.getScoreNum();
        this.getCommentsDetail();
        this.loadMore({
            isFirstPage: true
        });
    },
    getUserInfo() {
        this.$baseRequest({
            url: '/api/ktt_gateway/user/info/user_base/query',
            $c: true,
            $s: true,
            $e: true,
            data: {
                userNo: this.supplyUserNo
            }
        })
            .then((t) => {
                var { avatar: e, nickname: a } = t.result;
                this.setData({
                    supplyAvatar: e,
                    supplyUserName: a
                });
            })
            .catch(a.e);
    },
    getScoreNum() {
        this.$baseRequest(
            e(
                e({}, o.bR),
                {},
                {
                    data: {
                        activityNo: this.collectionActivityNo,
                        supplierActivityNo: this.supplyActivityId,
                        supplierUin: this.supplyUserNo
                    }
                }
            )
        )
            .then((t) => {
                var { scoreNum: e } = t.result || 0;
                this.setData({
                    scoreNum: e
                });
            })
            .catch(a.e);
    },
    getCommentsDetail: (0, a._)(function () {
        var that = this;
        that.$showLoading();
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, o.bS),
                        {},
                        {
                            noErrorToast: false,
                            data: {
                                activityNo: that.collectionActivityNo,
                                supplierActivityNo: that.supplyActivityId
                            }
                        }
                    )
                )
                .catch(a.e),
            function (e) {
                that.$hideLoading();
                if (e && e.result) {
                    var {
                        score: { totalScore: a = 0, quaScore: i = 0, logisticsScore: o = 0, afterSaleScore: s = 0 },
                        scoreUrl: r = [],
                        scoreText: l = '',
                        isAnonymous: n
                    } = e.result;
                    that.setData({
                        'levelMap.total': a,
                        'levelMap.quality': i,
                        'levelMap.speed': o,
                        'levelMap.afterSale': s,
                        onlyTotalScore: [i, o, s].every((t) => t === a),
                        imageList: r.map((t) => ({
                            url: t
                        })),
                        inputText: l,
                        isAnonymous: !!n
                    });
                }
            }
        );
    }),
    loadMore: (0, a._)(function (t) {
        var { isFirstPage: e = false } = void 0 === t ? {} : t;
        var that = this;
        var { hasMore: o, loading: s } = that;
        if (!s) {
            that.setData({
                loading: true,
                hasMore: o || e,
                loadMoreError: false
            });
            var r = that.getListModel();
            if (e) {
                r.reset();
            }
            return (0, a.f)(
                r.getNextPage().catch(() => {
                    that.setData({
                        hasMore: false,
                        loading: false,
                        loadMoreError: true
                    });
                }),
                function (t) {
                    if (t && !t.abort) {
                        var { list: a, hasMore: o } = t;
                        var { listData: s } = that;
                        if (e) {
                            s = [];
                        }
                        that.setData({
                            listData: s.concat(a),
                            hasMore: !!o,
                            loading: false
                        });
                    }
                }
            );
        }
    }),
    toggleBlockShow() {
        this.setData({
            showMoreContent: !this.showMoreContent
        });
    },
    gotoActivity(t) {
        var { supplyActivityNo: e } = (0, a.g)(t);
        (0, a.bK)(e);
    },
    showQuickCommentPanel(t) {
        var { index: e } = (0, a.g)(t);
        var { supplyUserNo: i, activityNo: o, supplyActivityNo: s, totalScore: r } = this.listData[e];
        r
            ? this.gotoActivity({
                  detail: {
                      supplyActivityNo: s
                  }
              })
            : this.setData({
                  activeCommentConfig: {
                      supplyUserNo: i,
                      activityNo: o,
                      supplyActivityNo: s,
                      index: e
                  },
                  showCommentPanel: true
              });
    },
    hideQuickCommentPanel() {
        this.setData({
            showCommentPanel: false
        });
    },
    handleQuickCommentSucceed(e) {
        var { totalScore: i } = (0, a.g)(e);
        var {
            activeCommentConfig: { index: o }
        } = this;
        this.setData(t({}, 'listData[' + o + '].totalScore', i));
        this.hideQuickCommentPanel();
    },
    getListModel() {
        return this.commentFeedsModel || (this.commentFeedsModel = new o.bk());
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
.aiy {
    background-color: #fff;
    margin-top: 24rpx;
}
.aiy.ex- {
    margin-top: 0;
}
.e11 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.e11 .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 80rpx;
    width: 80rpx;
}
.e11 .right {
    margin-left: 18rpx;
}
.e11 .right .g4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    max-width: 588rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.e11 .right .gr {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.e12 {
    padding: 32rpx;
}
.e12 .fh {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
}
.e12 .e13,
.e12 .e14,
.e12 .fh {
    margin-top: 24rpx;
}
.e12 .e14 .dx {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
}
.e12 .e14 .dx .lj {
    margin-left: 12rpx;
}
.e12 .e14 .dx .lq,
.e12 .e15 {
    color: #58595b;
}
.e12 .e15 {
    align-items: center;
    display: flex;
    font-size: 26rpx;
    height: 90rpx;
    justify-content: center;
}
.e12 .e15 .e16 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f6fe.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 16rpx;
    margin-left: 8rpx;
    width: 26rpx;
}
.e12 .e15 .aw6 {
    transform: rotate(180deg);
}
.ek7 {
    align-items: center;
    display: flex;
}
.ek7 .e17 {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-right: 32rpx;
}
.e18 {
    align-items: center;
    display: flex;
    height: 36rpx;
    justify-content: center;
    margin: 48rpx 0 32rpx;
}
.e18 .ekm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b969.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    width: 40rpx;
}
.e18 text {
    color: #58595b;
    font-size: 32rpx;
    margin: 0 16rpx;
}
.dfi {
    border-radius: 16rpx;
    margin-left: 24rpx;
    margin-right: 24rpx;
}
.dfi .e11 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.dfi .e11 .h {
    height: 64rpx;
    width: 64rpx;
}
.dfi .e11 .right {
    margin-left: 16rpx;
}
.dfi .e11 .right .g4 {
    max-width: 574rpx;
}
.dfi .e19 {
    padding: 24rpx 24rpx 40rpx;
}
.dfi .e19 .dzy {
    display: flex;
}
.dfi .e19 .dzy .aco {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 160rpx;
    width: 160rpx;
}
.dfi .e19 .dzy .right {
    flex-grow: 1;
    margin-left: 16rpx;
}
.dfi .e19 .dzy .right .ek {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 38rpx;
    max-width: 478rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.dfi .e19 .dzy .right .em {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 14rpx;
}
.dfi .e19 .dzy .right .em ._w {
    background-color: rgba(0, 0, 0, 0.08);
    height: 16rpx;
    margin: 0 16rpx;
    width: 1px;
}
.dfi .e19 .dzy .right .g5 {
    color: #151516;
    font-size: 28rpx;
    line-height: 30rpx;
    margin-top: 14rpx;
}
.dfi .e19 .ekw {
    display: flex;
    justify-content: center;
    margin-top: 40rpx;
}
</style>
