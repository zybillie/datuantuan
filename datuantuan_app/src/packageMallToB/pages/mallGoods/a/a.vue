<template>
    <view>
        <v :class="'a0v ' + (isLast ? 'huk' : '') + ' ' + (info.goodsActivityType === GOODS_ACTIVITY_TYPE.SPIKE ? 'e92' : '')">
            <v class="gk">
                <view v-if="info.goodsActivityType === GOODS_ACTIVITY_TYPE.SPIKE">
                    <cx @end="handleSpikeStart" :endTime="info.spikeStartTime" v-if="notStart"></cx>
                    <cx @end="handleSpikeEnd" :endTime="info.spikeEndTime" v-else-if="!isSpikeEnd"></cx>
                </view>
                <v class="a0w">
                    <nc :src="info.imgUrl || defaultGoodsImg" width="168"></nc>
                    <text class="bvm" v-if="isSolding && info.topRank">已置顶</text>
                </v>
                <v class="dd">
                    <v class="fzd" v-if="mallHelpSellGoodsType === MALL_HELP_SELL_GOODS_TYPE.SUPPLY || mallHelpSellGoodsType === MALL_HELP_SELL_GOODS_TYPE.HELP_SELL">
                        <v class="c2f">
                            <v :class="'left ' + (mallHelpSellGoodsType === MALL_HELP_SELL_GOODS_TYPE.SUPPLY ? 'hum' : '')">
                                {{ mallHelpSellGoodsType === MALL_HELP_SELL_GOODS_TYPE.SUPPLY ? '可' : '' }}帮卖
                            </v>
                            <v :class="'right ' + (info.fmtCommisionAmount.length > 11 ? 'j5' : '')">佣金¥{{ info.fmtCommisionAmount || 0 }}</v>
                        </v>
                    </v>
                    <v :class="'adg ' + (mallHelpSellGoodsType === MALL_HELP_SELL_GOODS_TYPE.SUPPLY || mallHelpSellGoodsType === MALL_HELP_SELL_GOODS_TYPE.HELP_SELL ? 'hul' : '')">
                        <v class="huo" v-if="info.goodsActivityType === GOODS_ACTIVITY_TYPE.SPIKE || info.promoInfo">
                            <block v-if="info.goodsActivityType === GOODS_ACTIVITY_TYPE.SPIKE">
                                <v class="by3 huq" v-if="notStart">即将秒杀</v>
                                <v class="by3 hur" v-else-if="isSpikeEnd">秒杀结束</v>
                                <v class="by3 hus" v-else>正在秒杀</v>
                            </block>
                            <v :class="'by3 hup ' + (info.goodsActivityType === GOODS_ACTIVITY_TYPE.SPIKE ? '' : 'd_')" v-if="info.promoInfo">
                                {{ info.promoInfo.promotionEventName }}
                            </v>
                        </v>
                        <v class="j2">{{ info.goodsName || '' }}</v>
                        <v class="dl" v-if="info.goodsDesc">{{ info.goodsDesc || '' }}</v>
                        <v class="dsl" v-if="info.skuInfoList">
                            <v class="d9d" v-for="(item, index) in info.skuInfoList" :key="index">
                                <text class="ag5" v-if="item.parentName && item.parentName !== '默认规格'">{{ item.parentName }}:</text>

                                <text class="ag5">{{ item.specs }}</text>
                            </v>
                        </v>
                        <v class="abb">
                            <text class="hut">ID:{{ info.goodsId }}</text>
                            <v @tap.native.stop.prevent="copyGoodsId($event, { goodsId: info.goodsId })" class="ga" :data-goods-id="info.goodsId">复制</v>
                        </v>
                        <v class="agp">库存 {{ info.quantityType === 1 ? '不限' : info.quantity || 0 }}</v>
                        <v class="ct1">
                            <v class="tm">
                                <text class="au_">￥</text>
                                <text class="ep">{{ info.fmtPrice }}</text>
                            </v>
                            <v class="_z" v-if="info.fmtMarketPrice">{{ info.fmtMarketPrice }}</v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="e1j">
                <v class="d53" v-if="info.isGoodsBlocked && !isSolding">商品屏蔽中</v>
                <v class="hun">
                    <v @tap.native.stop.prevent="handleOn" class="bm1" v-if="!isSolding">
                        <v class="d4">上架</v>
                    </v>
                    <v @tap.native.stop.prevent="handleActionClick" class="dlp" v-if="isSolding"></v>
                    <v @tap.native.stop.prevent="handleInviteShareClick" class="bm1" v-if="isSolding && mallHelpSellGoodsType === MALL_HELP_SELL_GOODS_TYPE.SUPPLY">
                        <v class="d4">邀请帮卖</v>
                    </v>
                    <v @tap.native.stop.prevent="handleEdit" class="bm1">
                        <v class="d4">编辑</v>
                    </v>
                    <v @tap.native.stop.prevent="handleDelete" class="bm1" v-if="!isSolding">
                        <v class="d4">删除</v>
                    </v>
                    <v @tap.native.stop.prevent="handleShareClick" class="bm1" v-if="isSolding">
                        <v class="d4">分享</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import nc from '../../../$/ci';
import cx from '../../../../e/0/a';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../@babel/runtime/y');
var i = require('../../../../c');
var o = require('../../../$/fn');
var a = require('../../../$/gi');
var n = require('../../../$/g7');
var s = ['rawData'];
var l = ['goodsImageUrlList'];
export default {
    components: {
        nc,
        cx,
        a
    },
    data() {
        return {
            defaultGoodsImg: (0, i.ed)(),
            GOODS_ACTIVITY_TYPE: a.G,
            notStart: true,
            isSpikeEnd: false,
            MALL_HELP_SELL_GOODS_TYPE: n.M,
            actionList: [],
            mallHelpSellGoodsType: ''
        };
    },
    props: {
        info: {
            type: Object,
            default: () => ({})
        },
        choosedGoodsListMap: {
            type: Object,
            default: () => ({})
        },
        isSolding: {
            type: Boolean,
            default: false
        },
        isLast: {
            type: Boolean,
            default: false
        },
        activityNo: {
            type: String,
            default: ''
        },
        tabs: {
            type: Array,
            default: () => []
        }
    },
    methods: {
        handleSpikeStart() {
            this.setData({
                notStart: false
            });
        },
        handleSpikeEnd() {
            this.setData({
                isSpikeEnd: true
            });
        },
        handleEdit() {
            var { activityNo: a, info: n, tabs: r } = this;
            var { rawData: d } = n;
            var h = e(n, s);
            i.J.cancel(129);
            i.J.listen(129, (i) => {
                var { goodsImageUrlList: o } = i;
                var a = e(i, l);
                this.$emit('onGoodsEdit', {
                    detail: {
                        goodsInfo: t(
                            t({}, a),
                            {},
                            {
                                picUrlList: o
                            }
                        ),
                        preGoodsInfo: h
                    }
                });
            });
            i.J.trigger(46, {
                goodsInfo: t(
                    t({}, h),
                    {},
                    {
                        description: h.goodsDesc,
                        imageUrls: h.picUrlList,
                        skuList: h.skuList.map((e) =>
                            t(
                                t({}, e),
                                {},
                                {
                                    quantity: e.totalQuantity
                                }
                            )
                        )
                    }
                ),
                tabs: r.slice(1)
            });
            (0, i.O)({
                url: i.L.addGoods,
                params: {
                    collection_activity_no: a,
                    goods_id: h.goodsId,
                    group_type: o.G.mall,
                    is_charge_by_weight: '1',
                    mall_help_sell_enable: '1',
                    is_from_mall: 1
                }
            });
        },
        handleDelete: (0, i.t)(function () {
            var { info: t } = this;
            if (t.isGoodsBlocked) {
                (0, i.h)({
                    title: '商品处罚中，暂不支持操作'
                });
            } else {
                this.$emit('onGoodsDelete');
            }
        }),
        handleOff: (0, i.t)(function () {
            this.$emit('onShelfOff');
        }),
        handleOn: (0, i.t)(function () {
            var { info: t } = this;
            t.isGoodsBlocked
                ? (0, i.h)({
                      title: '商品处罚中，暂不支持操作'
                  })
                : this.$emit('onShelfOn');
        }),
        handleSetTop: (0, i.t)(function () {
            this.$emit('onSetTop');
        }),
        handleUnsetTop: (0, i.t)(function () {
            this.$emit('onUnsetTop');
        }),
        handleActionClick: (0, i.t)(function () {
            var t = [];
            var { isSolding: e, info: i } = this;
            if (e && !i.topRank) {
                t.push({
                    title: '置顶',
                    eventName: 'onSetTop'
                });
            }
            if (e && i.topRank) {
                t.push({
                    title: '取消置顶',
                    eventName: 'onUnsetTop'
                });
            }
            if (e) {
                t.push({
                    title: '下架',
                    eventName: 'onShelfOff'
                });
            }
            e ||
                (t.push({
                    title: '上架',
                    eventName: 'onShelfOn'
                }),
                t.push({
                    title: '删除',
                    eventName: 'onGoodsDelete'
                }));
            this.$emit('callActionPanel', {
                detail: {
                    actionList: t
                }
            });
        }),
        handleShareClick: (0, i.t)(function () {
            var { info: t } = this;
            this.$emit('callSharePanel', {
                detail: {
                    item: t,
                    scene: 'commonShare'
                }
            });
        }),
        handleInviteShareClick: (0, i.t)(function () {
            var { info: t } = this;
            this.$emit('callSharePanel', {
                detail: {
                    item: t,
                    scene: 'inviteShare'
                }
            });
        }),
        copyGoodsId(t, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(t, _dataset);
            /* ---处理dataset end--- */
            var { goodsId: e } = (0, i.g)(t);
            (0, i.P)({
                data: String(e)
            });
        }
    },
    created: function () {},
    watch: {
        info: {
            handler: function (t) {
                if (t.goodsActivityType === a.G.SPIKE) {
                    var e = (0, i.am)();
                    this.setData({
                        notStart: e < t.spikeStartTime,
                        isSpikeEnd: e > t.spikeEndTime
                    });
                }
                if (t.helpSellGoodsVo) {
                    this.setData({
                        mallHelpSellGoodsType: t.helpSellGoodsVo.mallHelpSellGoodsType
                    });
                } else {
                    this.setData({
                        mallHelpSellGoodsType: 0
                    });
                }
            },

            immediate: true,
            deep: true
        }
    }
};
</script>
<style>
.a0v {
    background-color: #fff;
    padding: 28rpx 0 0 24rpx;
}
.a0v.huk .e1j {
    border: none;
}
.a0v .gk {
    align-items: flex-start;
    display: flex;
}
.a0v .gk .a0w {
    flex-shrink: 0;
    position: relative;
}
.a0v .gk .bvm {
    background-color: rgba(0, 0, 0, 0.5);
    border-bottom-left-radius: 8rpx;
    border-bottom-right-radius: 8rpx;
    bottom: 0;
    color: #fff;
    font-size: 24rpx;
    height: 34rpx;
    left: 0;
    line-height: 34rpx;
    position: absolute;
    right: 0;
    text-align: center;
}
.a0v .gk .dd {
    flex-grow: 1;
    height: 100%;
    margin-left: 16rpx;
    position: relative;
}
.a0v .gk .dd .adg {
    min-height: 168rpx;
    padding-right: 32rpx;
}
.a0v .gk .dd .hul {
    min-height: 128rpx;
    padding-right: 32rpx;
}
.a0v .gk .dd .fzd {
    display: flex;
    flex-grow: 0;
    flex-shrink: 1;
    height: 32rpx;
    margin-bottom: 8rpx;
}
.a0v .gk .dd .fzd .c2f {
    align-items: center;
    border: 1px solid #ff6722;
    border-radius: 4rpx;
    color: #ff6722;
    display: flex;
    flex-grow: 0;
    flex-shrink: 1;
    font-size: 22rpx;
    font-weight: 400;
    line-height: 32rpx;
}
.a0v .gk .dd .fzd .c2f .left {
    align-items: center;
    background: #ff6722;
    color: #fff;
    display: flex;
    height: 32rpx;
    justify-content: center;
    width: 56rpx;
}
.a0v .gk .dd .fzd .c2f .hum {
    width: 78rpx;
}
.a0v .gk .dd .fzd .c2f .right {
    align-items: center;
    border-bottom-right-radius: 4rpx;
    border-top-right-radius: 4rpx;
    display: flex;
    justify-content: center;
    padding: 0 4rpx;
}
.a0v .gk .dd .fzd .c2f .j5 {
    font-size: 20rpx;
}
.a0v .gk .dd .j2 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 36rpx;
    max-height: 80rpx;
}
.a0v .gk .dd .dl,
.a0v .gk .dd .j2 {
    overflow: hidden;
    text-overflow: ellipsis;
    width: 268rpx;
    word-break: break-all;
}
.a0v .gk .dd .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    height: 26rpx;
    line-height: 26rpx;
    margin-top: 8rpx;
    white-space: normal;
}
.a0v .gk .dd .dsl {
    margin-top: 12rpx;
    width: 268rpx;
}
.a0v .gk .dd .dsl .d9d {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
}
.a0v .gk .dd .dsl .d9d,
.a0v .gk .dd .dsl .d9d text {
    height: 30rpx;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.a0v .gk .dd .dsl .d9d text {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    max-width: 134rpx;
}
.a0v .gk .dd .agp {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
    margin-top: 12rpx;
}
.a0v .gk .dd .ct1 {
    align-items: flex-end;
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-top: 14rpx;
}
.a0v .gk .dd .ct1 .tm {
    color: #ff6722;
    font-size: 0;
    font-weight: 700;
    line-height: 40rpx;
    line-height: 1;
    margin-left: -2rpx;
}
.a0v .gk .dd .ct1 .au_ {
    flex-shrink: 0;
    font-size: 28rpx;
}
.a0v .gk .dd .ct1 .ep {
    font-size: 32rpx;
}
.a0v .gk .dd .ct1 ._z {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 36rpx;
    margin-left: 8rpx;
    text-decoration: line-through;
}
.a0v .e1j {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    color: var(--theme-color-green, #07c160);
    display: flex;
    height: 102rpx;
    justify-content: space-between;
    padding-right: 24rpx;
    position: relative;
}
.a0v .e1j,
.a0v .e1j .d53 {
    font-size: 26rpx;
    line-height: 1;
}
.a0v .e1j .d53 {
    color: #fa5151;
}
.a0v .e1j .hun {
    flex-grow: 1;
    flex-wrap: nowrap;
    justify-content: flex-end;
}
.a0v .e1j .bm1,
.a0v .e1j .hun {
    align-items: center;
    display: flex;
}
.a0v .e1j .bm1 .d4 {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 26rpx;
    padding: 8rpx 10rpx;
    white-space: nowrap;
}
.a0v .e1j .bm1 + .bm1 {
    margin-left: 24rpx;
}
.a0v .huo {
    display: flex;
    padding-bottom: 8rpx;
}
.a0v .huo .by3 {
    border-radius: 4rpx;
    color: #fff;
    flex-shrink: 0;
    font-size: 22rpx;
    height: 32rpx;
    line-height: 32rpx;
    padding: 0 6rpx;
}
.a0v .huo .by3 + .by3 {
    margin-left: 8rpx;
}
.a0v .huo .hup {
    border: 1px solid #ff6722;
    color: #ff6722;
    max-width: 164rpx;
}
.a0v .huo .hup.d_ {
    max-width: 272rpx;
}
.a0v .huo .hup {
    line-height: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.a0v.e92 .huq {
    background-color: #ff9500;
}
.a0v.e92 .hur {
    background-color: rgba(0, 0, 0, 0.31);
}
.a0v.e92 .hus {
    background-color: #ff6722;
}
.a0v .dlp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4e48.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 8rpx;
    height: 42rpx;
    margin-right: 24rpx;
    overflow: hidden;
    width: 58rpx;
}
.abb {
    align-items: center;
    display: flex;
}
.abb .hut {
    margin-right: 8rpx;
}
.abb .ga,
.abb .hut {
    color: #58595b;
    font-size: 24rpx;
}
.abb .ga {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    display: flex;
    height: 36rpx;
    justify-content: center;
    line-height: 1;
    width: 64rpx;
}
</style>
