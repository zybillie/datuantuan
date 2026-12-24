<template>
    <view>
        <c show @close="close" closeType="inner">
            <v class="bv1">
                <v class="t">
                    <v class="gp"></v>
                    口令复制成功
                </v>
                <v class="dd">
                    粘贴至外部渠道后，
                    <text class="yw">需引导用户</text>
                    在快团团小程序
                    <text class="yw">首页搜索框粘贴口令</text>
                    ，粘贴后才能跳转至对应页面
                </v>
                <v class="ba8"></v>
                <v @tap.native="close" class="lm">知道了</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../b4/e/a';
import a from '../../bv/e';
(0, require('../../../c').p)({
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style></style>
