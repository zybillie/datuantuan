<template>
    <view>
        <c :showClose="false" :style="loaded ? '' : 'display: none'">
            <v class="aia">
                <v @tap.native="close" class="bq" v-if="showClose"></v>
                <a
                    @imgLoadFinish="tV"
                    @longpress.native="t0"
                    @tap.native="agd"
                    :externalStyle="'width: ' + width + 'rpx; height: ' + height + 'rpx;'"
                    :showMenuByLongpress="isPressScan"
                    :src="imageUrl"
                ></a>
                <v @tap.native.stop.prevent="download" class="bw2" v-if="showDownload">
                    <v class="bw3">
                        <text>点击保存图片</text>
                    </v>
                </v>
                <v class="bw2" v-if="isPressScan && !pureImage">
                    <v class="bw3">
                        若无法添加，请
                        <text @tap.stop.prevent="download">下载二维码</text>
                        ，发到微信添加
                    </v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import __wtu_imp_a from '../../../e/bv/e';
var a = require('../../../c');
var t = 4631050;
(0, a.p)({
    p: {
        imageUrl: [0, ''],
        forwardUrl: [0, ''],
        width: [1, 900],
        height: [1, 1200],
        type: [1, 0],
        activityToastId: [0, ''],
        bizToastName: [0, ''],
        showDownload: [2, false],
        showClose: [2, true],
        isPressScan: [2, false],
        pureImage: [2, false]
    },
    d: {
        loaded: false
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
            this.$impr({
                page_el_sn: 4631045,
                extParams: this._age()
            });
        }
    },
    m: {
        close() {
            this.t('close');
            this.$click({
                page_el_sn: 4631073,
                extParams: this._age()
            });
        },
        tV(t) {
            var e = (0, a.k)(t, 'detail.e');
            var { width: s = 900, height: i = 1200 } = (0, a.g)(e || t);
            if (s > 960) {
                i *= 960 / s;
                s = 960;
            }
            if (i > 1500) {
                s *= 1500 / i;
                i = 1500;
            }
            this.s({
                loaded: true,
                width: (s / 3) * 2,
                height: (i / 3) * 2
            });
        },
        download() {
            (0, a.Q)(this.imageUrl)
                .then(() => {
                    this.t('close');
                    this.$click({
                        page_el_sn: 6686427,
                        extParams: this._age()
                    });
                })
                .catch(a.e);
        },
        agd() {
            if (!this.showDownload && !this.isPressScan) {
                var { forwardUrl: e } = this;
                var s = 0 === e.indexOf('https://');
                if (0 !== e.indexOf('/no_jump_forward') && e) {
                    if (s) {
                        (0, a.eC)({
                            path: e
                        });
                    } else {
                        if (uni.canIUse('showRedPackage')) {
                            var i = (0, a.bB)(e).rp_url || '';
                            if (i) {
                                return void uni.showRedPackage({
                                    url: i
                                });
                            }
                        }
                        (0, a.O)({
                            url: e
                        });
                    }
                } else {
                    this.t('onTapCommonToast');
                }
                this.t('close');
                this.$click({
                    page_el_sn: t,
                    extParams: this._age()
                });
            }
        },
        _age() {
            var { type: a, activityToastId: t, bizToastName: e } = this;
            var s = {
                type: a
            };
            var i = t || e;
            if (i) {
                s.pop_id = i;
            }
            return s;
        },
        t0() {
            if (this.isPressScan) {
                this.$click({
                    page_el_sn: t,
                    extParams: this._age()
                });
            }
        }
    }
});
</script>
<style>
.aia {
    position: relative;
}
.aia .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9b16.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 0;
    top: -16rpx;
    transform: translateY(-100%);
    width: 48rpx;
}
.aia .bw2 {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-top: 16rpx;
}
.aia .bw2 .bw3 {
    color: #fff;
    font-size: 24rpx;
    line-height: 1;
}
.aia .bw2 .bw3 text {
    color: #10ff82;
}
</style>
