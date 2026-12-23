<template>
    <view>
        <v :class="'a1e ' + (showPCLinkPrompt ? 'a1h' : '')">
            <v
                @tap.native="changeTab($event, { tab: item.tabKey })"
                :class="'a1f ' + (item.tabKey === selectTabKey ? 'a1g' : '')"
                :data-tab="item.tabKey"
                v-for="(item, index) in tabBarList"
                :key="index"
            >
                {{ item.value }}
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var a = require('../../c');
(0, a.p)({
    p: {
        tabBarList: [4, []],
        selectTabKey: [0, ''],
        showPCLinkPrompt: [2, false]
    },
    m: {
        changeTab(t) {
            var e = (0, a.g)(t, 'tab');
            this.t('onChangeTab', {
                tab: e
            });
        }
    }
});
</script>
<style>
.a1e {
    background-color: #f4f4f4;
    box-sizing: border-box;
    height: 100%;
    overflow-y: auto;
    padding-bottom: calc(304rpx + env(safe-area-inset-bottom));
    width: 178rpx;
    z-index: 10;
}
.a1e .a1f {
    color: #151516;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
    overflow: hidden;
    padding: 0 2rpx 0 4rpx;
    position: relative;
    text-align: center;
}
.a1e .a1f.a1g {
    background: #fff;
    color: var(--theme-color-green, #07c160);
}
.a1e .a1f.a1g::before {
    background: var(--theme-color-green, #07c160);
    content: '';
    height: 96rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 8rpx;
}
.a1h {
    padding-top: 414rpx;
}
</style>
