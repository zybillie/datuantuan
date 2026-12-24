<template>
    <view>
        <v class="amy">
            <v class="customer-remark fsm" v-if="item.buyerMemo">
                <v class="am0">
                    <text class="h-0">团员备注：</text>
                    <text class="ezy">{{ item.buyerMemo }}</text>
                </v>
                <v class="am2"></v>
                <v @tap.native="oi" class="aj4"></v>
            </v>
            <v @tap.native="parseEventDynamicCode($event, canEditRemark ? 'showRemarkDialog' : '')" class="owner-remark fsm" :data-is-private="false">
                <v class="am0">
                    <text class="h-0">团长备注：</text>
                    <text :class="item.businessNote ? 'ezy' : ''">{{ item.businessNote || '暂无' }}</text>
                </v>
                <block v-if="canEditRemark">
                    <v class="am2"></v>
                    <v class="zj"></v>
                </block>
            </v>
            <c_ :businessRemarkMediaList="item.businessRemarkMediaList"></c_>
            <v data-is-private @tap.native="parseEventDynamicCode($event, canEditRemark ? 'showRemarkDialog' : '')" class="fsm" v-if="item.secretRemark">
                <v class="am0">
                    <text class="h-0">团长私密备注：</text>
                    <text :class="item.secretRemark ? 'ezy' : ''">{{ item.secretRemark }}</text>
                </v>
                <block v-if="canEditRemark">
                    <v class="am2"></v>
                    <v class="zj"></v>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import c_ from '../../../../../e/s/a';
import __wtu_imp_a from '../../../../../e/bv/e';
var a = require('../../../../../c');
require('../../../../../n/bh/a');
(0, a.p)({
    p: {
        item: [3, {}],
        canEditRemark: [2, false]
    },
    d: {},
    m: {
        oi() {
            var { item: i } = this;
            this.$click({
                page_el_sn: 3461812
            });
            if (null == i ? void 0 : i.buyerMemo) {
                (0, a.P)({
                    data: i && i.buyerMemo
                });
            }
        },
        showRemarkDialog(i) {
            var { isPrivate: e } = (0, a.g)(i);
            var { canEditRemark: r } = this;
            if (r) {
                this.t('showRemarkDialog', {
                    isPrivate: e
                });
            }
        }
    }
});
</script>
<style>
.amy {
    word-break: break-all;
}
.amy .am2 {
    background-color: rgba(0, 0, 0, 0.04);
    flex-shrink: 0;
    height: 26rpx;
    margin: 4rpx 24rpx;
    width: 1px;
}
.amy .aj4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7f47.png.slim.png');
}
.amy .aj4,
.amy .zj {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 34rpx;
    width: 34rpx;
}
.amy .zj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c314.png.slim.png');
}
.amy .fsm {
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 34rpx;
}
.amy .fsm:not(:last-child) {
    margin-bottom: 16rpx;
}
.amy .fsm .am0 {
    flex-grow: 1;
    overflow: hidden;
}
.amy .fsm .am0 .h-0 {
    white-space: nowrap;
}
.amy .fsm .am0 .ezy {
    color: #ff6722;
}
</style>
