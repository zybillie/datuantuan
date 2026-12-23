<template>
    <view>
        <i
            canBgClose
            @close="close"
            @confirm="parseEventDynamicCode($event, virtualMobileStatus === VIRTUAL_MOBILE_STATUS.VALID ? 'close' : 'apply')"
            :confirmText="virtualMobileStatus === VIRTUAL_MOBILE_STATUS.VALID ? '我知道了' : '申请虚拟号'"
        >
            <v class="bw1">
                <text class="m2">仅支持给团员下单后超30天，或虚拟号已失效的订单申请虚拟号</text>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../../e/cl/b';
import a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
require('../../../n/bh/a');
var r = {
    url: '/api/ktt_order/business/modify/batch_extend_virtual_number',
    $c: true,
    $s: true
};
(0, e.p)({
    p: {
        virtualMobileStatus: [1, -1],
        parentOrderSn: [0, '']
    },
    d: {
        VIRTUAL_MOBILE_STATUS: e.dg
    },
    m: {
        close() {
            this.t('close');
        },
        apply() {
            this.t('close');
            var { parentOrderSn: a } = this;
            return (0, e.b)(
                t(
                    t({}, r),
                    {},
                    {
                        data: {
                            parent_order_sn_list: [a]
                        }
                    }
                )
            )
                .then((t) => {
                    var r;
                    if (1 === (null === (r = t.result) || void 0 === r ? void 0 : r.successCnt)) {
                        (0, e.h)({
                            title: '申请成功'
                        });
                        this.t('update');
                    } else {
                        (0, e.h)({
                            title: '申请失败'
                        });
                    }
                })
                .catch((t) => {
                    (0, e.h)({
                        title: t.errorMsg
                    });
                });
        }
    }
});
</script>
<style>
.bw1 {
    padding: 0 50rpx;
}
.bw1 .m2 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 400;
    line-height: 46rpx;
}
</style>
