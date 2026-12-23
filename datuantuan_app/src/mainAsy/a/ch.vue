<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="bax">
                <v @tap.native="subscribe" class="bay"></v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        bizToastData: [3, {}]
    },
    d: {},
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        close() {
            this.t('close');
        },
        subscribe() {
            var s = (0, t.k)(this.bizToastData, 'jumpUrl');
            (0, t.O)({
                url: t.L.web,
                params: {
                    src: s
                }
            });
            this.t('close');
        }
    }
});
</script>
<style>
.bax {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/025b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 748rpx;
    width: 590rpx;
}
.bax .bay {
    bottom: 48rpx;
    height: 89rpx;
    left: 0rpx;
    position: absolute;
    width: 590rpx;
}
</style>
