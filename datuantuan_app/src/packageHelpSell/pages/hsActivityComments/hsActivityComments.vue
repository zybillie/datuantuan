<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团长评价"></el>
            <v @touchend.native="$onPageViewTouchEnd" class="b69">
                <v @tap.native="gotoActivity" class="aiy ex- fi">
                    <v class="d90">
                        <v class="ek">{{ item.activityInfo.activityTitle }}</v>
                        <v class="ek-">
                            <v class="dkf">
                                差评率
                                <text>{{ activityBadCommentRate }}</text>
                            </v>
                        </v>
                    </v>
                    <v class="d5y">
                        <v class="di">¥</v>
                        <v>{{ activityInfo.goodsPriceRangeYuan }}</v>
                    </v>
                    <v class="eby" v-if="activityInfo.goodsPicList.length">
                        <v class="fs" v-for="(picItem, index) in activityInfo.goodsPicList" :key="index">
                            <j externalClass="uz">
                                <a mode="aspectFill" :resizeWidth="222" :src="picItem.picUrl" vClass="uz" :webp="false"></a>
                            </j>

                            <a :src="playIcon" vClass="ea" :webp="false" v-if="picItem.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && picItem.picUrl"></a>
                        </v>
                    </v>
                    <v class="eya">
                        <v class="eyb">
                            <v>
                                实际收入
                                <text>¥{{ activityInfo.actualIncomeYuan }}</text>
                            </v>
                            <v>
                                退款金额
                                <text>¥{{ activityInfo.totalRefundAmountYuan }}</text>
                            </v>
                        </v>
                        <v class="eyb">
                            <v>
                                已跟团
                                <text>{{ activityInfo.participateCount }}人</text>
                            </v>
                            <v>
                                取消团购
                                <text>{{ activityInfo.cancelCount }}人</text>
                            </v>
                            <v>
                                浏览
                                <text>{{ activityInfo.visitCount }}人</text>
                            </v>
                        </v>
                    </v>
                </v>
                <n0 @activityLoad="handleActivityLoad($event, { tagId: 'commentList' })" class="eo6" id="commentList" :supplyActivityNo="supplyActivityNo"></n0>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var i = require('../../$/a5');
var e = require('../../c');
(0, i.p)({
    pageProperties: e.bg,
    data: {
        supplyActivityNo: '',
        activityInfo: {},
        activityBadCommentRate: ''
    },
    onLoad() {
        this.setData(
            {
                supplyActivityNo: this.$query.collection_activity_no
            },
            this.loadCommentList
        );
        this.loadActivityCommentRates();
    },
    onPullDownRefresh: (0, t._)(function () {
        var that = this;
        return (0, t.f)(that.loadCommentList(), function () {
            that.loadActivityCommentRates();
            uni.stopPullDownRefresh();
        });
    }),
    gotoActivity() {
        var { supplyActivityNo: i } = this;
        (0, t.O)({
            url: t.L.activity,
            params: {
                collection_activity_no: i
            }
        });
    },
    loadCommentList: (0, t._)(function () {
        var i = this.zpSelectComponent('#commentList');
        return (0, t.f)(i && i.reloadCommentList(), function (t) {}, !i);
    }),
    loadActivityCommentRates: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest({
                    url: '/api/supplier/activity_no_comment_negative_rate',
                    $c: true,
                    $s: true,
                    data: {
                        supplierActNo: that.supplyActivityNo
                    }
                })
                .catch(t.e),
            function (t) {
                if (t && t.success) {
                    that.setData({
                        activityBadCommentRate: t.result >= 0 ? t.result + '%' : '-'
                    });
                }
            }
        );
    }),
    handleActivityLoad(i) {
        var e = (0, t.g)(i);
        this.setData({
            activityInfo: e
        });
    }
});
</script>
<style>
.aiy {
    background-color: #fff;
    margin-top: 24rpx;
    padding: 32rpx;
}
.aiy.ex-,
.aiy:first-child {
    margin-top: 0;
}
.b69 {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.fi {
    padding-top: 24rpx;
}
.fi .d90 {
    align-items: center;
    display: flex;
}
.fi .d90 .ek {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    flex-grow: 1;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-right: 12rpx;
    overflow: hidden;
    text-align: justify;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.fi .d90 .ek- {
    display: flex;
    flex-shrink: 0;
}
.fi .d90 .ek- .dkf {
    color: #ff6722;
    font-size: 28rpx;
    line-height: 36rpx;
}
.fi .d90 .ek- .dkf text {
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 36rpx;
    margin: 0 4rpx;
}
.fi .d5y {
    align-items: flex-end;
    color: #ff6722;
    display: flex;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.fi .d5y .di {
    font-size: 28rpx;
    line-height: 32rpx;
}
.fi .eby {
    display: flex;
    margin-top: 20rpx;
}
.fi .eby .fs,
.fi .eby .uz {
    height: 222rpx;
    width: 222rpx;
}
.fi .eya {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 32rpx;
    padding-top: 32rpx;
}
.fi .eya .eyb {
    display: flex;
    margin-top: 12rpx;
}
.fi .eya .eyb:first-child {
    margin-top: 0;
}
.fi .eya .eyb > v,
.fi .eya .eyb > view {
    margin-left: 24rpx;
}
.fi .eya .eyb > v:first-child,
.fi .eya .eyb > view:first-child {
    margin-left: 0;
}
.fi .eya .eyb > v text,
.fi .eya .eyb > view text {
    margin-left: 12rpx;
}
.fs {
    border-radius: 8rpx;
    margin-left: 10rpx;
    overflow: hidden;
    position: relative;
}
.fs:first-child {
    margin-left: 0;
}
.fs .uz {
    border-radius: 8rpx;
}
.fs .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
.eo6 {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    margin-top: 24rpx;
}
</style>
