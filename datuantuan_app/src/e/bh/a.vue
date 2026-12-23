<template>
    <view>
        <v class="zz" v-if="showCanvas">
            <canvas canvasId="hidePoster" :style="'width: ' + width + 'px; height: ' + height + 'px;'" v-if="showCanvas"></canvas>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        show: [2, false],
        imageData: [
            3,
            {},
            function (t) {
                if (t && t.images) {
                    this.pg(t);
                }
            }
        ],
        trackShareType: [0, 'topShare'],
        width: [1, 630],
        height: [1, 1156]
    },
    d: {
        showCanvas: false
    },
    m: {
        fillText(t, e, a, i, h) {
            i = i > 566 ? i + h : i;
            t.fillText(e, a, i);
        },
        pa(e, a, i, h) {
            var s = a.width / a.height;
            var r = (0, t.k)(i, 'action[0].width') || a.width;
            var l = r / s;
            e.drawImage(a.path, i.x || 0, i.y > 566 ? i.y + h : i.y || 0, r, l);
        },
        pb(t, e, a, i, h, s) {
            var r = '';
            var l = [];
            var n = 0;
            var g = '';
            for (var o of a) {
                n += o.length;
                t.measureText(r + o).width < i ? ((g = o), (r += o)) : (l.length && (r = r.substring(0, r.length - g.length) + '…'), l.push(r), (r = o));
                if (n === a.length) {
                    l.push(r);
                }
            }
            l.forEach((a, i) => {
                i > 1 || this.fillText(t, a, e.x, e.y + 10 * i + (i + 1) * Number(h), s);
            });
        },
        pc(t, e) {
            var a = e.str.split('"')[1].split(' ');
            var i = a.pop();
            uni.canIUse('CanvasContext.font') ? (t.font = i + 'px ' + a.join(' ')) : t.setFontSize(i);
            t.setFillStyle(e.color);
            t.setTextAlign(e.align);
            return i;
        },
        pd: (t) =>
            t
                .replace(/&amp;/g, '&')
                .replace(/&lt;/g, '<')
                .replace(/&gt;/g, '>')
                .replace(/&quot;/g, '"'),
        pe(t, e, a) {
            e.forEach((e) => {
                var i = e.str.split('">')[1].split('</')[0];
                i = this.pd(i);
                t.save();
                var h = this.pc(t, e);
                if ('center' === e.lineAlign) {
                    e.x = (e.lineAlignRightEdge + e.lineAlignLeftEdge) / 2;
                    t.setTextAlign('center');
                }
                e.width ? this.pb(t, e, i, e.width, h, a) : this.fillText(t, i, e.x, e.y + Number(h), a);
                t.restore();
            });
        },
        pf(e) {
            e.draw(false, () => {
                setTimeout(() => {
                    uni.canvasToTempFilePath(
                        {
                            canvasId: 'hidePoster',
                            fileType: 'jpg',
                            quality: 1,
                            success: (t) => {
                                this.t('generatePoster', {
                                    url: t.tempFilePath,
                                    width: this.width,
                                    height: this.height
                                });
                            },
                            fail: (a) => {
                                (0, t.az)({
                                    name: 'generate_poster_fe',
                                    error: a,
                                    errorCode: 17723201,
                                    module: t.aD.MEDIA,
                                    data: {
                                        context: e,
                                        imageData: this.imageData
                                    }
                                });
                                this.t('generatePosterFail');
                            },
                            complete: () => {
                                e.clearRect(0, 0, this.width, this.height);
                                this.s({
                                    showCanvas: false
                                });
                            }
                        },
                        this
                    );
                }, 200);
            });
        },
        pg(e) {
            this.startTime = new Date().getTime();
            this.adaptiveIndex = -1;
            var a = (e.images || []).map(
                (e, a) => (
                    1 === e.kttAdaptive &&
                        ((this.adaptiveIndex = a),
                        (e.url = e.url.split('?')[0] + '?imageMogr2/auto-orient/thumbnail/!566xr/quality/100|imageMogr2/crop/x623/rradius/8/format/png/quality/100')),
                    (0, t.dI)((0, t.dJ)(e.url), 7000)
                )
            );
            Promise.all(a)
                .then((a) => {
                    this.downLoadTime = new Date().getTime();
                    var i = this.adaptiveIndex > -1 ? a[this.adaptiveIndex].height - 566 : 0;
                    var h = (0, t.k)(a, '[0].width') || 630;
                    var s = (0, t.k)(a, '[0].height') || 1156;
                    this.s(
                        {
                            width: h,
                            height: s + i,
                            showCanvas: true
                        },
                        () => {
                            var t = uni.createCanvasContext('hidePoster', this);
                            t.setFillStyle('white');
                            t.fillRect(0, 0, h, s + i);
                            a.forEach((a, h) => {
                                this.pa(t, a, e.images[h], i);
                            });
                            this.pe(t, e.text || [], i);
                            this.pf(t, i);
                        }
                    );
                })
                .catch((e) => {
                    this.s({
                        showCanvas: false
                    });
                    (0, t.az)({
                        name: 'generate_poster_fe',
                        errorCode: 17723201,
                        error: e,
                        module: t.aD.MEDIA,
                        data: {
                            imageData: this.imageData
                        }
                    });
                    this.t('generatePosterFail');
                });
        }
    }
});
</script>
<style></style>
