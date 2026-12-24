<template>
    <view>
        <c useDefaultBg @close="closeDialog" :showClose="false">
            <v class="v2 add-custom-dialog-container">
                <v class="cj">确认重置所有填写项目吗?</v>
                <v class="eml">自定义填写项将被清空</v>
                <v class="blg">
                    <v @tap.native="handleConfirm" class="uo">确认重置</v>
                    <v @tap.native="closeDialog" class="a76">暂不重置</v>
                </v>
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
    lifetimes: {},
    m: {
        closeDialog() {
            this.t('close');
        },
        handleConfirm() {
            this.t('confirm');
        }
    }
});
</script>
<style>
.v2 {
    display: flex;
    flex-direction: column;
    padding: 48rpx 0 0;
}
.v2 .cj {
    color: #151516;
    font-size: 34rpx;
}
.v2 .cj,
.v2 .eml {
    text-align: center;
}
.v2 .eml {
    color: #9c9c9c;
    font-size: 30rpx;
    margin: 24rpx 0 64rpx;
}
.v2 .blg {
    align-items: flex-start;
    border-top: 1rpx solid #ececec;
    display: flex;
    font-size: 34rpx;
    height: 92rpx;
    justify-content: flex-start;
    width: 100%;
}
.v2 .blg .uo {
    border-right: 1rpx solid #ececec;
    color: #9c9c9c;
}
.v2 .blg .a76,
.v2 .blg .uo {
    flex: 1;
    line-height: 92rpx;
    text-align: center;
}
.v2 .blg .a76 {
    color: var(--theme-color-green, #07c160);
}
</style>
