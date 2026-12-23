<template>
    <view>
        <movable-area
            @touchend="handleTouchEnd"
            :style="'width: ' + (itemWidth + grap) * countOneLine + 'rpx; height: ' + (lineCount * itemHeight + grap * (lineCount - 1)) + 'rpx'"
        >
            <movable-view
                @change="handleChange"
                @longpress="handleDragStart"
                :class="'item-class aed ' + (index < countOneLine ? 'aee' : '') + ' ' + (targetUrl === galleryItem.url && draging ? 'p0' : '')"
                :damping="40"
                :data-index="index"
                :data-url="galleryItem.url"
                direction="all"
                :disabled="galleryItem.type === ADD_TYPE || !draging"
                :style="'width: ' + itemWidth + 'rpx;height: ' + itemHeight + 'rpx;'"
                :x="galleryItem.x"
                :y="galleryItem.y"
                v-for="(galleryItem, index) in list"
                :key="index"
            >
                <v class="bjb" v-if="galleryItem.url && !galleryItem.isDefault"></v>

                <cr
                    noPreview
                    :addBgImg="addBgImg"
                    :addTitle="addTitle"
                    @addImage="addImage($event, { index })"
                    @changeImage="changeImage($event, { index })"
                    @deleteGallery="deleteGallery($event, { index })"
                    @onImgClick="previewGalleries($event, { index })"
                    :canEdit="canEdit && !draging && !galleryItem.isDefault"
                    :data="galleryItem"
                    :data-index="index"
                    externalClass="close-class img-class"
                    :hideAddBtn="hideAddBtn || draging"
                    :itemBorderRadius="itemBorderRadius"
                    :itemHeight="itemHeight"
                    :itemWidth="itemWidth"
                    :markInfo="index === 0 ? markInfo : null"
                    :noGrayBg="noGrayBg"
                    :useDefaultUpload="false"
                ></cr>
            </movable-view>
        </movable-area>
    </view>
</template>

<script>
import cr from '../../../e/by/a';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = 'add';
(0, e.p)({
    externalClasses: ['item-class', 'close-class', 'img-class'],
    p: {
        galleryUrl: [
            4,
            [],
            function (t) {
                var { length: i, canEdit: r, hideAddBtn: l, countOneLine: n, defaultUrl: s } = this;
                if (s && r && !t.length) {
                    t.push({
                        type: 'default_url',
                        url: s,
                        isDefault: true
                    });
                }
                var g = i + t.filter((t) => t.isDefault).length;
                if ((t.length < g) & (r || !l)) {
                    t = t.concat({
                        type: a
                    });
                }
                var h = Math.ceil(t.length / n);
                this.originList = this.getSortList(t);
                this.s({
                    lineCount: h,
                    list: (0, e.dB)(this.originList),
                    _length: g
                });
            }
        ],
        length: [1, 9],
        hideAddBtn: [2, true],
        canEdit: [2, true],
        itemHeight: [1, 200],
        itemWidth: [1, 200],
        itemBorderRadius: [1, 0],
        grap: [1, 14],
        noPreview: [2, false],
        countOneLine: [1, 3],
        markInfo: [3, {}],
        useDefaultUpload: [2, false],
        addTitle: [0, '添加图片'],
        addBgImg: [0, ''],
        noGrayBg: [2, false],
        defaultUrl: [0, '']
    },
    d: {
        list: [],
        ADD_TYPE: a,
        lineCount: 1,
        draging: false,
        targetUrl: '',
        lastIndex: 0
    },
    m: {
        getSortList(a, i) {
            var { keepIndex: r = false } = void 0 === i ? {} : i;
            var { itemHeight: l, itemWidth: n, grap: s, countOneLine: g } = this;
            return a.map((a, i) => {
                var h = Math.ceil((i + 1) % g) || g;
                var d = Math.ceil((i + 1) / g);
                return t(
                    t({}, a),
                    {},
                    {
                        index: r ? a.index : i,
                        x: (0, e.I)((h - 1) * (n + s)),
                        y: (0, e.I)((d - 1) * l + Math.max(0, d - 1) * s)
                    }
                );
            });
        },
        handleTouchEnd() {
            if (this.draging) {
                this.originList = this.getSortList(this.list);
                this.s({
                    draging: false,
                    targetUrl: '',
                    list: (0, e.dB)(this.originList)
                });
                this.t('onGalleryUrlChange', {
                    galleryUrl: (0, e.dB)(this.originList).filter((t) => t.type !== a)
                });
            }
        },
        handleDragStart(t) {
            var { index: a, url: i } = (0, e.g)(t);
            this.draging ||
                this.s({
                    targetUrl: i,
                    targetIndex: a,
                    lastIndex: a,
                    draging: true
                });
        },
        pU() {
            return this.getSortList(this.list).filter((t) => t.type !== a);
        },
        addImage() {
            var { draging: t, useDefaultUpload: a, _length: i, galleryUrl: r, length: l } = this;
            if (!t) {
                var n = this.pU();
                a
                    ? (0, e.bH)(i - r.length, {
                          anti: true,
                          onSizeChange: (t) => {
                              this.t('onGalleryUrlChange', {
                                  galleryUrl: [...n, ...t]
                              });
                          }
                      }).catch(e.e)
                    : this.t('addImage', {
                          maxSize: l
                      });
            }
        },
        previewGalleries(t) {
            var { list: a, noPreview: i } = this;
            var { index: r } = (0, e.g)(t);
            var l = a;
            if (l[r].showChangeHint) {
                return this.changeImage(t);
            }
            i ||
                e.w.previewImage({
                    current: (0, e.$)(l[r].url),
                    urls: l.map((t) => (0, e.$)(t.url))
                });
            this.t('onImgClick', t.target.dataset);
        },
        changeImage: (0, e._)(function (t) {
            var that = this;
            var { useDefaultUpload: i } = that;
            var { index: r } = (0, e.g)(t);
            return (0, e.D)(function () {
                if (i) {
                    var l = that.pU();
                    return (0, e.f)(
                        (0, e.bH)(1, {
                            anti: true
                        }).catch(e.e),
                        function (t) {
                            if ((t = t || []) && t[0]) {
                                l.splice(r, 1, t[0]);
                                that.t('onGalleryUrlChange', {
                                    galleryUrl: l
                                });
                            }
                        }
                    );
                }
                that.t('changeImage', t.target.dataset);
            });
        }),
        deleteGallery(t) {
            var { useDefaultUpload: a } = this;
            if (a) {
                var { index: i } = (0, e.g)(t);
                var r = this.pU();
                r.splice(i, 1);
                this.t('onGalleryUrlChange', {
                    galleryUrl: r
                });
            } else {
                this.t('deleteGallery', t.target.dataset);
            }
        },
        handleChange(i) {
            var { x: r, y: l, source: n } = (0, e.g)(i);
            var { draging: s, grap: g, itemWidth: h, itemHeight: d, countOneLine: u, list: o, targetIndex: c, lastIndex: p } = this;
            if ('touch' === n && s) {
                var f = Math.floor(((0, e.ab)(r) + h / 2) / (h + g));
                var m = Math.floor(((0, e.ab)(l) + d / 2) / (d + g));
                var v = Math.min(m * u + f, o.filter((t) => t.type !== a).length - 1);
                if (v !== p) {
                    var U = (0, e.dB)(this.originList);
                    if (c !== v) {
                        var y = U.splice(c, 1)[0];
                        U.splice(v, 0, y);
                    }
                    var x = this.getSortList(U, {
                        keepIndex: true
                    });
                    this.s(
                        t(
                            {
                                lastIndex: v
                            },
                            x.reduce((t, e, a) => (a !== v ? ((t['list[' + a + ']'] = e), t) : ((t['list[' + a + '].url'] = e.url), t)), {})
                        )
                    );
                }
            }
        }
    }
});
</script>
<style>
.aed {
    border-radius: 4rpx;
    box-sizing: initial;
    display: inline-block;
    height: 200rpx;
    width: 200rpx;
    z-index: 1;
}
.aed.aee {
    padding-top: 0;
}
.aed.p0 {
    z-index: 2;
}
.aed .bjb {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/676a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 200rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 200rpx;
    z-index: 3;
}
</style>
