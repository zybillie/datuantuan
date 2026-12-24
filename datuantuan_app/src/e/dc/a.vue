<template>
    <view>
        <v class="ap5" v-if="showDialog">
            <v class="o">
                <v class="t">温馨提示</v>
                <v class="dd">
                    <v class="ap6">亲爱的用户，欢迎您使用快团团，同时也感谢您对快团团的信任!</v>
                    <v class="ap6">我们非常重视您的个人信息和隐私保护，为了更好地保证您的个人权益，我们根据相关的法律制定了</v>
                    <v class="ap7">
                        <v @tap.native="rB" class="ap8">《快团团用户服务协议》</v>
                        <v @tap.native="rC" class="ap8">《快团团隐私政策》</v>
                    </v>
                    <v class="ap6">请您充分阅读并了解在使用本软件过程中我们可能会收集、使用您的个人信息，并希望您着重关注：</v>
                    <v class="ap6">1.为向您提供注册/登录、下单交易等基本服务或经您授权，我们可能会收集、使用必要的信息（例如您的联系电话、收货地址、位置）；</v>
                    <v class="ap6">
                        2.为保障为您提供的服务顺利完成，保护您的账号与交易安全，我们可能会向第三方共享您的个人信息。我们仅会出于合法、正当、必要的目的共享您的个人信息，未经您授权同意或存在其他合法性基础，我们不会将您的个人信息共享给其他第三方；
                    </v>
                    <v class="ap6">3.为便于您查询、更正、删除您的个人信息，我们列明了具体方式，也提供了账户注销的渠道；</v>
                    <v class="ap6">4.我们会严格根据法律法规及《快团团隐私政策》，并参照业界先进实践，不断完善和提升对您个人信息的安全保障水平。</v>
                </v>
                <v class="ap9">
                    <v @tap.native="confirm" class="ap_">同意并继续</v>
                    <v @tap.native="cancel" class="ap-">不同意</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../bv/e';
var t = require('../../c');
var e = 'true';
var o = false;
var a = true;
(0, t.p)({
    options: {},
    d: {
        showDialog: false
    },
    b: [
        t.x,
        (0, t.bI)({
            mapState: {
                bUserInfo: t.bY
            }
        })
    ],
    pageLifetimes: {
        show() {
            if (this.showDialog && o) {
                this.s({
                    showDialog: false
                });
            }
        }
    },
    lifetimes: {
        attached: (0, t._)(function () {
            var that = this;
            if (!((0, t.k)((0, t.ax)(), '$originUrl') || '').includes('emptyPrivacyPolicyPage') && !o) {
                if (uni.getStorageSync('agree_protocol') !== e) {
                    that._remove = t.J.listenOnce('protocolDialogAction', (t) => {
                        if (t) {
                            o = false;
                            that.rA();
                            that.setCloudStorage({
                                scene: 134,
                                data: {
                                    agreeProtocol: 0
                                }
                            });
                        }
                    });
                    return (0, t.o)(
                        function () {
                            return (0, t.f)(that.getCloudStorage(134), function (t) {
                                var { agreeProtocol: i } = t || {};
                                if (1 === i) {
                                    uni.setStorageSync('agree_protocol', e);
                                    that._remove();
                                    return void (o = true);
                                }
                                if (0 === i) {
                                    that.rA();
                                }
                            });
                        },
                        function () {
                            o = true;
                        }
                    );
                }
                o = true;
            }
        }),
        detached() {
            if (this._remove) {
                this._remove();
            }
        }
    },
    m: {
        rA() {
            this.$impr({
                page_el_sn: 10345056
            });
            if (a) {
                a = false;
                uni.hideTabBar({});
            }
            this.s({
                showDialog: true
            });
        },
        confirm: (0, t.t)(function () {
            this.$click({
                page_el_sn: 10345055
            });
            this.setCloudStorage({
                scene: 134,
                data: {
                    agreeProtocol: 1
                }
            });
            try {
                uni.setStorageSync('agree_protocol', e);
            } catch (i) {
                console.log('CatchClause', i);
                console.log('CatchClause', i);
            }
            this.s({
                showDialog: false
            });
            o = true;
            a ||
                ((a = true),
                uni.showTabBar({
                    fail() {
                        this.$nextTick(() => {
                            uni.showTabBar({});
                        });
                    }
                }));
            var { bUserInfo: i } = this;
            if ((0, t.a7)(t.c9, i).length > 0) {
                (0, t.a9)({
                    protocols: t.c9
                });
            }
        }, 1000),
        cancel: (0, t.t)(function () {
            this.$click({
                page_el_sn: 10345056
            });
            (0, t.O)({
                url: t.L.emptyPrivacyPolicyPage
            });
        }, 1000),
        rB: (0, t.t)(function () {
            (0, t.eC)({
                path: 'https://mstatic.pinduoduo.com/kael-protocol/9c4a5e45-d018-4904-a86c-c558b9bc1252/index.html'
            });
        }, 1000),
        rC: (0, t.t)(function () {
            (0, t.eC)({
                path: 'https://mstatic.pinduoduo.com/kael-protocol/fc8160f6-cb73-4747-b15a-b330002662fd/index.html'
            });
        }, 1000)
    }
});
</script>
<style></style>
