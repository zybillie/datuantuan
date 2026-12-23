<template>
    <view>
        <i
            highlightBtn
            overDialog
            show
            showClose
            wxModal
            @close="close"
            @confirm="confirm"
            @getPhoneNumber="mT"
            :confirmOpenType="confirmOpenType"
            confirmText="去授权"
            title="授权手机号,用于发货/售后"
            v-if="showAuthPhoneInfo.showAuthPhoneType === 'self'"
        >
            <bn noNeedProxy :bigClass="bigClass" @checkboxChange="checkboxChange" :checkItems="checkItems" :checked="kttIsAgree"></bn>
        </i>
        <c @close="close" closeType="act" v-else-if="showAuthPhoneInfo.showAuthPhoneType === 'admin'">
            <v class="m0">
                <v class="dd">
                    <v>请联系你的团长</v>
                    <v>扫二维码进行手机号授权</v>
                    <v class="m3">
                        未授权账号：
                        <a mode="aspectFill" resizeWidth="96" :src="showAuthPhoneInfo.userInfo.avatar" vClass="m4"></a>
                        <v class="j">{{ showAuthPhoneInfo.userInfo.nickName }}</v>
                    </v>
                    <a :src="showAuthPhoneInfo.showAuthPhoneQrUrl" vClass="m1"></a>
                    <v class="m2">授权后可以获取快团团更加丰富完整的开团及帮卖服务</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import i from '../../e/cl/b';
import c from '../../e/b4/e/a';
import bn from '../o/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    b: [
        t.a4,
        (0, t.bI)({
            mapState: {
                bUserInfo: t.bY
            }
        })
    ],
    p: {
        isHelpSell: [
            2,
            true,
            function (e) {
                this.s({
                    checkItems: e ? t.c8 : t.c9
                });
            }
        ],
        customAuth: [2, false],
        showAuthPhoneInfo: [3, {}],
        bigClass: [2, false]
    },
    d: {
        checkItems: t.c8,
        kttIsAgree: false,
        confirmOpenType: 'getPhoneNumber',
        notAgreeToast: ''
    },
    m: {
        close() {
            this.t('close');
        },
        checkboxChange(e) {
            var { value: s, notAgreeToast: n } = (0, t.g)(e);
            this.s({
                kttIsAgree: s,
                notAgreeToast: n,
                confirmOpenType: s ? 'getPhoneNumber' : ''
            });
        },
        confirm() {
            var { kttIsAgree: t } = this;
            t ||
                this.$showToast({
                    title: '请先阅读并同意协议'
                });
        },
        mT: (0, t._)(function (e) {
            var that = this;
            return that.customAuth
                ? that.t('getPhoneNumber', e.detail)
                : (that.K(e, t.ca.HS_ITEM),
                  (0, t.f)(that.F(e), function (e) {
                      if (e) {
                          var { checkItems: n, bUserInfo: o } = that;
                          return (0, t.n)(
                              (0, t.o)(function () {
                                  return (0, t.D)(function () {
                                      if ((0, t.a7)(that.checkItems, o).length > 0) {
                                          return (0, t.a8)(
                                              (0, t.a9)({
                                                  protocols: n
                                              })
                                          );
                                      }
                                  });
                              }, t.q),
                              function () {
                                  that.t('success');
                              }
                          );
                      }
                  }));
        })
    }
});
</script>
<style></style>
