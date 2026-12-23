<template>
    <view>
        <r style="display: contents">
            <el usePlace title="店铺公告"></el>
            <v class="ffw">
                <a src="wx/c768" vClass="ffx"></a>
                <v class="dd">
                    <v class="ty" v-for="(item, index) in list" :key="index">
                        <v class="d1">{{ item.onlineDate }}</v>

                        <v class="ffy">
                            <v class="left">
                                <v class="t">
                                    <v class="ffz" v-if="index === 0">上新</v>
                                    <text>{{ item.title }}</text>
                                </v>
                                <v class="dl">{{ item.description }}</v>
                            </v>
                            <v @tap.native="handleClick($event, { idx: index })" class="a4p" :data-idx="index">{{ item.btnText || '去看看' }}</v>
                        </v>

                        <v class="ly"></v>

                        <v class="h9"></v>
                    </v>
                </v>
            </v>
            <px
                @close="closeDialog($event, { key: 'showCustomShareDialog' })"
                @confirm="O4($event, { key: 'showCustomShareDialog' })"
                :config="customShareDialogConfigObj"
                data-key="showCustomShareDialog"
                :show="showCustomShareDialog"
            ></px>
            <px
                @cancel="O5($event, { key: 'showMallEntranceDialog' })"
                @close="closeDialog($event, { key: 'showMallEntranceDialog' })"
                @confirm="O6($event, { key: 'showMallEntranceDialog' })"
                :config="mallEntranceDialogConfigObj"
                data-key="showMallEntranceDialog"
                :show="showMallEntranceDialog"
            ></px>
            <dg @generatePoster="generatePoster" @generatePosterFail="generatePosterFail" :imageData="imageData" v-if="showCanvas"></dg>
            <h @save="saveImage" :shareImage="shareImage" :show="showShareImage"></h>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var t = require('../../../c');
var i = require('../../c');
var r = require('../../$/gk');
(0, t.f_)({
    pageProperties: i.e,
    data: {
        list: [
            {
                onlineDate: '1月28日',
                title: '幸运大转盘',
                description: '抽奖送0元奖品，与用户轻松互动'
            },
            {
                onlineDate: '1月5日',
                title: '店铺满减活动',
                description: '满减活动在主页展示，吸引用户凑单'
            },
            {
                onlineDate: '12月12日',
                title: '店铺秒杀',
                description: '低价吸引客源，快速获得高销量'
            },
            {
                onlineDate: '12月11日',
                title: '团详增加店铺入口',
                description: '开放团详入口，获得更多店铺流量'
            },
            {
                onlineDate: '12月09日',
                title: '自定义分享图文',
                description: '个性化定制分享内容，利于宣传店铺'
            },
            {
                onlineDate: '12月03日',
                title: '店铺朋友圈分享',
                description: '高效便捷分享，快速获客',
                btnText: '去分享'
            }
        ],
        customShareDialogConfigObj: {
            title: '可自定义分享文案和图片',
            subTitle: '定制分享卡片，更容易吸引用户进入和购买',
            imgUrl: (0, t.u)('wx/a94f'),
            cancelText: '不了，已设置',
            confirmText: '好的，去设置'
        },
        mallEntranceDialogConfigObj: {
            title: '店铺超5个商品在团详展示入口',
            subTitle: '增加店铺入口，更容易吸引客源',
            imgUrl: (0, t.u)('wx/8d2e'),
            cancelText: '去添加商品',
            confirmText: '去设置入口'
        },
        showCustomShareDialog: false,
        showMallEntranceDialog: false,
        showShareImage: false,
        showCanvas: false,
        shareImage: '',
        imageData: {},
        requestParams: {},
        generateFail: false
    },
    methods: {
        handleClick(e) {
            var { idx: a } = (0, t.g)(e);
            var { list: i = [] } = this;
            switch (i[a].title) {
                case '幸运大转盘':
                    (0, t.eC)({
                        path: r.h.prizeWheelLanding
                    });
                    break;
                case '店铺满减活动':
                    (0, t.eC)({
                        path: r.h.mallDiscountLanding
                    });
                    break;
                case '店铺秒杀':
                    (0, t.eC)({
                        path: r.h.mallSpikeLanding
                    });
                    break;
                case '团详增加店铺入口':
                    this.showDialog('showMallEntranceDialog');
                    break;
                case '自定义分享图文':
                    this.showDialog('showCustomShareDialog');
                    break;
                case '店铺朋友圈分享':
                    this.createPoster();
            }
        },
        O4(e) {
            this.closeDialog(e);
            this.O0(t.L.mallShare);
        },
        O5(e) {
            this.closeDialog(e);
            this.O0(t.L.mallGoods);
        },
        O6(e) {
            this.closeDialog(e);
            this.O0(t.L.setActivityMallEntrance);
        },
        showDialog(e) {
            this.s(a({}, e, true));
        },
        closeDialog(e) {
            var { key: i } = (0, t.g)(e);
            this.s(a({}, i, false));
        },
        O0(e) {
            (0, t.O)({
                url: e,
                params: {
                    collection_activity_no: this.$query.collection_activity_no
                }
            });
        },
        createPoster: (0, t._)(function () {
            var that = this;
            var i = that.$query.collection_activity_no;
            that.$showLoading({
                title: '图片生成中...'
            });
            that.s({
                shareImage: ''
            });
            var r = {
                collectionActivityNo: i,
                shareScene: 31,
                shareType: t.ef.TIMELINE,
                transparentParams: {
                    collection_activity_no: i
                }
            };
            return (0, t.f)(
                that
                    .$generalSharePoster({
                        data: e(
                            {
                                dataOnly: 0
                            },
                            r
                        )
                    })
                    .catch(t.e),
                function (e) {
                    that.$hideLoading();
                    if (e && e.result) {
                        var { imageData: t, imageUrl: i } = e.result;
                        that.s({
                            showShareImage: true,
                            showCanvas: true,
                            imageData: t || {},
                            requestParams: r,
                            shareImage: {
                                url: i,
                                width: 630,
                                height: 1054
                            }
                        });
                    }
                }
            );
        }),
        saveImage() {
            var { shareImage: e } = this;
            if ('string' != typeof e) {
                (0, t.Q)(e.url, {
                    successToast: '图片保存成功，可以去朋友圈分享啦'
                })
                    .then(() => {
                        this.s({
                            generateFail: false,
                            showShareImage: false
                        });
                    })
                    .catch((a) => {
                        this.$errorV2({
                            name: '保存海报到相册失败: 店铺落地页',
                            data: {
                                imageUrl: e.url,
                                errMsg: a
                            },
                            errorCode: 17723201
                        });
                    });
            }
        },
        generatePoster(e) {
            this.s({
                shareImage: e.detail,
                showCanvas: false
            });
        },
        generatePosterFail: (0, t._)(function () {
            var that = this;
            var { requestParams: i } = that;
            return (0, t.f)(
                that
                    .$generalSharePoster({
                        data: e(
                            {
                                dataOnly: 0
                            },
                            i
                        )
                    })
                    .catch(t.e),
                function (e) {
                    if (e && e.result) {
                        var { imageUrl: t } = e.result;
                        that.s({
                            showCanvas: false,
                            showShareImage: true,
                            generateFail: true,
                            requestParams: {},
                            shareImage: {
                                url: t,
                                width: 630,
                                height: 1054
                            }
                        });
                    } else {
                        that.$hideLoading();
                    }
                }
            );
        })
    }
});
</script>
<style>
.ffw {
    background-color: var(--theme-color-green, #07c160);
    background-repeat: no-repeat;
    background-size: contain;
    padding-bottom: 74rpx;
    padding-top: 182rpx;
    position: relative;
}
.ffw .ffx {
    height: 490rpx;
    left: -90rpx;
    position: absolute;
    top: -74rpx;
    width: 848rpx;
}
.dd {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 0 auto;
    padding: 48rpx 0 28rpx;
    width: 702rpx;
}
.dd,
.ty {
    position: relative;
}
.ty {
    display: flex;
    flex-direction: column;
    line-height: 1;
    width: 100%;
}
.ty .d1 {
    color: #58595b;
    font-size: 28rpx;
    margin: 0 24rpx 0 50rpx;
}
.ty .ffy {
    align-items: center;
    display: flex;
    margin: 36rpx 24rpx 60rpx 50rpx;
}
.ty .ffy .left {
    flex-grow: 1;
    margin-right: 24rpx;
}
.ty .ffy .left .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 40rpx;
}
.ty .ffy .left .t .ffz {
    align-items: center;
    border: 1px solid #ff722c;
    border-radius: 2px;
    box-sizing: border-box;
    color: #ff722c;
    display: flex;
    float: left;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 1;
    margin-right: 8rpx;
    padding: 0 8rpx;
}
.ty .ffy .left .dl {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 16rpx;
}
.ty .ffy .a4p {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex-shrink: 0;
    font-size: 28rpx;
    padding: 16rpx 30rpx;
}
.ty .ly {
    background-color: #9c9c9c;
    border-radius: 50%;
    height: 5px;
    left: 24rpx;
    top: 9rpx;
    width: 5px;
}
.ty .h9,
.ty .ly {
    position: absolute;
}
.ty .h9 {
    background-color: rgba(0, 0, 0, 0.16);
    height: 100%;
    left: 28rpx;
    top: 19rpx;
    width: 1px;
}
.ty:last-of-type .h9 {
    display: none;
}
</style>
