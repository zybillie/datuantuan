<template>
    <view>
        <r style="display: contents">
            <el usePlace title="店铺分享设置"></el>
            <v class="a2d">
                <v class="ff-">
                    <v class="t">店铺分享文案</v>
                    <v class="dd">
                        <textarea
                            fixed
                            @blur="handleStandardBlur"
                            @input="handleStandardBlur"
                            class="ff9"
                            :data-maxlength="maxlength"
                            data-path="shareText"
                            placeholder="输入店铺简介，跟大家介绍一下你的店铺~~"
                            placeholderStyle="color: #9C9C9C;font-size: 30rpx;"
                            :value="shareText"
                        ></textarea>
                        <v class="ff_">{{ shareText.length }}/{{ maxlength }}</v>
                    </v>
                </v>
                <v class="ff-">
                    <v class="t">
                        <text>店铺分享图片</text>
                        <v class="fga">仅支持上传1张或{{ MAX_IMG_NUM }}张</v>
                    </v>
                    <v class="fs">
                        <ee
                            @addImage="addThumbnail"
                            @deleteGallery="deleteThumbnail"
                            @onGalleryUrlChange="handleGalleryUrlChange"
                            :galleryUrl="imageList"
                            :grap="24"
                            itemClass="dtf"
                            :itemHeight="212"
                            :itemWidth="212"
                            :length="MAX_IMG_NUM"
                        ></ee>
                    </v>
                </v>
                <t></t>
                <v class="ha">
                    <v class="bh2">不足{{ MAX_IMG_NUM }}张时，以第一张作为分享图</v>
                    <v class="c9h">
                        <v @tap.native="handlePreview" class="fgb">保存并预览</v>
                        <v @tap.native="handleConfirm" class="uo">保存</v>
                    </v>
                    <t></t>
                </v>
            </v>
            <c :showClose="false" v-if="showPreviewImg">
                <v class="fgc">
                    <a mode="widthFix" src="wx/0b0f" vClass="fgd"></a>
                    <v class="dvg">{{ shareText || '我发现了' + shopName + '有超好的商品，推荐给你~' }}</v>
                    <a mode="widthFix" resizeWidth="630" :src="previewImgUrl" vClass="fge"></a>
                    <v @tap.native="Pl" class="a37"></v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var a = require('../../c');
(0, e.f_)({
    behaviors: [e.s],
    pageProperties: a.g,
    data: {
        shareText: '',
        maxlength: 25,
        imageList: [],
        MAX_IMG_NUM: 6,
        showPreviewImg: false,
        previewImgUrl: '',
        shopName: ''
    },
    methods: {
        onSign() {
            (0, e.i)();
            this.$baseRequest({
                url: '/api/ktt_shop/shop_share/query_share_info',
                $c: true,
                data: {
                    activity_no: this.$query.collection_activity_no
                }
            })
                .then((a) => {
                    var {
                        result: {
                            shopBasicInfo: { shopName: i },
                            shopShareInfo: { shareDescription: t, imageList: s }
                        }
                    } = a;
                    this.s({
                        imageList: s || [],
                        shareText: t,
                        shopName: i
                    });
                    (0, e.j)();
                })
                .catch(() => {
                    (0, e.j)(true);
                });
        },
        handleGalleryUrlChange(a) {
            var { galleryUrl: i } = (0, e.g)(a);
            this.s({
                imageList: i
            });
        },
        deleteThumbnail(a) {
            var { imageList: i = [] } = this;
            var { index: t } = (0, e.g)(a);
            i.splice(t, 1);
            this.s({
                imageList: i
            });
        },
        addThumbnail() {
            var { imageList: a } = this;
            (0, e.as)({
                count: 6 - a.length,
                sizeType: ['original', 'compressed'],
                sourceType: ['album', 'camera']
            })
                .then((i) =>
                    (0, e.ff)({
                        images: i,
                        anti: true,
                        onSizeChange: (e) => {
                            var i = {
                                imageList: [...a, ...e]
                            };
                            this.s(i);
                        }
                    })
                )
                .catch(e.e);
        },
        save() {
            var { imageList: e, shareText: a } = this;
            return this.$baseRequest({
                url: '/api/ktt_shop/shop_share/edit_share',
                data: {
                    activity_no: this.$query.collection_activity_no,
                    shop_share_description: a,
                    image_url_list: e.map((e) => {
                        var { url: a } = e;
                        return a;
                    })
                }
            });
        },
        handleConfirm() {
            (0, e.i)();
            this.save()
                .then(() => {
                    (0, e.j)();
                    (0, e.dy)();
                })
                .catch(() => {
                    (0, e.j)(true);
                });
        },
        handlePreview() {
            var that = this;
            (0, e.i)();
            this.save()
                .then(
                    (0, e._)(function () {
                        return (0, e.f)(
                            that
                                .$generalShareTicket(
                                    {
                                        data: {
                                            shareScene: 31,
                                            collectionActivityNo: that.$query.collection_activity_no
                                        }
                                    },
                                    false
                                )
                                .catch(e.e),
                            function (i) {
                                var { result: { imageUrl: t = '' } = {} } = i || {};
                                if (t) {
                                    that.s({
                                        showPreviewImg: true,
                                        previewImgUrl: t
                                    });
                                }
                                (0, e.j)();
                            }
                        );
                    })
                )
                .catch(() => {
                    (0, e.j)(true);
                });
        },
        Pl() {
            this.s({
                showPreviewImg: false
            });
        }
    }
});
</script>
<style>
.a2d {
    padding-bottom: 138rpx;
}
.a2d .ff- {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding: 32rpx;
}
.a2d .ff- .t {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    margin-bottom: 24rpx;
}
.a2d .ff- .fga {
    color: #9c9c9c;
    font-size: 24rpx;
}
.a2d .ff- .fs {
    margin-top: 32rpx;
}
.a2d .ff- .dd {
    background-color: #f5f5f5;
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    padding: 24rpx;
    position: relative;
}
.a2d .ff- .ff9 {
    height: 234rpx;
    width: 100%;
}
.a2d .ff- .ff_ {
    bottom: 32rpx;
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    position: absolute;
    right: 24rpx;
}
.a2d .ha {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
}
.a2d .ha .bh2 {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 56rpx;
    line-height: 56rpx;
    text-align: center;
}
.a2d .ha .c9h {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
    text-align: center;
}
.a2d .ha .fgb,
.a2d .ha .uo {
    border-radius: 8rpx;
    font-size: 32rpx;
    font-weight: 700;
    height: 90rpx;
    line-height: 90rpx;
    width: 332rpx;
}
.a2d .ha .fgb {
    background-color: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.a2d .ha .uo {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.fgc {
    height: 574rpx;
    padding: 78rpx 24rpx;
    position: relative;
    width: 468rpx;
}
.fgc .fgd {
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
    z-index: -1;
}
.fgc .dvg {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.fgc .fge {
    margin-top: 24rpx;
    width: 100%;
}
.fgc .a37 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/07ab.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 29rpx 29rpx;
    height: 44rpx;
    position: absolute;
    right: 0;
    top: -28rpx;
    transform: translateY(-100%);
    width: 46rpx;
}
</style>
