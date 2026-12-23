<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="gm">
                <v class="t">确定同意撤排吗？</v>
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
    d: {},
    lifetimes: {
        attached() {}
    },
    m: {
        close() {
            this.t('close');
        },
        Uh: (0, e._)(function () {
            var that = this;
            if (!that.confirmLock) {
                var { parentOrderSn: n } = that;
                return (0, e.f)(
                    (0, r.b)({
                        data: {
                            parent_order_sn: n
                        }
                    }),
                    function (e) {
                        if (e && e.success) {
                            that.t('onConfirmRefuseRefund');
                        }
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
    padding-top: 40rpx;
}
.gm .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 42rpx;
}
.gm .ha {
    align-items: stretch;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    margin-top: 40rpx;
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
