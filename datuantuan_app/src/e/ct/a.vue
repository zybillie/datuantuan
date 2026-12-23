<template>
    <view>
        <c @close="close" closeType="act" v-if="showQrCode">
            <v class="ak0" v-if="showTipDialog">
                <v class="t">
                    <a src="wx/0e48"></a>
                    自提/同城订单
                    <text>收货率较低</text>
                </v>
                <v class="ak1">为不影响使用,团员提货时请扫码核销</v>
                <a mode="widthFix" :src="qrCodeData.url" vClass="ak2"></a>
                <v @tap.native="saveQrCode" class="btn akz">保存图片, 团员提货时扫码核销</v>
            </v>
            <v class="ak3" v-else>
                <v class="t">团员核销有利于提升收货率</v>
                <a mode="widthFix" :src="qrCodeData.url" vClass="e_"></a>
                <v @tap.native="saveQrCode" class="btn">保存图片, 团员提货时扫码核销</v>
                <v class="wz">
                    选择自提点核销码
                    <v @tap.native="showEmailDialog" class="ak4">
                        <v class="yw">导出</v>
                        <v class="d"></v>
                    </v>
                </v>
            </v>
        </c>
        <cy @close="close" @submit="submitEmail" exportType="SITE_QR_CODE" v-if="isShowEmailDialog"></cy>
    </view>
</template>

<script>
import c from '../b4/e/a';
import cy from '../../activityAsy/a/0/a';
import __wtu_imp_a from '../bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        showTipDialog: [2, false]
    },
    d: {
        qrCodeData: {
            url: ''
        },
        showQrCode: false,
        isShowEmailDialog: false
    },
    lifetimes: {
        attached() {
            this.generateQrCode();
        }
    },
    m: {
        generateQrCode: (0, e._)(function () {
            var that = this;
            that.$showLoading({
                title: '图片生成中...'
            });
            return (0, e.f)(that.q2(), function (e) {
                that.$hideLoading();
                that.s({
                    showQrCode: true,
                    qrCodeData: {
                        url: e
                    }
                });
            });
        }),
        q2: (0, e._)(function () {
            var t = '';
            return (0, e.f)(
                this.$generalShareTicket(
                    {
                        data: {
                            shareType: e.ef.TIMELINE,
                            shareScene: 16
                        }
                    },
                    false
                ).catch(e.e),
                function (e) {
                    if (e && e.result) {
                        t = e.result.imageUrl || '';
                    }
                    return t;
                }
            );
        }),
        saveQrCode() {
            var { qrCodeData: t } = this;
            var a = (0, e.dJ)(t.url);
            (0, e.Q)(a)
                .then(() => {
                    this.s({
                        showQrCode: false
                    });
                })
                .catch(e.e);
        },
        showEmailDialog() {
            this.s({
                showQrCode: false,
                isShowEmailDialog: true
            });
        },
        submitEmail: (0, e._)(function (t) {
            var that = this;
            var { email: i = '' } = (0, e.g)(t);
            if (i) {
                that.$showLoading();
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_export/order/gen_all_site_verify_page',
                            $c: true,
                            data: {
                                emailAddress: i,
                                customerShowCode: 0
                            }
                        })
                        .then(() => {
                            that.$showToast({
                                title: '发送成功',
                                icon: 'none'
                            });
                            that.close();
                        })
                        .catch(e.e),
                    function () {
                        that.$hideLoading();
                    }
                );
            }
        }),
        close() {
            this.t('close');
        }
    }
});
</script>
<style></style>
