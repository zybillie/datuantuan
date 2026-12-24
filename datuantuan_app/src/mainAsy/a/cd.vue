<template>
    <view>
        <c @close="onClose" :showClose="false">
            <v class="a-8">
                <v @tap.native="onClose" class="bq"></v>
                <v class="a-9">
                    分享群聊时，
                    <text class="a-_">打开群待办</text>
                </v>
                <v class="a--">
                    <v>只有群主和管理员才有此功能</v>
                    <v @tap.native="vg" class="baa">
                        <v class="bab">了解更多</v>
                        <v class="bac"></v>
                    </v>
                </v>
                <v class="bad"></v>
                <button @tap.stop.prevent="onConfirm" class="a4p" :data-info="groupGuideShareInfo" :data-type="type" openType="share">知道了</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var o = require('../../c');
(0, o.p)({
    p: {
        groupGuideShareInfo: [3, null],
        type: [0, '']
    },
    m: {
        vg() {
            (0, o.O)({
                url: o.L.groupTool
            });
        },
        onClose() {
            this.t('close');
        },
        onConfirm() {
            this.t('confirm');
        }
    },
    lifetimes: {}
});
</script>
<style>
.a-8 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: 826rpx;
    justify-content: center;
    padding: 48rpx 32rpx;
    position: relative;
    width: 590rpx;
}
.a-8 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7d42.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 24rpx;
}
.a-8 .a-9 {
    font-size: 34rpx;
    font-weight: 500;
}
.a-8 .a-9 .a-_ {
    color: #ff793d;
}
.a-8 .a-- {
    color: #151516;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    margin-top: 24rpx;
    width: 494rpx;
}
.a-8 .a-- .baa {
    align-items: center;
    display: flex;
}
.a-8 .a-- .baa .bab {
    color: #9c9c9c;
}
.a-8 .a-- .baa .bac {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2f6f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    width: 22rpx;
}
.a-8 .bad {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2bdb.png.slim.png');
    background-repeat: no-repeat;
    background-size: 494rpx 500rpx;
    height: 500rpx;
    margin-top: 20rpx;
    width: 494rpx;
}
.a-8 .a4p {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin-top: 36rpx;
    width: 100%;
}
</style>
