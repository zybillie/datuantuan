<template>
    <view>
        <v class="gk" v-if="starResourceList.length">
            <v class="b90"></v>
            <v :class="isShow ? 'hfl' : 'ekw'">
                <g @tap.native="vS" externalClass="dmw" :src="collectionInfo.bannerUrl" v-if="isShow"></g>
                <v class="g0f">
                    <v
                        @tap.native="handleToDetail($event, { index, log: item.log })"
                        class="e2r"
                        :data-index="index"
                        :data-log="item.log"
                        v-for="(item, index) in starResourceList"
                        :key="index"
                    >
                        <v class="e2s">
                            <g src="https://promotion.pddpic.com/promo/ktt/wx/9187.png.slim.png"></g>
                            <v class="j2">{{ item.resourceName }}</v>
                            <g src="https://promotion.pddpic.com/promo/ktt/wx/9648.png.slim.png"></g>
                        </v>

                        <v class="e2u">{{ item.resourceDesc }}</v>

                        <v class="e2v">
                            <j externalClass="e2v">
                                <g externalClass="e2v" mode="aspectFill" :resizeWidth="192" :src="item.goodsInfo.goodsPicInfo.picUrl || DEFAULT_GOODS_IMGS"></g>
                            </j>
                            <g externalClass="ea" :src="imgUtil.getCDNImgURL('wx/2845')" v-if="item.goodsInfo.goodsPicInfo.type === 1 && item.goodsInfo.goodsPicInfo.picUrl"></g>
                            <v class="e2w" v-if="item.goodsInfo.explosiveGoodsValue">转化率{{ item.goodsInfo.explosiveGoodsValue }}%</v>
                            <v class="e2w" v-else-if="item.goodsInfo.hotSaleValue">热卖{{ item.goodsInfo.hotSaleValue }}件</v>
                            <v class="e2w" v-else>赚¥{{ item.goodsInfo.goodsMaxCommissionPriceYuan || 0 }}</v>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var o = require('../../../../c');
(0, o.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    p: {
        starResourceList: [4, []]
    },
    d: {
        DEFAULT_GOODS_IMGS: o.ar,
        collectionInfo: {
            collectionSn: '',
            bgUrl: '',
            bgColor: '',
            bannerUrl: ''
        },
        isShow: false
    },
    lifetimes: {
        attached() {
            this.vR();
        }
    },
    m: {
        handleToDetail(t) {
            var { index: l } = (0, o.g)(t);
            var { resourceType: e } = this.starResourceList[l];
            (0, o.O)({
                url: o.L.starActivityZone,
                params: {
                    reward_type: e
                }
            });
        },
        vR() {
            this.$baseRequest({
                url: '/api/ktt_gameplay/star_leader/help_sell/query/star/month/task/activity/tab',
                $c: true,
                data: {
                    type: 1
                }
            }).then((o) => {
                var {
                    result: { collectionSn: t, bgColor: l, bgUrl: e, bannerUrl: r, isShow: a }
                } = o;
                if (a) {
                    this.s({
                        collectionInfo: {
                            collectionSn: t,
                            bgColor: l,
                            bgUrl: e,
                            bannerUrl: r
                        },
                        isShow: a
                    });
                }
            });
        },
        vS() {
            var t;
            var l;
            var e;
            (0, o.O)({
                url: o.L.recommendStarActivity,
                params: {
                    collection_sn: null === (t = this.collectionInfo) || void 0 === t ? void 0 : t.collectionSn,
                    bg: null === (l = this.collectionInfo) || void 0 === l ? void 0 : l.bgUrl,
                    color: null === (e = this.collectionInfo) || void 0 === e ? void 0 : e.bgColor
                }
            });
        }
    }
});
</script>
<style>
.gk {
    margin-top: 16rpx;
    position: relative;
}
.gk .b90 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/832a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 356rpx;
    width: 750rpx;
}
.gk .dmw {
    height: 148rpx;
    margin-bottom: 16rpx;
    width: 702rpx;
    z-index: 11;
}
.gk .ekw {
    margin-top: -224rpx;
    padding-left: 24rpx;
    z-index: 11;
}
.gk .ekw,
.gk .ekw .g0f,
.gk .ekw .g0f .e2r {
    align-items: center;
    display: flex;
}
.gk .ekw .g0f .e2r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5208.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-direction: column;
    height: 302rpx;
    padding-top: 22rpx;
    width: 224rpx;
}
.gk .ekw .g0f .e2r:not(:first-child) {
    margin-left: 16rpx;
}
.gk .ekw .g0f .e2r .e2s {
    align-items: center;
    display: flex;
}
.gk .ekw .g0f .e2r .e2s image {
    height: 30rpx;
    width: 14rpx;
}
.gk .ekw .g0f .e2r .e2s .j2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin: 0 10rpx;
}
.gk .ekw .g0f .e2r .e2u {
    color: #58595b;
    font-size: 22rpx;
    line-height: 1;
    margin: 12rpx 0;
}
.gk .ekw .g0f .e2r .e2v {
    border-radius: 8rpx;
    height: 192rpx;
    position: relative;
    width: 192rpx;
}
.gk .ekw .g0f .e2r .e2v .e2w {
    align-items: center;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 16rpx;
    bottom: 12rpx;
    color: #fff;
    display: flex;
    font-size: 22rpx;
    height: 30rpx;
    justify-content: center;
    left: 50%;
    line-height: 30rpx;
    padding: 0 12rpx;
    position: absolute;
    transform: translateX(-50%);
    white-space: nowrap;
}
.gk .ekw .g0f .e2r .e2v .ea {
    height: 48rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 48rpx;
}
.gk .hfl {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: -224rpx;
    padding-left: 24rpx;
    z-index: 11;
}
.gk .hfl .g0f,
.gk .hfl .g0f .e2r {
    align-items: center;
    display: flex;
}
.gk .hfl .g0f .e2r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5208.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-direction: column;
    height: 302rpx;
    padding-top: 22rpx;
    width: 224rpx;
}
.gk .hfl .g0f .e2r:not(:first-child) {
    margin-left: 16rpx;
}
.gk .hfl .g0f .e2r .e2s {
    align-items: center;
    display: flex;
}
.gk .hfl .g0f .e2r .e2s image {
    height: 30rpx;
    width: 14rpx;
}
.gk .hfl .g0f .e2r .e2s .j2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin: 0 10rpx;
}
.gk .hfl .g0f .e2r .e2u {
    color: #58595b;
    font-size: 22rpx;
    line-height: 1;
    margin: 12rpx 0;
}
.gk .hfl .g0f .e2r .e2v {
    border-radius: 8rpx;
    height: 192rpx;
    position: relative;
    width: 192rpx;
}
.gk .hfl .g0f .e2r .e2v .e2w {
    align-items: center;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 16rpx;
    bottom: 12rpx;
    color: #fff;
    display: flex;
    font-size: 22rpx;
    height: 30rpx;
    justify-content: center;
    left: 50%;
    line-height: 30rpx;
    padding: 0 12rpx;
    position: absolute;
    transform: translateX(-50%);
    white-space: nowrap;
}
.gk .hfl .g0f .e2r .e2v .ea {
    height: 48rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 48rpx;
}
</style>
