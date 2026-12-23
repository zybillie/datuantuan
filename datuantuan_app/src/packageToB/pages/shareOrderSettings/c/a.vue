<template>
    <view>
        <p slow @close="close" :show="show" title="奖励有效期">
            <v class="br4" slot="body">
                <v @tap.native="onSelect($event, { type })" class="fl1" :data-type="type" v-for="(type, index) in validTimeTypeList" :key="index">
                    {{ VALID_TIME_TYPE_DESC[type] }}

                    <v class="bnh" v-if="activeType === type"></v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../c');
(0, e.p)({
    p: {
        show: Boolean,
        activeType: String
    },
    d: {
        VALID_TIME_TYPE_DESC: t.e8,
        validTimeTypeList: [t.e7.IN_30_DAYS, t.e7.IN_14_DAYS, t.e7.IN_7_DAYS, t.e7.NO_LIMIT]
    },
    m: {
        close() {
            this.t('close');
        },
        onSelect(t) {
            var { type: i } = (0, e.g)(t);
            this.t('change', {
                type: i
            });
            this.close();
        }
    }
});
</script>
<style>
.br4 {
    background-color: #fff;
    height: 30vh;
    width: 100%;
}
.br4 .fl1 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.br4 .fl1 .bnh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
</style>
