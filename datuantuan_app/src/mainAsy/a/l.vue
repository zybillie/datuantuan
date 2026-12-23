<template>
    <view>
        <c @close="handleClose" :showClose="false">
            <v class="a4c">
                <block v-if="bizToastData.type === 1">
                    <a src="wx/7e48" vClass="a4g" v-if="bizToastData.conference === 2"></a>
                    <a src="wx/4b43" vClass=" a4g adn" v-else></a>
                </block>
                <block v-else>
                    <a src="wx/c251" vClass="a4g adn" v-if="bizToastData.conference === 2"></a>
                    <a src="wx/4215" vClass=" a4g adn" v-else></a>
                </block>
                <v @tap.native="handleClose" class="g0"></v>
                <v @tap.native="tM" class="btn"></v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        bizToastData: [3, {}]
    },
    d: {
        level: 3
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        handleClose() {
            this.t('close');
        },
        tM() {
            this.handleClose();
            (0, t.O)({
                url: t.L.summerRankActivity
            });
        }
    }
});
</script>
<style>
.a4c {
    position: relative;
    width: 586rpx;
}
.g0 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0de2.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 0;
    top: -80rpx;
    width: 48rpx;
}
.a4g {
    display: block;
    height: 644rpx;
    width: 586rpx;
}
.adn {
    height: 772rpx;
}
.btn {
    bottom: 32rpx;
    height: 100rpx;
    left: 32rpx;
    position: absolute;
    right: 32rpx;
}
</style>
