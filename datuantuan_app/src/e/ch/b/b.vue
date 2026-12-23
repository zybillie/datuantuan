<template>
    <view>
        <v class="bu9" v-if="appointmentType === LOCAL_LIFE_COUPON_APPOINTMENT_TYPE.LOCAL_SCAN">
            <v class="bu_">
                <v class="lj" :style="'color: ' + statusConfig.labelColor">{{ statusConfig.label }}</v>
                <v class="lk" :style="'color: ' + statusConfig.valueColor">{{ statusConfig.value }}</v>
            </v>
            <v class="bu_">
                <v @tap.native="qA" class="bu-">拒绝</v>
                <v @tap.native="qB" class="lm">通过</v>
            </v>
        </v>
        <v class="gk external-class" v-else-if="statusConfig.label">
            <v @tap.native="onTap" class="bu6" :style="'font-size: ' + statusConfig.fontSize + '; line-height: ' + statusConfig.fontSize">
                <v class="bu7" v-if="statusConfig.withPrefix"></v>
                <v class="lj" :style="'color: ' + statusConfig.labelColor">{{ statusConfig.label }}</v>
                <v class="lk" :style="'color: ' + statusConfig.valueColor">{{ statusConfig.value }}</v>
                <v class="d" v-if="statusConfig.withArrow"></v>
            </v>
            <v class="bu8" v-if="statusConfig.estimatedWithdrawalDate">
                <v class="gp"></v>
                <v>若未退款，团长预计可在{{ statusConfig.estimatedWithdrawalDate }}提现订单资金</v>
            </v>
        </v>
        <p slow @close="qv" :show="isShowApplyPopup" title="申请详情">
            <v class="bva" slot="body">
                <v class="bvb">
                    <v>团员昵称</v>
                    <v style="color: #58595b">{{ nickName }}</v>
                </v>
                <v class="bvb">
                    <v>申请卡券使用时间</v>
                    <v style="color: #ff6722">{{ statusConfig.endDateStr }}</v>
                </v>
                <v class="pg">
                    <v @tap.native="qA" class="bvc bu-">拒绝</v>
                    <v @tap.native="qB" class="bvc bvd">通过</v>
                </v>
                <t></t>
            </v>
        </p>
        <c showClose @close="qy" :canBgClose="false" closeType="inner" :disableScroll="false" v-if="isShowRejectDialog">
            <v class="bve">
                <v class="t">确定拒绝申请吗?</v>
                <v class="bvf">
                    <v class="bvg">
                        <textarea
                            disableDefaultPadding
                            fixed
                            @blur="qx"
                            @input="qw"
                            class="bvh"
                            :maxlength="100"
                            placeholder="拒绝理由（选填）"
                            placeholderStyle="color:#9C9C9C"
                            :value="rejectText"
                        ></textarea>
                        <v class="x">{{ rejectText.length }}/100</v>
                    </v>
                </v>
                <v class="z">
                    <v @tap.native="qy" class="btn _">再想想</v>
                    <v @tap.native="qz" class="btn aa">确定</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import p from '../../b7/c';
import c from '../../b4/e/a';
import t from '../../b4/a/a';
import a from '../../bv/e';
var e = require('../../../c');
(0, e.p)({
    externalClasses: ['external-class'],
    p: {
        appointmentTime: [
            3,
            {},
            function (e, t) {
                if (JSON.stringify(e) !== JSON.stringify(t)) {
                    this.qu();
                }
            }
        ],
        appointmentType: [
            0,
            e.df.ORDER_C,
            function (e, t) {
                if (e !== t) {
                    this.qu();
                }
            }
        ],
        nickName: [0, ''],
        parentOrderSn: [0, '']
    },
    d: {
        statusConfig: {
            label: '',
            value: '',
            labelColor: '',
            valueColor: '',
            withArrow: false,
            withPrefix: false
        },
        isShowApplyPopup: false,
        isShowRejectDialog: false,
        rejectText: '',
        LOCAL_LIFE_COUPON_APPOINTMENT_TYPE: e.df
    },
    m: {
        qu() {
            var { appointmentType: t, appointmentTime: i } = this || {};
            var s = (0, e.e3)(i, t);
            this.s({
                statusConfig: s || {}
            });
        },
        onTap() {
            var { appointmentType: t, appointmentTime: i } = this || {};
            var { applyStatus: s, rejectReason: a } = i || {};
            var n = [e.df.ORDER_C, e.df.ORDER_C_DETAIL].includes(t);
            if (s === e.e4.REJECT && n) {
                this.$showModal({
                    title: '拒绝原因',
                    content: a,
                    showCancel: false,
                    confirmText: '我知道了',
                    isInPage: true
                });
            } else {
                if ([e.df.ORDER_B, e.df.ORDER_B_DETAIL].includes(t) && s === e.e4.UNHANDLE) {
                    this.s({
                        isShowApplyPopup: true
                    });
                }
            }
        },
        qv() {
            this.s({
                isShowApplyPopup: false
            });
        },
        qw(e) {
            var { value: t } = e.detail || {};
            this.s({
                rejectText: t
            });
        },
        qx(e) {
            var { value: t } = e.detail || {};
            this.s({
                rejectText: t
            });
        },
        qy() {
            this.s({
                isShowRejectDialog: false
            });
        },
        qz: (0, e._)(function () {
            var that = this;
            that.s({
                isShowRejectDialog: false
            });
            var { parentOrderSn: i, rejectText: s } = that || {};
            return (0, e.f)(
                that.$baseRequest({
                    url: '/api/ktt_order/business/modify/reject_appointment_time',
                    $c: true,
                    $s: true,
                    data: {
                        parentOrderSn: i,
                        rejectReason: s
                    }
                }),
                function (e) {
                    if (null == e ? void 0 : e.success) {
                        that.$showToast({
                            title: '已拒绝'
                        });
                        that.t('update', {
                            parentOrderSn: i
                        });
                    }
                    that.qv();
                }
            );
        }),
        qA() {
            this.s({
                isShowRejectDialog: true
            });
        },
        qB: (0, e._)(function () {
            var that = this;
            var { parentOrderSn: i } = that || {};
            return (0, e.f)(
                that.$baseRequest({
                    url: '/api/ktt_order/business/modify/approve_appointment_time',
                    $c: true,
                    $s: true,
                    data: {
                        parentOrderSn: i
                    }
                }),
                function (e) {
                    if (null == e ? void 0 : e.success) {
                        that.$showToast({
                            title: '已通过'
                        });
                        that.t('update', {
                            parentOrderSn: i
                        });
                    }
                    that.qv();
                }
            );
        })
    }
});
</script>
<style></style>
