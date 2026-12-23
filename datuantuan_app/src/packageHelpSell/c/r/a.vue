<template>
    <view>
        <v class="a1e" :style="style">
            <v
                @tap.native="changeTab($event, { index, tab: item.tabKey })"
                :class="'a1f ' + (item.tabKey == selectTabKey ? 'a1g' : '')"
                :data-index="index"
                :data-tab="item.tabKey"
                :style="item.style + (item.tabKey == selectTabKey ? item.activeStyle : '')"
                v-for="(item, index) in tabBarList"
                :key="index"
            >
                <a :externalStyle="item.iconStyle" :src="item.icon" :webp="false" v-if="item.icon"></a>

                {{ item.value }}
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../e/bv/e';
var a = require('../../../c');
(0, a.p)({
    p: {
        tabBarList: [4, []],
        selectTabKey: [0, ''],
        style: [0, '']
    },
    m: {
        changeTab(e) {
            var { tab: t, index: b } = (0, a.g)(e);
            this.t('onChangeTab', {
                tab: t,
                index: b
            });
        }
    }
});
</script>
<style>
.a1e {
    background-color: #f0f0f0;
    box-sizing: border-box;
    height: 100%;
    overflow-y: auto;
}
.a1e .a1f {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 40rpx;
    min-width: 0;
    padding: 24rpx;
    position: relative;
    text-align: center;
    word-break: break-all;
}
.a1e .a1f.a1g {
    background: #fff;
    color: var(--theme-color-green, #07c160);
}
</style>
