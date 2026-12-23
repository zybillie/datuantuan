<template>
    <view>
        <p slow @close="hide" bodyClass="a9a" :show="showPanel" title="服务评价" v-if="show">
            <v class="a9b" slot="sup-title">
                <ef @onValueChange="af6($event, { key: 'total' })" data-key="total" starClass="a9c a9d" textClass="a9e a9d" :value="commentData.score"></ef>
            </v>
            <v slot="body">
                <v class="a9f">
                    <v class="lj">猜你想说</v>
                    <scroll-view enableFlex scrollX class="a9g">
                        <v
                            @tap.native="Qz($event, { from: 'option', value: item })"
                            class="a9i"
                            data-from="option"
                            :data-value="item"
                            v-for="(item, index) in COMMENT_PHRASES"
                            :key="index"
                        >
                            {{ item }}
                        </v>
                        <v class="a9h"></v>
                    </scroll-view>
                </v>
                <textarea
                    disableDefaultPadding
                    @blur="blur"
                    @focus="focus"
                    @input="Qz"
                    class="aq7"
                    :focus="focusOn"
                    placeholder="交易过程中您遇到任何问题都可以写在这里"
                    placeholderStyle="color: #9c9c9c"
                    :value="commentData.commentText"
                ></textarea>
                <v class="amw">
                    <ee
                        canEdit
                        @addImage="aga"
                        @deleteGallery="af_"
                        @onGalleryUrlChange="af9"
                        closeClass="bq"
                        :countOneLine="3"
                        :galleryUrl="commentData.commentImages"
                        :grap="30"
                        imgClass="e_"
                        itemClass="uz"
                        :itemHeight="176"
                        :itemWidth="176"
                        :length="COMMENT_MAX_PIC_NUM"
                    ></ee>
                    <v class="gt" v-if="showAddDetailTip && commentData.score <= 2 && commentData.score > 0">建议补充相关凭证，便于团长改善服务</v>
                </v>
                <v @tap.native="agb" class="lf">提交评价</v>
                <v @tap.native="af8" class="dx">
                    <m :select="commentData.isAnonymous"></m>
                    <v class="lj">
                        匿名评价
                        <text class="lq">（匿名后你的头像及昵称将被隐藏）</text>
                    </v>
                </v>
                <t v-if="showBottomArea"></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_m from '../../e/b4/c/a';
import __wtu_imp_t from '../../e/b4/a/a';
import ee from '../../e/bx/a';
import ef from './f';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var a = require('../../c');
var e = {
    commentText: '',
    score: 0,
    commentImages: [],
    isAnonymous: true
};
(0, a.p)({
    b: [a.fd],
    p: {
        show: [
            2,
            false,
            (0, a._)(function (o) {
                var that = this;
                that.s({
                    showPanel: o
                });
                return (0, a.D)(function () {
                    if (o) {
                        var m = that.s;
                        return (0, a.f)(that.cJ(), function (a) {
                            m.call(that, {
                                commentData: t(
                                    t({}, e),
                                    {},
                                    {
                                        isAnonymous: a
                                    }
                                )
                            });
                        });
                    }
                });
            })
        ],
        params: [3, {}],
        trackingData: [3, {}],
        showBottomArea: [2, true]
    },
    componentId: a.al.quickCommentPanel,
    d: {
        COMMENT_MAX_PIC_NUM: 3,
        COMMENT_PHRASES: a.fe,
        focusOn: false,
        commentData: t({}, e)
    },
    m: {
        hide() {
            this.t('close');
        },
        focus() {
            this.s({
                focusOn: true
            });
            var {
                trackingData: { textarea: t }
            } = this;
            if (t) {
                this.$click({
                    page_el_sn: t
                });
            }
        },
        blur() {
            this.s({
                focusOn: false
            });
        },
        af6(t) {
            var a = t.detail;
            this.s({
                'commentData.score': a
            });
            var {
                commentData: { commentText: e, commentImages: o }
            } = this;
            if (a <= 2 && !e && !o.length) {
                this.s({
                    showAddDetailTip: true
                });
            }
        },
        af7() {
            var { showAddDetailTip: t } = this;
            if (t) {
                this.s({
                    showAddDetailTip: false
                });
            }
        },
        Qz(t) {
            var { value: e, from: o } = (0, a.g)(t);
            var { commentData: { commentText: s = '' } = {} } = this;
            if ('option' === o) {
                e = s + (s.trim() ? '，' : '') + e;
            }
            this.s({
                'commentData.commentText': e
            });
            this.af7();
            var {
                trackingData: { options: m }
            } = this;
            if ('option' === o && m && m) {
                this.$click({
                    page_el_sn: m
                });
            }
        },
        af8() {
            this.s({
                'commentData.isAnonymous': !this.commentData.isAnonymous
            });
        },
        af9(t) {
            var { galleryUrl: e } = (0, a.g)(t);
            this.s({
                'commentData.commentImages': e
            });
        },
        af_(t) {
            var { index: e } = (0, a.g)(t);
            var {
                commentData: { commentImages: o }
            } = this;
            o.splice(e, 1);
            this.s({
                'commentData.commentImages': o
            });
        },
        aga: (0, a._)(function () {
            var that = this;
            var {
                commentData: { commentImages: e }
            } = that;
            return (0, a.f)(
                (0, a.as)({
                    count: 3 - e.length,
                    sizeType: ['original', 'compressed'],
                    sourceType: ['album', 'camera']
                }).catch(a.e),
                function (o) {
                    if (o) {
                        (0, a.ff)({
                            images: o,
                            onSizeChange: (a) => {
                                that.s({
                                    'commentData.commentImages': [...e, ...a]
                                });
                                that.af7();
                            }
                        });
                    }
                }
            );
        }),
        agb: (0, a._)(function () {
            var that = this;
            var {
                trackingData: { submitBtn: e }
            } = that;
            if (e) {
                that.$click({
                    page_el_sn: e
                });
            }
            if (!that.commentData.score) {
                return that.$showToast({
                    title: '请添加服务评分'
                });
            }
            if (!that.commentSubmitLock) {
                that.commentSubmitLock = true;
                var {
                    params: { activityNo: o, supplyActivityNo: s, supplyUserNo: m },
                    commentData: { score: c, commentText: i, isAnonymous: n, commentImages: r }
                } = that;
                that.$showLoading();
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/supplier/score',
                            $c: true,
                            $s: true,
                            $e: true,
                            data: {
                                scoreActNo: o,
                                supplierActNo: s,
                                supplierActUin: m,
                                scoreText: i.trim(),
                                scoreUrl: r.map((t) => t.url),
                                totalScore: c,
                                afterSaleScore: c,
                                logisticsScore: c,
                                quaScore: c,
                                isAnonymous: +n || 0
                            }
                        })
                        .catch((a) => {
                            that.$hideLoading();
                            that.$showToast({
                                title: a.errorMsg || '网络异常，请稍后重试'
                            });
                        }),
                    function (a) {
                        if (a && a.success) {
                            that.$hideLoading();
                            that.$showToast({
                                title: '评价成功'
                            });
                            that.cK(n);
                            that.t('commentSucceed', {
                                totalScore: c
                            });
                        }
                        that.commentSubmitLock = false;
                    }
                );
            }
        })
    }
});
</script>
<style>
.a9a {
    background-color: #fff;
}
.a9a .a9b {
    left: 200rpx;
    position: absolute;
    top: 26rpx;
}
.a9a .a9b .a9c.a9d {
    margin-left: 16rpx;
}
.a9a .a9b .a9c.a9d:first-of-type {
    margin-left: 0;
}
.a9a .a9b .a9e.a9d {
    font-weight: 400;
    line-height: 56rpx;
    margin-left: 16rpx;
}
.a9a .a9f {
    align-items: center;
    color: #58595b;
    display: flex;
    margin-top: 24rpx;
    padding-left: 32rpx;
}
.a9a .a9f .lj {
    flex-shrink: 0;
    font-size: 30rpx;
    margin-right: 24rpx;
}
.a9a .a9f .a9g {
    display: flex;
    height: 64rpx;
    width: 574rpx;
}
.a9a .a9f .a9g .a9h {
    flex-shrink: 0;
    width: 1rpx;
}
.a9a .a9f .a9i {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 32rpx;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 64rpx;
    line-height: 64rpx;
    margin-right: 16rpx;
    padding: 0 24rpx;
}
.a9a .aq7 {
    color: #151516;
    font-size: 28rpx;
    line-height: 34rpx;
    padding: 24rpx 32rpx;
    width: 100%;
}
.a9a .amw {
    padding: 0 32rpx;
    position: relative;
}
.a9a .amw .gt {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    color: #fff;
    font-size: 24rpx;
    left: 32rpx;
    line-height: 1;
    padding: 8rpx;
    position: absolute;
    top: -16rpx;
    transform: translateY(-100%);
}
.a9a .amw .gt::before {
    border-color: rgba(0, 0, 0, 0.8) transparent transparent;
    border-style: solid;
    border-width: 8rpx 12rpx 0;
    bottom: -8rpx;
    content: '';
    height: 0;
    left: 16rpx;
    position: absolute;
    width: 0;
}
.a9a .amw .gt {
    border-radius: 4rpx;
}
.a9a .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin: 32rpx 24rpx 0;
    text-align: center;
}
.a9a .dx {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    margin: 16rpx 24rpx 32rpx;
}
.a9a .dx .lj {
    margin-left: 16rpx;
}
.a9a .dx .lq {
    color: #9c9c9c;
    font-size: 26rpx;
}
</style>
