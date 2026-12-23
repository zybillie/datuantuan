<template>
    <view>
        <c overHeader :canBgClose="false" :showClose="false">
            <v class="gk">
                <v @tap.native="handleClose" class="a70"></v>
                <v class="m1">
                    <a :src="qrCode"></a>
                </v>
                <v @tap.native="t4" class="a71">保存二维码</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {},
    d: {
        qrCode: 'https://promotion.pddpic.com/promo/ktt/wx/e136.png.slim.png'
    },
    lifetimes: {
        attached() {
            this.t3();
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        t3() {
            (0, t.bg)()
                .getConfig()
                .then((t) => {
                    var { officeGoodsLibraryQrCode: o = {} } = t || {};
                    var { value: e } = o || {};
                    if (e) {
                        this.s({
                            qrCode: e
                        });
                    }
                })
                .catch(t.e);
        },
        t4() {
            var { qrCode: o = '' } = this;
            (0, t.Q)(o).catch(t.e);
        },
        handleClose() {
            this.t('close');
        }
    }
});
</script>
<style>
.gk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c24b.png.slim.png');
    height: 1014rpx;
    position: relative;
    width: 100vw;
}
.gk,
.gk .a70 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.gk .a70 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/afd5.png.slim.png');
    height: 68rpx;
    right: 53rpx;
    top: 20rpx;
    width: 68rpx;
}
.gk .a70,
.gk .m1 {
    position: absolute;
}
.gk .m1 {
    bottom: 242rpx;
    height: 280rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 280rpx;
}
.gk .m1 > image {
    display: block;
    height: 100%;
    width: 100%;
}
.gk .a71 {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4d33.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: 84rpx;
    color: #744b14;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 100rpx;
    justify-content: center;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 450rpx;
}
</style>
