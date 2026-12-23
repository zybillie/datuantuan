<template>
    <view>
        <v class="fhn">
            <v class="t detail-info-header">
                <v class="left">{{ title }}</v>
            </v>
            <v class="ah-">
                <v class="beq" v-if="orderInfo.displayType !== DISPLAY_TYPE.wheel && orderInfo.displayType !== DISPLAY_TYPE.localLifeServer && orderInfo.participateNo > 0">
                    <v class="left">跟团号：</v>
                    <v class="right">{{ orderInfo.participateNo }}</v>
                </v>
                <v class="beq">
                    <v class="left">下单人：</v>
                    <v class="right">
                        <g externalClass="f3x" :src="orderInfo.avatar"></g>
                        <v class="f3y">{{ orderInfo.nickName }}</v>
                        <g externalClass="ado" :src="vipTagUrl" v-if="vipTagUrl"></g>
                        <button @tap="syncUserInfo" class="e6x" lang="zh_CN" v-if="showSyncBtn">
                            <v class="e6y"></v>
                            <text>刷新昵称头像</text>
                        </button>
                    </v>
                </v>
                <v class="beq" style="height: auto">
                    <v class="left">订单编号：</v>
                    <v class="right">
                        {{ orderInfo.parentOrderSn }}
                        <v
                            @tap.native="copyOrderSn($event, { orderSn: orderInfo.parentOrderSn })"
                            class="f3z"
                            :data-order-sn="orderInfo.parentOrderSn"
                            v-if="orderInfo.parentOrderSn"
                        >
                            复制
                        </v>
                    </v>
                </v>
                <v class="beq">
                    <v class="left">
                        <block v-if="orderInfo.subActivityType === 9">下单时间：</block>
                        <block v-else>支付时间：</block>
                    </v>
                    <v class="right">{{ fmtOrderInfo.confirmAtStr }}</v>
                </v>
                <v class="beq" v-if="orderInfo.receiptTimeStr">
                    <v class="left">确认收货：</v>
                    <v class="right">{{ orderInfo.receiptTimeStr }}</v>
                </v>
                <v class="beq" v-if="fmtAcgMergedNoListStr">
                    <v class="left">合并订单：</v>
                    <v class="right">原跟团号{{ fmtAcgMergedNoListStr }}</v>
                </v>
            </v>
        </v>
        <!-- parse <include src="../../../../e/db/a.wxml"></include> -->
        <block>
            <c2
                @close="closeProfileDialog"
                @fail="profileFail"
                @success="profileSuccess"
                :isModal="profileDialogIsModal"
                :scene="profileScene"
                :text="profileText"
                :title="profileTitle"
                v-if="showProfilePickDlg"
            ></c2>
        </block>
    </view>
</template>

<script>
import c2 from '../../../../e/db/c';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var r = require('../../../../c');
(0, r.p)({
    b: [
        r.eg,
        (0, r.b$)({
            options: {
                pureDataPattern: /^userInfo$/
            },
            b: [
                (0, r.bI)({
                    mapState: {
                        userInfo: r.bL
                    }
                })
            ],
            observers: {
                userInfo: function (r) {
                    this.js(r);
                }
            },
            p: {},
            m: {
                js(r) {
                    var { avatar: e, nickName: t } = r || {};
                    var { avatar: n, nickName: a } = this.orderInfo || {};
                    if (e && n && t && a && (e !== n || t !== a)) {
                        this.t('sync', {
                            userInfo: r
                        });
                    }
                }
            }
        })
    ],
    p: {
        title: [0, '订单信息'],
        orderInfo: [3, {}],
        showSyncBtn: [2, true],
        vipTagUrl: [0, ''],
        fmtAcgMergedNoListStr: [0, '']
    },
    d: {
        DISPLAY_TYPE: r.bG
    },
    m: {
        Qm() {
            var { orderInfo: r } = this;
            return r.parentOrderSn;
        },
        syncUserInfo: (0, r.bM)(
            (0, r._)(function () {
                return (0, r.f)(
                    this.checkShowProfileDialog({
                        profileScene: 'orderDetailSync',
                        notCheckNew: true
                    }),
                    function (e) {
                        if (2 === e) {
                            (0, r.h)({
                                title: '系统维护中'
                            });
                        } else {
                            if (3 === e) {
                                (0, r.h)({
                                    title: '请升级微信版本'
                                });
                            }
                        }
                    }
                );
            })
        ),
        copyOrderSn(e) {
            var t = (0, r.g)(e, 'orderSn');
            (0, r.P)({
                data: t
            }).catch(r.e);
        }
    }
});
</script>
<style>
.fhn {
    background-color: #fff;
}
.fhn .t {
    border-bottom: 1px solid #f5f5f5;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    justify-content: space-between;
    line-height: 32rpx;
    padding: 0 32rpx;
}
.fhn .t,
.fhn .t .right {
    align-items: center;
    display: flex;
}
.fhn .t .right {
    color: #9c9c9c;
    font-size: 28rpx;
}
.fhn .ah- {
    padding: 32rpx;
}
.fhn .ah- .beq {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
}
.fhn .ah- .beq .left {
    color: #58595b;
    flex-basis: 140rpx;
    flex-shrink: 0;
}
.fhn .ah- .beq .right {
    align-items: center;
    display: flex;
}
.fhn .ah- .beq .right .f3x {
    border-radius: 4rpx;
    height: 40rpx;
    margin-right: 8rpx;
    position: relative;
    width: 40rpx;
}
.fhn .ah- .beq .right .f3x::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.fhn .ah- .beq .right .f3y {
    line-height: 40rpx;
    margin-right: 16rpx;
    max-width: 196rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fhn .ah- .beq .right .ado {
    border-radius: 4rpx;
    height: 28rpx;
    margin-right: 8rpx;
    overflow: hidden;
    width: 56rpx;
}
.fhn .ah- .beq .right .e6x {
    align-items: center;
    background-color: #fff;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    line-height: 24rpx;
    padding: 0 10rpx;
}
.fhn .ah- .beq .right .e6x .e6y {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/feb8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-right: 1px;
    width: 30rpx;
}
.fhn .ah- .beq .right .e6x::after {
    border: none;
}
.fhn .ah- .beq .right .f3z {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-left: 8rpx;
    padding: 6rpx 12rpx;
}
.fhn .ah- .beq:not(:last-of-type) {
    margin-bottom: 28rpx;
}
</style>
