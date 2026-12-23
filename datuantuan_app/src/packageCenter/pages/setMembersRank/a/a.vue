<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="yo">
                <v class="t">确认关闭会员功能吗？</v>
                <v class="dfa">
                    <v class="c33">
                        <v class="ly"></v>
                        <v class="dd">功能关闭后，所有会员身份会取消</v>
                    </v>
                    <v class="c33">
                        <v class="ly"></v>
                        <v class="dd">功能关闭后，团员下单不会获得成长值</v>
                    </v>
                    <v class="c33">
                        <v class="ly"></v>
                        <v class="dd">该操作会影响会员的购物体验</v>
                    </v>
                    <v class="c33">
                        <v class="ly"></v>
                        <v class="dd">建议您优先修改数值，尽量不关闭功能</v>
                    </v>
                </v>
            </v>
            <v class="lm">
                <v @tap.native="close" class="_">再想想</v>
                <v @tap.native="confirm" class="aa">确认关闭</v>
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
    padding: 48rpx 40rpx 0;
}
.yo .t {
    color: #151516;
    font-size: 34rpx;
    text-align: center;
}
.yo .dfa {
    margin-top: 24rpx;
}
.yo .dfa .c33 {
    align-items: center;
    display: flex;
}
.yo .dfa .c33 .ly {
    background-color: #58595b;
    border-radius: 50%;
    height: 6rpx;
    width: 6rpx;
}
.yo .dfa .c33 .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-left: 6rpx;
}
.lm {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    margin-top: 52rpx;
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
}
</style>
