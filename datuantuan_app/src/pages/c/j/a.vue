<template>
    <view>
        <p @close="toggleRecPanel" :show="show" :title="isStopped ? '当前团购已结束' : '本团商品已售罄或下架'" titleClass="m7" v-if="hasRecFeeds">
            <v class="br4" slot="body">
                <scroll-view scrollY class="ux" id="scroll-view">
                    <v class="tr">
                        <v class="t">{{ '个人主页' }}</v>
                        <v class="ep">
                            <text class="qc">¥</text>
                            <text class="o6">{{ fmtPrice }}</text>
                        </v>
                        <v class="si" v-if="latestThreeImageList.length">
                            <v class="e9" v-for="(item, index) in latestThreeImageList" :key="index">
                                <j>
                                    <g externalClass="eg" mode="aspectFill" resizeWidth="212" :src="item"></g>
                                </j>
                            </v>
                        </v>
                        <v class="hb6">
                            <g lazyLoad externalClass="hb7" :src="imgUtil.getCDNImgURL(isStopped ? 'wx/a5f9' : 'wx/a756')"></g>
                        </v>
                    </v>
                    <v class="e3t">
                        <v class="alu">
                            <v class="_w"></v>
                            <v class="a8x">
                                <v class="ur">
                                    <g externalClass="h" resizeWidth="120" :src="captainData.avatar"></g>
                                </v>
                                <e useNew log="8579456">
                                    <v class="xz">团长为你推荐精选好货</v>
                                </e>
                            </v>
                            <v class="_w"></v>
                        </v>
                    </v>
                    <v class="ein">
                        <v class="b6j">
                            <block v-for="(list, pageIdx) in listData" :key="pageIdx">
                                <h0
                                    showActivityBuyBtn
                                    @onClick="goToActivity($event, { idx: index, pageIdx })"
                                    :data-idx="index"
                                    :data-page-idx="pageIdx"
                                    :externalClass="index ? '' : 'ug'"
                                    :item="item"
                                    :showAuthor="false"
                                    :showShareBtn="false"
                                    :trackingInfo="trackingInfo"
                                    v-for="(item, index) in list"
                                    :key="index"
                                ></h0>
                            </block>
                        </v>
                    </v>
                    <v class="ha">
                        <v @tap.native="sN" class="btn">
                            <e useNew log="8579458">团长更多好货</e>
                        </v>
                        <t></t>
                    </v>
                    <t deltaHeight="138"></t>
                </scroll-view>
            </v>
        </p>
    </view>
</template>

<script>
import h0 from '../../../d/j/c';
import __wtu_imp_e from '../../../e/b1/b';
import p from '../../../e/b7/c';
import g from '../../../e/bz/d';
import __wtu_imp_t from '../../../e/b4/a/a';
import j from '../../../e/b6/b';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../c');
var i = require('../../$/ld');
var e = require('..');
(0, t.p)({
    b: [
        (0, t.bI)({
            mapPageState: (t) => ({
                maxPrice: (0, e.T)(t),
                minPrice: (0, e.U)(t)
            })
        })
    ],
    p: {
        captainData: [3, {}],
        collectionActivityNo: [
            0,
            '',
            function (t) {
                if (t) {
                    this.w1();
                }
            }
        ],
        activityIsSoldOut: [2, false],
        isStopped: [2, false],
        title: [0, ''],
        latestThreeImageList: [4, []]
    },
    observers: {
        'minPrice,maxPrice': function (i, e) {
            if (void 0 !== i && void 0 !== e) {
                var a = t.N.price(i, 100);
                var s = t.N.price(e, 100);
                this.s({
                    fmtPrice: a === s ? a : a + '-' + s
                });
            }
        }
    },
    d: {
        listData: [],
        trackingInfo: {
            feedsItemEle: 8579457
        },
        hasRecFeeds: false,
        show: false,
        showStickyHeader: false
    },
    m: {
        goToActivity(i) {
            var { pageIdx: e, idx: a } = (0, t.g)(i);
            var s = this.listData[e][a];
            var { activityNo: c } = s;
            (0, t.O)({
                url: t.L.activity,
                params: {
                    collection_activity_no: c
                }
            });
        },
        w1() {
            var { collectionActivityNo: i, activityIsSoldOut: e } = this;
            this.$baseRequest({
                url: '/api/ktt_gateway/activity/feeds/rec_in_group',
                $e: true,
                $c: true,
                data: {
                    activity_no: i,
                    list_id: '',
                    page_size: 10,
                    previous_request_id: '',
                    sold_out: e,
                    city_id: '',
                    show_label_scene: 10106
                }
            })
                .then((i) => {
                    var { list: e = [] } = (null == i ? void 0 : i.result) || {};
                    var a = (e || []).map((i) => (0, t.fX)(i));
                    var s = {};
                    var c = a.slice(0, 5);
                    if (5 === c.length) {
                        s['listData[0]'] = c;
                        s.show = true;
                        s.hasRecFeeds = true;
                        var r = a
                            .slice(0, 2)
                            .map((t) => {
                                var { displayImageList: i = [] } = t || {};
                                return i[0];
                            })
                            .filter((t) => t);
                        this.t('onHasRecActivity', {
                            recActivityTipDisplayImg: r
                        });
                        this.s(s);
                    }
                })
                .catch(t.e);
        },
        toggleRecPanel() {
            this.s({
                show: !this.show
            });
        },
        sN() {
            this.toggleRecPanel();
            this.$click({
                page_el_sn: 8579458
            });
            (0, i.n)({
                url: t.L.captain,
                params: {
                    user_no: this.captainData.userNo,
                    show_all_tab: 1
                },
                requireParams: ['user_no']
            });
        }
    }
});
</script>
<style>
.ux {
    height: calc(80vh - 108rpx);
}
.br4,
.ux {
    background-color: #f5f5f5;
    position: relative;
}
.m7 {
    background-color: #f5f5f5 !important;
    border-bottom: none !important;
    font-size: 34rpx;
    text-align: center;
}
.tr {
    background: #fff;
    border-radius: 8px;
    color: #9c9c9c;
    line-height: 1;
    margin: 0 auto;
    padding: 24rpx;
    position: relative;
    width: 702rpx;
}
.tr,
.tr .t {
    overflow: hidden;
}
.tr .t {
    font-size: 32rpx;
    font-weight: 500;
    margin-bottom: 20rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.tr .ep .qc {
    font-size: 28rpx;
    font-weight: 700;
}
.tr .ep .o6 {
    font-family: ktt-number;
    font-size: 36rpx;
}
.tr .si {
    display: flex;
    margin-top: 20rpx;
}
.tr .si .e9 {
    margin-right: 8rpx;
}
.tr .si .e9:last-of-type {
    margin-right: 0;
}
.tr .si .eg {
    border-radius: 4px;
    height: 212rpx;
    opacity: 0.55;
    width: 212rpx;
}
.tr .hb6 {
    display: flex;
    position: absolute;
    right: 0;
    top: 32rpx;
}
.tr .hb6 .hb7 {
    height: 132rpx;
    width: 132rpx;
}
.ein {
    position: relative;
}
.e3t .alu {
    margin-bottom: 16rpx;
    margin-top: 32rpx;
}
.e3t .alu,
.e3t .alu .a8x {
    align-items: center;
    display: flex;
    justify-content: center;
}
.e3t .alu .a8x {
    padding: 0 16rpx;
}
.e3t .alu ._w {
    background-color: rgba(0, 0, 0, 0.08);
    height: 1px;
    width: 34rpx;
}
.ur {
    border-radius: 8rpx;
    height: 48rpx;
    margin-right: 8rpx;
    overflow: hidden;
    position: relative;
    width: 48rpx;
}
.ur::after {
    background: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.ur .h {
    height: 100%;
    width: 100%;
}
.xz {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.b6j .ug {
    border: 1px solid rgba(0, 0, 0, 0.03);
    position: relative;
}
.ha {
    background-color: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 2;
}
.ha .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
</style>
