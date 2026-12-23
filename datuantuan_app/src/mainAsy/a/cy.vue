<template>
    <view>
        <p @close="vq" :show="showProxyListPanel" title="切换身份">
            <v class="bb1" slot="body">
                <scroll-view scrollY class="bb2">
                    <v @tap.native="set($event, { item })" class="bb3" :data-item="item" v-for="(item, index) in proxyList" :key="index">
                        <a :src="item.avatar" vClass="h"></a>

                        <v class="j">{{ ownSellRecord.nickname }}</v>

                        <v class="bb4" v-if="item.type === 1">创建者</v>

                        <v class="abm" v-else>管理员</v>

                        <v class="r0" v-if="item.isActive"></v>
                    </v>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        showProxyListPanel: [2, false],
        proxyList: [4, []]
    },
    componentId: t.al.proxySwitchPanel,
    d: {},
    m: {
        set(t) {
            var { item: e } = t.currentTarget.dataset;
            e.isActive || this.t('set', e);
        },
        vq() {
            this.t('close');
        }
    }
});
</script>
<style>
.bb1 {
    background-color: #fff;
    width: 100%;
}
.bb1 .bb2 {
    max-height: calc(80vh - 108rpx);
    min-height: 544rpx;
}
.bb1 .bb2 .bb3 {
    align-items: center;
    border-bottom: 2rpx solid #f4f4f4;
    display: flex;
    height: 92rpx;
    justify-content: flex-start;
    position: relative;
    width: 100%;
}
.bb1 .bb2 .bb3 .h {
    border-radius: 48rpx;
    height: 48rpx;
    margin-left: 40rpx;
    width: 48rpx;
}
.bb1 .bb2 .bb3 .j {
    color: #58595b;
    font-size: 30rpx;
    margin-left: 16rpx;
    max-width: 300rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bb1 .bb2 .bb3 .abm,
.bb1 .bb2 .bb3 .bb4 {
    background-color: rgba(7, 193, 96, 0.1);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-left: 12rpx;
    padding: 0 6rpx;
    text-align: center;
}
.bb1 .bb2 .bb3 .bb4 {
    background-color: rgba(255, 103, 34, 0.1);
    color: #ff6722;
}
.bb1 .bb2 .bb3 .r0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    position: absolute;
    right: 40rpx;
    top: 50%;
    transform: translateY(-50%);
    width: 30rpx;
}
</style>
