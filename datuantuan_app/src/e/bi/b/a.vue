<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="bt_">
                <v class="t">
                    <v class="bt-">授权手机号</v>
                    <v class="bua">授权后可获取快团团更加丰富完整的开团及帮卖服务</v>
                </v>
                <v class="ap0">
                    <v class="bub">
                        <input
                            alwaysEmbed
                            @input="pj"
                            class="mz mobile-number"
                            cursorSpacing="50"
                            maxlength="20"
                            placeholder="请输入手机号"
                            placeholderStyle="color: #9c9c9c;"
                            type="number"
                            :value="phoneNumber"
                        />
                        <v @tap.native="po" class="ar_" v-if="!!phoneNumber"></v>
                    </v>
                    <v class="buc">
                        <input
                            alwaysEmbed
                            @input="pk"
                            class="mz csd"
                            cursorSpacing="50"
                            maxlength="6"
                            placeholder="请输入验证码"
                            placeholderStyle="color: #9c9c9c;"
                            type="number"
                            :value="verifyCode"
                        />
                        <v @tap.native="pm" :class="'bud ' + (smsSendStatus === SMS_SEND_STATUS.READY ? 'bue' : '')" v-if="smsSendStatus !== SMS_SEND_STATUS.WAIT">获取验证码</v>
                        <v class="bud" v-else-if="smsSendStatus === SMS_SEND_STATUS.WAIT">
                            <cx @end="pn" :customTexts="[{ showTime: false, preText: '重新获取(', formatTime: 's', afterText: 's)' }]" :endTime="waitEndTime"></cx>
                        </v>
                    </v>
                </v>
                <v :class="'a4p ' + (!phoneNumber ? 'bnx' : '')">
                    <b9 @tap.native="submit" exClsButtonClass="btn" text="确定"></b9>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../b4/e/a';
import b9 from '../../b4/b/a';
import cx from '../../0/a';
import a from '../../bv/e';
var e = require('../../../c');
var s = {
    INIT: 0,
    READY: 1,
    WAIT: 2
};
var t = '1000117';
(0, e.p)({
    p: {},
    d: {
        SMS_SEND_STATUS: s,
        waitEndTime: 0,
        phoneNumber: '',
        verifyCode: '',
        smsSendStatus: s.INIT
    },
    mobileNo: '',
    mobileId: '',
    m: {
        close(e, s) {
            this.t('close');
            s ||
                this.t('getPhoneNumber', {
                    errMsg: 'getPhoneNumber:fail user close dialog'
                });
        },
        pj(s) {
            var { value: t } = (0, e.g)(s);
            this.s(
                {
                    phoneNumber: t
                },
                () => {
                    this.check();
                }
            );
        },
        pk(s) {
            var { value: t } = (0, e.g)(s);
            this.s({
                verifyCode: t
            });
        },
        pl() {
            return /^1[3-9]\d{9}$/.test(this.phoneNumber || '');
        },
        check() {
            if (this.smsSendStatus !== s.WAIT) {
                this.s({
                    smsSendStatus: this.pl() ? s.READY : s.INIT
                });
            }
        },
        pm() {
            if (this.pl()) {
                var { phoneNumber: i } = this;
                this.$baseRequest({
                    url: '/api/francis/mobile/code/auth/query',
                    data: {
                        scene: t,
                        mobile: i + '',
                        mobile_type: 1,
                        digits: 6
                    },
                    $c: true
                })
                    .then((e) => {
                        if (null == e ? void 0 : e.result) {
                            var { mobileId: t } = e;
                            this.mobileNo = i;
                            this.mobileId = t;
                            this.s({
                                smsSendStatus: s.WAIT,
                                waitEndTime: Date.now() + 59000
                            });
                        }
                    })
                    .catch(e.e);
            } else {
                this.$showToast({
                    title: '请输入正确的11位手机号码',
                    icon: 'none'
                });
            }
        },
        pn() {
            this.s({
                smsSendStatus: this.pl() ? s.READY : s.INIT,
                waitEndTime: 0
            });
        },
        submit() {
            this.pl()
                ? this.verifyCode
                    ? this.mobileNo === this.phoneNumber + ''
                        ? this.$baseRequest({
                              url: '/api/francis/mobile/code/auth/verify',
                              data: {
                                  mobile_id: this.mobileId,
                                  scene: t,
                                  code: this.verifyCode
                              },
                              $c: true
                          })
                              .then((e) => {
                                  if (null == e ? void 0 : e.result) {
                                      var { sessionId: s } = e;
                                      this.t('getPhoneNumber', {
                                          errMsg: 'getPhoneNumber:ok',
                                          authMode: 2,
                                          sessionId: s,
                                          scene: t
                                      });
                                      this.close({}, true);
                                  } else {
                                      this.s({
                                          verifyCode: ''
                                      });
                                  }
                              })
                              .catch(() => {
                                  this.s({
                                      verifyCode: ''
                                  });
                              })
                        : this.$showToast({
                              title: '请使用发送短信的手机号完成验证',
                              icon: 'none'
                          })
                    : this.$showToast({
                          title: '请输入短信验证码',
                          icon: 'none'
                      })
                : this.$showToast({
                      title: '请输入正确的11位手机号码',
                      icon: 'none'
                  });
        },
        po() {
            this.s({
                phoneNumber: ''
            });
        }
    }
});
</script>
<style></style>
