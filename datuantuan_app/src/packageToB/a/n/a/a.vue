<template>
    <view>
        <p show @close="close" title="选择订单状态">
            <v class="gm" slot="body">
                <v @tap.native="select($event, { item })" class="item" :data-item="item" v-for="(item, index) in list" :key="index">
                    <v class="d4">{{ item.text }}</v>

                    <v class="vr" v-if="selectedId === item.id"></v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        list: [4, []],
        selectedId: [0, '']
    },
    m: {
        close() {
            this.t('onClose');
        },
        select(t) {
            var { item: s } = (0, e.g)(t);
            this.t('onSelect', s.id);
        }
    }
});
</script>
<style>
.gm {
    background-color: #fff;
}
.item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 34rpx;
    height: 112rpx;
    justify-content: space-between;
    padding: 32rpx;
}
.vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/760a.png.slim.png');
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
</style>
