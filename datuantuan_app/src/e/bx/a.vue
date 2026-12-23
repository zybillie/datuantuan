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
                <cr
                    noPreview
                    :addBgImg="addBgImg"
                    :addTitle="addTitle"
                    @addImage="addImage($event, { index })"
                    @canNotEditAddClick="handleCanNotEditAddClick($event, { index })"
                    @changeImage="changeImage($event, { index })"
                    @deleteGallery="deleteGallery($event, { index })"
                    @onImgClick="previewGalleries($event, { index })"
                    :canEdit="canEdit && !draging"
                    closeClass="close-class"
                    :data="galleryItem"
                    :data-index="index"
                    :hideAddBtn="hideAddBtn || draging"
                    imgClass="img-class"
                    :itemBorderRadius="itemBorderRadius"
                    :itemHeight="itemHeight"
                    :itemWidth="itemWidth"
                    :markInfo="index === 0 ? markInfo : null"
                    :noGrayBg="noGrayBg"
                    :showAddBtn="showAddBtn"
                    :useDefaultUpload="false"
                ></cr>
            </movable-view>
        </movable-area>
    </view>
</template>

<script>
import cr from '../by/a';
import a from '../bv/e';
var t = require('../../@babel/runtime/w');
var i = require('../../c');
var e = 'add';
(0, i.p)({
    externalClasses: ['item-class', 'close-class', 'img-class'],
    originList: [],
    p: {
        galleryUrl: [
            4,
            [],
            function (t) {
                var { length: a, canEdit: n, hideAddBtn: r, countOneLine: s, showAddBtn: l } = this;
                if (t.length < a && (n || !r || l)) {
                    t = t.concat({
                        type: e
                    });
                }
                var d = Math.ceil(t.length / s);
                this.originList = this.getSortList(t);
                this.s({
                    lineCount: d,
                    list: (0, i.dB)(this.originList)
                });
            }
        ],
        length: [1, 9],
        hideAddBtn: [2, true],
        canEdit: [2, true],
        showAddBtn: [2, false],
        itemHeight: [1, 200],
        itemWidth: [1, 200],
        itemBorderRadius: [1, 0],
        antiOptions: [3, {}],
        grap: [1, 14],
        noPreview: [2, false],
        countOneLine: [1, 3],
        markInfo: [3, {}],
        useDefaultUpload: [2, false],
        isRect: [2, true],
        addTitle: [0, '添加图片'],
        addBgImg: [0, ''],
        noGrayBg: [2, false],
        useOriginal: [
            2,
            false,
            function (t) {
                if (t) {
                    this.s({
                        sizeType: ['original']
                    });
                }
            }
        ],
        needAnti: [2, true]
    },
    d: {
        list: [],
        ADD_TYPE: e,
        lineCount: 1,
        draging: false,
        targetUrl: '',
        lastIndex: 0,
        targetIndex: void 0,
        sizeType: ['original', 'compressed']
    },
    m: {
        getSortList(e, a) {
            var { keepIndex: n = false } = void 0 === a ? {} : a;
            var { itemHeight: r, itemWidth: s, grap: l, countOneLine: d } = this;
            return e.map((e, a) => {
                var h = Math.ceil((a + 1) % d) || d;
                var g = Math.ceil((a + 1) / d);
                return t(
                    t({}, e),
                    {},
                    {
                        index: n ? e.index : a,
                        x: (0, i.I)((h - 1) * (s + l)),
                        y: (0, i.I)((g - 1) * r + Math.max(0, g - 1) * l)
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
                    list: (0, i.dB)(this.originList)
                });
                this.t('onGalleryUrlChange', {
                    galleryUrl: (0, i.dB)(this.originList).filter((t) => t.type !== e)
                });
            }
        },
        handleDragStart(t) {
            var { index: e, url: a } = (0, i.g)(t);
            this.draging ||
                this.s({
                    targetUrl: a,
                    targetIndex: e,
                    lastIndex: e,
                    draging: true
                });
        },
        pU() {
            return this.getSortList(this.list).filter((t) => t.type !== e);
        },
        handleCanNotEditAddClick() {
            var { showAddBtn: t, canEdit: i } = this;
            i || !t || this.t('canNotEditAddClick');
        },
        addImage() {
            var { draging: t, useDefaultUpload: e, length: a, galleryUrl: n, antiOptions: r, isRect: s, showAddBtn: l, canEdit: d, sizeType: h, needAnti: g } = this;
            if (d || !l) {
                if (!t) {
                    var o = this.pU();
                    e
                        ? (0, i.bH)(a - n.length, {
                              anti: g,
                              isRect: s,
                              antiOptions: r,
                              sizeType: h,
                              onSizeChange: (t) => {
                                  this.t('onGalleryUrlChange', {
                                      galleryUrl: [...o, ...t]
                                  });
                              }
                          }).catch(i.e)
                        : this.t('addImage');
                }
            } else {
                this.t('canNotEditAddClick');
            }
        },
        previewGalleries(t) {
            var { list: e, noPreview: a } = this;
            var { index: n } = (0, i.g)(t);
            var r = e;
            if (r[n].showChangeHint) {
                return this.changeImage(t);
            }
            if (!a) {
                var s = r.filter((t) => t.url);
                i.w.previewImage({
                    current: (0, i.$)(s[n].url),
                    urls: s.map((t) => (0, i.$)(t.url))
                });
            }
            this.t('onImgClick', t.target.dataset);
        },
        changeImage: (0, i._)(function (t) {
            var that = this;
            var { useDefaultUpload: a, antiOptions: n, isRect: r, showAddBtn: s, canEdit: l, sizeType: d, needAnti: h } = that;
            var { index: g } = (0, i.g)(t);
            if (l || !s) {
                return (0, i.D)(function () {
                    if (a) {
                        var s = that.pU();
                        return (0, i.f)(
                            (0, i.bH)(1, {
                                anti: h,
                                isRect: r,
                                antiOptions: n,
                                sizeType: d
                            }).catch(i.e),
                            function (t) {
                                if ((t = t || []) && t[0]) {
                                    s.splice(g, 1, t[0]);
                                    that.t('onGalleryUrlChange', {
                                        galleryUrl: s
                                    });
                                }
                            }
                        );
                    }
                    that.t('changeImage', t.target.dataset);
                });
            }
            that.t('canNotEditAddClick');
        }),
        deleteGallery(t) {
            var { useDefaultUpload: e, showAddBtn: a, canEdit: n } = this;
            if (n || !a) {
                if (e) {
                    var { index: r } = (0, i.g)(t);
                    var s = this.pU();
                    s.splice(r, 1);
                    this.t('onGalleryUrlChange', {
                        galleryUrl: s
                    });
                } else {
                    this.t('deleteGallery', t.target.dataset);
                }
            } else {
                this.t('canNotEditAddClick');
            }
        },
        handleChange(a) {
            var { x: n, y: r, source: s } = (0, i.g)(a);
            var { draging: l, grap: d, itemWidth: h, itemHeight: g, countOneLine: o, list: c, targetIndex: u, lastIndex: p } = this;
            if ('touch' === s && l) {
                var f = Math.floor(((0, i.ab)(n) + h / 2) / (h + d));
                var v = Math.floor(((0, i.ab)(r) + g / 2) / (g + d));
                var m = Math.min(v * o + f, c.filter((t) => t.type !== e).length - 1);
                if (m !== p) {
                    var y = (0, i.dB)(this.originList);
                    if (u !== m) {
                        var U = y.splice(u, 1)[0];
                        y.splice(m, 0, U);
                    }
                    var I = this.getSortList(y, {
                        keepIndex: true
                    });
                    this.s(
                        t(
                            {
                                lastIndex: m
                            },
                            I.reduce((t, i, e) => (e !== m ? ((t['list[' + e + ']'] = i), t) : ((t['list[' + e + '].url'] = i.url), t)), {})
                        )
                    );
                }
            }
        }
    }
});
</script>
<style></style>
