<template>
    <view>
        <v @tap.native="copyPasswordFinish" :class="'a33 ' + ($isAcgTheme ? 'gc' : '')" v-if="shareParams.sharePwdScene !== SHARE_PWD_SCENE.PTK">
            <v @tap.native.stop.prevent="tI($event, { type: 2 })" class="a34" :data-type="2"></v>
            <v @tap.native.stop.prevent="tI($event, { type: 1 })" class="alu" :data-type="1"></v>
            <v @tap.native.stop.prevent="tJ" class="a35" :style="hasHelpSellBtn ? 'margin-bottom:40rpx' : ''"></v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../bv/e';
var s = require('../../@babel/runtime/w');
var a = require('../../c');
require('../../n/bh/a');
var e = {
    url: '/api/ktt_gateway/kttshare/gen/pwd',
    $c: true,
    $e: true,
    $s: false
};
(0, a.p)({
    p: {
        activityNo: [0, ''],
        goodsId: [0, ''],
        sharedUserNo: [0, ''],
        hasHelpSellBtn: [2, false],
        shareParams: [3, {}]
    },
    d: {
        reminded: false,
        wordPasswordPoint: 8544406,
        SHARE_PWD_SCENE: a.f4
    },
    lifetimes: {
        attached() {
            this.$impr({
                page_el_sn: this.wordPasswordPoint
            });
        },
        ready() {
            var { shareParams: s } = this;
            if ((null == s ? void 0 : s.sharePwdScene) === a.f4.PTK) {
                this.tI();
            }
        }
    },
    m: {
        tI: (0, a._)(function (r) {
            var t;
            var that = this;
            var { type: i } = (0, a.g)(r);
            var { activityNo: d, goodsId: n, sharedUserNo: c, shareParams: h } = that;
            var { sharePwdScene: l, params: p } = h || {};
            return (0, a.f)(
                that
                    .$baseRequest(
                        s(
                            s({}, e),
                            {},
                            {
                                data: {
                                    share_pwd_scene: i || l,
                                    activity_no: d,
                                    shared_user_no: c,
                                    goods_id: n,
                                    transparent_params: s(
                                        s({}, p),
                                        {},
                                        {
                                            activity_no: d,
                                            user_no: c,
                                            goods_id: n,
                                            ref_share_user_no: (0, a.ae)()
                                        }
                                    )
                                }
                            }
                        )
                    )
                    .catch(() => {
                        that.$showToast({
                            title: '口令生成失败'
                        });
                    }),
                function (s) {
                    var e =
                        null ===
                            (t =
                                null ==
                                (s = s || {
                                    result: {}
                                })
                                    ? void 0
                                    : s.result) || void 0 === t
                            ? void 0
                            : t.pwd;
                    if (e) {
                        (0, a.P)({
                            data: e,
                            success: () => {
                                (0, a.f5)();
                                that.copyPasswordFinish({
                                    detail: {
                                        isFromCopySuccess: true
                                    }
                                });
                            }
                        });
                    }
                    that.$click({
                        page_el_sn: that.wordPasswordPoint,
                        extParams: {
                            type: i
                        }
                    });
                }
            );
        }),
        copyPasswordFinish(s) {
            var { isFromCopySuccess: e } = (0, a.g)(s);
            this.t('copyPasswordFinish', {
                isFromCopySuccess: e
            });
        },
        tJ() {
            (0, a.O)({
                url: a.L.wordPasswordHelp,
                params: {}
            });
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style></style>
