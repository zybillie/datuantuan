<template>
    <view>
        <c @close="cancel" closeType="inner">
            <v class="gm">
                <a src="wx/540e" vClass="gp"></a>
                <v class="d4">明星团可延长曝光啦！</v>
                <v class="dl">您的{{ extendNum }}个明星团数据较好，可申请延长曝光时间</v>
                <a @tap.native.stop.prevent="confirm" src="wx/83eb" vClass="btn"></a>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        extendNum: [1, 0]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        cancel() {
            this.t('close');
        },
        confirm() {
            (0, e.O)({
                url: e.L.starManageCenter
            });
            this.cancel();
        }
    }
});
</script>
<style>
.gm {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 32rpx;
    text-align: center;
}
.gm .gp {
    height: 280rpx;
    width: 280rpx;
}
.gm .d4 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-top: 24rpx;
}
.gm .dl {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 20rpx;
}
.gm .btn {
    height: 90rpx;
    margin-top: 48rpx;
    width: 516rpx;
}
</style>
