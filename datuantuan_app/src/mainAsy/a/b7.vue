<template>
    <view>
        <d2 @cancel="cancel" @chooseChange="onChooseChange" :haveBefore="showOperateBefore" :options="operationList" :show="show">
            <v @tap.native="onGotoSupplyTap" class="a_7" slot="before" v-if="showOperateBefore">
                <text class="a6j">前往供货团长的主页</text>
                <v class="a_8">
                    <a :src="supplyInfo.supplyAvatar" vClass="a_9"></a>
                    <text class="j2">{{ supplyInfo.supplyUserName }}</text>
                </v>
            </v>
        </d2>
    </view>
</template>

<script>
import d2 from '../../e/cs/a';
import a from '../../e/bv/e';
var s = require('../../@babel/runtime/w');
var e = require('../../c');
var t = {
    url: '/api/ktt_gateway/business/activity/base_info',
    $c: true,
    $s: true,
    $e: true
};
(0, e.p)({
    b: [],
    componentId: e.al.orderOperationPanel,
    p: {
        item: [3, {}],
        operationList: [4, []]
    },
    d: {
        show: false,
        supplyInfo: {},
        showOperateBefore: false
    },
    attached() {
        var { item: a } = this;
        if (a.isCopyHelpSellOrder && a.displayType !== e.bG.localLifeServer && (0, e.dr)('jump_supply_act_in_act', false)) {
            this.$baseRequest(
                s(
                    s({}, t),
                    {},
                    {
                        data: {
                            activityNo: a.activityNo
                        }
                    }
                )
            )
                .then((s) => {
                    var e = s && s.result;
                    if (null == e ? void 0 : e.visitUidSupplyUserNo) {
                        this.s({
                            showOperateBefore: true,
                            supplyInfo: {
                                supplyUserNo: e.visitUidSupplyUserNo,
                                supplyUserName: e.visitUidSupplyNickName,
                                supplyAvatar: e.visitUidSupplyAvatar
                            }
                        });
                    }
                    this.show();
                })
                .catch(() => {
                    this.show();
                });
        } else {
            this.show();
        }
    },
    m: {
        cancel() {
            this.t('cancel');
        },
        show() {
            this.s({
                show: true
            });
        },
        onGotoSupplyTap() {
            var { supplyInfo: s } = this;
            (0, e.O)({
                url: e.L.captain,
                params: {
                    user_no: s.supplyUserNo
                }
            });
            this.cancel();
        },
        onChooseChange(s) {
            var t = (0, e.g)(s);
            this.t('choose', t);
            this.cancel();
        }
    }
});
</script>
<style>
.a_7 {
    display: flex;
    flex-flow: column nowrap;
    justify-content: center;
    padding: 34rpx 0;
}
.a_7 .a6j {
    color: #151516;
    font-size: 32rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 32rpx;
    text-align: center;
}
.a_7 .a_8 {
    display: flex;
    flex-flow: row nowrap;
    justify-content: center;
    margin-top: 16rpx;
}
.a_7 .a_8 .a_9 {
    border-radius: 4rpx;
    height: 40rpx;
    margin-right: 12rpx;
    width: 40rpx;
}
.a_7 .a_8 .j2 {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
}
</style>
