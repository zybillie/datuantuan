<template>
    <view>
        <d2 @cancel="hide" @chooseChange="onChooseChange" :options="options" :show="show"></d2>
    </view>
</template>

<script>
import d2 from '../../../cs/a';
import a from '../../../bv/e';
var t = require('../../../../c');
(0, t.p)({
    p: {
        subActivityType: [1, 0]
    },
    d: {
        options: [],
        CHOOSE_CANCEL_STATE: {},
        show: false
    },
    ready() {
        var { subActivityType: t } = this;
        var { options: i, CHOOSE_CANCEL_STATE: s } = ((t) => {
            var i;
            return {
                CHOOSE_CANCEL_STATE: (i =
                    9 === Number(t)
                        ? {
                              ALL: '撤排全部商品',
                              SINGLE: '撤排部分商品'
                          }
                        : {
                              ALL: '取消整个订单',
                              SINGLE: '取消单品'
                          }),
                options: Object.keys(i).map((t) => i[t])
            };
        })(t);
        this.s({
            options: i,
            CHOOSE_CANCEL_STATE: s,
            show: true
        });
    },
    m: {
        onChooseChange(i) {
            var { CHOOSE_CANCEL_STATE: s } = this;
            var { type: e } = (0, t.g)(i);
            if (e) {
                e === s.ALL ? this.t('cancelAll') : e === s.SINGLE && this.t('cancelSingle');
            }
        },
        hide() {
            this.t('hide');
        }
    }
});
</script>
<style></style>
