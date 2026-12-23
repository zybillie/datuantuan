<template>
    <view>
        <c @close="close">
            <v class="a60">
                <v @tap.native="handleConfirm($event, { tagId: 'dialog' })" class="dn" id="dialog"></v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    b: [t.x],
    p: {
        bizToastData: [3, {}]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        close() {
            this.t('close');
        },
        handleConfirm() {
            var { bizToastData: e } = this;
            var { startTs: s, endTs: i, loopEndTs: a, title: o, desc: r } = e || {};
            if (!(s && i && a && o && r)) {
                this.close();
                return this.$showToast({
                    title: '缺少关键参数，请稍后重试'
                });
            }
            (0, t.f9)({
                startTime: s / 1000,
                endTime: i / 1000,
                repeatEndTime: a / 1000,
                title: o,
                description: r,
                success: () => {
                    this.close();
                    this.setCloudStorage({
                        scene: 73,
                        data: '1'
                    });
                }
            });
        }
    }
});
</script>
<style>
.a60 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9a27.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 780rpx;
    position: relative;
    width: 582rpx;
}
.a60 .dn {
    height: 86rpx;
    left: 58rpx;
    position: absolute;
    top: 650rpx;
    width: 468rpx;
}
</style>
