<template>
    <view>
        <c @close="close" :canBgClose="false" closeType="inner">
            <v class="ak3">
                <g externalClass="ih" :src="poster"></g>
                <v class="pg">
                    <v @tap.native="downloadPoster" class="ban">保存图片</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../../e/b4/e/a';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var t = require('../../../../../c');
(0, t.p)({
    p: {
        poster: [0, '']
    },
    lifetimes: {
        attached() {
            this.downloadPoster = (0, t.t)(this.downloadPoster);
        }
    },
    m: {
        close() {
            this.t('close');
        },
        downloadPoster() {
            var { poster: s } = this;
            if (s) {
                (0, t.Q)(s);
            }
        }
    }
});
</script>
<style>
.ak3 {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    width: 580rpx;
}
.ak3 .ih {
    display: block;
    height: 612rpx;
    width: 100%;
}
.ak3 .pg {
    margin-top: -32rpx;
    padding: 0 40rpx 40rpx;
}
.ak3 .ban {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
