<template>
    <view>
        <c useDefaultBg @close="handleClose" closeType="inner">
            <v class="o">
                <v class="cqp"></v>
                <v class="dl">
                    <a mode="aspectFill" :src="nextManager.avatar" vClass="h" v-if="nextManager.avatar"></a>
                    <text class="j">{{ nextManager.nickname }}</text>
                    <text>暂未签署</text>
                    <text @tap.stop.prevent="rB" class="cnt">{{ PROTOCOL_NAME[PROTOCOL_TYPE.ktt_helpsell] }}</text>
                    <text v-if="isExchange">，导致更换失败。请先移除当前管理员再向新管理员发送邀请</text>
                    <text v-else>，请发送邀请给管理员</text>
                </v>
                <button @tap="Fo" class="lm" v-if="isExchange">移除当前管理员</button>
                <button class="lm" openType="share" v-else>发送邀请</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        nextManager: [3, {}],
        isExchange: [2, false]
    },
    d: {
        PROTOCOL_NAME: e.cv,
        PROTOCOL_TYPE: e.a6
    },
    m: {
        handleClose() {
            this.t('close');
        },
        rB() {
            (0, e.a5)(e.a6.ktt_helpsell);
        },
        Fo() {
            this.t('deleteManager');
        }
    }
});
</script>
<style>
.o {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 40rpx;
}
.cqp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d618.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 96rpx;
    width: 96rpx;
}
.dl {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 26rpx;
    width: 100%;
}
.dl .h {
    border-radius: 4rpx;
    display: inline-block;
    height: 40rpx;
    margin-right: 8rpx;
    vertical-align: top;
    width: 40rpx;
}
.dl .j {
    color: #58595b;
    margin-right: 10rpx;
    max-width: 180rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dl .cnt {
    color: var(--theme-color-green, #07c160);
}
.lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 90rpx;
    margin-top: 40rpx;
    width: 100%;
}
.lm,
.lm::after {
    border: none;
}
</style>
