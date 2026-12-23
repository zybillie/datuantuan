<template>
    <view>
        <c useDefaultBg @close="close" closeType="inner">
            <v class="bqr">
                <v class="t">
                    <a :src="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/2f87.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/d4c3.png.slim.png'"></a>
                    订阅成功
                </v>
                <v class="dl">快去逛逛团长有哪些爆款好物</v>
                <v class="gn">
                    <a
                        :src="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/1175.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/9879.png.slim.png'"
                        vClass="emz"
                    ></a>
                    <v class="ka">
                        当前共有
                        <text>{{ lookNum }}</text>
                        人在逛
                    </v>
                </v>
                <v @tap.native="Dm" class="btn">去逛逛</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {},
    d: {
        lookNum: 5
    },
    lifetimes: {
        attached() {
            var s = Math.floor(50000 * Math.random());
            this.s({
                lookNum: s < 5 ? 5 : s
            });
            this.$impr({
                page_el_sn: 9397898
            });
        }
    },
    m: {
        close() {
            this.t('close');
        },
        Dm() {
            this.$click({
                page_el_sn: 9397899
            });
            this.t('close', {
                isBuy: true
            });
        }
    }
});
</script>
<style>
.bqr {
    flex-direction: column;
    padding: 40rpx 0;
}
.bqr,
.bqr .t {
    align-items: center;
    display: flex;
}
.bqr .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
}
.bqr .t image {
    height: 38rpx;
    margin-right: 10rpx;
    width: 38rpx;
}
.bqr .dl {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.bqr .gn {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    height: 200rpx;
    margin-top: 32rpx;
    padding-top: 28rpx;
    width: 500rpx;
}
.bqr .gn .emz {
    height: 88rpx;
    width: 368rpx;
}
.bqr .gn .ka {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 20rpx;
}
.bqr .gn .ka text {
    color: #ff6722;
    font-weight: 700;
    margin: 0 4rpx;
}
.bqr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 32rpx;
    width: 500rpx;
}
</style>
