<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择团购"></el>
            <v class="fi9">
                <v v-if="releaseList.length">
                    <s @loadMore="loadRelease" :hasMore="hasMore" :isLoading="isLoading" noMoreText="没有更多了" :rootMargin="200">
                        <v class="ef" v-for="(item, index) in releaseList" :key="index">
                            <v class="t">
                                <text class="ek" v-if="item.activityTitle">{{ item.activityTitle }}</text>
                                <text class="d1">{{ item.timeSpan }}</text>
                            </v>

                            <v class="ep" v-if="item.goodsMaxPrice">
                                <text>¥</text>
                                {{ item.fmtPrice }}
                            </v>

                            <v class="fj">
                                <v class="e9" v-for="(imageItem, index1) in item.imageList || []" :key="index1">
                                    <a lazyLoad :src="imageItem.picUrl" vClass="e_"></a>

                                    <a :src="playIcon" vClass="ea" v-if="item.type === FEEDS_IMG_DISPLAY_TYPE.VIDEO_COVER_NO_ICON && item.picUrl"></a>
                                </v>
                            </v>

                            <v @tap.native="handleSelect($event, { activityInfo: item })" class="gu" :data-activity-info="item">选择该团</v>
                        </v>
                    </s>
                </v>
                <v class="acb" v-else>
                    <v class="bl4"></v>
                    <v class="fi_">暂无可选团购</v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var t = require('../../c');
require('../../../n/bh/a');
(0, i.p)({
    pageProperties: t.K,
    data: {
        FEEDS_IMG_DISPLAY_TYPE: a.a0,
        playIcon: (0, a.u)('wx/3138'),
        releaseList: [],
        isLoading: false,
        isFinishLoad: false
    },
    pageNumber: 1,
    onLoad() {
        this.loadRelease();
    },
    loadRelease: (0, a._)(function () {
        var that = this;
        var { releaseList: r = [], isLoading: s } = that;
        if (!s) {
            that.setData({
                isLoading: true
            });
            return (0, a.G)(
                (0, a.o)(
                    function () {
                        return (0, a.f)(
                            (0, a.b)(
                                e(
                                    e({}, t.n),
                                    {},
                                    {
                                        data: {
                                            page_size: 5,
                                            page_number: that.pageNumber
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                var { activityFeeds: a = [] } = e.result || {};
                                var s = a.map((e) => (0, t.o)(e));
                                that.pageNumber++;
                                that.setData({
                                    isFinishLoad: true,
                                    isLoading: false,
                                    hasMore: s.length > 0,
                                    releaseList: r.concat(s)
                                });
                            }
                        );
                    },
                    function () {
                        if (1 === that.pageNumber) {
                            (0, a.h)({
                                title: '服务异常，请稍后重试',
                                icon: 'none'
                            });
                            setTimeout(() => {
                                (0, a.dy)();
                            }, 2500);
                        } else {
                            that.setData({
                                isLoading: false,
                                isFinishLoad: true,
                                hasMore: false
                            });
                        }
                    }
                )
            );
        }
    }),
    handleSelect(i) {
        var { activityInfo: t } = (0, a.g)(i);
        var r = e(
            e({}, t),
            {},
            {
                isShow: true
            }
        );
        a.J.trigger(182, r);
        (0, a.dy)();
    }
});
</script>
<style>
.fi9 .ef {
    background: #fff;
    margin-bottom: 24rpx;
    padding: 32rpx;
}
.fi9 .ef .t {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.fi9 .ef .t .ek {
    color: #151516;
    display: inline-block;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 558rpx;
}
.fi9 .ef .t .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
}
.fi9 .ef .ep {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 44rpx;
    margin-top: 16rpx;
}
.fi9 .ef .ep text {
    font-size: 28rpx;
    line-height: 28rpx;
    margin-right: 4rpx;
}
.fi9 .ef .fj {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
}
.fi9 .ef .fj .e9 {
    margin-left: 10rpx;
    position: relative;
}
.fi9 .ef .fj .e9,
.fi9 .ef .fj .e9::after {
    border-radius: 4rpx;
    height: 222rpx;
    width: 222rpx;
}
.fi9 .ef .fj .e9::after {
    background: rgba(0, 0, 0, 0.04);
    content: '';
    display: block;
    left: 0;
    position: absolute;
    top: 0;
}
.fi9 .ef .fj .e9:first-child {
    margin-left: 0;
}
.fi9 .ef .fj .e_ {
    border-radius: 4rpx;
    height: 222rpx;
    width: 222rpx;
}
.fi9 .ef .fj .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.fi9 .ef .gu {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 34rpx;
    margin: 24rpx auto 0;
    width: 686rpx;
}
.fi9 .acb,
.fi9 .ef .gu {
    align-items: center;
    display: flex;
    justify-content: center;
}
.fi9 .acb {
    flex-direction: column;
    margin-top: 306rpx;
}
.fi9 .acb .bl4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/534d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 260rpx;
    width: 260rpx;
}
.fi9 .acb .fi_ {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    text-align: center;
}
</style>
