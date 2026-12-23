<template>
    <view>
        <r style="display: contents">
            <el usePlace title="帮卖佣金管理"></el>
            <v class="cmf">帮卖团长佣金到账有10分钟左右延迟，请耐心等待</v>
            <v class="eog">
                <v class="eoh">
                    <v class="o_">
                        <v class="eo">￥</v>
                        <v class="aa0">{{ preCommissionAmount }}</v>
                    </v>
                    <v class="lj">待发放佣金</v>
                </v>
                <v class="eoh">
                    <v class="o_">
                        <v class="eo">￥</v>
                        <v class="aa0">{{ actualCommission }}</v>
                    </v>
                    <v class="lj">已发放佣金</v>
                </v>
            </v>
            <v @tap.native="navToCommissionToBePay" class="eoi eof">
                <v class="lj">帮卖佣金发放情况</v>
                <v class="dd">
                    <v class="a4t" v-if="preCommissionAmount">{{ preCommissionAmount }}元待发放</v>
                    <v class="d7"></v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var o = require('../../../c');
var i = require('../../c');
(0, o.f_)({
    pageProperties: i.n,
    data: {
        preCommissionAmount: '0',
        actualCommission: '0',
        preCommissionCnt: '0',
        showStatus: false
    },
    methods: {
        onSign() {
            this.HX();
        },
        HX() {
            var { actualCommission: o, preCommissionCnt: i, preCommissionAmount: s } = this.$query;
            this.s({
                actualCommission: o,
                preCommissionCnt: i,
                preCommissionAmount: s
            });
        },
        navToCommissionToBePay() {
            var { collectionActivityNo: i, actualCommission: s, preCommissionCnt: m, preCommissionAmount: n } = this.$query;
            if (parseFloat(n) > 0) {
                (0, o.O)({
                    url: o.L.commissionToBePay,
                    params: {
                        collectionActivityNo: i,
                        actualCommission: s,
                        preCommissionCnt: m,
                        preCommissionAmount: n
                    }
                });
            }
        }
    }
});
</script>
<style>
.eof {
    margin-top: 24rpx;
}
.cmf {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    padding: 18rpx 32rpx;
}
.cmf,
.eog {
    display: flex;
}
.eog {
    background: #fff;
    height: 144rpx;
}
.eog .eoh {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;
}
.eog .eoh .o_ {
    color: #151516;
    display: flex;
    font-weight: 700;
    line-height: 40rpx;
}
.eog .eoh .o_ .eo {
    font-family: ktt-number;
    font-size: 28rpx;
}
.eog .eoh .o_ .aa0 {
    font-size: 36rpx;
}
.eog .eoh .lj {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    padding-top: 8rpx;
}
.eoi {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.eoi .lj {
    color: #151516;
    font-size: 30rpx;
}
.eoi .dd {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
}
.eoi .dd .a4t {
    color: #ff6722;
}
.eoi .dd .d7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ad32.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: block;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
</style>
