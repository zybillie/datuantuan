<template>
    <view>
        <p show @close="close">
            <scroll-view scrollY class="br4" slot="body">
                <v class="b6-">
                    <v @tap.native="close" class="bq"></v>
                    <v class="ur">
                        <a mode="aspectFill" :src="captainData.avatar" vClass="g3"></a>
                        <a :src="captainData.avatarFrame" vClass="qo" v-if="captainData.avatarFrame"></a>
                    </v>
                    <v class="j">{{ captainData.nickName }}</v>
                </v>
                <v class="coz" v-if="tagList.length > 0">
                    <iy tagListClass="qx" :tagList="tagList"></iy>
                </v>
                <v class="hkr" v-if="captainData.followerCount || captainData.orderCount">
                    <v class="d_j">
                        <v class="ka">{{ captainData.followerCount }}</v>
                        <v class="ea5">团员数</v>
                    </v>
                    <v class="d_j">
                        <v class="ka">{{ captainData.userVisibleActivityCount }}</v>
                        <v class="ea5">优质团购</v>
                    </v>
                    <v class="d_j">
                        <v class="ka">{{ captainData.orderCount }}</v>
                        <v class="ea5">跟团人次</v>
                    </v>
                </v>
                <block v-if="commentsList.length > 0">
                    <v class="hks">
                        <v class="hkt">团员晒单</v>
                        <v class="hku" v-for="(item, index) in labelList" :key="index">{{ item.labelName }}</v>
                    </v>
                    <v class="chh">
                        <v class="dv" v-for="(item, index) in commentsList" :key="index">
                            <v class="d3">
                                “
                                <v class="dd">{{ item.commentsInfo.doc }}</v>
                                ”
                            </v>

                            <a
                                lazyLoad
                                :resizeWidth="63"
                                :src="tools.getElementsUrl(item.commentsInfo.elementsInfo[0])"
                                vClass="gf"
                                v-if="tools.getElementsUrl(item.commentsInfo.elementsInfo[0])"
                            ></a>
                        </v>
                    </v>
                </block>
                <v class="b2z">基础信息</v>
                <e useNew log="10332674" v-if="captainData.hasCertification">
                    <v @tap.native="C7" class="vy">
                        <a src="wx/03cc58" vClass="hkx"></a>
                        <v class="d_a">{{ captainData.certifiedType === 2 ? '个人店铺声明' : '团长资质' }}</v>
                        <v>已上传</v>
                        <v class="ev"></v>
                    </v>
                </e>
                <v
                    class="vy hkv"
                    v-if="
                        (specialShowType === SPECIAL_SHOW_TYPE.NORMAL && captainData.introduction) ||
                        (specialShowType === SPECIAL_SHOW_TYPE.HIDE_PERSONAL_DES && captainData.publicCaptainTextPreview)
                    "
                >
                    <v class="hkw">
                        <a src="wx/4e4419" vClass="hkx"></a>
                        <v class="d_a">团长介绍</v>
                    </v>
                    <v class="dzg">
                        {{
                            specialShowType === SPECIAL_SHOW_TYPE.HIDE_PERSONAL_DES
                                ? captainData.publicCaptainTextPreview || '我是团长' + captainData.userName + '，欢迎您来到我的团购'
                                : captainData.introduction
                        }}
                    </v>
                </v>
                <t></t>
            </scroll-view>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import iy from '../../../$/er';
import __wtu_imp_e from '../../../../e/b1/b';
import __wtu_imp_t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../$/a7');
var s = require('../../../c');
(0, e.p)({
    p: {
        captainData: [3, {}],
        tagList: [4, []],
        specialShowType: [1, 0]
    },
    d: {
        commentsList: [],
        labelList: [],
        SPECIAL_SHOW_TYPE: s.ab
    },
    lifetimes: {
        attached() {
            this.getCommentsList();
        }
    },
    m: {
        getCommentsList: (0, e._)(function () {
            var that = this;
            var { captainData: a } = that;
            return (0, e.f)(
                that.$baseRequest({
                    url: '/api/order_comments/user/comments_page_v2',
                    $c: true,
                    $e: true,
                    data: {
                        page_no: 1,
                        page_size: 10,
                        owner_user_no: a.userNo,
                        show_type: e.a3.ALL
                    }
                }),
                function (e) {
                    var { commentsList: a = [], labelList: i = [] } = (null == e ? void 0 : e.result) || {};
                    that.s({
                        commentsList: (a || []).map((e) => (0, t.f)(e, true)).slice(0, 3),
                        labelList: (i || []).filter((e) => e.count).slice(0, 3)
                    });
                }
            );
        }),
        C7() {
            this.$click({
                page_el_sn: 10332674
            });
            var { captainData: t } = this;
            (0, e.O)({
                url: e.L.groupLicensePreview,
                params: {
                    user_no: t.userNo,
                    certified_type: t.certifiedType
                }
            });
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.br4 {
    background: #fff;
    max-height: 80vh;
    width: 100%;
}
.b6- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aab623.png.slim.png');
    height: 190rpx;
    padding-top: 30rpx;
    position: relative;
    width: 750rpx;
}
.b6-,
.b6- .bq {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.b6- .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c43a9d.png.slim.png');
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.b6- .ur {
    background-color: #fff;
    border-radius: 8rpx;
    height: 96rpx;
    margin: 0 auto;
    padding: 4rpx;
    position: relative;
    width: 96rpx;
}
.b6- .ur .g3 {
    border-radius: 8rpx;
    height: 100%;
    width: 100%;
}
.b6- .ur .qo {
    height: 96rpx;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 96rpx;
}
.b6- .j {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 1;
    margin: 12rpx auto 0;
    max-width: 680rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.coz {
    display: flex;
    margin: 0 auto;
    width: 686rpx;
}
.coz,
.coz .qx {
    justify-content: center;
}
.hkr {
    background: rgba(0, 0, 0, 0.02);
    border-radius: 16rpx;
    height: 148rpx;
    margin: 24rpx auto 0;
    width: 686rpx;
}
.hkr,
.hkr .d_j {
    align-items: center;
    display: flex;
}
.hkr .d_j {
    flex-direction: column;
    width: 228rpx;
}
.hkr .d_j .ka {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 48rpx;
    line-height: 1;
}
.hkr .d_j .ka::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/498bba.png.slim.png');
}
.hkr .d_j .ka::after,
.hkr .d_j .ka::before {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 32rpx;
    width: 26rpx;
}
.hkr .d_j .ka::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b1aba8.png.slim.png');
}
.hkr .d_j .ea5 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 16rpx;
}
.hks {
    align-items: center;
    display: flex;
    margin-top: 48rpx;
    padding: 0 32rpx;
}
.hks .hkt {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.hks .hku {
    align-items: center;
    background: rgba(7, 193, 96, 0.08);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 1;
    margin-left: 8rpx;
    padding: 0 6rpx;
}
.chh {
    background: rgba(0, 0, 0, 0.02);
    border-radius: 16rpx;
    margin: 24rpx auto 0;
    padding: 16rpx 24rpx;
    width: 686rpx;
}
.chh .dv {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.chh .dv:not(:first-child) {
    margin-top: 16rpx;
}
.chh .dv .d3 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
}
.chh .dv .d3 .dd {
    max-width: 540rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.chh .dv .gf {
    border-radius: 8rpx;
    height: 42rpx;
    width: 42rpx;
}
.b2z {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    margin-bottom: 24rpx;
    margin-top: 48rpx;
    padding: 0 32rpx;
}
.b2z,
.vy {
    line-height: 1;
}
.vy {
    align-items: center;
    background: rgba(0, 0, 0, 0.02);
    border-radius: 16rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    margin: 8rpx auto 0;
    padding: 24rpx;
    width: 686rpx;
}
.vy.hkv {
    display: block;
}
.vy .hkw {
    align-items: center;
    display: flex;
}
.vy .hkx {
    height: 30rpx;
    width: 30rpx;
}
.vy .d_a {
    color: #151516;
    flex-grow: 1;
}
.vy .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1080f1.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    width: 20rpx;
}
.vy .dzg {
    line-height: 40rpx;
    margin-top: 12rpx;
    word-break: break-all;
}
</style>
