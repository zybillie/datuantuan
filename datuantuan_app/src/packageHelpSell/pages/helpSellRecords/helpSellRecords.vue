<template>
    <view>
        <r style="display: contents">
            <el usePlace title="帮卖记录"></el>
            <v class="help-activity-page">
                <v @tap.native="navCommentSupply" class="eld" v-if="!emptyVisible">
                    <v class="elf"></v>
                    <v class="er1">
                        <v class="t">邀请您对供货团长评价</v>
                        <v class="dl">帮卖过程中的问题都可以反馈哦</v>
                    </v>
                    <v class="ele">立即评价</v>
                </v>
                <hy @firstPageLoaded="firstPageLoaded" @handleShare="handleShare" @toggleEmpty="toggleEmpty" :currentTab="currentTab" :queryParams="queryParams"></hy>
            </v>
            <v class="tt" v-if="emptyVisible">
                <bw hintText="您暂时还没有已帮卖的团" type="search"></bw>
            </v>
            <eu @close="hideShare" :shareInfo="shareInfo" :shareTrackingInfo="shareTrackingInfo" :show="showShare"></eu>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var a = require('../../../c');
require('../../../n/bh/a');
var r = require('../../c');
var t = require('../../$/bj');
(0, e.p)({
    pageProperties: r.a7,
    mixins: [t.h],
    data: {
        currentTab: r.F.alreadyTab,
        shareTrackingInfo: {
            poster: 4376104,
            share: 4376105
        },
        emptyVisible: false
    },
    onLoad() {
        (0, a.g2)();
    },
    onPullDownRefresh() {
        this.reloadData();
        this.pullDownRefresh = true;
    },
    emptyFunction() {},
    firstPageLoaded() {
        if (this.pullDownRefresh) {
            a.w.stopPullDownRefresh();
            this.pullDownRefresh = false;
        }
    },
    reloadData() {
        var { searchValue: e, sortType: a } = this;
        this.setData({
            queryParams: {
                keyword: e,
                sortType: a
            }
        });
    },
    toggleEmpty(e) {
        var { visible: r } = (0, a.g)(e);
        this.setData({
            emptyVisible: r
        });
    },
    navCommentSupply() {
        (0, a.O)({
            url: a.L.inviteCommentSupply,
            params: {
                is_all: 1
            }
        });
    }
});
</script>
<style>
.help-activity-page {
    padding-top: 24rpx;
}
.help-activity-page .eld {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    justify-content: space-between;
    margin-left: 24rpx;
    padding-right: 24rpx;
    width: 702rpx;
}
.help-activity-page .eld .elf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3985.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 144rpx;
    width: 144rpx;
}
.help-activity-page .eld .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.help-activity-page .eld .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.help-activity-page .eld .ele {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 46rpx;
    justify-content: center;
    width: 124rpx;
}
.help-activity-page .eld .er1 {
    flex-grow: 1;
    text-align: left;
}
</style>
