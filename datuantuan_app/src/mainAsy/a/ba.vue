<template>
    <view>
        <i highlightBtn overDialog showClose wxModal @close="close($event, { tagId: 'recoHelpSellDialog' })" id="recoHelpSellDialog">
            <v>
                <v class="a6b">设置可以带来更多帮卖团长哦</v>
                <a src="wx/c4b0" vClass="a6c"></a>
                <v class="a6d">以2%的推荐佣金为例，帮卖团长A推荐团长B成为你的帮卖团长，B通过后每帮卖100元你将给A团长2元推荐佣金作为回报</v>
            </v>
        </i>
    </view>
</template>

<script>
import i from '../../e/cl/b';
import a from '../../e/bv/e';
var o = require('../../c');
(0, o.p)({
    p: {},
    lifetimes: {
        ready: (0, o._)(function () {
            var that = this;
            that.t('onConfirmCommonToast');
            return (0, o.f)(
                that.$showModal({
                    title: '设置推荐团长佣金',
                    confirmText: '去设置',
                    showCancel: false,
                    id: 'recoHelpSellDialog'
                }),
                function (t) {
                    if (t.confirm) {
                        (0, o.O)({
                            url: o.L.setRecoCommison
                        });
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
<style>
.a6b {
    color: #58595b;
    font-size: 30rpx;
    line-height: 40rpx;
    text-align: center;
}
.a6c {
    height: 128rpx;
    margin: 40rpx -32rpx 44rpx;
    width: 580rpx;
}
.a6d {
    color: #58595b;
    font-size: 26rpx;
    line-height: 40rpx;
    text-align: left;
}
</style>
