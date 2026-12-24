<template>
    <view>
        <r style="display: contents">
            <el usePlace title="实名认证"></el>
            <v class="cxq" v-if="showAuthPage">
                <v class="cyd">快团团收到您的信息后会尽快联系您并完成实名流程</v>
                <v class="crv">
                    <v class="crw a82">
                        <v class="cry">境外证件类型</v>
                        <v class="cr1">
                            <v @tap.native="changeCardType($event, { type: CARD_TYPE.HK })" class="cr2" :data-type="CARD_TYPE.HK">
                                <v :class="'gu ' + (CARD_TYPE.HK === idCardType ? 'c-o' : '')"></v>
                                <v class="cr3">港澳证件</v>
                            </v>
                            <v @tap.native="changeCardType($event, { type: CARD_TYPE.TAIWAN })" class="cr2" :data-type="CARD_TYPE.TAIWAN">
                                <v :class="'gu ' + (CARD_TYPE.TAIWAN === idCardType ? 'c-o' : '')"></v>
                                <v class="cr3">台湾证件</v>
                            </v>
                        </v>
                    </v>
                    <v class="crw">
                        <v class="cry">境外证件姓名</v>
                        <f3
                            focus
                            @blur="changeValue($event, { type: 'name' })"
                            @input="changeValue($event, { type: 'name' })"
                            data-type="name"
                            :initValue="name"
                            inputType="input"
                            inputareaClass="ash"
                            placeholder="请输入境外证件姓名"
                            placeholderStyle="color: #9c9c9c"
                            switchType="typing"
                        ></f3>
                    </v>
                    <block v-if="!hasMobile">
                        <v class="crw">
                            <v class="cry">证件预留手机号</v>
                            <f3
                                focus
                                @blur="changeValue($event, { type: 'mobile' })"
                                @input="changeValue($event, { type: 'mobile' })"
                                data-type="mobile"
                                :initValue="mobile"
                                inputType="input"
                                inputareaClass="ash"
                                placeholder="请输入境外证件预留手机号"
                                placeholderStyle="color: #9c9c9c"
                                switchType="typing"
                                type="number"
                            ></f3>
                        </v>
                        <v class="crw">
                            <v class="cry">验证码</v>
                            <input
                                @blur="changeValue"
                                @input="changeValue"
                                class="ash"
                                data-type="verifyCode"
                                placeholder="请输入短信验证码"
                                placeholderClass="c"
                                style="width: 300rpx"
                                type="digit"
                                :value="verifyCode"
                            />
                            <v @tap.native="sendPhoneCode" class="cym" v-if="!countDownTime">获取验证码</v>
                            <v class="cym c9r" v-else>{{ countDownTime + '秒' }}</v>
                        </v>
                    </block>
                    <v class="crw">
                        <v class="cry">境外证件号码</v>
                        <f3
                            focus
                            @blur="changeValue($event, { type: 'idNumber' })"
                            @input="changeValue($event, { type: 'idNumber' })"
                            data-type="idNumber"
                            :initValue="idNumber"
                            inputType="input"
                            inputareaClass="ash"
                            placeholder="请输入证件号码"
                            placeholderStyle="color: #9c9c9c"
                            switchType="typing"
                        ></f3>
                    </v>
                    <v class="dp">
                        <v class="crw">
                            <v class="cry">境外证件有效期至</v>
                            <v class="cr1">
                                <v @tap.native="changeIdCardValue($event, { type: 'idCardIsLong', value: 1 })" class="cr2" data-type="idCardIsLong" :data-value="1">
                                    <m :select="idCardIsLong"></m>
                                    <v class="cr3">长期</v>
                                </v>
                                <v @tap.native="changeIdCardValue($event, { type: 'idCardIsLong', value: 0 })" class="cr2" data-type="idCardIsLong" :data-value="0">
                                    <m :select="!idCardIsLong"></m>
                                    <v class="cr3">非长期</v>
                                </v>
                            </v>
                        </v>
                        <v class="crw b5g" v-if="!idCardIsLong">
                            <v class="crj">
                                <cb @change="handleExpiredTime($event, { type: 'idCardEndTime' })" data-type="idCardEndTime" :value="idCardEndTime">
                                    <v class="cus" :style="'color: ' + (idCardEndTime ? '#58595B' : '#9c9c9c')">{{ idCardEndTime ? idCardEndTime : '请选择境外证件有效期' }}</v>
                                </cb>
                            </v>
                            <v class="d"></v>
                        </v>
                    </v>
                </v>
                <v class="azh">
                    <v class="cr4">上传证件照片</v>
                    <v class="e9">
                        <cr
                            noProcessUrl
                            addTitle="证件人像面"
                            @onImgChange="handleFrontImgChange"
                            bucketTag="pdd_ims"
                            :data="idCardFrontImgUrl"
                            :itemHeight="200"
                            :itemWidth="330"
                        ></cr>
                        <cr
                            noProcessUrl
                            addTitle="证件背面"
                            @onImgChange="handleBackImgChange"
                            bucketTag="pdd_ims"
                            :data="idCardBackImgUrl"
                            :itemHeight="200"
                            :itemWidth="330"
                        ></cr>
                    </v>
                    <v class="cr4">上传手持证件照片</v>
                    <cr
                        noProcessUrl
                        addTitle="请保证人像和证件清晰"
                        @onImgChange="handleHeldImgChange"
                        bucketTag="pdd_ims"
                        :data="heldIdCardImgUrl"
                        :itemHeight="200"
                        :itemWidth="330"
                    ></cr>
                </v>
                <v @tap.native="fT" class="ac3">
                    <v class="cyx">不需要办理市场主体登记的情形</v>
                    <v class="cyy" v-if="!needSelectExempt">已选择</v>
                    <v class="cx0" v-else>未选择</v>
                    <v class="cyz"></v>
                </v>
                <t></t>
                <v class="c-p">
                    <bn @checkboxChange="checkboxChange" :checked="kttIsAgree"></bn>
                    <v @tap.native="submit" class="lf">提交</v>
                    <t></t>
                </v>
            </v>
            <an id="_wxModal"></an>
            <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../@babel/runtime/a');
var a = require('../../../c');
var d = require('../../$/a5');
var i = require('../../c');
var t = {
    HK: 1,
    TAIWAN: 2
};
(0, d.p)({
    pageProperties: i.cm,
    mixins: [i.N, a.fZ, i.H],
    data: {
        CARD_TYPE: t,
        name: '',
        idNumber: '',
        idCardType: t.HK,
        mobile: '',
        idCardFrontImgUrl: {
            url: '',
            imgUrl: ''
        },
        idCardBackImgUrl: {
            url: '',
            imgUrl: ''
        },
        heldIdCardImgUrl: {
            url: '',
            imgUrl: ''
        },
        verifyCode: '',
        hasMobile: false,
        idCardIsLong: false,
        idCardEndTime: ''
    },
    onLoad() {
        this.fQ();
        this.queryMallInfo();
        this.fS();
    },
    queryMallInfo: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.$baseRequest(i.Q).catch(a.e), function (r) {
            r = r || {};
            that.setData({
                hasMobile: !!(0, a.k)(r, 'operatorMobile')
            });
        });
    }),
    changeCardType(e) {
        var { type: r } = (0, a.g)(e);
        this.setData({
            idCardType: r
        });
    },
    changeValue(e) {
        var { value: d, type: i } = (0, a.g)(e);
        this.setData(r({}, i, d));
    },
    handleFrontImgChange(e) {
        var { url: r, filePath: d } = (0, a.g)(e);
        this.setData({
            idCardFrontImgUrl: {
                url: d,
                imgUrl: r
            }
        });
    },
    handleBackImgChange(e) {
        var { url: r, filePath: d } = (0, a.g)(e);
        this.setData({
            idCardBackImgUrl: {
                url: d,
                imgUrl: r
            }
        });
    },
    handleHeldImgChange(e) {
        var { url: r, filePath: d } = (0, a.g)(e);
        this.setData({
            heldIdCardImgUrl: {
                url: d,
                imgUrl: r
            }
        });
    },
    submit: (0, a._)(function () {
        var that = this;
        var {
            name: d,
            idNumber: t,
            idCardType: l,
            mobile: n,
            idCardFrontImgUrl: u,
            idCardBackImgUrl: s,
            heldIdCardImgUrl: m,
            verifyCode: o,
            hasMobile: g,
            kttIsAgree: h,
            idCardIsLong: c,
            idCardEndTime: C,
            needSelectExempt: f
        } = that;
        var I = new a.bN();
        I.add('required', d, '请输入姓名');
        g || (I.add('required', n, '请输入境外证件预留手机号'), I.add('required', o, '请输入验证码'), I.add('phoneVertifyCode', o, '验证码格式不正确'));
        I.add('required', t, '请输入证件号码');
        if (!c) {
            var U = (0, a.am)();
            I.add('required', C, '请选择境外证件有效期');
            I.add('minValue', (0, a.gD)(C), U, '证件有效期不能小于当前时间');
        }
        I.add('required', u.imgUrl, '请上传证件照片人像面');
        I.add('required', s.imgUrl, '请上传证件背面');
        I.add('required', m.imgUrl, '请上传手持证件相片');
        I.add('required', !f, '请选择不需要办理市场主体登记的情形');
        var v = I.validate();
        if (!v) {
            return (0, a.f)(
                !h && that.checkProtocol(),
                function (f) {
                    var I = false;
                    if (h || f) {
                        that.signProtocol(false, false);
                        return (0, a.d)(
                            function () {
                                if (!g) {
                                    return (0, a.f)(
                                        that
                                            .$baseRequest(
                                                e(
                                                    e({}, i.Z),
                                                    {},
                                                    {
                                                        data: {
                                                            verify_code: o,
                                                            mobile: n
                                                        }
                                                    }
                                                )
                                            )
                                            .catch(a.e),
                                        function (e) {
                                            if (e) {
                                                that.setData({
                                                    hasMobile: true
                                                });
                                            } else {
                                                I = true;
                                            }
                                        }
                                    );
                                }
                            },
                            function (n) {
                                return I
                                    ? n
                                    : (0, a.f)(
                                          that
                                              .$baseRequest(
                                                  e(
                                                      e({}, i.cn),
                                                      {},
                                                      {
                                                          data: {
                                                              name: d,
                                                              idNumber: t,
                                                              idCardType: l,
                                                              idCardFrontImgUrl: u.imgUrl,
                                                              idCardBackImgUrl: s.imgUrl,
                                                              heldIdCardImgUrl: m.imgUrl,
                                                              idCardEndTime: c ? '9999-12-31' : C
                                                          }
                                                      }
                                                  )
                                              )
                                              .catch(a.e),
                                          function (e) {
                                              var { result: r } = e || {};
                                              if (r) {
                                                  var { entryAuditStatus: d } = r || {};
                                                  (0, a.dz)({
                                                      url: a.L.authRealNameResult,
                                                      params: {
                                                          entry_audit_status: d
                                                      }
                                                  });
                                              }
                                          }
                                      );
                            }
                        );
                    }
                },
                !!h
            );
        }
        that.$showToast({
            title: v
        });
    }),
    sendPhoneCode() {
        this._sendPhoneCode(this.mobile);
    },
    changeIdCardValue(e) {
        var { value: r } = (0, a.g)(e);
        this.setData({
            idCardIsLong: !!r
        });
    },
    handleExpiredTime(e) {
        var { value: d, type: i } = (0, a.g)(e);
        this.setData(r({}, i, d));
    }
});
</script>
<style>
.cxq {
    padding-bottom: 240rpx;
}
.cxq .cyd {
    color: #58595b;
    font-size: 26rpx;
    height: 74rpx;
    line-height: 74rpx;
    padding-left: 32rpx;
}
.cxq .crv {
    background: #fff;
}
.cxq .crv .dp {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 0;
}
.cxq .crv .dp .crw {
    border-top: none;
    height: auto;
    justify-content: space-between;
}
.cxq .crv .crw {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
    position: relative;
}
.cxq .crv .crw.a82 {
    border-top: none;
}
.cxq .crv .crw.b5g {
    justify-content: flex-end;
    margin-top: 24rpx;
}
.cxq .crv .crw .cry {
    color: #151516;
    font-size: 30rpx;
    width: 264rpx;
}
.cxq .crv .crw .cr1,
.cxq .crv .crw .cr1 .cr2 {
    align-items: center;
    display: flex;
}
.cxq .crv .crw .cr1 .cr2:first-child {
    margin-right: 40rpx;
}
.cxq .crv .crw .cr1 .cr2 .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b56a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.cxq .crv .crw .cr1 .cr2 .gu.c-o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6bd3.png.slim.png');
}
.cxq .crv .crw .cr1 .cr2 .cr3 {
    color: #151516;
    font-size: 30rpx;
    margin-left: 12rpx;
}
.cxq .crv .crw .ash {
    color: #151516;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
    max-width: 420rpx;
}
.cxq .crv .crw .c {
    color: #9c9c9c;
}
.cxq .crv .crw .cym {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 96rpx;
    line-height: 96rpx;
    position: absolute;
    right: 32rpx;
    top: 0;
}
.cxq .crv .crw .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.cxq .crv .crw .crj {
    display: flex;
    font-size: 30rpx;
    justify-content: flex-end;
    width: 380rpx;
}
.cxq .azh {
    background: #fff;
    margin: 24rpx 0;
    padding: 32rpx;
}
.cxq .azh .cr4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-bottom: 24rpx;
}
.cxq .azh .e9 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 48rpx;
}
.cxq .c-p {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.cxq .c-p .lf {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.ac3,
.cxq .c-p .lf {
    align-items: center;
    display: flex;
    width: 100%;
}
.ac3 {
    background: #fff;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 1;
    padding: 0 32rpx;
}
.ac3 .cyx {
    color: #151516;
    flex-grow: 1;
}
.ac3 .cyy {
    color: #58595b;
}
.ac3 .cx0 {
    color: #9c9c9c;
}
.ac3 .cyz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fe4d8e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
</style>
