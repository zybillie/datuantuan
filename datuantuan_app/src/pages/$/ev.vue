<template>
    <view>
        <v :class="'e9 ' + (!!groupHeadBackgroundNewVersion ? 's3' : '')">
            <g :externalClass="(isBrand ? 'a2j' : 'a2k') + ' ' + (isOfficialAccount ? 'a2o' : '')" mode="aspectFill" :src="thumbBgUrl" v-if="thumbBgUrl"></g>
            <d_ :followGroupOrderChainList="followGroupOrderChainList"></d_>
            <g
                @tap.native="tp($event, { path: 'topBg', value: activityTopBgUrl })"
                data-path="topBg"
                :data-value="activityTopBgUrl"
                :externalClass="(isBrand ? 'a2j' : 'a2k') + ' ' + (isOfficialAccount ? 'a2o' : '')"
                mode="aspectFill"
                :src="activityTopBgUrl"
                v-if="isBrand || isOfficialAccount || groupHeadBackgroundList.length == 1"
            ></g>
            <block v-else>
                <swiper autoplay circular enableFlex @change="bindchange" class="a2l" :interval="5000">
                    <swiper-item v-for="(item, index) in groupHeadBackgroundList" :key="index">
                        <e useNew log="9388368">
                            <g
                                @tap.native="tp($event, { item, path: 'oldHeadBG' })"
                                :data-item="item"
                                data-path="oldHeadBG"
                                externalClass="a2k"
                                mode="aspectFill"
                                resizeMaxWidth="1029"
                                :src="item.imageUrl"
                            ></g>
                        </e>
                    </swiper-item>
                </swiper>
                <v class="a2q" v-if="!groupHeadBackgroundNewVersion">
                    <v :class="'a2r ' + (current == index ? 'a2s' : '')" v-for="(item, index) in groupHeadBackgroundList" :key="index"></v>
                </v>
                <v class="a2m" v-if="groupHeadBackgroundNewVersion && groupHeadBackgroundList.length > 1">
                    <text>{{ current + 1 + '/' + groupHeadBackgroundList.length }}</text>
                </v>
            </block>
        </v>
        <d3
            :activityPrice="activityPrice"
            @close="mz"
            @goToGoods="selectGoods"
            @submit="submit"
            :currentImg="currentImg"
            :goodsImgList="goodsImgList"
            :goodsList="goodsList"
            :selectedSkuId="current"
            :title="'个人主页'"
            v-if="showPreview"
        ></d3>
    </view>
</template>

<script>
import __wtu_imp_g from '../../e/bz/d';
import e from '../../e/b1/b';
import d3 from './mz';
import d_ from './m0';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        activityTopBgUrl: [0, ''],
        groupHeadBackgroundList: [4, []],
        groupHeadBackgroundListV2: [4, []],
        thumbBgUrl: [0, ''],
        isOfficialAccount: [2, false],
        isBrand: [2, false],
        groupHeadBackgroundNewVersion: [2, false],
        collectionActivityNo: [0, ''],
        goodsList: [4, []],
        title: [0, ''],
        activityPrice: [0, ''],
        isC: [2, false],
        isACG: [2, false],
        followGroupOrderChainList: [4, []]
    },
    d: {
        current: 0,
        showPreview: false,
        showsingleBgPreview: false,
        bgUrl: '',
        currentImg: ''
    },
    m: {
        bindchange(i) {
            var { current: s } = (0, t.g)(i);
            this.s({
                current: s
            });
        },
        tp(i) {
            var { item: s, path: a } = (0, t.g)(i);
            var { groupHeadBackgroundList: r, current: e, groupHeadBackgroundNewVersion: o } = this;
            if ('dirtyPick' !== a) {
                if ('topBg' !== a) {
                    if ('oldHeadBG' === a) {
                        this.s({
                            goodsImgList: this.groupHeadBackgroundList,
                            currentImg: this.groupHeadBackgroundList[e].imageUrl
                        });
                    }
                    if ('newHeadBG' === a) {
                        this.s({
                            goodsImgList: this.groupHeadBackgroundListV2.filter((t) => 3 !== t.type),
                            currentImg: this.groupHeadBackgroundListV2[e].imageUrl
                        });
                    }
                    if (s.linkToGoods && this.isC && !this.isACG)
                        this.s({
                            showPreview: true
                        });
                    else if (o) {
                        this.$click({
                            page_el_sn: 9388368
                        });
                        var g = r.map((t) => t.imageUrl);
                        t.w.previewImage({
                            current: g[e],
                            urls: g
                        });
                    }
                } else {
                    this.s({
                        goodsImgList: [
                            {
                                imageUrl: this.activityTopBgUrl
                            }
                        ],
                        showPreview: this.isC && !this.isACG && r[0].linkToGoods,
                        currentImg: this.activityTopBgUrl
                    });
                }
            } else {
                this.s({
                    goodsImgList: [
                        {
                            imageUrl: this.thumbBgUrl
                        }
                    ],
                    showPreview: this.isC && !this.isACG,
                    currentImg: this.thumbBgUrl
                });
            }
        },
        selectGoods() {
            if (this.tq()) {
                this.t('selectGoods');
            }
        },
        tq() {
            var { goodsList: t } = this;
            return (
                !(!t || !t.length) ||
                (this.$showToast({
                    title: '商品加载中，请稍后'
                }),
                false)
            );
        },
        mz() {
            this.s({
                showPreview: false
            });
        },
        tr() {
            this.s({
                showPreview: true
            });
        },
        submit() {
            this.t('submit');
        },
        ts() {
            (0, t.O)({
                url: t.L.postList,
                params: {
                    collection_activity_no: this.collectionActivityNo,
                    tab_key: 'material'
                }
            });
        },
        tt(i) {
            var { log: s } = (0, t.g)(i);
            var a = {
                collection_activity_no: this.collectionActivityNo
            };
            this.$impr({
                page_el_sn: s,
                extParams: a
            });
        }
    }
});
</script>
<style>
.a2j {
    background-repeat: repeat-y;
    background-size: contain;
    height: 690rpx;
    position: absolute;
    width: 750rpx;
}
.e9 {
    height: 100%;
    position: relative;
    width: 100vw;
}
.e9.s3 .a2j,
.e9.s3 .a2k,
.e9.s3 .a2k::after,
.e9.s3 .a2l,
.e9.s3 .a2l .a2k {
    height: 600rpx;
}
.e9 .a2m {
    align-items: center;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 16rpx;
    bottom: 70rpx;
    display: flex;
    height: 26rpx;
    justify-content: center;
    position: absolute;
    right: 24rpx;
    width: 46rpx;
}
.e9 .a2m text {
    color: #fff;
    font-size: 18rpx;
}
.a2k,
.a2k::after {
    height: 400rpx;
    position: absolute;
    width: 100vw;
}
.a2k::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    left: 0;
    top: 0;
}
.a2k.a2o {
    height: 690rpx;
}
.a2k.a2o::after {
    background: none;
}
.a2l {
    display: flex;
    position: absolute;
}
.a2l,
.a2l .a2k {
    height: 400rpx;
    width: 750rpx;
}
.a2l .a2k {
    flex-grow: 1;
    flex-shrink: 0;
    position: relative;
}
.a2l .a2k::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 400rpx;
    top: 0;
    width: 100vw;
}
.a2l .a2k::after,
.a2q {
    left: 0;
    position: absolute;
}
.a2q {
    background: transparent;
    display: flex;
    height: 2px;
    padding: 0 28rpx;
    top: 344rpx;
    width: 750rpx;
}
.a2q .a2r,
.a2q .a2s {
    backdrop-filter: blur(2px);
    background: hsla(0, 0%, 100%, 0.5);
    border-radius: 1px;
    flex-grow: 1;
    flex-shrink: 1;
    height: 2px;
    margin: 0 4rpx;
}
.a2q .a2r.a2s {
    background: hsla(0, 0%, 100%, 0.9);
}
</style>
