<template>
    <view>
        <c @close="close" :showClose="false" v-if="showNoticeModal">
            <v class="a5p">
                <v class="abi">该品牌有新增商品，是否自动添加至团购内？</v>
                <v class="a6z">
                    <v @tap.native="close" class="btn u6">否</v>
                    <v @tap.native="confirm" class="btn lm">是</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        activityNo: [0, '']
    },
    d: {
        show: false,
        showNoticeModal: true,
        hasMore: true
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        close() {
            this.t('close');
        },
        confirm() {
            this.close();
            this.t('go2Edit');
        }
    }
});
</script>
<style>
.a5p {
    background: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    width: 590rpx;
}
.a5p .abi {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    margin-top: 20rpx;
    padding: 48rpx 32rpx;
    text-align: center;
}
.a5p .a6z {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 112rpx;
}
.a5p .a6z,
.a5p .a6z .btn {
    align-items: center;
    display: flex;
}
.a5p .a6z .btn {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 34rpx;
    height: 100%;
    justify-content: center;
}
.a5p .a6z .lm {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
    color: #07c160;
    font-weight: 700;
}
</style>
