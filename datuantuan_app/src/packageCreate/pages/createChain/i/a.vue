<template>
    <view>
        <v :class="'m1 ' + (isFansCardListInValid ? 'hob' : '')">{{ msg }}</v>
        <v class="hoc">
            <ee
                noPreview
                useDefaultUpload
                :addBgImg="addBgImg"
                :antiOptions="antiOptions"
                @onGalleryUrlChange="handleGalleryUrlChange"
                :galleryUrl="list"
                :grap="24"
                :isRect="false"
                :itemHeight="160"
                :itemWidth="160"
                :length="$gray.residentialDistrict.maxWechatCardNumber || 5"
            ></ee>
        </v>
    </view>
</template>

<script>
import ee from '../../../../e/bx/a';
import __wtu_imp_a from '../../../../e/bv/e';
var r = require('../../../../@babel/runtime/w');
var a = require('../../../../c');
(0, a.p)({
    p: {
        itemContent: [
            4,
            [],
            function (a) {
                this.s({
                    list: a.map((a) =>
                        r(
                            r({}, a),
                            {},
                            {
                                url: a.fansCard.cardUrl
                            }
                        )
                    )
                });
            }
        ],
        isFansCardListInValid: [2, false],
        msg: [0, '添加群或个人微信二维码，方便团员取得联系']
    },
    d: {
        addBgImg: (0, a.u)('wx/412a'),
        antiOptions: {
            routeType: a.R.BATCH_CONTENT_CHECK,
            type: a.c.QR_CODE_CHECK,
            errorToast: '微信二维码不合规，商品图请在活动内容中添加'
        },
        $gray: {
            residentialDistrict: {
                maxWechatCardNumber: 5
            }
        }
    },
    lifetimes: {
        attached() {}
    },
    m: {
        handleGalleryUrlChange(r) {
            var { galleryUrl: e } = (0, a.g)(r);
            this.t('onGalleryUrlChange', {
                list: e
            });
        }
    }
});
</script>
<style>
.m1 {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-bottom: 24rpx;
    margin-top: 40rpx;
}
.m1.hob {
    color: #e02e24;
}
.hoc {
    padding-bottom: 16rpx;
}
</style>
