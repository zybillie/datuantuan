<template>
    <view>
        <c :canBgClose="false" :showClose="false">
            <v class="hor">
                <image class="hos" src="https://promotion.pddpic.com/promo/ktt/wx/047a.png.slim.png"></image>
                <v>重启团购中…</v>
                <v class="hot">
                    <v class="lz" :style="'width: ' + width + '%'"></v>
                </v>
                <swiper class="dl" :current="current">
                    <swiper-item>
                        <v>正在检查您的团购配置</v>
                    </swiper-item>
                    <swiper-item>
                        <v>正在为您累计商品销量，请耐心等待</v>
                    </swiper-item>
                    <swiper-item>
                        <v>团购重启即将完成，请稍后</v>
                    </swiper-item>
                </swiper>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    d: {
        width: 1,
        current: 0
    },
    timeout: 0,
    lifetimes: {
        ready() {
            this.s({
                width: 20
            });
            this.GH();
        },
        detached() {
            clearTimeout(this.timeout);
        }
    },
    m: {
        GH() {
            this.timeout = setTimeout(() => {
                var { width: t } = this;
                this.s({
                    width: Math.min(20 + 0.8 * t, 100),
                    current: Math.floor(t / 40)
                });
                this.GH();
            }, 1000);
        }
    }
});
</script>
<style>
.hor {
    color: #fff;
    font-size: 36rpx;
    line-height: 1;
    text-align: center;
    width: 500rpx;
}
.hor .hos {
    display: block;
    height: 96rpx;
    margin: 0 auto 24rpx;
    width: 96rpx;
}
.hor .hot {
    background: hsla(0, 0%, 100%, 0.23);
    border-radius: 10rpx;
    height: 16rpx;
    margin-top: 40rpx;
    position: relative;
}
.hor .hot .lz {
    background: #07c160;
    border-radius: 10rpx;
    bottom: 0;
    left: 0;
    position: absolute;
    top: 0;
    transition: width 1s ease-out;
}
.hor .dl {
    color: #fff;
    font-size: 24rpx;
    height: 24rpx;
    margin-top: 24rpx;
}
</style>
