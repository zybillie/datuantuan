<template>
    <view>
        <p show useCustomClose @close="close" title="申请详情">
            <v class="ajs" slot="body">
                <v class="ajt" v-if="!isB">审核结果将在团长聊天中通知您，有问题请及时联系团长处理</v>
                <v class="ajv">
                    <v class="ai-">原地址</v>
                    <v class="ai_">
                        <v class="ajy"></v>
                        <v class="ajz">
                            <v class="ai-">{{ orderInfo.receiverName }} {{ orderInfo.receiverMobile }}</v>
                            <v class="aj0">{{ orderInfo.receiveAddress }}</v>
                        </v>
                        <v class="aj1" v-if="isB">
                            <v @tap.native="qE" :class="'aj2 ' + (isRealReceiveInfo ? 'aj3' : '')"></v>
                            <v @tap.native="of" class="aj4"></v>
                        </v>
                    </v>
                </v>
                <a src="wx/a550" vClass="aju"></a>
                <v class="ajv ajw">
                    <v class="ai- ajx">修改后地址</v>
                    <v class="ai_">
                        <v class="ajy"></v>
                        <v class="ajz">
                            <v class="ai-">{{ applyModifyReceiverName }} {{ applyModifyReceiverMobile }}</v>
                            <v class="aj0">{{ afterAddress }}</v>
                        </v>
                        <v class="aj1" v-if="isB">
                            <v @tap.native="qF" :class="'aj2 ' + (isRealAfterReceiveInfo ? 'aj3' : '')"></v>
                            <v @tap.native="qG" class="aj4"></v>
                        </v>
                    </v>
                </v>
                <v class="jr" v-if="isB">
                    <v @tap.native="handleReject" class="btn">拒绝申请</v>
                    <v @tap.native="handlePass" class="btn kg">通过申请</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../b7/c';
import t from '../b4/a/a';
import a from '../bv/e';
var e = require('../../@babel/runtime/w');
var r = require('../../c');
var i = (e) => e.includes('***');
(0, r.p)({
    p: {
        isB: [2, false],
        customModifyAddress: [
            3,
            {},
            function (e) {
                var {
                    applyModifyReceiverAddressProvince: r,
                    applyModifyReceiverAddressCity: d,
                    applyModifyReceiverAddressDistrict: s,
                    applyModifyReceiverAddressDetail: a,
                    applyModifyReceiverMobile: o = '',
                    applyModifyReceiverName: t
                } = e || {};
                var c = r + d + s + a;
                this.s({
                    applyModifyReceiverName: t,
                    applyModifyReceiverMobile: o,
                    isRealAfterReceiveInfo: !i(o + c),
                    afterAddress: c
                });
            }
        ],
        orderInfo: [
            3,
            {},
            function (e) {
                var { receiverMobile: r = '', receiveAddress: d = '' } = e;
                var s = r + d;
                this.s({
                    isRealReceiveInfo: !i(s)
                });
            }
        ]
    },
    d: {
        applyModifyReceiverMobile: '',
        applyModifyReceiverName: '',
        afterAddress: '',
        isRealAfterReceiveInfo: false,
        isRealReceiveInfo: false
    },
    m: {
        close() {
            this.t('close');
        },
        qE: (0, r._)(function () {
            var that = this;
            var { orderInfo: d } = that;
            var { parentOrderSn: s } = d;
            that.$showLoading();
            return (0, r.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, r.dn),
                            {},
                            {
                                data: {
                                    parentOrderSn: s,
                                    bizCode: 1,
                                    sceneCode: 10010
                                }
                            }
                        )
                    )
                    .catch(r.e),
                function (r) {
                    that.$hideLoading();
                    if (null == r ? void 0 : r.result) {
                        var { receiverAddress: s, receiverMobile: a, receiverName: o } = r.result;
                        that.s({
                            isRealReceiveInfo: true,
                            orderInfo: e(
                                e({}, d),
                                {},
                                {
                                    receiverMobile: a,
                                    receiverName: o,
                                    receiveAddress: s
                                }
                            )
                        });
                    }
                }
            );
        }),
        qF: (0, r._)(function () {
            var that = this;
            var { orderInfo: d } = that;
            var { parentOrderSn: s } = d;
            that.$showLoading();
            return (0, r.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, r.dn),
                            {},
                            {
                                data: {
                                    parentOrderSn: s,
                                    bizCode: 1,
                                    sceneCode: 10010,
                                    addressType: 1
                                }
                            }
                        )
                    )
                    .catch(r.e),
                function (e) {
                    that.$hideLoading();
                    if (null == e ? void 0 : e.result) {
                        var { receiverAddress: r = '', receiverMobile: d, receiverName: s } = null == e ? void 0 : e.result;
                        that.s({
                            isRealAfterReceiveInfo: true,
                            applyModifyReceiverName: s,
                            applyModifyReceiverMobile: d,
                            afterAddress: r
                        });
                    }
                }
            );
        }),
        of() {
            var { orderInfo: e } = this;
            var i = [e.receiverName || '', e.receiverMobile || '', e.receiveAddress || '']
                .filter((e) => !!e)
                .join(' ')
                .trim();
            (0, r.P)({
                data: i
            });
        },
        qG() {
            var { afterAddress: e, applyModifyReceiverName: i, applyModifyReceiverMobile: d } = this;
            var s = [i || '', d || '', e || '']
                .filter((e) => !!e)
                .join(' ')
                .trim();
            (0, r.P)({
                data: s
            });
        },
        handleReject() {
            this.t('reviewModifyAddress');
        },
        handlePass() {
            this.t('reviewModifyAddress', {
                isPass: true
            });
        }
    }
});
</script>
<style></style>
