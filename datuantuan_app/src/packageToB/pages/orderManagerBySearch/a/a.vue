<template>
    <view>
        <p slow @close="cancel" :show="show" title="选择核销码">
            <v class="br4" slot="body">
                <v class="a-0">
                    <v
                        @tap.native="changeSite($event, { type: item.type })"
                        @tap.native.stop.prevent="X0($event, { type: item.type })"
                        class="a6o"
                        :data-type="item.type"
                        v-for="(item, index) in options"
                        :key="index"
                    >
                        <v class="j2">{{ item.text }}</v>

                        <v class="gu" v-if="selectedType === item.type"></v>
                    </v>
                </v>
                <v class="h6s">
                    <v @tap.native.stop.prevent="X2" class="egp">
                        <m exClsUnselectedIconClass="b0r" height="28" :select="customerScanForbidden" width="28"></m>
                        <v class="h6t">团员仅可查看订单，不可操作核销</v>
                    </v>
                </v>
                <v class="s-">
                    <v @tap.native.stop.prevent="confirm" class="lm">确定</v>
                </v>
                <t></t>
            </v>
        </p>
        <c @close="X4" closeType="act" v-if="showQrCode">
            <v class="ak3">
                <v class="t" v-if="!customerScanForbidden">团员核销有利于提升收货率</v>
                <g externalClass="e_" mode="widthFix" :src="qrCodeData.url"></g>
                <v @tap.native="saveQrCode" class="btn">{{ customerScanForbidden ? '保存图片' : '保存图片, 团员提货时扫码核销' }}</v>
            </v>
        </c>
        <cy @close="WP" @submit="submitEmail" exportType="SITE_QR_CODE" v-if="isShowEmailDialog"></cy>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import cy from '../../../../activityAsy/a/0/a';
import __wtu_imp_c from '../../../../e/b4/e/a';
import m from '../../../../e/b4/c/a';
import __wtu_imp_t from '../../../../e/b4/a/a';
import g from '../../../../e/bz/d';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var i = require('../../../c');
var a = 'captain-code';
var s = 'activity-code';
var o = 'site-code';
var c = [
    {
        text: '保存主页核销码',
        type: a
    },
    {
        text: '保存本团核销码',
        type: s
    },
    {
        text: '导出自提点核销码',
        type: o
    }
];
(0, e.p)({
    p: {
        activityNo: [0, ''],
        show: [2, false]
    },
    d: {
        options: [],
        customerScanForbidden: false,
        qrCodeData: {},
        selectedType: ''
    },
    lifetimes: {
        attached() {
            var t;
            var { activityNo: e } = this;
            t = e ? [...c] : [c[0], c[2]];
            this.s({
                options: t
            });
        }
    },
    m: {
        cancel: function () {
            this.t('cancel');
        },
        X0(t) {
            var { type: i } = (0, e.g)(t);
            this.s({
                selectedType: i
            });
        },
        X1(t) {
            switch (t) {
                case a:
                    this.X3();
                    break;
                case s:
                    this.X3(true);
                    break;
                case o:
                    this.showEmailDialog();
            }
            this.cancel();
        },
        X2() {
            this.s({
                customerScanForbidden: !this.customerScanForbidden
            });
        },
        confirm() {
            var { selectedType: t } = this;
            t
                ? this.X1(t)
                : this.$showToast({
                      title: '请选择'
                  });
        },
        submitEmail(a) {
            var { email: s = '' } = (0, e.g)(a);
            if (s) {
                this.$showLoading();
                var { activityNo: o, customerScanForbidden: c } = this;
                var r = o ? i.da : i.d9;
                try {
                    this.$baseRequest(
                        t(
                            t({}, r),
                            {},
                            {
                                data: {
                                    activityNo: o,
                                    emailAddress: s,
                                    customerShowCode: c ? 1 : 0
                                }
                            }
                        )
                    );
                    this.$hideLoading();
                    this.$showToast({
                        title: '发送成功',
                        icon: 'none'
                    });
                } catch (a) {
                    console.log('CatchClause', a);
                    console.log('CatchClause', a);
                    this.$hideLoading();
                }
                this.WP();
            }
        },
        showEmailDialog() {
            this.$click({
                page_el_sn: i.d8.genCodeBtn,
                extParams: {
                    type_of_verify_code: 1
                }
            });
            this.s({
                isShowEmailDialog: true
            });
        },
        WP() {
            this.s({
                isShowEmailDialog: false
            });
        },
        X3: (0, e._)(function (t) {
            if (void 0 === t) {
                t = false;
            }
            var that = this;
            that.$click({
                page_el_sn: i.d8.genCodeBtn,
                extParams: {
                    type_of_verify_code: t ? 2 : 0
                }
            });
            that.$showLoading({
                title: '图片生成中...'
            });
            return (0, e.f)(that.q2(t), function (t) {
                that.$hideLoading();
                that.s({
                    showQrCode: true,
                    qrCodeData: {
                        url: t
                    }
                });
            });
        }),
        q2: (0, e._)(function (t) {
            if (void 0 === t) {
                t = false;
            }
            var i = '';
            var { activityNo: a, customerScanForbidden: s } = this;
            var o = t && a ? 30 : 16;
            return (0, e.f)(
                this.$generalShareTicket(
                    {
                        data: {
                            shareType: e.ef.TIMELINE,
                            shareScene: o,
                            collectionActivityNo: a || null,
                            customerScanForbidden: s
                        }
                    },
                    false
                ).catch(e.e),
                function (t) {
                    if (t && t.result) {
                        i = t.result.imageUrl || '';
                    }
                    return i;
                }
            );
        }),
        saveQrCode: (0, e._)(function () {
            var that = this;
            var { qrCodeData: i } = that;
            var a = (0, e.dJ)(i.url);
            (0, e.Q)(a)
                .then(() => {
                    that.s({
                        showQrCode: false
                    });
                })
                .catch(e.e);
            return (0, e.f)();
        }),
        X4() {
            this.s({
                showQrCode: false
            });
        }
    }
});
</script>
<style>
.br4 {
    background-color: #fff;
}
.br4 .a-0 .a6o {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.br4 .a-0 .a6o .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 32rpx;
    width: 32rpx;
}
.br4 .h6s {
    background-color: #f7f7f7;
}
.br4 .h6s .egp {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    height: 80rpx;
    padding: 0 32rpx;
}
.br4 .h6s .egp .b0r {
    background-color: initial;
}
.br4 .h6s .egp .h6t {
    margin-left: 12rpx;
}
.br4 .s- {
    padding: 24rpx 32rpx;
}
.br4 .s- .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.ak3,
.ak3 .t {
    text-align: center;
}
.ak3 .t {
    color: #fff;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    margin-bottom: 32rpx;
}
.ak3 .e_ {
    display: block;
    width: 580rpx;
}
.ak3 .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 580rpx;
}
</style>
