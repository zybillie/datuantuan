<template>
    <view>
        <v class="hwh">
            <j externalClass="h" :src="chatItem.avatar"></j>
            <v class="f6">
                <v class="j">
                    <wt exClsHighlight="a4t" :keyword="keyword" :text="chatItem.nickname"></wt>
                </v>
                <v class="ev" v-if="hasRightArrow"></v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import wt from '../../../../e/b4/g/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        chatItem: [3, {}],
        keyword: [0, ''],
        hasRightArrow: [2, false]
    },
    d: {}
});
</script>
<style>
.hwh {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 128rpx;
    padding-left: 32rpx;
    width: 100%;
}
.hwh .h {
    border-radius: 8rpx;
    height: 80rpx;
    margin-right: 24rpx;
    width: 80rpx;
}
.a4t {
    color: var(--theme-color-green, #07c160);
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/68bb.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-right: 34rpx;
    width: 24rpx;
}
.f6 {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: row;
    height: 100%;
    justify-content: space-between;
}
.j {
    color: #151516;
    font-size: 34rpx;
    line-height: 36rpx;
    max-width: 540rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
