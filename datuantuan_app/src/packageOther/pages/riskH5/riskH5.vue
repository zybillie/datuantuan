<template>
    <view>
        <r style="display: contents">
            <web-view @error="handleWebViewError" @message="handleMessage" :src="src" v-if="src"></web-view>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
require('../../../n/bh/a');
var r = require('../../c');
(0, e.f_)({
    pageProperties: {
        page_sn: '',
        page_name: 'ktt_risk_h5'
    },
    initProperties: {
        isCompleted: false
    },
    data: {
        src: '',
        errorCode: 0
    },
    methods: {
        onLoad() {
            var { verifyAuthToken: r, errorCode: i } = this.$query;
            r ||
                this.$errorV2({
                    name: 'riskH5 missing verifyAuthToken',
                    data: {
                        errorCode: i
                    },
                    module: e.aD.RISK
                });
            var o = (0, e.g_)(
                (0, e.jj)('/psnl_verification.html', {
                    VerifyAuthToken: r
                })
            );
            this.s({
                errorCode: Number(i),
                src: o
            });
        },
        handleMessage(r) {
            var i = [...((0, e.k)(r, 'detail.data') || [])].reverse().find((e) => 'risk_verification' === (null == e ? void 0 : e.type));
            if (i) {
                this.onComplete(i);
            }
        },
        handleWebViewError(r) {
            var i;
            this.$errorV2({
                name: 'riskH5 web-view load error',
                data: {
                    src: this.src,
                    errMsg: null === (i = null == r ? void 0 : r.detail) || void 0 === i ? void 0 : i.errMsg
                },
                module: e.aD.RISK
            });
            this.$showToast({
                title: '页面加载失败，请稍后重试'
            });
        },
        onComplete(i) {
            var { result: o, code: t, access_token: s } = i;
            if (!this.isCompleted) {
                var { errorCode: a } = this;
                o || 0 === t
                    ? ((this.isCompleted = true),
                      54002 === a
                          ? ((getApp().globalData.$isLoginRisk54002 = false),
                            s
                                ? (0, e.jk)({
                                      access_token: s,
                                      success: () => {
                                          getApp().globalData.$needRefreshOnShow = true;
                                      },
                                      fail: (r) => {
                                          this.$errorV2({
                                              name: 'riskH5 signInAfterRisk fail',
                                              error: r,
                                              data: {
                                                  errorCode: a
                                              },
                                              module: e.aD.RISK
                                          });
                                          getApp().globalData.$needRefreshOnShow = true;
                                      }
                                  })
                                : (getApp().globalData.$needRefreshOnShow = true))
                          : (getApp().globalData.$needRefreshOnShow = true))
                    : t !== r.bJ.TryAgain &&
                      ((this.isCompleted = true),
                      this.$errorV2({
                          name: 'riskH5 verification fail',
                          data: {
                              type: i.type,
                              result: i.result,
                              code: i.code,
                              leftover: i.leftover,
                              errorCode: a
                          },
                          module: e.aD.RISK
                      }),
                      (getApp().globalData.$needRefreshOnShow = true));
            }
        }
    }
});
</script>
<style></style>
