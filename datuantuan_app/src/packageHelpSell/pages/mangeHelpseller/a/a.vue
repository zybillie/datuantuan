<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="yo">
                <v class="t">确认继续群发吗？</v>
                <v class="dfa">
                    <text>团购已结束</text>
                    ，群发次数过多可能会造成对帮卖团长的打扰
                </v>
            </v>
            <v class="lm">
                <v @tap.native="close" class="_">再想想</v>
                <v @tap.native="confirm" class="aa">继续群发</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {},
    d: {},
    attached() {},
    m: {
        close() {
            this.t('close');
        },
        confirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.yo {
    padding: 56rpx 44rpx 0;
}
.yo .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    text-align: center;
}
.yo .t text {
    color: #ff6722;
}
.yo .dfa {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
    text-align: center;
}
.yo .dfa text {
    color: #ff6722;
}
.lm {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    margin-top: 44rpx;
}
.lm,
.lm ._,
.lm .aa {
    align-items: center;
    display: flex;
}
.lm ._,
.lm .aa {
    font-size: 34rpx;
    height: 96rpx;
    justify-content: center;
    width: 50%;
}
.lm ._ {
    border-right: 1px solid rgba(0, 0, 0, 0.04);
    color: #9c9c9c;
}
.lm .aa {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
