<template>
    <view>
        <v @tap.native.stop.prevent="Uj" :class="'btn ' + (starInfo.chatEntranceCountDown > 0 ? 'b' : '') + ' external-class'" v-if="starInfo && starInfo.showChatEntrance">
            <v class="ge3"></v>
            专属客服
            <cx @end="handleEnd" :endTime="starInfo.endTime" externalClass="ge4" v-if="starInfo.chatEntranceCountDown > 0"></cx>
        </v>
        <to @close="Uk" @concatService="Uj" :endTime="starInfo && starInfo.endTime" v-if="showConcatStarServiceModal"></to>
    </view>
</template>

<script>
import cx from '../../../e/0/a';
import to from './b/a';
import __wtu_imp_a from '../../../e/bv/e';
var a = require('../../../c');
(0, a.p)({
    externalClasses: ['external-class'],
    p: {
        starInfo: [3, {}],
        parentOrderSn: [0, '']
    },
    d: {
        showConcatStarServiceModal: false
    },
    m: {
        Uj() {
            var { starInfo: t, parentOrderSn: r } = this;
            if ((null == t ? void 0 : t.chatEntranceCountDown) > 0) {
                this.s({
                    showConcatStarServiceModal: true
                });
            } else {
                if (r) {
                    (0, a.fL)('kttchat_chat_detail', {
                        direct_manual: 1,
                        star_parent_order_no: r,
                        star_sub_order_no: r
                    });
                }
            }
        },
        Uk() {
            this.s({
                showConcatStarServiceModal: false
            });
        },
        handleEnd() {
            this.t('end');
        }
    }
});
</script>
<style>
.btn {
    align-items: center;
    border: 1px solid rgba(126, 61, 0, 0.24);
    border-radius: 8rpx;
    color: #7e3d00;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 1;
    overflow: hidden;
    padding: 0 16rpx;
    position: relative;
}
.btn .ge3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0f0a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 4rpx;
    width: 32rpx;
}
.btn.b {
    opacity: 0.3;
}
.btn .ge4 {
    opacity: 0;
    pointer-events: none;
    position: absolute;
}
</style>
