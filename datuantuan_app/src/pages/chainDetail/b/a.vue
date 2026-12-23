<template>
    <view>
        <v class="g9a" v-if="showIcon">
            <v @tap.native="ac2" class="cg external-class"></v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        wheelId: [0, ''],
        collectionActivityNo: [0, '']
    },
    d: {
        showIcon: true
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: e.a1.lwWidgetBEle,
                extParams: {
                    wheelId: this.wheelId
                }
            });
            this.t('fixedIconShow', {
                lwWidget: true
            });
        }
    },
    m: {
        ac1() {
            this.s({
                showIcon: false
            });
        },
        ac2() {
            this.$click({
                page_el_sn: e.a1.lwWidgetBEle,
                extParams: {
                    wheelId: this.wheelId
                }
            });
            var { wheelId: t, collectionActivityNo: l } = this;
            (0, e.O)({
                url: e.L.luckyWheel,
                params: {
                    wheel_id: t || '',
                    collection_activity_no: l || ''
                }
            });
        }
    }
});
</script>
<style>
.g9a {
    display: flex;
    justify-content: center;
}
.g9a .cg {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b50f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    width: 108rpx;
}
</style>
