<template>
    <view>
        <c @close="close" :showClose="false" styles="background: transparent;display: flex;flex-direction: column;align-items: center;top: 0;">
            <v class="dd" :style="'top: ' + (kttHeader.navBarHeightRpx + 504) + 'rpx'">
                <v class="hjt">
                    <v class="hju">
                        <v class="hjv">本月排名预测</v>
                        <v class="cwz">
                            <v class="cw1">设置地址，查看排名</v>
                            <v class="cw0"></v>
                            <v class="ev"></v>
                        </v>
                    </v>
                    <v class="cv5">
                        <v class="cv6">
                            <v class="t r7">全国：</v>
                            <v class="cv8">100万+</v>
                            <v class="cv9 cv_"></v>
                        </v>
                    </v>
                    <a src="/static/packageCenter/pages/areaRankLabelSet/c/wx/e8bf.png" vClass="hjw"></a>
                </v>
                <a src="/static/packageCenter/pages/areaRankLabelSet/c/wx/d088.png" vClass="hjx"></a>
                <v class="vn">设置区域后才可查看您的排名哦～</v>
                <v @tap.native="close" class="aa">我知道了</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    d: {},
    p: {
        kttHeader: [3, {}]
    },
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.dd {
    align-items: center;
    display: flex;
    flex-direction: column;
    position: fixed;
}
.dd .hjt {
    background-color: #fff;
    border-radius: 16rpx;
    height: 152rpx;
    padding: 32rpx;
    width: 750rpx;
}
.dd .hju {
    align-items: center;
    display: flex;
    height: 40rpx;
    justify-content: space-between;
}
.dd .hjv {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.dd .cwz {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.dd .cwz .cw0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b4eb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 4rpx;
    width: 40rpx;
}
.dd .cwz .cw1 {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-right: 4rpx;
}
.dd .cwz .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 24rpx;
}
.dd .cv5 {
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 27rpx;
    position: relative;
}
.dd .cv5,
.dd .cv5 .cv6 {
    align-items: center;
    display: flex;
}
.dd .cv5 .t {
    color: #9c9c9c;
}
.dd .cv5 .r7 {
    max-width: 156rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dd .cv5 .cv8 {
    color: #58595b;
}
.dd .cv9 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
.dd .cv_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1214.png.slim.png');
}
.dd .hjw {
    height: 132rpx;
    position: absolute;
    right: 12rpx;
    top: 20rpx;
    width: 132rpx;
}
.dd .hjx {
    height: 70rpx;
    margin-top: 16rpx;
    width: 26rpx;
}
.dd .vn {
    color: #fff;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-top: 30rpx;
}
.dd .aa {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    margin-top: 40rpx;
    width: 246rpx;
}
</style>
