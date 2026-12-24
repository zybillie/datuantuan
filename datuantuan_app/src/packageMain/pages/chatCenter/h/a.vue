<template>
    <view>
        <v class="footer-container" v-if="show">
            <v class="gze">
                <text>已选{{ selectNum }}个（最多可选{{ totalNum }}个）</text>
            </v>
            <v class="ha">
                <v @tap.native="cancel" class="bh1">取消</v>
                <v @tap.native="Lq" class="hk" :style="selectNum === 0 ? 'opacity:0.5' : ''">批量转移</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var t = require('../../../../c');
require('../../../../n/bh/a');
(0, t.p)({
    p: {
        show: [
            2,
            false,
            function (e) {
                if (e) {
                    t.w.hideTabBar({});
                } else {
                    t.w.showTabBar({});
                }
            }
        ],
        transferChatSelected: [
            4,
            [],
            function (t) {
                this.s({
                    selectNum: t.length
                });
            }
        ],
        transferSize: [
            1,
            0,
            function (t) {
                this.s({
                    totalNum: t
                });
            }
        ]
    },
    d: {
        selectNum: 0,
        totalNum: 50
    },
    m: {
        cancel() {
            this.t('cancel');
        },
        Lq() {
            if (this.selectNum > 0) {
                this.t('confirm');
            }
        }
    }
});
</script>
<style></style>
