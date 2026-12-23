<template>
    <view>
        <r style="display: contents">
            <el usePlace title="退货设置"></el>
            <e useNew :log="tracking.setBtn" observerClass="dd4">
                <v class="left">
                    <v class="t">团员7天未上传退货单号关闭售后</v>
                    <v class="dl">仅针对功能开启后同意退货的售后单生效</v>
                </v>
                <switch @tap="handleSwitch" :checked="isSelected" color="#07C160" style="scale: 0.88"></switch>
            </e>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../c');
var s = {
    setBtn: 8511923
};
(0, t.f_)({
    pageProperties: i.cS,
    data: {
        isSelected: false,
        tracking: s
    },
    initProperties: {
        isFromSettingPage: false
    },
    methods: {
        onSignIn() {
            var { is_selected: e } = this.$query;
            this.s({
                isSelected: !!e
            });
        },
        handleSwitch() {
            var { isSelected: a } = this;
            this.$click({
                page_el_sn: s.setBtn
            });
            this.$showLoading({
                mask: true
            });
            this.$baseRequest(
                e(
                    e({}, t.f7),
                    {},
                    {
                        convertRequestToSnake: true,
                        data: {
                            returnAfsCloseOption: a ? i.cT.DEFAULT : i.cT.NO_SHIP_AFTER_7_DAY
                        }
                    }
                )
            )
                .then(() => {
                    this.$hideLoading();
                    this.s({
                        isSelected: !a
                    });
                })
                .catch(() => {
                    this.$hideLoading();
                });
        }
    }
});
</script>
<style>
.dd4 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 136rpx !important;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 0 15rpx 0 32rpx;
    width: 100% !important;
}
.dd4 .left .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.dd4 .left .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
</style>
