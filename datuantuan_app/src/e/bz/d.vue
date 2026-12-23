<template>
    <view>
        <image
            @error="handleError"
            @load="imgLoadFinish"
            :class="'e9 external-class ' + (showImgLoading && !loaded ? 'aeb' : '') + ' ' + (mask ? 'aes' : '')"
            :lazyLoad="lazyLoad"
            :mode="mode"
            :showMenuByLongpress="showMenuByLongpress"
            :src="url"
            :style="style"
            :webp="webpEnable"
        >
            <v class="k3" v-if="mask"></v>
            <slot></slot>
        </image>
    </view>
</template>

<script>
import __wtu_imp_a from '../bv/e';
var r = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
var e = {
    'commimg.pddpic.com': ['commimg-1.pddpic.com', 'commimg-2.pddpic.com'],
    'funimg.pddpic.com': ['funimg-1.pddpic.com', 'funimg-2.pddpic.com'],
    'avatar3.pddpic.com': ['avatar3-1.pddpic.com', 'avatar3-2.pddpic.com'],
    't16img.yangkeduo.com': ['commimg-1.pddpic.com', 'commimg-2.pddpic.com'],
    'video3.pddpic.com': ['video3.yangkeduo.com'],
    'promotion.pddpic.com': ['promotion-1.pddpic.com', 'promotion-2.pddpic.com', 'promotion-3.pddpic.com']
};
var i = ['49.234.253.16', '212.129.222.100'];
class o {
    constructor(r) {
        this.domainQueue = [];
        this.ipQueue = [];
        this.currentSrc = r;
        var t = this._parseUrl(r);
        this.protocol = t.protocol;
        this.host = t.host;
        this.path = t.path;
        if (this.host && e[this.host]) {
            this.domainQueue = [...e[this.host]];
        }
        if (i && i.length > 0) {
            this.ipQueue = [...i];
        }
    }
    _parseUrl(r) {
        var t = r.match(/^(https?:)\/\/([^\/]+)(\/.*)?$/);
        return t
            ? {
                  protocol: t[1],
                  host: t[2],
                  path: t[3] || ''
              }
            : {
                  protocol: '',
                  host: '',
                  path: ''
              };
    }
    getNextUrl() {
        var r = this.domainQueue.shift();
        if (r) {
            this.currentSrc = this.protocol + '//' + r + this.path;
            console.log('[ImgWrap] 切换备用域名: ' + r);
            return this.currentSrc;
        }
        var t = this.ipQueue.shift();
        return t ? ((this.currentSrc = this._buildUrlWithHostParam(t)), console.log('[ImgWrap] 切换备用IP: ' + t + ' (with host param)'), this.currentSrc) : null;
    }
    _buildUrlWithHostParam(r) {
        var t = this.protocol + '//' + r + this.path;
        var e = 'host=' + encodeURIComponent(this.host);
        this.path.includes('?') ? (t += '&' + e) : (t += '?' + e);
        return t;
    }
}
(0, t.p)({
    retryManager: null,
    externalClasses: ['external-class'],
    p: {
        useOrigin: [2, false],
        externalStyle: [
            0,
            '',
            function (r) {
                var t = r || '';
                if (t !== this.style) {
                    this.s({
                        style: t
                    });
                }
            }
        ],
        noProcessUrl: [2, false],
        src: [
            0,
            '',
            function (r, t) {
                var e = this.pR(r);
                this.s(e);
                this.pS(e.url);
                if (r !== t) {
                    this.s({
                        loaded: false
                    });
                }
            }
        ],
        errorSrc: [0, ''],
        lazyLoad: [2, false],
        quality: [1, 80],
        mode: [0, 'scaleToFill'],
        optimize: [2, true],
        resizeWidth: [1, 0],
        resizeMaxWidth: [1, 0],
        webp: [2, true],
        watermark: [3, {}],
        showImgLoading: [2, false],
        mask: [2, false],
        showMenuByLongpress: [2, false]
    },
    d: {
        url: '',
        webpEnable: false,
        loaded: false,
        style: ''
    },
    m: {
        pR(r) {
            var e = r;
            var { quality: i, resizeWidth: o, resizeMaxWidth: a, webp: s, optimize: p, useOrigin: h, watermark: d, noProcessUrl: n } = this;
            var c = (0, t.dR)();
            var l = e.match(/\.webp$/);
            if (n || e.indexOf('http://tmp') > -1) {
                return {
                    url: r,
                    webpEnable: !(!c || !l)
                };
            }
            if (e.indexOf('.gif') >= 0) {
                return this.formatGifUrlToWebp(e);
            }
            var m = c && s && (!o || o > 335);
            if (h) {
                e = (0, t.$)(e);
                m = false;
            }
            var u = c && (m || l);
            return p
                ? {
                      url: (0, t.dS)(e, {
                          resizeWidth: o,
                          resizeMaxWidth: a,
                          webpEnable: m,
                          quality: i,
                          watermark: d
                      }),
                      webpEnable: !!u
                  }
                : {
                      url: (0, t.dT)(e),
                      webpEnable: !!u
                  };
        },
        pS(r) {
            if (r) {
                this.retryManager = new o(r);
            }
        },
        imgLoadFinish(r) {
            var { showImgLoading: t } = this;
            if (t) {
                this.s({
                    loaded: true
                });
            }
            this.t('imgLoadFinish', {
                e: r
            });
        },
        handleError(e) {
            var i;
            var { url: o } = this;
            var a = (0, t.dU)(o);
            var s = (null === (i = this.$currentPage) || void 0 === i ? void 0 : i.$originUrl) || '';
            t.dV.getOrProbePeerIp(a).then((i) => {
                (0, t.ba)({
                    name: 'errLoadImage',
                    errorCode: 17723210,
                    error: a,
                    staticUrl: o,
                    pageUrl: s,
                    module: t.aD.RESOURCE,
                    data: r(
                        r(
                            {
                                domain: a ? 'https://' + a : '',
                                imgsrc: o
                            },
                            i
                                ? {
                                      peerIp: i
                                  }
                                : {}
                        ),
                        {},
                        {
                            errMsg: (0, t.k)(e, 'detail.errMsg')
                        }
                    )
                });
            });
            if (this.retryManager) {
                var p = this.retryManager.getNextUrl();
                p
                    ? this.s({
                          url: p
                      })
                    : (console.error('[ImgWrap] 所有重试方案均失败'),
                      this.t('onError', {
                          error: e
                      }));
            } else {
                this.t('onError', {
                    error: e
                });
            }
        },
        formatGifUrlToWebp(r) {
            if (void 0 === r) {
                r = '';
            }
            var e = this.getCanGifToWebp();
            var i = (0, t.dT)(r);
            if (e) {
                var o = 'imageMogr2/format/webp/ignore-error/2';
                return {
                    webpEnable: true,
                    url: i + (i.indexOf('?') > 0 ? '|' + o : '?' + o)
                };
            }
            return {
                webpEnable: false,
                url: i
            };
        },
        getCanGifToWebp() {
            var { platform: r, system: e = '' } = (0, t.b4)() || {};
            var i = 'ios' === r;
            var o = e.split(' ')[1] || '';
            return !i || (i && parseFloat(o) >= 15);
        }
    }
});
</script>
<style></style>
