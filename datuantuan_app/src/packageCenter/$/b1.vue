<template>
    <view>
        <v @tap.native="ng" :class="'item external-class ' + (item.sort ? ' p0 top-class' : '')">
            <v class="s6">
                <v class="s7" v-if="item.imageUrlList.length > 0 && item.imageUrlList.length <= 3">
                    <g lazyLoad externalClass="left" :externalStyle="item.imageUrlList.length >= 2 ? 'width:420rpx' : ''" mode="aspectFill" :src="item.imageUrlList[0]"></g>
                    <g lazyLoad externalStyle="height:300rpx;width:278rpx;" mode="aspectFill" :src="item.imageUrlList[1]" v-if="item.imageUrlList.length === 2"></g>
                    <v class="right" v-else-if="item.imageUrlList.length > 2">
                        <g lazyLoad externalClass="s8" mode="aspectFill" :src="item.imageUrlList[1]"></g>
                        <g lazyLoad externalClass="s8" mode="aspectFill" :src="item.imageUrlList[2]"></g>
                    </v>
                </v>
                <v class="s9" v-else-if="item.imageUrlList.length > 3 && item.imageUrlList.length <= 6">
                    <v class="s_">
                        <g
                            lazyLoad
                            externalClass="s8"
                            :externalStyle="tools.getImageUrlListFor(item.imageUrlList) >= 3 ? 'width:230rpx' : 'width:348rpx'"
                            mode="aspectFill"
                            :src="item.imageUrlList[index]"
                            v-for="(imgItem, index) in tools.getImageUrlListFor(item.imageUrlList)"
                            :key="index"
                        ></g>
                    </v>
                    <v class="s_">
                        <g
                            lazyLoad
                            externalClass="s8"
                            :externalStyle="tools.getImageUrlListFor(item.imageUrlList) >= 3 || item.imageUrlList.length === 5 ? 'width:230rpx' : 'width:348rpx'"
                            mode="aspectFill"
                            :src="item.imageUrlList[index + (item.imageUrlList.length === 5 ? 2 : tools.getImageUrlListFor(item.imageUrlList))]"
                            v-for="(imgItem, index) in item.imageUrlList.length === 5 ? 3 : tools.getImageUrlListFor(item.imageUrlList)"
                            :key="index"
                        ></g>
                    </v>
                </v>
                <v class="gn">
                    <v class="t">{{ item.title }}</v>
                    <v class="dl">{{ item.subTitle }}</v>
                    <v class="s-">
                        <v class="ta">{{ item.fmtUpdatedAt }}发布</v>
                        <v class="right">
                            <v @tap.native.stop.prevent="moreOperate" class="f1" v-if="showOperate"></v>
                            <button @tap.stop.prevent="share" class="b-" :data-info="item" data-share-position="topic_feeds_item" data-share-type="topicActivity">
                                <v class="e1"></v>
                                分享
                            </button>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    externalClasses: ['external-class', 'top-class'],
    p: {
        item: [3, {}],
        showOperate: [2, false]
    },
    d: {},
    lifetimes: {
        attached() {}
    },
    m: {
        ng() {
            var { activityTopicNo: i } = this.item;
            (0, t.O)({
                url: t.L.topicActivity,
                params: {
                    activityTopicNo: i,
                    _x_rec_chain_src: '100002',
                    _x_sub_chain_src: 'topic_tab'
                }
            });
            this.$click({
                page_el_sn: 7556059,
                extParams: {
                    activity_topic_no: i
                }
            });
        },
        share(i) {
            var { info: a } = (0, t.g)(i);
            this.t('showTopicActivityShare', {
                info: a
            });
        },
        moreOperate() {
            this.t('showTopicActivityMoreOperate', {
                operateTopicAcitivityItem: this.item
            });
        }
    }
});
</script>
<style>
.item {
    background-color: #fff;
    border-radius: 8px;
    margin: 16rpx auto 0;
    overflow: hidden;
    width: 702rpx;
}
.item.p0 {
    position: relative;
}
.item.p0::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/74b6.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 36rpx;
}
.item .s6 {
    border-radius: 8px;
    line-height: 1;
    overflow: hidden;
}
.item .s6 .s7 {
    display: flex;
    justify-content: space-between;
}
.item .s6 .s7 .left,
.item .s6 .s7 .right {
    height: 300rpx;
}
.item .s6 .s7 .left {
    flex-shrink: 0;
    width: 702rpx;
}
.item .s6 .s7 .right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.item .s6 .s7 .right .s8 {
    height: 148rpx;
    width: 278rpx;
}
.item .s6 .s9 {
    flex-direction: column;
}
.item .s6 .s9,
.item .s6 .s9 .s_ {
    display: flex;
    justify-content: space-between;
}
.item .s6 .s9 .s_ {
    margin-bottom: 6rpx;
}
.item .s6 .s9 .s_ .s8 {
    height: 148rpx;
}
.item .s6 .gn {
    padding: 0 24rpx 24rpx;
}
.item .s6 .gn .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    padding-top: 32rpx;
}
.item .s6 .gn .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
}
.item .s6 .gn .s- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 20rpx;
}
.item .s6 .gn .s- .ta {
    color: #9c9c9c;
    font-size: 24rpx;
}
.item .s6 .gn .s- .right {
    display: flex;
}
.item .s6 .gn .s- .right .f1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ad14.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 64rpx 46rpx;
    color: #58595b;
    font-size: 26rpx;
    height: 46rpx;
    text-align: right;
    width: 64rpx;
}
.item .s6 .gn .s- .right .b- {
    align-items: center;
    background-color: initial;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    font-size: 26rpx;
    height: 46rpx;
    justify-content: center;
    margin-left: 32rpx;
    margin-right: 0;
    padding: 0 12rpx;
    width: auto;
}
.item .s6 .gn .s- .right .b- .e1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9520.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 28rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
.item .s6 .gn .s- .right .b-::after {
    border: none;
}
</style>
