<template>
    <view>
        <c @close="N3" :showClose="false" v-if="show">
            <v class="ap5">
                <v class="aw2">
                    <v class="t">{{ '个人主页' }}</v>
                    <v class="dd" v-if="contentText">{{ contentText }}</v>
                </v>
                <v class="ha">
                    <v @tap.native="N3" class="a4p zx">取消</v>
                    <v @tap.native="hL" class="a4p zw">确认</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        show: [2, false],
        title: [0, ''],
        contentText: [0, '']
    },
    m: {
        N3() {
            this.t('close');
        },
        hL() {
            this.t('close');
            this.t('confirm');
        }
    }
});
</script>
<style>
.ap5 {
    background-color: #fff;
    border-radius: 20rpx;
    font-size: 34rpx;
    text-align: center;
    width: 580rpx;
}
.ap5 .aw2 {
    padding: 50rpx;
}
.ap5 .aw2 .t {
    color: #151516;
    font-weight: 700;
    line-height: 46rpx;
}
.ap5 .aw2 .dd {
    word-wrap: break-word;
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 12rpx;
}
.ap5 .ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
}
.ap5 .ha .a4p {
    align-items: center;
    display: flex;
    flex-grow: 1;
    height: 100%;
    justify-content: center;
}
.ap5 .ha .zx {
    color: #9c9c9c;
}
.ap5 .ha .zw {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
