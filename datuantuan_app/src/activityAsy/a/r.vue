<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="replyContent" v-if="false">
            <block v-if="replyInfo.replyUserInfo && (replyInfo.replyUserInfo.avatar || replyInfo.replyUserInfo.nickName)">
                <v class="gh" v-if="replyInfo.replyUserInfo.avatar">
                    <j externalClass="h" :src="replyInfo.replyUserInfo.avatar"></j>
                </v>
                <text class="j" v-if="replyInfo.replyUserInfo.nickName">{{ replyInfo.replyUserInfo.nickName }}</text>
                <v class="gi">
                    <v>团长</v>
                </v>
                <text>：</text>
            </block>
            {{ replyInfo.replyContent }}
        </block>
        <v :class="'gg ' + (useBubbleTheme ? 'gj' : '')" v-if="replyInfo && replyInfo.replyContent">
            <o color="#58595B" :fontSizeRpx="28" :lineHeightRpx="44">
                <v slot="content" style="display: inline">
                    <!-- parse <template is="replyContent" :data="{replyInfo:replyInfo}"></template> -->
                    <block name="replyContent">
                        <block v-if="replyInfo.replyUserInfo && (replyInfo.replyUserInfo.avatar || replyInfo.replyUserInfo.nickName)">
                            <v class="gh" v-if="replyInfo.replyUserInfo.avatar">
                                <j externalClass="h" :src="replyInfo.replyUserInfo.avatar"></j>
                            </v>
                            <text class="j" v-if="replyInfo.replyUserInfo.nickName">{{ replyInfo.replyUserInfo.nickName }}</text>
                            <v class="gi">
                                <v>团长</v>
                            </v>
                            <text>：</text>
                        </block>
                        {{ replyInfo.replyContent }}
                    </block>
                </v>
                <v slot="content-observer" style="display: inline">
                    <!-- parse <template is="replyContent" :data="{replyInfo:replyInfo}"></template> -->
                    <block name="replyContent" v-if="false">
                        <block v-if="replyInfo.replyUserInfo && (replyInfo.replyUserInfo.avatar || replyInfo.replyUserInfo.nickName)">
                            <v class="gh" v-if="replyInfo.replyUserInfo.avatar">
                                <j externalClass="h" :src="replyInfo.replyUserInfo.avatar"></j>
                            </v>
                            <text class="j" v-if="replyInfo.replyUserInfo.nickName">{{ replyInfo.replyUserInfo.nickName }}</text>
                            <v class="gi">
                                <v>团长</v>
                            </v>
                            <text>：</text>
                        </block>
                        {{ replyInfo.replyContent }}
                    </block>
                </v>
            </o>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import o from '../$/es';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        replyInfo: [3, {}],
        useBubbleTheme: [2, true]
    },
    d: {
        postOrderInfo: {},
        total: 0,
        waitCopyMaterialNum: 0
    }
});
</script>
<style>
.gg {
    color: #58595b;
    font-size: 28rpx;
    line-height: 44rpx;
    margin-top: 12rpx;
    width: 100%;
}
.gg,
.gg .gh {
    position: relative;
}
.gg .gh {
    display: inline-block;
    height: 0;
    margin-right: 8rpx;
    vertical-align: middle;
    width: 36rpx;
}
.gg .gh .h {
    border-radius: 4rpx;
    height: 36rpx;
    left: 0;
    position: absolute;
    top: 0;
    transform: translateY(-20rpx);
    width: 36rpx;
}
.gg .j {
    color: #9c9c9c;
    margin-right: 4rpx;
}
.gg .gi {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 4rpx;
    display: inline-block;
    height: 30rpx;
    transform: translateY(-2rpx);
    vertical-align: initial;
    width: 52rpx;
}
.gg .gi v,
.gg .gi view {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 22rpx;
    height: 100%;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.gg.gj {
    background-color: #f7f7f7;
    border-radius: 8rpx;
    margin-top: 24rpx;
    padding: 16rpx 18rpx;
    position: relative;
    width: 100%;
}
.gg.gj::before {
    border: 16rpx solid transparent;
    border-bottom-color: #f7f7f7;
    content: '';
    left: 54rpx;
    position: absolute;
    top: 0;
    transform: translateY(-100%);
}
@import '@/activityAsy/a/r.css';
</style>
