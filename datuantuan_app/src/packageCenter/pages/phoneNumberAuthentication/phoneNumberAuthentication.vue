<template>
    <view>
        <r style="display: contents">
            <el usePlace title="手机号实名报备"></el>
            <v class="v1">
                根据《中华人民共和国反电信网络诈骗法》相关规定，通讯运营商要求在使用手机号加密通信时，手机号必须先向运营商进行实名报备，否则无法拨通。报备信息长期有效，以后再使用该手机号加密呼出时无需重复报备
            </v>
            <v class="crv" v-if="showContactTelAuthentication">
                <v class="crw">
                    <v class="cry">联系电话</v>
                    <f3
                        focus
                        @blur="Es($event, { type: 'phoneNo' })"
                        @input="Es($event, { type: 'phoneNo' })"
                        data-type="phoneNo"
                        :disabled="!contactCanEdit"
                        :initValue="mobileDes"
                        inputType="input"
                        inputareaClass="c-8"
                        placeholder="请输入联系电话"
                        placeholderStyle="color: #9c9c9c"
                        switchType="typing"
                        type="number"
                    ></f3>
                    <v class="c-9" v-if="contactCertInfoLableStatus === 2">报备成功</v>
                    <v class="c-_" v-if="contactCertInfoLableStatus === 1">报备失败</v>
                </v>
                <v class="c--">
                    <a src="wx/7289" vClass="daa"></a>
                    <v class="dab">以下信息需填写办理手机号时的机主信息</v>
                </v>
                <v class="crw">
                    <v class="cry">姓名</v>
                    <f3
                        focus
                        @blur="Es($event, { type: 'name' })"
                        @input="Es($event, { type: 'name' })"
                        data-type="name"
                        :initValue="contactCertInfo.name"
                        inputType="input"
                        inputareaClass="ash"
                        placeholder="请填写手机号实名的机主姓名"
                        placeholderStyle="color: #9c9c9c"
                        switchType="typing"
                    ></f3>
                </v>
                <v class="crw">
                    <v class="cry">身份证号</v>
                    <f3
                        focus
                        @blur="Es($event, { type: 'identifyCardNo' })"
                        @input="Es($event, { type: 'identifyCardNo' })"
                        data-type="identifyCardNo"
                        :initValue="contactCertInfo.identifyCardNo"
                        inputType="input"
                        inputareaClass="ash"
                        placeholder="请填写手机号实名的机主身份证号"
                        placeholderStyle="color: #9c9c9c"
                        switchType="typing"
                        type="idcard"
                    ></f3>
                </v>
                <v class="azh">
                    <v class="cr4">
                        人脸信息
                        <text>(请上传手机号实名的机主免冠照片)</text>
                    </v>
                    <v class="e9">
                        <cr
                            noProcessUrl
                            addTitle="添加图片"
                            @onImgChange="handleImgChange($event, { type: 'contactCertPhoto' })"
                            :data="contactCertPhoto"
                            data-type="contactCertPhoto"
                            :itemHeight="116"
                            :itemWidth="116"
                        ></cr>
                    </v>
                </v>
            </v>
            <v class="crv" v-if="showAfterTelAuthentication">
                <v class="crw">
                    <v class="cry">售后电话</v>
                    <f3
                        focus
                        @blur="Et($event, { type: 'phoneNo' })"
                        @input="Et($event, { type: 'phoneNo' })"
                        data-type="phoneNo"
                        :disabled="!afterCanEdit"
                        :initValue="afterSaleMobileDes"
                        inputType="input"
                        inputareaClass="c-8"
                        placeholder="请输入售后电话"
                        placeholderStyle="color: #9c9c9c"
                        switchType="typing"
                        type="number"
                    ></f3>
                    <v class="c-9" v-if="afterCertInfoLableStatus === 2">报备成功</v>
                    <v class="c-_" v-if="afterCertInfoLableStatus === 1">报备失败</v>
                </v>
                <v class="c--">
                    <a src="wx/7289" vClass="daa"></a>
                    <v class="dab">以下信息需填写办理手机号时的机主信息</v>
                </v>
                <v class="crw">
                    <v class="cry">姓名</v>
                    <f3
                        focus
                        @blur="Et($event, { type: 'name' })"
                        @input="Et($event, { type: 'name' })"
                        data-type="name"
                        :initValue="afterCertInfo.name"
                        inputType="input"
                        inputareaClass="ash"
                        placeholder="请填写手机号实名的机主姓名"
                        placeholderStyle="color: #9c9c9c"
                        switchType="typing"
                    ></f3>
                </v>
                <v class="crw">
                    <v class="cry">身份证号</v>
                    <f3
                        focus
                        @blur="Et($event, { type: 'identifyCardNo' })"
                        @input="Et($event, { type: 'identifyCardNo' })"
                        data-type="identifyCardNo"
                        :initValue="afterCertInfo.identifyCardNo"
                        inputType="input"
                        inputareaClass="ash"
                        placeholder="请填写手机号实名的机主身份证号"
                        placeholderStyle="color: #9c9c9c"
                        switchType="typing"
                        type="idcard"
                    ></f3>
                </v>
                <v class="azh">
                    <v class="cr4">
                        人脸信息
                        <text>(请上传手机号实名的机主免冠照片)</text>
                    </v>
                    <v class="e9">
                        <cr
                            isRect
                            noProcessUrl
                            addTitle="添加图片"
                            @onImgChange="handleImgChange($event, { type: 'afterCertPhoto' })"
                            :data="afterCertPhoto"
                            data-type="afterCertPhoto"
                            :itemHeight="116"
                            :itemWidth="116"
                        ></cr>
                    </v>
                </v>
            </v>
            <v @tap.native="Eu" class="a4p">提交</v>
            <t></t>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var a = require('../../../c');
var o = require('../../c');
(0, a.f_)({
    pageProperties: o.cp,
    behaviors: [],
    initProperties: {
        isInterrupt: false
    },
    data: {
        afterSaleMobileDes: '',
        afterSaleMobileId: '',
        showAfterTelAuthentication: false,
        afterTelAuthenticationCanEdit: true,
        mobileDes: '',
        mobileId: '',
        contactTelAuthenticationCanEdit: true,
        showContactTelAuthentication: false,
        contactCertInfoLableStatus: '',
        afterCertInfoLableStatus: '',
        contactCertInfo: {
            phoneNo: '',
            name: '',
            identifyCardNo: '',
            photo: '',
            mobileId: ''
        },
        contactCertPhoto: {
            url: '',
            imgUrl: ''
        },
        afterCertInfo: {
            phoneNo: '',
            name: '',
            identifyCardNo: '',
            photo: '',
            mobileId: ''
        },
        afterCertPhoto: {
            url: '',
            imgUrl: ''
        },
        authResultMap: {},
        contactCanEdit: true,
        afterCanEdit: true
    },
    methods: {
        onSign() {
            this.initData();
        },
        initData: (0, a._)(function () {
            var that = this;
            that.$showLoading();
            try {
                var { after_sale_mobile_des: e, after_sale_mobile_id: o, after_tel_authentication: i, mobile_des: n, mobile_id: r, contact_tel_authentication: u } = that.$query;
                that.s({
                    afterSaleMobileDes: e,
                    afterCanEdit: !o,
                    contactCanEdit: !r,
                    showAfterTelAuthentication: '1' === i,
                    mobileDes: n,
                    showContactTelAuthentication: '1' === u,
                    afterSaleMobileId: o,
                    mobileId: r,
                    'contactCertInfo.mobileId': r,
                    'contactCertInfo.phoneNo': n,
                    'afterCertInfo.mobileId': o,
                    'afterCertInfo.phoneNo': e
                });
                that.$hideLoading();
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                that.$hideLoading();
                that.$showToast({
                    title: e.errorMsg || '系统错误'
                });
            }
            return (0, a.f)();
        }),
        Es(t) {
            var { value: o, type: i } = (0, a.g)(t);
            this.s(e({}, 'contactCertInfo.' + i, o));
        },
        Et(t) {
            var { value: o, type: i } = (0, a.g)(t);
            this.s(e({}, 'afterCertInfo.' + i, o));
        },
        Eu: (0, a._)(function () {
            var t = false;
            var that = this;
            var { showAfterTelAuthentication: o, afterCertInfo: i, contactCertInfo: n, showContactTelAuthentication: r, contactCertPhoto: u, afterCertPhoto: l } = that;
            var d = new a.bN();
            return (0, a.d)(
                function () {
                    if (o) {
                        d.add('required', i.phoneNo, '请输入售后电话');
                        d.add('equal', i.phoneNo.length, 11, '请输入正确的11位手机号码');
                        d.add('required', i.name, '请输入机主姓名');
                        d.add('required', i.identifyCardNo, '请输入身份证号码');
                        d.add('equal', i.identifyCardNo.length, 18, '请输入正确的18位身份证号码');
                        d.add('required', l.imgUrl, '请上传手机号实名的机主免冠照片');
                        var n = d.validate();
                        return n
                            ? (that.$showToast({
                                  title: n
                              }),
                              void (t = true))
                            : ((i.photo = l.imgUrl),
                              (0, a.d)(
                                  function () {
                                      if (!i.mobileId) {
                                          return (0, a.f)(that.Ew(i.phoneNo), function (t) {
                                              i.mobileId = t;
                                              that.s({
                                                  afterSaleMobileId: t
                                              });
                                          });
                                      }
                                  },
                                  function () {
                                      return (0, a.f)(that.authPhone(i), function (t) {
                                          that.s({
                                              afterCertInfoLableStatus: t
                                          });
                                      });
                                  }
                              ));
                    }
                },
                function (o) {
                    return t
                        ? o
                        : (function () {
                              if (r) {
                                  d.add('required', n.phoneNo, '请输入联系电话');
                                  d.add('equal', n.phoneNo.length, 11, '请输入正确的11位手机号码');
                                  d.add('required', n.name, '请输入机主姓名');
                                  d.add('required', n.identifyCardNo, '请输入身份证号码');
                                  d.add('equal', n.identifyCardNo.length, 18, '请输入正确的18位身份证号码');
                                  d.add('required', u.imgUrl, '请上传手机号实名的机主免冠照片');
                                  var t = d.validate();
                                  return t
                                      ? void that.$showToast({
                                            title: t
                                        })
                                      : ((n.photo = u.imgUrl),
                                        (0, a.d)(
                                            function () {
                                                if (!n.mobileId) {
                                                    return (0, a.f)(that.Ew(n.phoneNo), function (t) {
                                                        n.mobileId = t;
                                                        that.s({
                                                            mobileId: t
                                                        });
                                                    });
                                                }
                                            },
                                            function () {
                                                return (0, a.f)(that.authPhone(n), function (t) {
                                                    that.s({
                                                        contactCertInfoLableStatus: t
                                                    });
                                                });
                                            }
                                        ));
                              }
                          })();
                }
            );
        }),
        loop: (0, a._)(function (t) {
            var that = this;
            var { transactionId: o, certInfoDtolist: i } = t;
            return (0, a.f)(that.Ev(o), function (o) {
                if (i.filter((t) => 0 === o[t.mobileId]).length > 0) {
                    return (0, a.f)(that.sleep(3), function () {
                        return (0, a.a8)(that.loop(t));
                    });
                }
                that.s({
                    showAuthLabel: true,
                    authResultMap: o
                });
            });
        }),
        sleep: (t) =>
            new Promise((e) => {
                setTimeout(e, 1000 * t);
            }),
        authPhone: (0, a._)(function (o) {
            var i;
            var n;
            var that = this;
            that.$showLoading();
            var { mobileId: u } = o;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/user/biz/vm/auth',
                        $c: true,
                        $s: true,
                        data: t({}, o)
                    })
                    .finally(() => {
                        that.$hideLoading();
                    }),
                function (t) {
                    that.s(e({}, 'authResultMap.' + u, null === (i = null == t ? void 0 : t.result) || void 0 === i ? void 0 : i.authStatus));
                    return null === (n = null == t ? void 0 : t.result) || void 0 === n ? void 0 : n.authStatus;
                }
            );
        }),
        batchAuth: (0, a._)(function (t) {
            var e;
            var that = this;
            that.$showLoading();
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/user/biz/vm/batch_auth',
                        $c: true,
                        $s: true,
                        data: {
                            certInfoDtolist: t
                        }
                    })
                    .finally(() => {
                        that.$hideLoading();
                    }),
                function (a) {
                    return {
                        transactionId: (null === (e = null == a ? void 0 : a.result) || void 0 === e ? void 0 : e.transactionId) || '',
                        certInfoDtolist: t
                    };
                }
            );
        }),
        Ev: (0, a._)(function (t) {
            var e;
            return (0, a.f)(
                this.$baseRequest({
                    url: '/api/ktt_gateway/user/biz/vm/batch_auth_callback',
                    $c: true,
                    $s: true,
                    data: {
                        transId: t
                    }
                }),
                function (t) {
                    return null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.authResultMap;
                }
            );
        }),
        Ew: (0, a._)(function (t) {
            var e;
            return (0, a.f)(
                this.$baseRequest({
                    url: '/api/apollo/query/mobile_id/info',
                    $c: true,
                    $s: true,
                    data: {
                        telCode: 86,
                        mobile: t,
                        businessSceneId: 10004
                    }
                }),
                function (t) {
                    return null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.mobileId;
                }
            );
        }),
        handleImgChange(t) {
            var { url: o, type: i, filePath: n } = (0, a.g)(t);
            this.s(
                e({}, i, {
                    url: n,
                    imgUrl: o + '?imageMogr2/format/jpeg/thumbnail/x360/size-limit/40k!'
                })
            );
        }
    }
});
</script>
<style>
.v1 {
    background: #fff9e4;
    color: #ff6722;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
    width: 750rpx;
}
.crv {
    margin-bottom: 16rpx;
}
.crw {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
}
.crw,
.crw .cry {
    align-items: center;
    display: flex;
}
.crw .cry {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.crw .ash,
.crw .c-8 {
    color: #58595b;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
    overflow: hidden;
    white-space: nowrap;
    width: 526rpx;
}
.crw .c-9 {
    background: rgba(7, 193, 96, 0.08);
    color: #07c160;
}
.crw .c-9,
.crw .c-_ {
    align-items: center;
    border-radius: 200rpx;
    display: flex;
    font-size: 28rpx;
    font-weight: 400;
    height: 60rpx;
    justify-content: center;
    line-height: 28rpx;
    position: absolute;
    right: 32rpx;
    text-align: center;
    width: 158rpx;
}
.crw .c-_ {
    background: rgba(255, 103, 34, 0.12);
    color: #ff6722;
}
.c-- {
    align-items: center;
    background: #fff;
    display: flex;
    padding: 28rpx 32rpx 20rpx;
    width: 750rpx;
}
.c-- .daa {
    height: 38rpx;
    margin-right: 4rpx;
    width: 38rpx;
}
.c-- .dab {
    color: #151516;
    font-family: PingFangSC-Medium;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 30rpx;
}
.azh {
    background: #fff;
    padding: 36rpx 32rpx;
}
.azh .cr4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-bottom: 24rpx;
}
.azh .cr4 text {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 24rpx;
}
.azh .e9 {
    justify-content: space-between;
}
.a4p,
.azh .e9 {
    align-items: center;
    display: flex;
}
.a4p {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-family: PingFangSC-Regular;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 46rpx;
    margin-left: 32rpx;
    margin-right: 32rpx;
    margin-top: 48rpx;
    text-align: center;
    width: 686rpx;
}
</style>
