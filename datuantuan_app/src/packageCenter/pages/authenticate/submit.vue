<template>
    <view>
        <r style="display: contents">
            <el back customBackHandle usePlace @back="back" :title="titleList[step]"></el>
            <v v-if="showAuthPage">
                <v class="cyd" v-if="step === 0">为保证顺利提现，请务必使用和微信相同的实名信息</v>
                <v class="gk">
                    <!-- parse <include src="b/b.wxml"></include> -->
                    <block>
                        <v class="cye" v-if="step === 0">
                            <v class="cyj">
                                <v class="cyk">
                                    <text class="lj">真实姓名</text>
                                    <input
                                        @blur="onNameChange"
                                        @input="onNameChange"
                                        class="cyl"
                                        data-field="name"
                                        :disabled="nameIsFromWx ? true : false"
                                        placeholder="请输入您的真实姓名"
                                        placeholderClass="c"
                                        :value="idCardInfo.name"
                                    />
                                </v>
                                <v class="cyk" v-if="!idCardInfo.operatorMobile">
                                    <text class="lj">手机号</text>
                                    <input
                                        @blur="onMobileChange"
                                        @input="onMobileChange"
                                        class="cyl"
                                        data-field="number"
                                        placeholder="请输入您的手机号"
                                        placeholderClass="c"
                                        type="digit"
                                        :value="idCardInfo.operatorMobile || mobilePhone"
                                    />
                                </v>
                                <v class="cyk" v-if="!idCardInfo.operatorMobile">
                                    <text class="lj">验证码</text>
                                    <input
                                        @blur="onVerfyChange"
                                        @input="onVerfyChange"
                                        class="cyl numer-phone"
                                        data-field="number"
                                        placeholder="请输入短信验证码"
                                        placeholderClass="c"
                                        style="width: 300rpx"
                                        type="digit"
                                        :value="verfyCode"
                                    />
                                    <v @tap.native="sendPhoneCode" class="cym" v-if="!countDownTime">获取验证码</v>
                                    <v class="cym" v-else>{{ countDownTime + '秒' }}</v>
                                </v>
                                <v class="cyk">
                                    <text class="lj">身份证号</text>
                                    <input
                                        @blur="onIdNumberChange"
                                        @input="onIdNumberChange"
                                        class="cyl"
                                        data-field="number"
                                        maxlength="18"
                                        placeholder="请输入身份证号码，用于身份核验"
                                        placeholderClass="c"
                                        style="width: 528rpx"
                                        type="idcard"
                                        :value="idCardInfo.number"
                                    />
                                </v>
                                <v class="dp">
                                    <v class="crw">
                                        <v class="cry">身份证有效期至</v>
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
                                                <v class="cus" :style="'color: ' + (idCardEndTime ? '#58595B' : '#9c9c9c')">
                                                    {{ idCardEndTime ? idCardEndTime : '请选择身份证有效期' }}
                                                </v>
                                            </cb>
                                        </v>
                                        <v class="cyw"></v>
                                    </v>
                                </v>
                                <v class="azh">
                                    <v class="cr4">上传身份证照片</v>
                                    <v class="e9">
                                        <cr
                                            noProcessUrl
                                            addTitle="身份证人像面"
                                            @onImgChange="handleImgChange($event, { type: 'idCardFrontUrl' })"
                                            bucketTag="pdd_ims"
                                            :data="idCardFrontUrl"
                                            data-type="idCardFrontUrl"
                                            :itemHeight="200"
                                            :itemWidth="330"
                                        ></cr>
                                        <cr
                                            noProcessUrl
                                            addTitle="身份证背面"
                                            @onImgChange="handleImgChange($event, { type: 'idCardBackUrl' })"
                                            bucketTag="pdd_ims"
                                            :data="idCardBackUrl"
                                            data-type="idCardBackUrl"
                                            :itemHeight="200"
                                            :itemWidth="330"
                                        ></cr>
                                    </v>
                                </v>
                            </v>
                            <v @tap.native="fT" class="ac3">
                                <v class="cyx">不需要办理市场主体登记的情形</v>
                                <v class="cyy" v-if="!needSelectExempt">已选择</v>
                                <v class="cx0" v-else>未选择</v>
                                <v class="cyz"></v>
                            </v>
                            <t deltaHeight="138"></t>
                            <v class="cs2">
                                <bn noNeedProxy @checkboxChange="checkboxChange" :checked="kttIsAgree"></bn>
                                <button @tap="setTimeSubmitCardAndPhone" class="a">{{ steps[step] }}</button>
                                <t></t>
                            </v>
                        </v>
                    </block>
                    <!-- parse <include src="../../a/a/a.wxml" v-if="step===1&&faceResult===''"></include> -->
                    <block v-if="step === 1 && faceResult === ''">
                        <v class="gc8" v-if="!showFaceDemo">
                            <v class="wait-video">
                                <v class="csg">
                                    <a :src="FACE_1" vClass="csi"></a>
                                    <v @tap.native="handleSeeDemo" class="csh">完整视频录制规范</v>
                                    <v class="csj">请在安静环境下，正视屏幕，使用前置镜头录制自己朗读以下数字的视频（≤3秒）</v>
                                    <v class="csk">
                                        <v class="csl" v-for="(item, idx) in faceNumber" :key="idx">{{ item }}</v>
                                    </v>
                                    <button
                                        @tap="startFaceVideo"
                                        :class="'a ' + ((faceDetectStatus === 'ready' || faceDetectStatus === 'error') && readTime === 0 ? '' : 'b')"
                                        v-if="!noShowFaceBtn"
                                    >
                                        {{ faceDetectStatusText[faceDetectStatus] + (readTime > 0 ? '(' + readTime + '秒)' : '') }}
                                    </button>
                                </v>
                            </v>
                            <v class="csm">
                                <v class="csn">注意事项</v>
                                <v class="cso">请保持微信获得您相机的使用权限，可前往设置-隐私-相机 开启</v>
                            </v>
                            <v class="csp">
                                <v class="csq">
                                    <a :src="FACE_2" vClass="csr"></a>
                                    <v class="css">避免镜头晃动</v>
                                </v>
                                <v class="csq">
                                    <a :src="FACE_3" vClass="csr"></a>
                                    <v class="css">避免光线不佳</v>
                                </v>
                                <v class="csq">
                                    <a :src="FACE_4" vClass="csr"></a>
                                    <v class="css">避免背景有框</v>
                                </v>
                                <v class="csq">
                                    <a :src="FACE_5" vClass="csr"></a>
                                    <v class="css">识别时不要戴眼镜</v>
                                </v>
                            </v>
                        </v>
                    </block>
                    <!-- parse <include src="b/c.wxml"></include> -->
                    <block>
                        <v class="upload-result" v-if="step === 2">
                            <v class="cyq">
                                <v v-if="result === 1">
                                    <a :src="IMG_SUCCESS" vClass="cyr"></a>
                                    <v class="cys">实名认证成功</v>
                                    <v class="cyt">您可以直接返回，继续认证前的操作</v>
                                </v>
                                <v v-else-if="result === 0">
                                    <a :src="IMG_CHECK" vClass="cyr"></a>
                                    <v class="cys">认证审核中</v>
                                    <v class="cyt">审核将在2个工作日内完成，请耐心等待</v>
                                </v>
                                <v v-else-if="result === 2">
                                    <a :src="IMG_FAIR" vClass="cyr"></a>
                                    <v class="cys">认证失败</v>
                                    <v class="cyt">{{ failMessage }}</v>
                                </v>
                            </v>
                            <button @tap="back" class="a">返回</button>
                        </v>
                    </block>
                    <!-- parse <include src="b/a.wxml"></include> -->
                    <block>
                        <v class="upload-result" v-if="step === 1 && faceResult !== ''">
                            <v class="cyq">
                                <v v-if="faceResult === 'faceFail'">
                                    <a :src="IMG_FAIR" vClass="cyr"></a>
                                    <v class="cys">人脸识别失败</v>
                                    <v class="cyt">{{ faceErrorMsg }}</v>
                                </v>
                                <v v-if="faceResult === 'policeFail'">
                                    <a :src="IMG_FAIR" vClass="cyr"></a>
                                    <v class="cys">认证失败</v>
                                    <v class="cyt">{{ faceErrorMsg }}</v>
                                </v>
                            </v>
                            <button @tap="back" class="a">{{ errorBack[faceResult] || '返回' }}</button>
                            <v @tap.native="backFinance" class="cyv">返回我的资产</v>
                        </v>
                    </block>
                    <!-- parse <include src="../../a/a/b.wxml" v-if="step===3"></include> -->
                    <block v-if="step === 3">
                        <v class="gc8 cst" v-if="showFaceDemo">
                            <v class="wait-video">
                                <v class="csg">
                                    <a :src="FACE_1" vClass="csi"></a>
                                </v>
                            </v>
                            <v class="csm">
                                <v class="cso">请在安静环境下，脸正对屏幕，微露肩膀，打开前置摄像头</v>
                            </v>
                            <v class="csp">
                                <v class="csq">
                                    <a :src="FACE_2" vClass="csr"></a>
                                    <v class="css">避免镜头晃动</v>
                                </v>
                                <v class="csq">
                                    <a :src="FACE_3" vClass="csr"></a>
                                    <v class="css">避免光线不佳</v>
                                </v>
                                <v class="csq">
                                    <a :src="FACE_4" vClass="csr"></a>
                                    <v class="css">避免背景有框</v>
                                </v>
                                <v class="csq">
                                    <a :src="FACE_5" vClass="csr"></a>
                                    <v class="css">识别时不要戴眼镜</v>
                                </v>
                            </v>
                            <button @tap="handleBackFace" class="a csu">我知道了，开始识别</button>
                        </v>
                    </block>
                </v>
            </v>
            <an id="_wxModal"></an>
            <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../$/a5');
var i = require('../../c');
(0, r.p)({
    pageProperties: i.K,
    mixins: [i.M, i.N, t.fZ, i.H],
    hasShowRiskModal: false,
    data: {
        page_name: 'create_mall',
        page_sn: 1,
        idFaceDemoUrl: (0, t.u)('wx/8170'),
        idIconDemoUrl: (0, t.u)('wx/387a'),
        uploadBtn: (0, t.u)('wx/d7ed'),
        IMG_SUCCESS: (0, t.u)('wx/17e9'),
        IMG_CHECK: (0, t.u)('wx/fa3b'),
        IMG_FAIR: (0, t.u)('wx/9c99'),
        expiryTypes: ['固定期限有效', '长期有效'],
        steps: ['下一步', '下一步'],
        step: 0,
        idCardInfo: {
            name: '',
            number: '',
            operatorMobile: ''
        },
        result: 0,
        failMessage: '',
        errorBackMap: {
            faceFail: '重新录制',
            policeFail: '返回修改'
        },
        isUploading: false,
        titleList: ['实名认证', '人脸认证', '认证结果'],
        kttIsAgree: true,
        hintMsg: '',
        mobilePhone: null,
        verfyCode: null,
        nameIsFromWx: false,
        canWxWithdraw: false,
        idCardFrontUrl: {
            imgUrl: '',
            url: ''
        },
        idCardBackUrl: {
            imgUrl: '',
            url: ''
        },
        idCardIsLong: false,
        idCardEndTime: ''
    },
    onLoad: (0, t._)(function (e) {
        var that = this;
        that.fQ();
        that.query = e;
        that.submitCardAndPhone = (0, t.bX)(that.submitCardAndPhone, 2000);
        that.setTimeSubmitCardAndPhone = (0, t.bX)(that.setTimeSubmitCardAndPhone, 2000);
        that.startFaceVideo = (0, t.bX)(that.startFaceVideo, 1000);
        return (0, t.f)(Promise.all([that.$baseRequest(i.O), that.$baseRequest(i.Q)]).catch(t.e), function (e) {
            var [t, i] = e || [];
            var { canWxWithdraw: d, userName: n } = (null == t ? void 0 : t.result) || {};
            var { operatorName: o, operatorIdcardNumber: s, operatorMobile: u, auditStatus: l } = i || {};
            that.setData({
                nameIsFromWx: n && !o,
                auditStatus: l,
                idCardInfo: a(
                    a({}, that.idCardInfo),
                    {},
                    {
                        name: o || n || '',
                        number: s || '',
                        operatorMobile: u || ''
                    }
                ),
                step: 4 === l ? 1 : 0,
                canWxWithdraw: d
            });
            if (4 === l) {
                that.doFaceNumber();
            }
            that.fS();
        });
    }),
    backFinance() {
        (0, t.dz)({
            url: t.L.finance
        });
    },
    back() {
        this.query.is_live
            ? (0, t.dy)()
            : 0 === this.step
            ? (0, t.dz)({
                  url: t.L.finance
              })
            : 1 === this.step && '' === this.faceResult && 4 !== this.auditStatus
            ? this.setData({
                  step: 0
              })
            : 1 === this.step && 'faceFail' === this.faceResult
            ? (this.setData({
                  step: 1,
                  faceResult: '',
                  faceErrorMsg: ''
              }),
              this.doFaceNumber(true))
            : 1 === this.step && 'policeFail' === this.faceResult
            ? (this.setData({
                  faceResult: '',
                  faceErrorMsg: '',
                  step: 4 === this.auditStatus ? 1 : 0
              }),
              this.doFaceNumber(true))
            : 2 === this.step && 'fail' === this.result
            ? this.setData({
                  step: 4 === this.auditStatus ? 1 : 0,
                  result: 0,
                  failMessage: '',
                  faceErrorMsg: '',
                  faceResult: ''
              })
            : 3 === this.step
            ? this.setData({
                  step: 1
              })
            : this.backFinance();
    },
    seeDemo() {
        this.setData({
            step: 3
        });
    },
    backFace() {
        this.setData({
            step: 1
        });
    },
    onIdNumberChange(e) {
        this.setData({
            idCardInfo: a(
                a({}, this.idCardInfo),
                {},
                {
                    number: e.detail.value
                }
            )
        });
    },
    onNameChange(e) {
        this.setData({
            idCardInfo: a(
                a({}, this.idCardInfo),
                {},
                {
                    name: e.detail.value
                }
            )
        });
    },
    onMobileChange(e) {
        this.setData({
            mobilePhone: e.detail.value
        });
    },
    onVerfyChange(e) {
        this.setData({
            verfyCode: e.detail.value
        });
    },
    setTimeSubmitCardAndPhone() {
        this.timerOut = setTimeout(() => {
            this.submitCardAndPhone();
            if (this.timerOut) {
                clearTimeout(this.timerOut);
            }
        }, 300);
    },
    submitCardAndPhone: (0, t._)(function () {
        var e = false;
        var that = this;
        if (0 === that.step) {
            var { idCardInfo: d, kttIsAgree: n } = that;
            if (that.validateCardInfo() && that.validatePhone(true)) {
                var o = (0, i.T)(d.number);
                return o >= i.W && o < i.X && !that.hasShowRiskModal
                    ? ((that.hasShowRiskModal = true),
                      void that.$showModal(
                          a(
                              a({}, i.Y),
                              {},
                              {
                                  showCancel: false,
                                  confirmText: '知道了'
                              }
                          )
                      ))
                    : (0, t.d)(
                          function () {
                              if (!n) {
                                  return (0, t.f)(that.checkProtocol(true), function (a) {
                                      a || (e = true);
                                  });
                              }
                          },
                          function (d) {
                              return e
                                  ? d
                                  : (that.$showLoading({
                                        title: '提交中',
                                        mask: true
                                    }),
                                    (0, t.f)(that.signProtocol(), function () {
                                        return (0, t.d)(
                                            function () {
                                                if (!that.idCardInfo.operatorMobile) {
                                                    return (0, t.a8)(
                                                        that
                                                            .$baseRequest(
                                                                a(
                                                                    a({}, i.Z),
                                                                    {},
                                                                    {
                                                                        data: {
                                                                            verify_code: that.verfyCode,
                                                                            mobile: that.mobilePhone
                                                                        }
                                                                    }
                                                                )
                                                            )
                                                            .then(() => {
                                                                that.setData({
                                                                    idCardInfo: a(
                                                                        a({}, that.idCardInfo),
                                                                        {},
                                                                        {
                                                                            operatorMobile: that.mobilePhone
                                                                        }
                                                                    )
                                                                });
                                                            })
                                                    );
                                                }
                                            },
                                            function () {
                                                return (0, t.f)(
                                                    that
                                                        .$baseRequest(
                                                            a(
                                                                a({}, i._),
                                                                {},
                                                                {
                                                                    noErrorToast: true,
                                                                    data: {
                                                                        operator_name: that.idCardInfo.name,
                                                                        operator_id_card_number: that.idCardInfo.number
                                                                    }
                                                                }
                                                            )
                                                        )
                                                        .catch(that.handleError),
                                                    function (e) {
                                                        if (e) {
                                                            that.$hideLoading();
                                                            that.setData(
                                                                {
                                                                    step: 1,
                                                                    faceResult: ''
                                                                },
                                                                () => {
                                                                    that.doFaceNumber();
                                                                }
                                                            );
                                                        }
                                                    }
                                                );
                                            }
                                        );
                                    }));
                          }
                      );
            }
        }
    }),
    sendPhoneCode: (0, t._)(function () {
        var that = this;
        if (that.validatePhone()) {
            that._sendPhoneCode(that.mobilePhone);
            return (0, t.f)();
        }
    }),
    handleError(e) {
        var { errorMsg: a, errorCode: t } = e;
        var r = 8000013 === t ? '不满足个人实名年龄范围' : a;
        this.$showToast({
            title: r || '网络异常，请稍后重试~'
        });
    },
    validatePhone(e) {
        var a = this.idCardInfo.operatorMobile;
        var r = new t.bN();
        a || (r.add('required', this.mobilePhone, '请输入手机号'), r.add('mobilePhone', this.mobilePhone, '请输入正确的手机号码'));
        if (e && !a) {
            r.add('required', this.verfyCode, '请输入验证码');
            r.add('phoneVertifyCode', this.verfyCode, '验证码格式不正确');
        }
        var i = r.validate();
        return (
            !i ||
            (uni.showModal({
                content: i,
                showCancel: false
            }),
            false)
        );
    },
    validateCardInfo() {
        var e = new t.bN();
        var { idCardInfo: a, idCardIsLong: r, idCardEndTime: i, idCardFrontUrl: d, idCardBackUrl: n, needSelectExempt: o } = this;
        e.add('required', a.name, '请填写姓名');
        e.add('minLength', a.name, 2, '您的姓名长度应该大于等于2个汉字，请重新输入');
        e.add('onlyChinese', a.name, '您的姓名不能包含英文，数字或者空格');
        e.add('maxLength', a.name, 20, '您的姓名长度不能超出20个汉字（包含符号），如有疑问请联系客服021-5339-5088');
        e.add('required', a.number, '请填写身份证号码');
        e.add('minLength', a.number, 18, '您的身份证号码不满18位请修改');
        e.add('maxLength', a.number, 18, '您的身份证号码超过18位请修改');
        if (!r) {
            var s = (0, t.am)();
            e.add('required', i, '请选择证件有效期');
            e.add('minValue', (0, t.gD)(i), s, '证件有效期不能小于当前时间');
        }
        e.add('required', d.imgUrl, '请上传身份证人像面');
        e.add('required', n.imgUrl, '请上传身份证背面');
        e.add('required', !o, '请选择不需要办理市场主体登记的情形');
        var u = e.validate();
        return (
            !u ||
            (u.length > 18
                ? this.$showModal({
                      content: u,
                      showCancel: false,
                      confirmText: '知道了'
                  })
                : this.$showToast({
                      title: u
                  }),
            false)
        );
    },
    nextStep() {
        if (0 === this.step) {
            if (!this.idCardInfo.name || !this.idCardInfo.number) {
                return void this.$showToast({
                    title: '请完善身份证信息',
                    icon: 'none',
                    duration: 2500
                });
            }
            this.doFaceNumber(true);
        }
        this.setData({
            step: this.step + 1
        });
    },
    detectFace: (0, t._)(function (e) {
        var that = this;
        that.$showLoading({
            title: '人脸识别中'
        });
        var r = true;
        var d = true;
        var n = '';
        return (0, t.f)(
            (0, i.$)(e).catch((e) => {
                n = that.getErrorMsg(e);
            }),
            function (e) {
                var i = e && true === e.success;
                return (0, t.d)(
                    function () {
                        if (i) {
                            return (0, t.f)(
                                that.pollingFaceResult().catch((e) => {
                                    n = that.getErrorMsg(e);
                                }),
                                function (e) {
                                    r = e;
                                    return (0, t.D)(function () {
                                        if (r) {
                                            return (0, t.f)(
                                                that.doPoliceFace().catch((e) => {
                                                    n = that.getErrorMsg(e);
                                                }),
                                                function (e) {
                                                    d = e;
                                                }
                                            );
                                        }
                                    });
                                }
                            );
                        }
                    },
                    function () {
                        var e = i && r && false !== d;
                        that.setData({
                            faceDetectStatus: 'ready',
                            faceResult: e ? '' : false === d ? 'policeFail' : 'faceFail',
                            faceErrorMsg: n || that.faceErrorMsg || ''
                        });
                        that.$hideLoading();
                    }
                );
            }
        );
    }),
    getErrorMsg: (e) => (e.errorCode && (t.gK[e.errorCode] || e.errorMsg)) || '',
    doPoliceFace: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (0, i.a0)({
                name: that.idCardInfo.name,
                id_card: that.idCardInfo.number
            })
                .then((e) => e.result)
                .catch((a) => {
                    var t = that.getErrorMsg(a);
                    return 2000000 === a.errorCode
                        ? (that.setData({
                              step: 2,
                              result: 2,
                              failMessage: t
                          }),
                          false)
                        : (that.setData({
                              faceErrorMsg: t
                          }),
                          false);
                }),
            function (a) {
                if (true === a) {
                    that.sumbitMallInfo();
                }
                return a;
            }
        );
    }),
    errorHandle(e, a) {
        var r = e.errorCode ? t.gK[e.errorCode] || (e && e.errorMsg) || '系统错误' : '';
        this.setData(
            a || {
                step: 2,
                result: 2,
                failMessage: r
            }
        );
        return false;
    },
    sumbitMallInfo: (0, t._)(function () {
        var that = this;
        var { idCardFrontUrl: a, idCardBackUrl: r, idCardIsLong: d, idCardEndTime: n, idCardInfo: o } = that;
        return (0, t.f)(
            (0, i.a1)({
                operator_name: o.name,
                operator_id_card_number: o.number,
                need_sign_protocol: true,
                id_card_front_url: a.imgUrl,
                id_card_back_url: r.imgUrl,
                id_card_end_time: d ? '9999-12-31' : n
            }).catch((a) => (that.errorHandle(a), Promise.reject())),
            function (a) {
                that.setData({
                    step: 2,
                    result: (a.merchantEntryResult && a.merchantEntryResult.entryAuditStatus) || 0
                });
            }
        );
    }),
    changeIdCardValue(e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            idCardIsLong: !!a
        });
    },
    handleExpiredTime(a) {
        var { value: r, type: i } = (0, t.g)(a);
        this.setData(e({}, i, r));
    },
    handleImgChange(a) {
        var { url: r, type: i, filePath: d } = (0, t.g)(a);
        this.setData(
            e({}, i, {
                url: d,
                imgUrl: r
            })
        );
    }
});
</script>
<style>
.csg {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    padding-bottom: 40rpx;
    position: relative;
    width: 100%;
}
.csg .csh {
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 36rpx;
    line-height: 36rpx;
    position: absolute;
    right: 44rpx;
    top: 24rpx;
}
.csg .csi {
    height: 324rpx;
    width: 702rpx;
}
.csg .csj {
    font-size: 28rpx;
    height: 80rpx;
    line-height: 40rpx;
    margin: 40rpx auto;
    text-align: center;
    width: 558rpx;
}
.csg .csk {
    display: flex;
    justify-content: center;
    margin-bottom: 40rpx;
}
.csg .csl {
    border: 1px solid #9c9c9c;
    border-radius: 4px;
    color: #151516;
    font-size: 72rpx;
    height: 100rpx;
    line-height: 100rpx;
    margin: 0 8rpx;
    text-align: center;
    width: 80rpx;
}
.csg button {
    width: 650rpx;
}
.csm {
    margin: 0 auto;
    text-align: center;
    width: 558rpx;
}
.csn {
    color: #58595b;
    font-size: 32rpx;
    line-height: 36rpx;
    margin-bottom: 16rpx;
    margin-top: 40rpx;
}
.cso {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
}
.csp {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 24rpx;
    width: 100%;
}
.csq {
    margin: 10rpx;
    width: 316rpx;
}
.csp .csr {
    height: 168rpx;
    width: 316rpx;
}
.csp .css {
    color: #58595b;
    font-size: 28rpx;
    text-align: center;
}
.cst .csg {
    background-color: #f0f0f0 !important;
    height: 324rpx;
    margin-bottom: 40rpx;
    padding-bottom: 0;
}
.csu {
    margin-top: 48rpx;
    width: 650rpx !important;
}
.cyd {
    background: #fff9e4;
    color: #ff7300;
    font-size: 28rpx;
    padding: 18rpx 32rpx;
}
.cye,
.cyj,
.gk {
    width: 100%;
}
.cyj {
    background: #fff;
    border-radius: 8rpx;
    margin-bottom: 24rpx;
}
.cyk {
    height: 96rpx;
    line-height: 96rpx;
    padding: 0 30rpx;
    position: relative;
    width: 100%;
}
.cyk:not(:first-child) {
    border-top: 2rpx solid #f4f4f4;
}
.cyk .lj {
    color: #151516;
    font-size: 32rpx;
    line-height: 92rpx;
    margin-right: 30rpx;
    vertical-align: top;
    width: 128rpx;
}
.cyk .lj,
.cyk input {
    display: inline-block;
    height: 96rpx;
}
.cyk input {
    line-height: 96rpx;
    width: 400rpx;
}
.cyk .cyl {
    color: #151516;
}
.cyk .cym {
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 28rpx;
    height: 96rpx;
    line-height: 96rpx;
    position: absolute;
    right: 32rpx;
    top: 0;
}
.cyl {
    color: #9c9c9c;
}
.cs2 {
    background: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 999;
}
.cs2 .a {
    margin-top: 24rpx;
}
.cyq {
    background: #fff;
    margin: 24rpx 0 40rpx;
    padding: 70rpx 12rpx;
    text-align: center;
}
.cyr {
    height: 104rpx;
    width: 104rpx;
}
.cys {
    color: #333;
    font-size: 36rpx;
    line-height: 40rpx;
    margin: 54rpx 0 20rpx;
}
.cyt {
    color: #9c9c9c;
    line-height: 42rpx;
}
.cyt,
.cyv {
    font-size: 28rpx;
}
.cyv {
    color: var(--theme-color-green, #07c160);
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
    margin-bottom: 24rpx;
    margin-top: 40rpx;
    text-align: center;
}
.dp {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 0;
}
.dp .crw {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
}
.dp .crw.b5g {
    justify-content: flex-end;
    margin-top: 24rpx;
}
.dp .cry {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.dp .cr1,
.dp .cr1 .cr2,
.dp .cry {
    align-items: center;
    display: flex;
}
.dp .cr1 .cr2:first-child {
    margin-right: 60rpx;
}
.dp .cr1 .cr2 .cr3 {
    color: #151516;
    font-size: 30rpx;
    margin-left: 16rpx;
}
.dp .cyw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.dp .crj {
    display: flex;
    font-size: 30rpx;
    justify-content: flex-end;
    width: 380rpx;
}
.azh {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 36rpx 32rpx;
}
.azh .cr4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-bottom: 24rpx;
}
.azh .e9 {
    justify-content: space-between;
}
.ac3,
.azh .e9 {
    align-items: center;
    display: flex;
}
.ac3 {
    background: #fff;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 1;
    padding: 0 32rpx;
    width: 100%;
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
