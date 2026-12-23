<template>
    <view>
        <p slow @close="handleClose" :show="showPromisePanel" title="安心卖承诺">
            <v class="ekd" slot="body">
                <scroll-view scrollY class="ekc">
                    <v class="eke">
                        <v class="dxv">
                            <v class="ayf"></v>
                            <v class="ekf">
                                <v class="ekg">押金保障</v>
                                <v class="ekh">明星团长已缴纳押金，保障履行发货和售后承诺</v>
                            </v>
                        </v>
                        <v class="dxv">
                            <v class="ayf"></v>
                            <v class="ekf">
                                <v class="ekg">发货承诺</v>
                                <v class="ekh">明星团商品最晚72小时内发货并上传物流单号</v>
                            </v>
                        </v>
                        <v class="dxv">
                            <v class="ayf"></v>
                            <v class="ekf">
                                <v class="ekg">品质保障</v>
                                <v class="ekh">品质优选，品牌授权保障</v>
                            </v>
                        </v>
                        <v class="dxv">
                            <v class="ayf"></v>
                            <v class="ekf">
                                <v class="ekg">售后无忧</v>
                                <v class="ekh">如有任何疑问，添加微信联系我们解决</v>
                            </v>
                        </v>
                    </v>
                    <v class="ekk">
                        <v class="cj">扫码添加官方微信进群</v>
                        <v class="ed-">
                            <v class="ekl">
                                <a src="/static/packageHelpSell/c/a/wx/9288.png" vClass="hu" :webp="false"></a>
                                <a src="/static/packageHelpSell/c/a/wx/5619.png" vClass="ekm" :webp="false"></a>
                                <a src="/static/packageHelpSell/c/a/wx/711a.png" vClass="hu" :webp="false"></a>
                                <a src="/static/packageHelpSell/c/a/wx/5619.png" vClass="ekm" :webp="false"></a>
                                <a src="/static/packageHelpSell/c/a/wx/306f.png" vClass="hu" :webp="false"></a>
                            </v>
                            <v class="ekn">
                                <v>
                                    保存二维码
                                    <v></v>
                                    到相册
                                </v>
                                <v>
                                    点击微信右
                                    <v></v>
                                    上角扫一扫
                                </v>
                                <v>
                                    回复
                                    <text class="an6">明星团长</text>
                                    <v></v>
                                    添加微信
                                </v>
                            </v>
                        </v>
                        <v class="m1">
                            <a noProcessUrl @tap.native="handlePreviewImage" :src="qrCodeUrl" vClass="ak2" :webp="false"></a>
                        </v>
                    </v>
                </scroll-view>
                <v class="eki">
                    <v @tap.native="Hz" class="ekj">保存二维码</v>
                    <t></t>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import t from '../../../e/b4/a/a';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        showPromisePanel: [2, false],
        qrCodeUrl: [0, '']
    },
    d: {},
    m: {
        handleClose() {
            this.t('onClose');
        },
        handlePreviewImage() {
            var { qrCodeUrl: e } = this;
            uni.previewImage({
                current: e,
                urls: [e]
            });
        },
        Hz() {
            (0, e.Q)(this.qrCodeUrl).catch(e.e);
        }
    }
});
</script>
<style>
.ekc {
    max-height: 986rpx;
}
.ekd {
    background: #fff;
}
.ekd .eke {
    padding: 32rpx 0 36rpx;
    width: 100%;
}
.ekd .eke .dxv {
    align-items: center;
    display: flex;
    margin-bottom: 40rpx;
    padding: 0 32rpx;
}
.ekd .eke .dxv:last-child {
    margin-bottom: 0;
}
.ekd .eke .dxv .ayf {
    background-size: cover;
    height: 80rpx;
    margin-right: 16rpx;
    width: 80rpx;
}
.ekd .eke .dxv:nth-child(1) .ayf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5441.png.slim.png');
}
.ekd .eke .dxv:nth-child(2) .ayf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2641.png.slim.png');
}
.ekd .eke .dxv:nth-child(3) .ayf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b08c.png.slim.png');
}
.ekd .eke .dxv:nth-child(4) .ayf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/de59.png.slim.png');
}
.ekd .eke .dxv .ekf .ekg {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-bottom: 16rpx;
}
.ekd .eke .dxv .ekf .ekh {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
}
.ekd .eki {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
    width: 100%;
}
.ekd .eki .ekj {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.ekk {
    margin: 0 auto;
    width: 580rpx;
}
.ekk .cj {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    text-align: center;
}
.ekk .ed- {
    padding: 28rpx 0 24rpx;
}
.ekk .ed- .ekl {
    align-items: center;
    display: flex;
    justify-content: space-around;
}
.ekk .ed- .ekl .hu {
    height: 76rpx;
    width: 76rpx;
}
.ekk .ed- .ekl .ekm {
    height: 10rpx;
    width: 46rpx;
}
.ekk .ed- .ekn {
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 36rpx;
    margin-right: -6rpx;
    margin-top: 12rpx;
}
.ekk .ed- .ekn v,
.ekk .ed- .ekn view {
    text-align: center;
}
.ekk .ed- .ekn .an6 {
    color: #ff6722;
}
.ekk .m1 {
    padding-bottom: 26rpx;
}
.ekk .m1 .ak2 {
    display: block;
    height: 212rpx;
    margin: 0 auto;
    width: 212rpx;
}
</style>
