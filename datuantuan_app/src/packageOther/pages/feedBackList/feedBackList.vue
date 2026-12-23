<template>
    <view>
        <r style="display: contents">
            <el usePlace title="反馈记录"></el>
            <s @loadMore="loadFeedBackList" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" noMoreText="感谢您的反馈～" v-if="feedBackList.length">
                <v class="fmh">
                    <v
                        @tap.native="forwardDetail($event, { feedBackId: item.complaintId })"
                        class="fmi"
                        :data-feed-back-id="item.complaintId"
                        v-for="(item, index) in feedBackList"
                        :key="index"
                    >
                        <v class="fmj">
                            <v class="fmk">{{ item.title }}</v>
                            <v class="ev"></v>
                        </v>

                        <v class="fml">
                            <v class="fmm">
                                <text class="fmf" v-if="item.subTitle">{{ item.subTitle }}</text>
                                {{ item.content }}
                            </v>
                            <v class="si" v-if="item.images && item.images.length">
                                <v class="uz" v-for="(img, index1) in item.images" :key="index1">
                                    <g externalClass="e_" mode="aspectFill" :src="img"></g>
                                </v>
                            </v>
                        </v>

                        <v class="fmn">
                            <v class="d1">{{ item.timeStr }}</v>
                            <v @tap.native.stop.prevent="handleCancel($event, { feedBackId: item.complaintId })" class="u6" :data-feed-back-id="item.complaintId">取消投诉</v>
                        </v>
                    </v>
                </v>
            </s>
            <v class="tt" v-else-if="!loading">
                <bw hintText="暂无数据"></bw>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
var i = require('../../c');
(0, t.p)({
    pageProperties: i.aS,
    data: {
        loading: false,
        hasMore: false,
        feedBackList: []
    },
    pageNum: 1,
    pageSize: 20,
    onLoad: (0, a._)(function () {
        this.loadFeedBackList();
        return (0, a.f)();
    }),
    onUnload() {
        a.J.cancel(316);
    },
    loadFeedBackList: (0, a._)(function () {
        var that = this;
        that.setData({
            loading: true
        });
        var n = 1 === that.pageNum;
        return (0, a.f)(
            (0, i.aT)({
                data: {
                    page: that.pageNum++,
                    pageSize: that.pageSize
                }
            }).catch(a.e),
            function (c) {
                var d = (0, a.k)(c || {}, 'complaintVOS') || [];
                that.listHelper =
                    that.listHelper ||
                    new a.ap({
                        uniqueKey: 'complaintId'
                    });
                var r = that.listHelper.formatListData(
                    (d || []).map((t) =>
                        e(
                            e({}, t),
                            {},
                            {
                                title: i.aO[t.type] || '',
                                subTitle: i.aP[t.secondaryType] || '',
                                timeStr: a.N.formatTime(t.createdAt, 'YYYY/MM/dd hh:mm:ss')
                            }
                        )
                    )
                );
                that.setData({
                    feedBackList: (n ? [] : that.feedBackList).concat(r),
                    loading: false,
                    hasMore: d.length > 0
                });
            }
        );
    }),
    forwardDetail(e) {
        var { feedBackId: t } = (0, a.g)(e);
        if (t) {
            a.J.cancel(316);
            this.$addNextShowCallback(() => {
                a.J.listen(316, (e) => {
                    var { feedBackId: a } = e;
                    this.onFeedBackCancel(a);
                });
            });
            (0, a.O)({
                url: a.L.feedBackDetail,
                params: {
                    feed_back_id: t
                }
            });
        }
    },
    handleCancel: (0, a._)(function (t) {
        var that = this;
        var { feedBackId: c } = (0, a.g)(t);
        if (c) {
            return (0, a.f)(
                that.$showModal({
                    isInPage: true,
                    title: '确定取消这条投诉吗？',
                    content: '取消操作不可恢复，将不再展示此记录',
                    cancelText: '再想想',
                    confirmText: '确定'
                }),
                function (t) {
                    if (t.confirm) {
                        that.$showLoading();
                        return (0, a.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, i.aR),
                                        {},
                                        {
                                            data: {
                                                complaintId: c
                                            }
                                        }
                                    )
                                )
                                .catch(a.e),
                            function (e) {
                                that.$hideLoading();
                                if (e) {
                                    that.onFeedBackCancel(c);
                                }
                            }
                        );
                    }
                }
            );
        }
    }),
    onFeedBackCancel(e) {
        if (e) {
            this.setData({
                feedBackList: this.feedBackList.filter((a) => a.complaintId !== e)
            });
            this.pageNum--;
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
    background-color: #fff;
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.fmh,
.fmh .fmi {
    width: 100%;
}
.fmh .fmi {
    background-color: #fff;
}
.fmh .fmi:not(:last-child) {
    margin-bottom: 24rpx;
}
.fmh .fmi .fmj {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.fmh .fmi .fmj .fmk {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.fmh .fmi .fmj .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 20rpx;
}
.fmh .fmi .fml {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 32rpx 32rpx;
}
.fmh .fmi .fml .fmm {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    line-height: 42rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.fmh .fmi .fml .fmm .fmf {
    background-color: rgba(7, 193, 96, 0.12);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    line-height: 42rpx;
    margin-right: 12rpx;
    padding: 0 8rpx;
}
.fmh .fmi .fml .si {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    overflow: hidden;
}
.fmh .fmi .fml .si .uz {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 212rpx;
    margin-top: 24rpx;
    overflow: hidden;
    width: 212rpx;
}
.fmh .fmi .fml .si .uz:not(:nth-child(3n)) {
    margin-right: 24rpx;
}
.fmh .fmi .fml .si .uz .e_ {
    display: block;
    height: 100%;
    width: 100%;
}
.fmh .fmi .fmn {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 82rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.fmh .fmi .fmn .d1 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
}
.fmh .fmi .fmn .u6 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 128rpx;
}
</style>
