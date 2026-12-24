<template>
    <view>
        <r style="display: contents">
            <el usePlace title="售后电话设置"></el>
            <v class="fhy" :style="'height: calc(100vh - ' + navBarHeight + 'px);'">
                <a src="/static/packageOther/pages/afterSalesTel/wx/f4ea.png" vClass="cob"></a>
                <v v-if="isEdit">
                    <v class="bq3">
                        <text class="lj">手机号码</text>
                        <input
                            @input="onMobileChange"
                            class="fh3"
                            data-field="number"
                            maxlength="11"
                            placeholder="请输入11位手机号码"
                            placeholderClass="v4"
                            type="number"
                            :value="mobile"
                        />
                        <v @tap.native="PA" class="ar_" v-if="mobile"></v>
                    </v>
                    <v class="bq3">
                        <text class="lj">验证码</text>
                        <input @input="PC" class="fh3" data-field="number" maxlength="6" placeholder="请输入验证码" placeholderClass="v4" type="number" :value="code" />
                        <v @tap.native="PD" :class="'bal ' + (isMobileValid ? 'fh4' : '')" v-if="!countDown">获取验证码</v>
                        <v class="bal" v-else>重新获取({{ countDown }}s)</v>
                    </v>
                    <v class="ha">
                        <v class="ak4">
                            <e useNew :log="PAGE_EL_SN.submit">
                                <v @tap.native="submit" :class="'a4p ' + (isMobileValid && isCodeValid ? '' : 'b')">确定添加</v>
                            </e>
                        </v>
                        <t></t>
                    </v>
                </v>
                <v class="fhz" v-else>
                    <v class="lj">
                        <a src="/static/packageOther/pages/afterSalesTel/wx/3648.png" vClass="gp"></a>
                        <v class="d4">售后电话</v>
                    </v>
                    <v class="fh2">{{ displayMobile }}</v>
                    <v @tap.native="goToPhoneNumberAuthentication" class="fh0" v-if="!mobileAuthStatus">
                        <a src="wx/0f79" vClass="fh1"></a>
                        <v class="bqt">去实名报备</v>
                        <a src="wx/0c2c" vClass="ev"></a>
                    </v>
                    <v class="ha">
                        <v class="ak4">
                            <e useNew :log="PAGE_EL_SN.modify">
                                <v @tap.native="Pz" class="a4p">修改售后电话</v>
                            </e>
                        </v>
                        <t></t>
                    </v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var i = require('../../../@babel/runtime/w');
var e = require('../../../c');
var t = require('../../c');
require('../../../n/bh/a');
var { navBarHeight: o } = (0, e.H)();
var a = {
    modify: 8181613,
    submit: 8181614
};
(0, e.f_)({
    pageProperties: t.A,
    initProperties: {
        verifyAuthToken: '',
        proxyUserNo: ''
    },
    data: {
        navBarHeight: o,
        mobile: '',
        displayMobile: '',
        code: '',
        isMobileValid: false,
        isCodeValid: false,
        isEdit: true,
        countDown: 0,
        PAGE_EL_SN: a,
        mobileId: '',
        mobileAuthStatus: true
    },
    observers: {
        mobile() {
            var i = !this.PB('mobile');
            if (i !== this.isMobileValid) {
                this.s({
                    isMobileValid: i
                });
            }
        },
        code() {
            var i = !this.PB('code');
            if (i !== this.isCodeValid) {
                this.s({
                    isCodeValid: i
                });
            }
        }
    },
    methods: {
        onSignIn: (0, e._)(function () {
            var that = this;
            that.proxyUserNo = that.$getCurrentProxyUserNo();
            that.Pw();
            return (0, e.f)(that.Py(), function (e) {
                var { displayMobile: t, mobileId: o, mobileAuthStatus: a } = e;
                that.s({
                    displayMobile: t,
                    mobileId: o,
                    mobileAuthStatus: a,
                    isEdit: !t
                });
            });
        }),
        Pw() {
            var i = e.w.getStorageSync('130_' + this.proxyUserNo) || '';
            this.s({
                displayMobile: i,
                isEdit: !i
            });
        },
        Px(i) {
            e.w.setStorageSync('130_' + this.proxyUserNo, i);
        },
        Py: (0, e._)(function () {
            var i;
            var t;
            var o;
            var a;
            var s;
            var l;
            var that = this;
            that.$showLoading();
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/user/setting/common/query/v2',
                        $c: true,
                        data: {
                            setting_group: 18
                        }
                    })
                    .finally(() => {
                        that.$hideLoading();
                    }),
                function (e) {
                    var r =
                        (null === (t = null === (i = null == e ? void 0 : e.result) || void 0 === i ? void 0 : i.afsContactSetting) || void 0 === t ? void 0 : t.mobileDes) || '';
                    var d =
                        (null === (a = null === (o = null == e ? void 0 : e.result) || void 0 === o ? void 0 : o.afsContactSetting) || void 0 === a ? void 0 : a.mobileId) || '';
                    var u =
                        null === (l = null === (s = null == e ? void 0 : e.result) || void 0 === s ? void 0 : s.afsContactSetting) || void 0 === l ? void 0 : l.mobileAuthStatus;
                    that.Px(r);
                    return {
                        displayMobile: r,
                        mobileId: d,
                        mobileAuthStatus: u
                    };
                }
            );
        }),
        Pz() {
            this.$click({
                page_el_sn: a.modify
            });
            this.s({
                isEdit: true
            });
        },
        PA() {
            this.s({
                mobile: ''
            });
        },
        PB(i) {
            var t = Array.isArray(i) ? i : [i];
            var o = new e.bN();
            var { mobile: a, code: s } = this;
            if (t.includes('mobile')) {
                o.add('required', a, '请输入手机号码');
                o.add('mobilePhone', a, '请输入正确的11位手机号码');
            }
            if (t.includes('code')) {
                o.add('required', s, '请输入验证码');
                o.add('phoneVertifyCode', s);
            }
            return o.validate();
        },
        onMobileChange(i) {
            var e;
            var t = (null === (e = null == i ? void 0 : i.detail) || void 0 === e ? void 0 : e.value) || '';
            this.s({
                mobile: t
            });
        },
        PC(i) {
            var e;
            var t = (null === (e = null == i ? void 0 : i.detail) || void 0 === e ? void 0 : e.value) || '';
            this.s({
                code: t
            });
        },
        PD: (0, e._)(function () {
            var that = this;
            var o = that.PB('mobile');
            if (!o) {
                var a = that.verifyAuthToken;
                var s = {
                    url: '/api/ktt_gateway/earth/cmall/send_verification_code',
                    $c: true
                };
                if (a) {
                    Object.assign(s, {
                        header: {
                            VerifyAuthToken: a
                        }
                    });
                }
                return (0, e.f)(
                    that.$baseRequest(
                        i(
                            i({}, s),
                            {},
                            {
                                data: {
                                    mobile: that.mobile
                                }
                            }
                        )
                    ),
                    function (i) {
                        if (i && true === i.success) {
                            that.verifyAuthToken = '';
                            that.$showToast({
                                title: '验证码已发送',
                                icon: 'none'
                            });
                            that.s({
                                countDown: 60
                            });
                            var e = setInterval(() => {
                                that.countDown > 0
                                    ? that.s({
                                          countDown: that.countDown - 1
                                      })
                                    : clearInterval(e);
                            }, 1000);
                        }
                    }
                );
            }
            that.$showToast({
                title: o
            });
        }),
        submit: (0, e._)(function () {
            var that = this;
            that.$click({
                page_el_sn: a.submit
            });
            var t = that.PB(['mobile', 'code']);
            if (!t) {
                var {
                    data: { mobile: o, code: s }
                } = that;
                that.$showLoading();
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/user/setting/common/modify',
                            $c: true,
                            data: {
                                afs_mobile: o,
                                afs_mobile_verify_code: s
                            }
                        })
                        .finally(() => {
                            that.$hideLoading();
                        }),
                    function (t) {
                        return (0, e.D)(function () {
                            if (t.success) {
                                return (0, e.f)(that.Py(), function (e) {
                                    that.$showToast({
                                        title: '添加成功'
                                    });
                                    var t = o.substring(0, 3) + '****' + o.substring(7);
                                    that.Px(t);
                                    var { mobileId: a, mobileAuthStatus: s } = e;
                                    that.s({
                                        displayMobile: t,
                                        isEdit: false,
                                        mobile: '',
                                        code: '',
                                        mobileId: a,
                                        mobileAuthStatus: s
                                    });
                                });
                            }
                        });
                    }
                );
            }
            that.$showToast({
                title: t
            });
        }),
        goToPhoneNumberAuthentication() {
            var { displayMobile: i, mobileId: t } = this;
            (0, e.O)({
                url: e.L.phoneNumberAuthentication,
                params: {
                    after_sale_mobile_des: i,
                    after_sale_mobile_id: t,
                    after_tel_authentication: 1
                }
            });
        }
    }
});
</script>
<style>
.fhy {
    background-color: #fff;
    width: 100%;
}
.fhy .cob {
    display: block;
    height: 352rpx;
    width: 100%;
}
.fhy .fhz {
    padding-top: 60rpx;
}
.fhy .fhz .fh0 {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 24rpx;
}
.fhy .fhz .fh0 .fh1 {
    height: 34rpx;
    width: 34rpx;
}
.fhy .fhz .fh0 .bqt {
    color: #ff6722;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 30rpx;
    margin: 0 4rpx;
}
.fhy .fhz .fh0 .ev {
    height: 48rpx;
    width: 24rpx;
}
.fhy .fhz .lj {
    align-items: center;
    display: flex;
    justify-content: center;
}
.fhy .fhz .lj .gp {
    height: 44rpx;
    width: 44rpx;
}
.fhy .fhz .lj .d4 {
    color: #151516;
    font-family: PingFangSC-Regular;
    font-size: 40rpx;
    line-height: 40rpx;
    margin-left: 12rpx;
}
.fhy .fhz .fh2 {
    color: #151516;
    font-family: ktt-number;
    font-size: 56rpx;
    margin-top: 48rpx;
    text-align: center;
}
.fhy .bq3 {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-wrap: nowrap;
    height: 96rpx;
    padding: 32rpx;
    width: 100%;
}
.fhy .bq3 .lj {
    flex-grow: 0;
    line-height: 30rpx;
    width: 160rpx;
}
.fhy .bq3 .fh3,
.fhy .bq3 .lj {
    color: #151516;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
}
.fhy .bq3 .fh3 {
    flex: 1;
    line-height: 42rpx;
}
.fhy .bq3 .fh3 .v4 {
    color: #9c9c9c;
}
.fhy .bq3 .ar_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/efb9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 40rpx 40rpx;
    color: #fff;
    flex-grow: 0;
    height: 96rpx;
    padding: 28rpx 24rpx;
    width: 84rpx;
}
.fhy .bq3 .bal {
    color: #9c9c9c;
    flex-grow: 0;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    line-height: 42rpx;
}
.fhy .bq3 .bal.fh4 {
    color: #07c160;
}
.fhy .ha {
    background: #fff;
    bottom: 0;
    box-shadow: 0rpx -2rpx 0rpx 0rpx #f4f4f4;
    left: 0;
    position: fixed;
}
.fhy .ha .ak4 {
    padding: 24rpx;
}
.fhy .ha .ak4 .a4p {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    width: 702rpx;
}
.fhy .ha .ak4 .a4p.b {
    opacity: 0.3;
}
</style>
