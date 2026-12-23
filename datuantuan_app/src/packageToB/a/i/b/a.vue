<template>
    <view>
        <i showClose @close="close" @confirm="confirm" :confirmText="ended ? '联系客服' : '我知道了'" contentClass="lt" wrapClass="h1o">
            <v class="iv">
                <v class="t">
                    <v class="ccq"></v>
                </v>
                <v class="b7f">若供货团长12小时内未完成明星团订单售后，可联系专属客服售后</v>
                <v class="h1p" v-if="ended">点击下方按钮即可联系「专属客服」</v>
                <v class="h1p" v-else>
                    该订单
                    <cx @end="end" :endTime="endTime" externalClass="kd"></cx>
                    后可联系「专属客服」
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../../e/cl/b';
import cx from '../../../../e/0/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        endTime: [1]
    },
    d: {
        ended: false
    },
    m: {
        confirm() {
            if (this.ended) {
                this.t('concatService');
            }
            this.close();
        },
        close() {
            this.t('close');
        },
        end() {
            this.s({
                ended: true
            });
        }
    }
});
</script>
<style>
.h1o {
    overflow: hidden;
}
.lt {
    padding: 0 !important;
}
.iv {
    background-image: linear-gradient(179deg, #fffdf5, rgba(255, 249, 232, 0) 24%);
    flex-direction: column;
    padding: 40rpx;
}
.iv,
.iv .t {
    align-items: center;
    display: flex;
}
.iv .t {
    margin-bottom: 40rpx;
}
.iv .t .ccq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8249.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    width: 416rpx;
}
.iv .b7f {
    margin-bottom: 16rpx;
}
.iv .b7f,
.iv .h1p {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    text-align: center;
}
.iv .h1p {
    white-space: nowrap;
}
.iv .h1p .kd {
    color: #ff6722;
    font-size: 30rpx;
    line-height: 42rpx;
    margin: 0 10rpx;
}
</style>
