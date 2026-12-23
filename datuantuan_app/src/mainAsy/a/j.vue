<template>
    <view>
        <c @close="handleClose" :showClose="false">
            <v class="a4c">
                <a :externalStyle="prizeInfo.style" :src="prizeInfo.url" vClass="a4g"></a>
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
var o = {
    1: {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/0ffe.png.slim.png'
    },
    2: {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/86e9.png.slim.png'
    },
    3: {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/7818.png.slim.png'
    },
    4: {
        url: 'https://promotion.pddpic.com/promo/ktt/wx/c542.png.slim.png'
    }
};
(0, t.p)({
    p: {
        bizToastData: [
            3,
            {},
            function (t) {
                var { conferenceId: p } = t;
                this.s({
                    prizeInfo: o[p]
                });
            }
        ]
    },
    d: {
        prizeInfo: {}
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
    width: 100%;
}
.btn {
    bottom: 32rpx;
    height: 100rpx;
    left: 32rpx;
    position: absolute;
    right: 32rpx;
}
</style>
