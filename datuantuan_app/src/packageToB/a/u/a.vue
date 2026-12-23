<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="gm">
                <v class="t">确定拒绝团员的退款申请吗？</v>
                <v class="y4">
                    <input @input="Ui" class="f12" :maxlength="50" placeholder="拒绝理由（选填）" placeholderClass="aam" :value="refundDesc" />
                </v>
                <v class="ha">
                    <v @tap.native="close" class="btn _">取消</v>
                    <v class="fl"></v>
                    <v @tap.native="Uh" class="btn aa">确定</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var e = require('../../../c');
var r = require('../../c');
(0, e.p)({
    p: {
        show: [2, false],
        parentOrderSn: [0, '']
    },
    d: {
        refundDesc: ''
    },
    m: {
        close() {
            this.t('close');
        },
        Ui(r) {
            var n = (0, e.g)(r, 'value') || '';
            this.s({
                refundDesc: n
            });
        },
        Uh: (0, e._)(function () {
            var that = this;
            if (!that.confirmLock) {
                that.confirmLock = true;
                var { parentOrderSn: c, refundDesc: s } = that;
                var i = (0, e.eK)(s, 50);
                return (0, e.f)(
                    (0, r.i)({
                        data: {
                            parent_order_sn: c,
                            operation_desc: i
                        }
                    }),
                    function (e) {
                        if (e && e.success) {
                            that.t('onConfirmRefuseRefund');
                        }
                        that.confirmLock = false;
                    }
                );
            }
        })
    }
});
</script>
<style>
.gm {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding-top: 56rpx;
}
.gm .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 42rpx;
}
.gm .y4 {
    align-items: center;
    background-color: #f7f7f7;
    border-radius: 4rpx;
    display: flex;
    height: 96rpx;
    justify-content: center;
    margin-top: 36rpx;
    padding: 0 24rpx;
    width: calc(100% - 64rpx);
}
.gm .y4 .f12 {
    color: #151516;
    flex-basis: 100%;
    font-size: 30rpx;
    line-height: 1;
}
.gm .y4 .aam {
    color: #9c9c9c;
}
.gm .ha {
    align-items: stretch;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    margin-top: 48rpx;
    width: 100%;
}
.gm .ha .btn {
    align-items: center;
    display: flex;
    flex-grow: 1;
    font-size: 34rpx;
    justify-content: center;
    line-height: 1;
}
.gm .ha .btn.aa {
    color: var(--theme-color-green, #07c160);
}
.gm .ha .btn._ {
    color: #9c9c9c;
}
.gm .ha .fl {
    background-color: rgba(0, 0, 0, 0.03);
    flex-basis: 1px;
}
</style>
