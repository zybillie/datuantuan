<template>
    <view>
        <i highlightBtn overDialog showClose wxModal @close="close($event, { tagId: 'openHelpSellDialog' })" id="openHelpSellDialog"></i>
    </view>
</template>

<script>
import i from '../../e/cl/b';
import a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
(0, t.p)({
    p: {},
    lifetimes: {
        ready: (0, t._)(function () {
            var that = this;
            that.t('onConfirmCommonToast');
            return (0, t.f)(
                that.$showModal({
                    title: '开启主动申请帮卖',
                    content: '您当前未开启主动申请帮卖，开启后可赚更多佣金，建议开启哦',
                    confirmText: '确认开启',
                    showCancel: false,
                    id: 'openHelpSellDialog'
                }),
                function (o) {
                    if (o.confirm) {
                        that.$baseRequest(
                            e(
                                e({}, t.f7),
                                {},
                                {
                                    data: {
                                        allow_apply_help_sell_enable: true
                                    }
                                }
                            )
                        ).catch(t.e);
                    }
                    that.t('close');
                }
            );
        })
    },
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style></style>
