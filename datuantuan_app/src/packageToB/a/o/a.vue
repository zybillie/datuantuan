<template>
    <view>
        <block v-if="buyersListMap[key].membersList.length">
            <v class="gfk">
                筛选结果
                <text class="gr">(以下列表不包含已取消的订单)</text>
            </v>
            <s @loadMore="handleLoadMore" :hasMore="buyersListMap[key].hasMore" :loading="buyersListMap[key].loading" noMoreText="没有更多了" :rootMargin="400">
                <v class="gfl">
                    <v
                        @tap.native="parseEventDynamicCode($event, item.noticeCount >= item.maxNoticeCount ? '' : 'ahJ')"
                        class="r8"
                        :data-index="index"
                        :data-item="item"
                        v-for="(item, index) in buyersListMap[key].membersList"
                        :key="index"
                    >
                        <v :class="'vr ' + (item.noticeCount >= item.maxNoticeCount ? 'ab' : item.checked ? 'lz' : '')"></v>

                        <v class="ack">
                            <v class="left">
                                <j externalClass="h" :src="item.avatar"></j>
                                <v class="j2">{{ item.nickName }}</v>
                            </v>
                            <v class="right">
                                <v class="abr" v-if="item.groupStatus === GROUP_STATUS.GROUP_BUYING || item.groupStatus === GROUP_STATUS.GROUP_BUY_FAIL">拼团未成功</v>
                                <v class="ah-">
                                    已发送
                                    <text>{{ item.noticeCount }}/{{ item.maxNoticeCount }}</text>
                                    次
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </s>
        </block>
    </view>
</template>

<script>
import s from '../../../e/b4/h/b';
import j from '../../../e/b6/b';
import a from '../../../e/bv/e';
var e = require('../../c');
var t = require('../../../c');
(0, t.p)({
    p: {
        buyersListMap: [3, {}],
        key: String
    },
    d: {
        GROUP_STATUS: e.G
    },
    m: {
        handleLoadMore() {
            this.t('onLoadMore');
        },
        ahJ(e) {
            var { index: i, item: o } = (0, t.g)(e);
            o.noticeCount >= o.maxNoticeCount ||
                this.t('onCheckboxChange', {
                    index: i,
                    checked: o.checked
                });
        }
    }
});
</script>
<style>
.gfk {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 112rpx;
    padding: 0 32rpx;
}
.gfk .gr {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    margin-left: 8rpx;
}
.gfl {
    background: #fff;
}
.gfl .r8 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 116rpx;
    padding: 0 32rpx;
}
.gfl .r8:last-child {
    border-bottom: none;
}
.gfl .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d38b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 36rpx;
    width: 36rpx;
}
.gfl .vr.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b744.png.slim.png');
}
.gfl .vr.ab {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1945.png.slim.png');
}
.gfl .ack {
    flex: 1;
    justify-content: space-between;
    margin-left: 32rpx;
}
.gfl .ack,
.gfl .ack .left {
    align-items: center;
    display: flex;
    min-width: 0rpx;
}
.gfl .ack .left .j2 {
    color: #151516;
    font-size: 28rpx;
    margin-left: 20rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.gfl .ack .left .h {
    border-radius: 8rpx;
    height: 60rpx;
    width: 60rpx;
}
.gfl .ack .right {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    margin-left: 36rpx;
}
.gfl .ack .right .abr {
    background-color: #ff6722;
    border-radius: 4rpx;
    color: #fff;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-right: 24rpx;
    padding: 4rpx;
}
.gfl .ack .right .ah- {
    color: #151516;
    font-size: 28rpx;
    text-align-last: justify;
    width: 160rpx;
}
.gfl .ack .right .ah- text {
    color: var(--theme-color-green, #07c160);
}
</style>
