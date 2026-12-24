<template>
    <view>
        <e @onImpr="handleImpr">
            <v class="gm">
                <v class="left"></v>
                <v class="h9"></v>
                <v @tap.native="aeA" class="right">反馈与建议</v>
            </v>
        </e>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../e/b1/b';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        collectionActivityNo: [0, ''],
        ownerUserNo: [0, '']
    },
    m: {
        aeA() {
            var { collectionActivityNo: i, ownerUserNo: o } = this;
            this.$click({
                page_el_sn: 3316431
            });
            (0, e.O)({
                url: e.L.feedBack,
                params: {
                    collection_activity_no: i,
                    owner_user_no: o
                }
            });
        },
        handleImpr() {
            this.$impr({
                page_el_sn: 3316431
            });
        }
    }
});
</script>
<style>
.gm {
    align-items: center;
    display: flex;
    margin: 40rpx 0;
}
.gm .h9 {
    background-color: rgba(0, 0, 0, 0.08);
    height: 38rpx;
    width: 1px;
}
.gm .left {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5349.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
}
.gm .left,
.gm .right {
    flex: 1;
    text-align: center;
    width: 50%;
}
.gm .right {
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    line-height: 48rpx;
}
</style>
