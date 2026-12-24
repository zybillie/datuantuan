<template>
    <view>
        <c @close="N3" :showClose="false" v-if="show">
            <v class="gm" :style="'top: -' + relativeTop + 'rpx'">
                <a @tap.native="close" src="wx/e358" vClass="bq"></a>
                <v class="t">{{ replyCommentNo ? '回复留言' : '发表留言' }}</v>
                <v class="k4">
                    <textarea
                        autoFocus
                        disableDefaultPadding
                        fixed
                        @blur="handleBlur"
                        @focus="handleFocus"
                        @input="handleInput"
                        class="k5"
                        maxlength="140"
                        :placeholder="replyCommentNo ? '请输入回复内容！' : '快来说说你的感想吧！'"
                        placeholderClass="k6"
                        :value="textValue"
                    ></textarea>
                    <v class="k7" v-if="!replyCommentNo">
                        <v class="k9 k8" v-for="(item, index) in photoList" :key="index">
                            <a mode="aspectFill" :src="item.url" vClass="k_"></a>

                            <a @tap.native="aeG($event, { index })" :data-index="index" src="wx/a56b" vClass="k-"></a>
                        </v>
                        <v @tap.native="chooseImg" class="la k8" v-if="!replyCommentNo && photoList.length < maxPhotoCount">
                            <a src="wx/bdeb" vClass="lb"></a>
                        </v>
                    </v>
                </v>
                <v @tap.native="aeH" class="lc" v-if="!isB">
                    <a :vClass="'ld ' + (isPrivate && 'le')"></a>
                    留言内容仅团长可见
                </v>
                <v @tap.native="submit" class="lf">发送</v>
            </v>
        </c>
    </view>
</template>

<script>
import __wtu_imp_c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var i = require('../../c');
(0, i.p)({
    p: {
        show: [2, false],
        isB: [2, false],
        replyCommentNo: [0, ''],
        collectionActivityNo: [0, '']
    },
    d: {
        photoList: [],
        maxPhotoCount: 3,
        isPrivate: false,
        textValue: null,
        styles: 'top: 200rpx; transform: translate(-50%, 0%);',
        relativeTop: 0
    },
    m: {
        N3() {
            var { photoList: t, textValue: i } = this;
            t.length > 0 || i || this.close();
        },
        close() {
            this.t('close');
            if (this.isUploading) {
                this.$hideLoading();
            }
            this.resetData();
        },
        resetData() {
            this.isSubmiting = false;
            this.isUploading = false;
            this.s({
                photoList: [],
                isPrivate: false,
                textValue: null
            });
        },
        chooseImg: (0, i._)(function () {
            var that = this;
            if (!that.isUploading) {
                return (0, i.o)(
                    function () {
                        var { photoList: e, maxPhotoCount: o } = that;
                        return (0, i.f)(
                            (0, i.as)({
                                count: o - e.length,
                                sizeType: ['original', 'compressed']
                            }).catch(i.e),
                            function (o) {
                                if (o && o.tempFilePaths) {
                                    var a = o.tempFilePaths;
                                    that.$showLoading({
                                        title: '上传中',
                                        mask: true
                                    });
                                    that.isUploading = true;
                                    var n = [];
                                    a.forEach((e) => {
                                        n.push(that.uploadRectImage(e).catch(i.e));
                                    });
                                    return (0, i.f)(Promise.all(n), function (i) {
                                        if ((i = i && i.filter((t) => t.url))) {
                                            that.s(
                                                {
                                                    photoList: e.concat(i)
                                                },
                                                () => {
                                                    that.$hideLoading();
                                                    that.isUploading = false;
                                                }
                                            );
                                        } else {
                                            that.$hideLoading();
                                            that.isUploading = false;
                                        }
                                    });
                                }
                            }
                        );
                    },
                    function () {
                        var { show: e } = that;
                        if (e) {
                            (0, i.h)({
                                title: '上传图片失败，请重试',
                                icon: 'none'
                            });
                        }
                        that.isUploading = false;
                    }
                );
            }
        }),
        uploadRectImage: (0, i._)(function (t) {
            return (0, i.at)({
                filePath: t,
                anti: false
            });
        }),
        aeG(t) {
            var e = (0, i.g)(t, 'index');
            var { photoList: o } = this;
            var a = o.filter((t, i) => i !== e);
            this.s({
                photoList: a
            });
        },
        aeH() {
            var { isPrivate: t } = this;
            this.s({
                isPrivate: !t
            });
        },
        handleInput(t) {
            if (void 0 === t) {
                t = {};
            }
            var e = (0, i.g)(t, 'value') || '';
            this.s({
                textValue: e
            });
        },
        submit: (0, i._)(function () {
            var that = this;
            if (!that.isUploading && !that.isSubmiting) {
                that.isSubmiting = true;
                var { photoList: o, isPrivate: a, textValue: n, replyCommentNo: s, collectionActivityNo: r } = that;
                var l = n && n.trim();
                var c = l
                    ? [
                          {
                              type: 0,
                              content: l,
                              order: 0
                          }
                      ]
                    : [];
                if (
                    0 ===
                    (c = c.concat(
                        o.map((t, i) => ({
                            type: 1,
                            content: t.url,
                            order: i + 1
                        }))
                    )).length
                ) {
                    (0, i.h)({
                        title: '请填写留言内容',
                        icon: 'none'
                    });
                    return void (that.isSubmiting = false);
                }
                var u = {
                    comment_content_vos: c,
                    activity_no: r
                };
                s ? ((u.reply_comment_no = s), (u.action = 1)) : ((u.is_private = a), (u.action = 0));
                return (0, i.G)(
                    (0, i.o)(
                        function () {
                            return (0, i.f)(
                                (function (e) {
                                    if (void 0 === e) {
                                        e = {};
                                    }
                                    return (0, i.b)(
                                        t(
                                            t(
                                                {
                                                    url: '/api/ktt_comment/customer/create'
                                                },
                                                e
                                            ),
                                            {},
                                            {
                                                $c: true
                                            }
                                        )
                                    );
                                })({
                                    data: u
                                }).catch((t) => ({})),
                                function (t) {
                                    var { result: o } = t;
                                    if (o) {
                                        (0, i.h)({
                                            title: '发送成功',
                                            icon: 'none'
                                        });
                                        that.resetData();
                                        that.t('submitSuccess');
                                    }
                                    that.isSubmiting = false;
                                }
                            );
                        },
                        function () {
                            that.isSubmiting = false;
                        }
                    )
                );
            }
        }),
        handleFocus() {
            this.s({
                relativeTop: 240
            });
        },
        handleBlur() {
            this.s({
                relativeTop: 0
            });
        }
    }
});
</script>
<style>
.gm {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx;
    position: relative;
    transition: all 0.4s ease-in-out;
    width: 580rpx;
}
.gm .bq {
    box-sizing: initial;
    height: 48rpx;
    padding: 24rpx;
    position: absolute;
    right: 0rpx;
    top: 0rpx;
    width: 48rpx;
}
.gm .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 34rpx;
}
.gm .k4 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 38rpx;
    padding: 28rpx 24rpx 32rpx;
    width: 100%;
}
.gm .k4 .k5 {
    color: #58595b;
    font-size: 30rpx;
    height: 176rpx;
    line-height: 40rpx;
    line-height: 44rpx;
    line-height: 1;
    overflow-y: scroll;
    width: 100%;
}
.gm .k4 .k6 {
    color: #9c9c9c;
    font-size: 30rpx;
}
.gm .k4 .k7 {
    align-items: center;
    display: flex;
    margin-top: 32rpx;
}
.gm .k4 .k7 .k8 {
    display: inline-block;
    height: 118rpx;
    margin-right: 24rpx;
    width: 118rpx;
}
.gm .k4 .k7 .k9 {
    position: relative;
}
.gm .k4 .k7 .k9 .k_ {
    border-radius: 4rpx;
    height: 100%;
    width: 100%;
}
.gm .k4 .k7 .k9 .k- {
    height: 32rpx;
    position: absolute;
    right: -16rpx;
    top: -16rpx;
    width: 32rpx;
}
.gm .k4 .k7 .la .lb {
    height: 100%;
    width: 100%;
}
.gm .lc {
    align-items: center;
    align-self: flex-start;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 40rpx;
}
.gm .lc .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5c36.png.slim.png');
    background-size: cover;
    height: 32rpx;
    margin-right: 12rpx;
    width: 32rpx;
}
.gm .lc .ld.le {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0548.png.slim.png');
}
.gm .lf {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 34rpx;
    margin-top: 40rpx;
    padding: 28rpx 0;
    text-align: center;
    width: 100%;
}
</style>
