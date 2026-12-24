<template>
    <view>
        <r style="display: contents">
            <v class="__root">
                <qx
                    :accessToken="accessToken"
                    @onComplete="onComplete"
                    :mpName="mpName"
                    :requestHostname="requestHostname"
                    rootSelector=".__root"
                    title="验证码"
                    :verifyAuthToken="verifyAuthToken"
                    :wxAppId="wxAppId"
                    :xcxVersion="xcxVersion"
                    v-if="xcxVersion"
                ></qx>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
require('../../../n/bh/a');
var t = getApp().globalData.store;
var {
    main: { userInfo: r }
} = t.getState && t.getState();
(0, e.f_)({
    pageProperties: {
        page_sn: '',
        page_name: 'brand_risk_control'
    },
    data: {
        verifyAuthToken: '',
        accessToken: '',
        xcxVersion: '',
        wxAppId: '',
        mpName: '',
        errorCode: 0,
        requestHostname: ''
    },
    methods: {
        onLoad: (0, e._)(function () {
            var { verifyAuthToken: t, errorCode: s } = this.$query;
            this.s({
                verifyAuthToken: t,
                xcxVersion: e.aI.version,
                mpName: e.aI.campaign,
                wxAppId: e.aC.pddWxAppId,
                accessToken: r.access_token,
                errorCode: Number(s),
                requestHostname: e.aC.domain
            });
            return (0, e.f)();
        }),
        Qh() {
            var t = getCurrentPages();
            var r = t[t.length - 2];
            if ('ktt_check_login' === (0, e.k)(r, 'pageProperties.page_name')) {
                (0, e.dy)({
                    delta: 2
                });
            } else {
                (0, e.dy)();
            }
            getApp().globalData.$needRefreshOnShow = true;
        },
        onComplete(t) {
            var { isSuccess: r, noChance: s, duration: o } = (0, e.g)(t);
            var { verifyAuthToken: a, errorCode: i } = this;
            if (r) {
                54002 === i
                    ? ((getApp().globalData.$isLoginRisk54002 = false),
                      this.$showLoading(),
                      (0, e.ji)({
                          verifyAuthToken: a,
                          success: () => {
                              setTimeout(() => {
                                  this.$hideLoading();
                                  this.Qh();
                              }, 500);
                          },
                          fail: () => {
                              this.$hideLoading();
                              this.Qh();
                          }
                      }))
                    : setTimeout(() => {
                          this.Qh();
                      }, o);
            } else {
                if (s) {
                    this.Qh();
                }
            }
        }
    }
});
</script>
<style></style>
