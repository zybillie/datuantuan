<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isIntroduce ? '个人介绍' : '帮卖必看'"></el>
            <v class="g2m">
                <v class="j2" v-if="isIntroduce && textImg.length">{{ nickname }}的简介</v>
                <block v-for="(item, index) in textImg" :key="index">
                    <v class="g2f" v-if="item.type === IntroMediaType.DESCRIBE">
                        <text class="b7">{{ item.contentList[0] }}</text>
                    </v>

                    <v class="g2f" v-else-if="item.type === IntroMediaType.POSTER">
                        <g
                            @tap.native="handlePreviewPoster($event, { src: item.contentList[0] })"
                            :data-src="item.contentList[0]"
                            externalClass="g2h"
                            mode="widthFix"
                            :resizeMaxWidth="972"
                            :src="item.contentList[0]"
                        ></g>
                    </v>

                    <v class="g2f g2n" v-else-if="item.type === IntroMediaType.THUMBNAIL">
                        <g
                            @tap.native="handlePreviewImage($event, { index, src: imgItem })"
                            :data-index="index"
                            :data-src="imgItem"
                            externalClass="g2j"
                            mode="aspectFill"
                            :resizeWidth="306"
                            :src="imgItem"
                            v-for="(imgItem, imgIndex) in item.contentList"
                            :key="imgIndex"
                        ></g>
                        <v class="g2j" v-if="(item.contentList.length + 1) % 3 === 0"></v>
                    </v>
                </block>
            </v>
            <v class="tt" v-if="!isLoading && !textImg.length">
                <bw :hintText="isIntroduce ? '暂无个人介绍' : '暂无帮卖必看'" type="search"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var r = require('../../$/a5');
var t = require('../../$/gx');
var i = require('../../c');
(0, r.p)({
    pageProperties: i.y,
    data: {
        IntroMediaType: t.I,
        isIntroduce: false,
        nickname: '',
        textImg: [],
        isLoading: true
    },
    onLoad() {
        var { is_introduce: e, ticket: r } = this.$query;
        this.setData({
            isIntroduce: !!e
        });
        this.queryHelpSellCircleIntro(r);
    },
    queryHelpSellCircleIntro: (0, e._)(function (r) {
        var that = this;
        return (0, e.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/rec_owner_group/query_hsell_circle_intro',
                    method: 'POST',
                    $c: true,
                    $s: true,
                    data: {
                        ticket: r
                    }
                })
                .catch(e.e),
            function (e) {
                var { result: r } = e || {};
                var { helpSellCircleIntroVolist: i = [], nickname: a = '' } = r;
                var { isIntroduce: n } = that;
                var c = n ? 4 : 5;
                var { textImg: s } = i.filter((e) => e.scene === c)[0] || {};
                that.setData({
                    nickname: a,
                    textImg: s,
                    isLoading: false
                });
            }
        );
    }),
    handlePreviewPoster(r) {
        var { src: t } = (0, e.g)(r);
        var i = (0, e.$)(t);
        e.w.previewImage({
            current: i,
            urls: [i]
        });
    },
    handlePreviewImage(r) {
        var { textImg: t } = this;
        var { src: i, index: a } = (0, e.g)(r);
        e.w.previewImage({
            current: (0, e.$)(i),
            urls: t[a].contentList.map(e.$)
        });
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
.g2m,
page {
    background: #fff;
}
.g2m {
    padding: 32rpx 24rpx;
}
.g2m .j2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 36rpx;
    word-break: break-all;
}
.g2m .g2f,
.g2m .j2 {
    margin-bottom: 24rpx;
}
.g2m .g2f:last-child {
    margin-bottom: 0;
}
.g2m .g2f.g2n {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
}
.g2m .g2f .b7 {
    color: #666;
    font-size: 28rpx;
    line-height: 40rpx;
    white-space: pre-wrap;
    word-break: break-all;
}
.g2m .g2f .g2h {
    border-radius: 8rpx;
    width: 100%;
}
.g2m .g2f .g2j {
    border-radius: 8rpx;
    display: block;
    height: 204rpx;
    margin-bottom: 16rpx;
    width: 204rpx;
}
</style>
