<template>
    <view>
        <v class="gk">
            <v class="t" :style="'padding-top: ' + statusHeight + 'px; height: ' + (navHeight + statusHeight) + 'px; line-height: ' + navHeight + 'px'">
                <v class="rq">
                    安全验证
                    <v @tap.native.stop.prevent="showBackPopup" class="dml"></v>
                </v>
            </v>
            <v @touchmove.native.stop.prevent="preventTouchMove" class="dd" v-if="dataReady && type !== VERIFY_TYPES.Question">
                <v class="ib5">
                    <v class="ib6" v-if="title && type !== VERIFY_TYPES.Compose">{{ '个人主页' }}</v>
                    <v class="ib7">
                        <xg
                            @handleVerify="handleVerify"
                            @refresh="onRefresh"
                            :picImgUrl="authInfo.picImgUrl"
                            :picTextLen="authInfo.picTextLen"
                            :rootSelector="rootSelector"
                            v-if="type === VERIFY_TYPES.PicEn"
                        ></xg>
                        <xh
                            :arithImgUrl="authInfo.arithImgUrl"
                            @handleVerify="handleVerify"
                            @refresh="onRefresh"
                            :rootSelector="rootSelector"
                            v-else-if="type === VERIFY_TYPES.Arith"
                        ></xh>
                        <xi
                            @handleVerify="handleVerify"
                            @refresh="onRefresh"
                            :picImgUrl="authInfo.picImgUrl"
                            :picTextLen="authInfo.picTextLen"
                            :rootSelector="rootSelector"
                            v-else-if="type === VERIFY_TYPES.PicCn"
                        ></xi>
                        <xj
                            @handleVerify="handleVerify"
                            @refresh="onRefresh"
                            :rootSelector="rootSelector"
                            :selectCharLen="authInfo.selectCharLen"
                            :selectImgUrl="authInfo.selectImgUrl"
                            :selectText="authInfo.selectText"
                            v-else-if="type === VERIFY_TYPES.Select"
                        ></xj>
                        <xk
                            :_height="authInfo.height"
                            :_sign="authInfo.sign"
                            :_sliderImgRealBg="authInfo.sliderImgRealBg"
                            :_sliderImgRealItem="authInfo.sliderImgRealItem"
                            @handleVerify="handleVerify"
                            @postVcMidCip="onPostVcMidCip"
                            @postVcMidRender="onPostVcMidRender"
                            @refresh="onRefresh"
                            :rootSelector="rootSelector"
                            :sliderImgBg="authInfo.sliderImgBg"
                            :sliderImgItem="authInfo.sliderImgItem"
                            :type="type"
                            v-if="type === VERIFY_TYPES.Slider || type === VERIFY_TYPES.SliderV2 || type === VERIFY_TYPES.SliderV3"
                        ></xk>
                        <xq
                            @handleVerify="handleVerify"
                            @refresh="onRefresh"
                            :rootSelector="rootSelector"
                            :sliderImgBg="authInfo.sliderImgBg"
                            :sliderImgItem="authInfo.sliderImgItem"
                            v-if="type === VERIFY_TYPES.RotateSlider"
                        ></xq>
                        <xl
                            @handleVerify="handleVerify"
                            @refresh="onRefresh"
                            :gestureImgUrl="authInfo.gestureImgUrl"
                            :rootSelector="rootSelector"
                            v-else-if="type === VERIFY_TYPES.Gesture"
                        ></xl>
                        <xm @handleVerify="handleVerify" @refresh="onRefresh" :rootSelector="rootSelector" :title="'个人主页'" v-else-if="type === VERIFY_TYPES.Compose"></xm>
                        <xn
                            @handleVerify="handleVerify"
                            @refresh="onRefresh"
                            :jigsawCnt="authInfo.jigsawCnt"
                            :jigsawImgUrl="authInfo.jigsawImgUrl"
                            :rootSelector="rootSelector"
                            v-else-if="type === VERIFY_TYPES.Jigsaw"
                        ></xn>
                        <xo
                            @handleVerify="handleVerify"
                            @refresh="onRefresh"
                            :cn3dImgUrls="authInfo.cn3dImgUrls"
                            :cn3dTextCnt="authInfo.cn3dTextCnt"
                            :cn3dTexts="authInfo.cn3dTexts"
                            :rootSelector="rootSelector"
                            v-else-if="type === VERIFY_TYPES.Cn3d"
                        ></xo>
                    </v>
                </v>
                <v @tap.native.stop.prevent="preventTouchMove" @touchmove.native.stop.prevent="preventTouchMove" class="d53" v-if="blocked"></v>
            </v>
            <v style="height: 100%" v-if="dataReady && type === VERIFY_TYPES.Question">
                <xp :authInfo="authInfo" @handleVerify="handleVerify" :rootSelector="rootSelector"></xp>
            </v>
        </v>
        <xf @onCancel="hideBackPopup" @onConfirm="onBackPopupConfirm" v-if="backPopupVisible"></xf>
        <v :class="'ib8 ' + (toast.visible ? 'ib9' : 'ib_')">
            <v class="ib-">
                <v class="ica" v-for="(item, index) in toast.text" :key="index">{{ item.value }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import xf from '../e/b/a';
import xg from '../e/f/a';
import xh from '../e/a/a';
import xi from '../e/d/a';
import xj from '../e/k/a';
import xk from '../e/l/a';
import xl from '../e/g/a';
import xm from '../e/e/a';
import xn from '../e/h/a';
import xo from '../e/c/a';
import xp from '../e/i/a';
import xq from '../e/j/a';
import __wtu_imp_a from '../../../../../e/bv/e';
var e;
var t = require('../../../../../@babel/runtime/o').default;
var a = require('../../../../../@babel/runtime/w');
var s = require('../../../../../c');
var i = require('../../../../$/m1');
var r = require('../../../../$/m2');
var n = require('../../../../c');
var c = t(require('../n'));
var o = require('../../../../../n/bh/a');
var d = t(require('../b'));
var h = null;
function u(e) {
    var { serverTime: t = Date.now(), reInit: a = false } = e || {};
    (h && !a) ||
        (h = d.default.turtlemirror({
            serverTime: t
        }));
    return h;
}
class l extends class {
    constructor(e, t, a, s, i) {
        this.xcxVersion = '0.0.1';
        this.hostname = '';
        this.accessToken = '';
        this.preCheckServerTime = 0;
        this.wxAppId = '';
        this.mpName = '';
        this.xcxVersion = e;
        this.hostname = t;
        this.accessToken = a;
        this.wxAppId = s;
        this.mpName = i;
    }
    baseRequest(e, t) {
        if (void 0 === t) {
            t = {};
        }
        e.url = (0, n.bD)(this.hostname + '/' + e.url, {
            xcx_version: this.xcxVersion
        });
        var s = u().messageDepacketize();
        e.header = a(
            a({}, e.header || {}),
            {},
            {
                accesstoken: this.accessToken,
                'X-XCX-QUERIES': 'mini_program_name=' + this.mpName + ';mp_theme_version=v' + this.xcxVersion,
                'anti-content': s
            }
        );
        e.data = a(
            a({}, e.data || {}),
            {},
            {
                anti_content: s,
                xcx_version: this.xcxVersion,
                open_app_id: this.wxAppId
            }
        );
        t.noVerAndTs || ((e.data.v = 'a'), (e.data.ts = this.preCheckServerTime));
        return new Promise((t, s) => {
            uni.request(
                a(
                    a({}, e),
                    {},
                    {
                        success(e) {
                            t(e);
                        },
                        fail(e) {
                            s(e);
                        }
                    }
                )
            );
        });
    }
} {
    _parseCaptchaAuthResponse(e) {
        var { data: t } = e || {};
        var { code: a, pictures: s, type: i, text: r, semantics: d = [] } = t || {};
        var h = n.bE[a] || '系统繁忙，请稍后重试';
        if (0 === a) {
            var u = {
                type: i,
                msg: h
            };
            if (i === n.by.Compose)
                Object.assign(u, {
                    loadingDelay: Number(o.Base64.decode(c.default.decode(r[0]))) || 0
                });
            else if (s) {
                if (i === n.by.SliderV2)
                    Object.assign(u, {
                        sliderImgBg: c.default.decode(s[0] || '') || s[0] || '',
                        sliderImgRealBg: c.default.decode(s[1] || '') || s[1] || '',
                        sliderImgRealItem: c.default.decode(s[2] || '') || s[2] || '',
                        sign: o.Base64.decode(c.default.decode(d[0]) || '') || d[0] || '',
                        height: o.Base64.decode(c.default.decode(d[1]) || '') || d[1] || ''
                    });
                else if (i === n.by.SliderV3)
                    Object.assign(u, {
                        sliderImgBg: c.default.decode(s[0] || '') || s[0] || '',
                        sliderImgRealBg: c.default.decode(r[0] || '') || r[0] || '',
                        sliderImgRealItem: c.default.decode(r[1] || '') || r[1] || '',
                        sign: o.Base64.decode(c.default.decode(d[0]) || '') || d[0] || '',
                        height: o.Base64.decode(c.default.decode(d[1]) || '') || d[1] || '',
                        text: r
                    });
                else if (i === n.by.Slider)
                    Object.assign(u, {
                        sliderImgBg: c.default.decode(s[0]),
                        sliderImgItem: c.default.decode(s[1])
                    });
                else if (i === n.by.PicEn)
                    Object.assign(u, {
                        picImgUrl: c.default.decode(s[0]),
                        picTextLen: Number(o.Base64.decode(c.default.decode(r[0]))) || 0
                    });
                else if (i === n.by.PicCn)
                    Object.assign(u, {
                        picImgUrl: c.default.decode(s[0]),
                        picTextLen: Number(o.Base64.decode(c.default.decode(r[0]))) || 0
                    });
                else if (i === n.by.Arith)
                    Object.assign(u, {
                        arithImgUrl: c.default.decode(s[0])
                    });
                else if (i === n.by.Select)
                    Object.assign(u, {
                        selectImgUrl: c.default.decode(s[0]),
                        selectText: o.Base64.decode(c.default.decode(d[0])),
                        selectCharLen: Number(o.Base64.decode(c.default.decode(d[1]))) || 0
                    });
                else if (i === n.by.Gesture)
                    Object.assign(u, {
                        gestureImgUrl: c.default.decode(s[0])
                    });
                else if (i === n.by.RotateSlider)
                    Object.assign(u, {
                        sliderImgBg: c.default.decode(s[0] || '') || s[0] || '',
                        sliderImgItem: c.default.decode(s[1] || '') || s[1] || ''
                    });
                else if (i === n.by.Jigsaw)
                    Object.assign(u, {
                        jigsawImgUrl: c.default.decode(s[0]),
                        jigsawCnt: Number(o.Base64.decode(c.default.decode(r[0]))) || 0
                    });
                else if (i === n.by.Cn3d) {
                    var l = r.map((e) => o.Base64.decode(c.default.decode(e)));
                    Object.assign(u, {
                        cn3dImgUrls: s.map((e) => c.default.decode(e)),
                        cn3dTexts: l[0].split(''),
                        cn3dTextCnt: l[1] || 0
                    });
                }
            }
            return u;
        }
        return {
            msg: h
        };
    }
    _parseChallengeResponse(e) {
        var { data: t } = e || {};
        var { code: a } = t || {};
        var s = n.bE[a] || '系统繁忙，请稍后重试';
        return 0 === a
            ? ((t.type = n.by.Question), t)
            : {
                  msg: s
              };
    }
    getChallengeCaptchaAuth(e) {
        var { verifyAuthToken: t, questionOrderNumber: a } = e;
        if (isNaN(a)) {
            setTimeout(() => {
                throw new Error('captcha_questionOrderNumber_NaN');
            }, 0);
        }
        return this.baseRequest({
            url: 'api/phantom/challenge_captcha',
            method: 'POST',
            data: {
                verify_auth_token: t,
                question_order_number: a,
                captcha_collect: c.default.getPrepareToken()
            }
        })
            .then(this._parseChallengeResponse)
            .catch(() => ({}));
    }
    getCaptchaAuth(e) {
        var { verifyAuthToken: t, salt: a } = e;
        return this.baseRequest({
            url: 'api/phantom/obtain_captcha',
            method: 'POST',
            data: {
                verify_auth_token: t,
                salt: a,
                captcha_collect: c.default.getPrepareToken()
            }
        })
            .then(this._parseCaptchaAuthResponse)
            .catch(() => ({}));
    }
    verifyAuth(e) {
        var { url: t, params: s } = e;
        return this.baseRequest({
            url: t || 'api/phantom/user_verify',
            method: 'POST',
            data: a({}, s || {})
        })
            .then((e) => {
                var { data: t } = e || {};
                var { code: s, msg: i } = t || {};
                return a(
                    a({}, t || {}),
                    {},
                    {
                        msg: i || n.bF[s] || '验证失败，请稍后重试'
                    }
                );
            })
            .catch(() => ({}));
    }
    preCheck(e) {
        var { verifyAuthToken: t } = e;
        return this.baseRequest(
            {
                url: 'api/phantom/vc_pre_ck',
                method: 'POST',
                data: {
                    sdk_type: 2,
                    client_time: Date.now(),
                    verify_auth_token: t
                }
            },
            {
                noVerAndTs: true
            }
        )
            .then((e) => {
                var { data: t } = e || {};
                var { server_time: a } = t || {};
                this.preCheckServerTime = a;
                return t;
            })
            .catch(() => ({}));
    }
    postVcMidRender(e) {
        var { sign: t, verifyAuthToken: a } = e;
        return this.baseRequest({
            url: '/api/phantom/vc_mid_render',
            method: 'POST',
            header: {},
            data: {
                captcha_sign: t,
                verify_auth_token: a,
                sdk_type: 2,
                client_time: new Date().getTime()
            }
        }).catch(() => {});
    }
    postVcMidCip(e) {
        var { sign: t, verifyAuthToken: a } = e;
        return this.baseRequest({
            url: '/api/phantom/vc_mid_cip',
            method: 'POST',
            header: {},
            data: {
                captcha_sign: t,
                verify_auth_token: a,
                sdk_type: 2,
                client_time: new Date().getTime()
            }
        }).catch(() => {});
    }
}
var p = [];
export default {
    components: {
        xf,
        xg,
        xh,
        xi,
        xj,
        xk,
        xl,
        xm,
        xn,
        xo,
        xp,
        xq,
        a
    },
    data() {
        return {
            authInfo: {
                picImgUrl: '',
                picTextLen: '',
                arithImgUrl: '',
                selectCharLen: '',
                selectImgUrl: '',
                selectText: '',
                height: '',
                sign: '',
                sliderImgRealBg: '',
                sliderImgRealItem: '',
                sliderImgBg: '',
                sliderImgItem: '',
                gestureImgUrl: '',
                jigsawCnt: '',
                jigsawImgUrl: '',
                cn3dImgUrls: '',
                cn3dTextCnt: '',
                cn3dTexts: ''
            },

            type: '',
            dataReady: false,
            blocked: false,
            backPopupVisible: false,

            toast: {
                visible: false,
                text: []
            },

            statusHeight: '',
            navHeight: '',

            VERIFY_TYPES: {
                Question: '',
                Compose: '',
                PicEn: '',
                Arith: '',
                PicCn: '',
                Select: '',
                Slider: '',
                SliderV2: '',
                SliderV3: '',
                RotateSlider: '',
                Gesture: '',
                Jigsaw: '',
                Cn3d: ''
            }
        };
    },
    data() {
        return a(
            a({}, (0, n.bH)()),
            {},
            {
                VERIFY_TYPES: n.by,
                backPopupVisible: false,
                type: 0,
                authInfo: {},
                blocked: false,
                dataReady: false,
                toast: {
                    visible: false,
                    text: ''
                }
            }
        );
    },
    props: {
        verifyAuthToken: {
            type: String,
            default: ''
        },
        xcxVersion: {
            type: String,
            default: ''
        },
        requestHostname: {
            type: String,
            default: n.bG
        },
        rootSelector: {
            type: String,
            default: ''
        },
        title: {
            type: String,
            default: ''
        },
        wxAppId: {
            type: String,
            default: ''
        },
        accessToken: {
            type: String,
            default: ''
        },
        mpName: {
            type: String,
            default: ''
        }
    },
    service: null,
    lock: false,
    fetchingLock: false,
    salt: null,
    isChallengeCaptcha: false,
    questionOrderNumber: NaN,
    toastTimer: null,
    created() {
        this.service = null;
        this.lock = false;
        this.salt = null;
    },
    mounted() {
        // 处理小程序 attached 生命周期
        this.attached();
    },
    destroyed() {
        (0, n.bL)(null);
        clearTimeout(this.toastTimer);
        p.pop();
    },
    methods: {
        attached() {
            var { xcxVersion: t, requestHostname: a, accessToken: s, wxAppId: i, verifyAuthToken: r, mpName: c } = this || {};
            p.push(r);
            (function (t) {
                e ||
                    (e = (function (e) {
                        return new Promise((t, a) => {
                            uni.request({
                                url: e + '/api/server/_stm',
                                method: 'GET',

                                success(e) {
                                    var { data: a } = e || {};
                                    var { server_time: s } = a || {};
                                    s || t(Date.now());
                                    t(s);
                                },

                                fail: a
                            });
                        });
                    })(t).then(
                        (e) =>
                            (h = u({
                                serverTime: e,
                                reInit: true
                            }))
                    ));
            })(a);
            (0, n.bL)(this);
            this.service = new l(t, a, s, i, c);
            this.preCheck().then((e) => {
                if (e) {
                    this.getCaptchaAuthInfo();
                }
            });
        },

        preventTouchMove() {},

        handleInitError(e) {
            (0, n.bv)(e || '系统繁忙，请稍后重试');
            setTimeout(() => {
                this.complete({
                    isSuccess: false,
                    noChance: true
                });
            }, 2000);
        },

        preCheck() {
            var { verifyAuthToken: e } = this;
            return this.service
                .preCheck({
                    verifyAuthToken: e
                })
                .then((e) => {
                    var { success: t, salt: s, server_time: i } = e || {};
                    t
                        ? ((this.salt = s),
                          c.default.init(
                              a(
                                  {
                                      server_time: i
                                  },
                                  (0, n.bI)(this.salt) || {}
                              )
                          ))
                        : this.handleInitError();
                    return t;
                });
        },

        getCaptchaAuthInfo: (0, s._)(function () {
            var that = this;
            if (!that.fetchingLock) {
                that.fetchingLock = true;
                var { verifyAuthToken: t } = that;
                var a = null;
                var c = () => {
                    var a = {
                        verifyAuthToken: t,
                        questionOrderNumber: ++that.questionOrderNumber
                    };
                    return that.service.getChallengeCaptchaAuth(a);
                };
                if (that.isChallengeCaptcha) {
                    a = c();
                } else {
                    var o = {
                        verifyAuthToken: t,
                        salt: that.salt || ''
                    };
                    a = that.service
                        .getCaptchaAuth(o)
                        .then((t) => ((null == t ? void 0 : t.type) === n.by.Question ? ((that.questionOrderNumber = 0), (that.isChallengeCaptcha = true), c()) : t));
                }
                return (0, s.G)(
                    (0, i._)(
                        function () {
                            return (0, s.f)(a, function (t) {
                                t = t || {};
                                var { type: a, msg: s } = t;
                                if (a) {
                                    var i = () => {
                                        that.setData({
                                            authInfo: t,
                                            type: a,
                                            dataReady: true,
                                            blocked: false
                                        });
                                    };
                                    that.dataReady
                                        ? that.setData(
                                              {
                                                  dataReady: false
                                              },
                                              i
                                          )
                                        : i();
                                } else {
                                    that.handleInitError(s);
                                }
                            });
                        },
                        function (t, a) {
                            that.fetchingLock = false;
                            return (0, r._)(t, a);
                        }
                    )
                );
            }
        }),

        showBackPopup() {
            this.setData({
                backPopupVisible: true
            });
        },

        hideBackPopup() {
            this.setData({
                backPopupVisible: false
            });
        },

        onBackPopupConfirm(e) {
            var { isSuccess: t } = (0, n.bA)(e);
            this.complete({
                isSuccess: t,
                noChance: true,
                duration: 0
            });
        },

        onRefresh() {
            this.getCaptchaAuthInfo();
        },

        handleVerify(e) {
            var { verifyAuthToken: t } = this;
            if (p[p.length - 1] === t && !this.lock && !this.fetchingLock) {
                this.lock = true;
                this.setData({
                    blocked: true
                });
                var a;
                var { params: s, failFn: i, successFn: r, noToast: c, errorTip: o } = (0, n.bA)(e);
                var d = {
                    verify_auth_token: t,
                    salt: this.salt || ''
                };
                this.isChallengeCaptcha
                    ? ((a = 'api/phantom/challenge_verify'),
                      Object.assign(d, s, {
                          question_order_number: this.questionOrderNumber
                      }))
                    : Object.assign(d, s);
                this.service
                    .verifyAuth({
                        url: a,
                        params: d
                    })
                    .then((e) => {
                        var { result: t, code: a, msg: s } = e || {};
                        if (t || 0 === a) {
                            if ('function' == typeof r) {
                                r();
                            }
                            if (!c) {
                                (0, n.bv)('安全验证成功');
                            }
                            this.complete({
                                isSuccess: true,
                                duration: this.isChallengeCaptcha ? 0 : 2000
                            });
                        } else {
                            if ('function' == typeof i) {
                                i();
                            }
                            var d = !this.isChallengeCaptcha || a !== n.bJ.TryAgain;
                            if (!c && d) {
                                (0, n.bv)(o || s);
                            }
                            if (a === n.bJ.TryAgain) {
                                this.getCaptchaAuthInfo();
                            }
                            this.complete({
                                isSuccess: false,
                                noChance: a !== n.bJ.TryAgain
                            });
                        }
                        this.lock = false;
                    })
                    .catch((e) => {
                        throw ((this.lock = false), e);
                    });
            }
        },

        onClickClose() {
            this.showBackPopup();
        },

        complete(e) {
            var { isSuccess: t, noChance: a, duration: s = 2000 } = void 0 === e ? {} : e;
            this.$emit('onComplete', {
                detail: {
                    isSuccess: t,
                    noChance: a,
                    duration: s
                }
            });
        },

        onPostVcMidRender(e) {
            var { sign: t } = (0, n.bA)(e);
            var { verifyAuthToken: a } = this;
            this.service.postVcMidRender({
                sign: t,
                verifyAuthToken: a
            });
        },

        onPostVcMidCip(e) {
            var { sign: t, callback: a } = (0, n.bA)(e);
            var { verifyAuthToken: s } = this;
            this.service
                .postVcMidCip({
                    sign: t,
                    verifyAuthToken: s
                })
                .then((e) => {
                    var { a: t, b: s } = e.data || {};
                    var i = this.authInfo.text || [];
                    var r = t && s && n.bK && (0, n.bK)(i[0], t, s);
                    var c = t && s && n.bK && (0, n.bK)(i[1], t, s);
                    if (r && c) {
                        null == a ||
                            a({
                                sliderImgBg: r,
                                sliderImgItem: c
                            });
                    }
                });
        },

        showToast(e, t) {
            this.setData(
                {
                    toast: {
                        visible: true,
                        text: e
                    }
                },
                () => {
                    if (this.toastTimer) {
                        clearTimeout(this.toastTimer);
                    }
                    this.toastTimer = setTimeout(() => {
                        this.setData({
                            toast: {
                                visible: false,
                                text: e
                            }
                        });
                    }, t);
                }
            );
        }
    }
};
</script>
<style>
.gk {
    background-color: #fff;
    height: 100vh;
    width: 100vw;
}
.gk,
.t {
    position: relative;
}
.t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    text-align: center;
}
.rq {
    height: 100%;
    position: relative;
    width: 100%;
}
.dml {
    background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAAb1BMVEX///8AAADg4ODm5ub4+Pju7u7W1tYWFhZYWFjd3d3IyMjf39/Ly8u/v7/g4ODY2NjU1NTOzs7f39/e3t7d3d3b29vc3Nzb29vX19fV1dWqqqoHBwcnJyd9fX0+Pj6UlJRNTU1sbGzBwcHt7e0AAACUr4aCAAAAJHRSTlOYAKyonaOi8M6AG5kjEaVcRymgjYl4dHFSPQn55r/at9PGqJwrIaRnAAACr0lEQVRo3s3a3XraMAwGYE2SoXbiOAkQCNB2f/d/jUs2NpWV4jiOnqKzHvR7wfFDbNnwZVr5sg+d3RRVVWxsF/rST/zHKYCrLQ5FQ5mhaKjxb1u7JYBmP2YbZrgqZjMq+yYPcKEaw+GDGpEquNlAaSX9nmHLWUCzRZL0ewbhtkkGvJX4KYT1acBB4qcShwTAFWggsQwWbipQy8dP+xL1JOC4QwOzyuDuGAd8QQwzi6nwMcC1kj9HaN19oJThnylgeROQfMgsEW4ATvJzBPcR4FvJzxFafxs4RuZPwlw63gR2kp8r7G4BNUp+roD1e8ChgcXKoHsHFAQLFhX/AwfkJQHGwzXgZYCWGiR/BdikAXpen17a2CDZt0CTNEBPP4c6RwepeQNsKS1/rFXsK2wFKJFT8+MAY/kPsJSef45PVfsXcMjJ+evVhKnqLkAgjXwAChegMir5YKoRkDm6YL7M1BHYk04+AO1/A2iU8sHgCDhkpfxxHg1AjVr5AFgPgCW1fCA7AGgU8uUhgEdWywdGDyWyQr784EGPevkA2EMgxXygAB0p5gN1YEkxH8jChhTzgTZQmLvrh7x8MAVUd4F1Xj6YKgKc/gBfYTYQGaKXyxA9zQWKyENu13kCbWLTdJUnkIWOQFGgDgKBokABegRFAXsokfUExlJeOBoCo5dXpoZgUF76KgJZWbaoCFjLwktDYHSydNQQDMriV0WgvSzfNQTGRjYgGoKpZAulIlCQTaCGwOjSt7EifEvYxspGPEE4/UjYiEsrIUH4Pr2VIDM1QThxdI7ObueszkP+a/QJZDSk+PV5FW9IabfUtJuC6m1N7casdmtZvTmu3d7XPqDQPmLRPiTSPubSPqj7/KPGrMPSRznunXlg/VhH7smXBh7x2sP0ixuPfPVE//JM/vWfX62yTdNG5PJzAAAAAElFTkSuQmCC);
    background-size: 100%auto;
    height: 32px;
    left: 8px;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 32px;
}
.dd {
    align-items: center;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    flex-direction: column;
    height: 100vh;
    justify-content: center;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
}
.ib5 {
    background: #fff;
    border-radius: 14rpx;
    left: 50%;
    padding-top: 36rpx;
    position: absolute;
    top: 40%;
    transform: translate(-290rpx, -234rpx);
    width: 580rpx;
}
.ib6 {
    color: #151516;
    font-size: 34rpx;
    height: 76rpx;
    text-align: center;
}
.ib6,
.ib7 {
    position: relative;
}
.d53 {
    z-index: 10;
}
.d53,
.ib8 {
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
}
.ib8 {
    align-items: center;
    display: flex;
    justify-content: center;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s linear;
    z-index: 10001;
}
.ib9 {
    opacity: 1;
}
.ib_ {
    opacity: 0;
}
.ib- {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 16rpx;
    box-sizing: border-box;
    max-width: 530rpx;
    padding: 22rpx 28rpx;
}
.ica {
    color: #fff;
    font-size: 30rpx;
    line-height: 42rpx;
    text-align: center;
}
</style>
