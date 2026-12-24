<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="list-item" v-if="false">
            <e useNew class="dx8" :log="logs.listItemImpr" v-for="(item, goodsListIndex) in customList" :key="goodsListIndex">
                <v @tap.native.stop.prevent="handleItemClick($event, { id: item.id })" :class="'abe ' + (newMomentsId === item.id ? 'highlight-item' : '')" :data-id="item.id">
                    <v class="b9j">
                        <v class="left">
                            <v :class="'dx ' + (item.choose ? 'h7' : '')">
                                <block v-if="item.choose">{{ item.choose }}</block>
                            </v>
                        </v>
                        <v @tap.native.stop.prevent="handleToDetail($event, { id: item.id, type: 'info' })" class="right b9j ahj" :data-id="item.id" data-type="info">
                            <v class="d0" v-if="item.content">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</v>
                            <v class="ee0" v-else>暂无描述</v>
                            <v class="im"></v>
                        </v>
                    </v>
                    <v class="chb">
                        <v class="qb" v-if="showPrice">
                            <block v-if="item.goodsInfo.maxPriceYuan">
                                <text class="au_">￥</text>
                                <text class="ep" v-if="item.goodsInfo.minPriceYuan === item.goodsInfo.maxPriceYuan">{{ item.goodsInfo.maxPriceYuan }}</text>
                                <text class="ep" v-else>{{ item.goodsInfo.minPriceYuan }}-{{ item.goodsInfo.maxPriceYuan }}</text>
                            </block>
                        </v>
                        <v class="amw">
                            <v
                                @tap.native.stop.prevent="handlePreviewImg($event, { goodsListIndex, index })"
                                class="uz"
                                :data-goods-list-index="goodsListIndex"
                                :data-index="index"
                                v-if="index < 5"
                                v-for="(imgs, index) in item.momentsResourceList"
                                :key="index"
                            >
                                <nc externalClass="aef" :src="imgs.type === 1 ? imgs.coverUrl : imgs.url" width="122"></nc>

                                <v class="b_z" v-if="imgs.type === 1"></v>

                                <v
                                    @tap.native.stop.prevent="handleToDetail($event, { id: item.id })"
                                    class="eez"
                                    :data-id="item.id"
                                    v-if="index === 4 && item.momentsResourceList.length > 5"
                                >
                                    +{{ item.momentsResourceList.length - 5 }}
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </e>
        </block>
        <v class="apx">
            <slot name="stick-top"></slot>
            <nb @onFilter="handleFilter" @onSearch="handleSearch" :logs="logs"></nb>
        </v>
        <v class="bk6">
            <!-- parse <template is="list-item" :data="{goodsList:customList}" v-if="useCustomList"></template> -->
            <block name="list-item" v-if="useCustomList">
                <e useNew class="dx8" :log="logs.listItemImpr" v-for="(item, goodsListIndex) in customList" :key="goodsListIndex">
                    <v @tap.native.stop.prevent="handleItemClick($event, { id: item.id })" :class="'abe ' + (newMomentsId === item.id ? 'highlight-item' : '')" :data-id="item.id">
                        <v class="b9j">
                            <v class="left">
                                <v :class="'dx ' + (item.choose ? 'h7' : '')">
                                    <block v-if="item.choose">{{ item.choose }}</block>
                                </v>
                            </v>
                            <v @tap.native.stop.prevent="handleToDetail($event, { id: item.id, type: 'info' })" class="right b9j ahj" :data-id="item.id" data-type="info">
                                <v class="d0" v-if="item.content">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</v>
                                <v class="ee0" v-else>暂无描述</v>
                                <v class="im"></v>
                            </v>
                        </v>
                        <v class="chb">
                            <v class="qb" v-if="showPrice">
                                <block v-if="item.goodsInfo.maxPriceYuan">
                                    <text class="au_">￥</text>
                                    <text class="ep" v-if="item.goodsInfo.minPriceYuan === item.goodsInfo.maxPriceYuan">{{ item.goodsInfo.maxPriceYuan }}</text>
                                    <text class="ep" v-else>{{ item.goodsInfo.minPriceYuan }}-{{ item.goodsInfo.maxPriceYuan }}</text>
                                </block>
                            </v>
                            <v class="amw">
                                <v
                                    @tap.native.stop.prevent="handlePreviewImg($event, { goodsListIndex, index })"
                                    class="uz"
                                    :data-goods-list-index="goodsListIndex"
                                    :data-index="index"
                                    v-if="index < 5"
                                    v-for="(imgs, index) in item.momentsResourceList"
                                    :key="index"
                                >
                                    <nc externalClass="aef" :src="imgs.type === 1 ? imgs.coverUrl : imgs.url" width="122"></nc>

                                    <v class="b_z" v-if="imgs.type === 1"></v>

                                    <v
                                        @tap.native.stop.prevent="handleToDetail($event, { id: item.id })"
                                        class="eez"
                                        :data-id="item.id"
                                        v-if="index === 4 && item.momentsResourceList.length > 5"
                                    >
                                        +{{ item.momentsResourceList.length - 5 }}
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </e>
            </block>
            <bw :hintText="'未找到“' + keyWords + '”相关素材'" type="search" v-else-if="keyWords && !loading && !hasMore && !goodsList.length"></bw>
            <bw v-else-if="!loading && !hasMore && !goodsList.length">
                <slot name="empty-list-desc" v-if="customEmpty"></slot>
                <block v-else>
                    <v class="bm2">您的素材库为空</v>
                    <v class="bm2">可前往“快团团App”发布动态，自动生成素材</v>
                </block>
            </bw>
            <s @loadMore="loadMoreData" @onSearch="handleSearch" :hasMore="hasMore" :loading="loading" noMoreBgColor="#ffffff" noMoreText="" v-else>
                <!-- parse <template is="list-item" :data="{goodsList:goodsList,showPrice:showPrice,logs:logs,newMomentsId:newMomentsId}"></template> -->
                <block name="list-item" v-if="false">
                    <e useNew class="dx8" :log="logs.listItemImpr" v-for="(item, goodsListIndex) in customList" :key="goodsListIndex">
                        <v
                            @tap.native.stop.prevent="handleItemClick($event, { id: item.id })"
                            :class="'abe ' + (newMomentsId === item.id ? 'highlight-item' : '')"
                            :data-id="item.id"
                        >
                            <v class="b9j">
                                <v class="left">
                                    <v :class="'dx ' + (item.choose ? 'h7' : '')">
                                        <block v-if="item.choose">{{ item.choose }}</block>
                                    </v>
                                </v>
                                <v @tap.native.stop.prevent="handleToDetail($event, { id: item.id, type: 'info' })" class="right b9j ahj" :data-id="item.id" data-type="info">
                                    <v class="d0" v-if="item.content">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</v>
                                    <v class="ee0" v-else>暂无描述</v>
                                    <v class="im"></v>
                                </v>
                            </v>
                            <v class="chb">
                                <v class="qb" v-if="showPrice">
                                    <block v-if="item.goodsInfo.maxPriceYuan">
                                        <text class="au_">￥</text>
                                        <text class="ep" v-if="item.goodsInfo.minPriceYuan === item.goodsInfo.maxPriceYuan">{{ item.goodsInfo.maxPriceYuan }}</text>
                                        <text class="ep" v-else>{{ item.goodsInfo.minPriceYuan }}-{{ item.goodsInfo.maxPriceYuan }}</text>
                                    </block>
                                </v>
                                <v class="amw">
                                    <v
                                        @tap.native.stop.prevent="handlePreviewImg($event, { goodsListIndex, index })"
                                        class="uz"
                                        :data-goods-list-index="goodsListIndex"
                                        :data-index="index"
                                        v-if="index < 5"
                                        v-for="(imgs, index) in item.momentsResourceList"
                                        :key="index"
                                    >
                                        <nc externalClass="aef" :src="imgs.type === 1 ? imgs.coverUrl : imgs.url" width="122"></nc>

                                        <v class="b_z" v-if="imgs.type === 1"></v>

                                        <v
                                            @tap.native.stop.prevent="handleToDetail($event, { id: item.id })"
                                            class="eez"
                                            :data-id="item.id"
                                            v-if="index === 4 && item.momentsResourceList.length > 5"
                                        >
                                            +{{ item.momentsResourceList.length - 5 }}
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </e>
                </block>
            </s>
        </v>
        <m8
            enableWXPreview
            @close="setDataBooleanChange($event, { path: 'showMediaPreviewer' })"
            :current="previewIndex"
            data-path="showMediaPreviewer"
            :sources="momentsImgaes"
            v-if="showMediaPreviewer"
        ></m8>
    </view>
</template>

<script>
import nb from '../h/a';
import nc from '../../$/ci';
import __wtu_imp_e from '../../../e/b1/b';
import bw from '../../../e/b4/f/c';
import __wtu_imp_s from '../../../e/b4/h/b';
import m8 from '../c/a';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/a');
var s = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../c');
(0, e.p)({
    b: [e.cd, e.a, i.b],
    options: {
        multipleSlots: true
    },
    p: {
        showPrice: [2, true],
        logs: [3, {}],
        initialChooseList: [
            4,
            [],
            function (t) {
                this.s(this.getGoodsListChooseIndex(this.goodsList, t));
            }
        ],
        xcNickname: [0, ''],
        customEmpty: [2, false],
        newMomentsId: [0, ''],
        singular: [2, false]
    },
    d: {
        defaultImg: (0, e.ed)(),
        useCustomList: false,
        showMediaPreviewer: false,
        momentsImgaes: [],
        previewIndex: 0,
        customList: []
    },
    m: {
        getChooseGoods() {
            var { chooseList: t } = this;
            var { goodsMap: s } = this.staticData;
            return {
                chooseList: t,
                goodsList: t.map((t) => s[t]),
                noPriceGoodsList: t.filter((t) => !(0, e.k)(s, '[' + t + '].goodsInfo.maxPriceYuan')).map((t) => s[t])
            };
        },
        setCustomList(t) {
            var { momentsInfoList: e, goodsList: i } = t;
            var o = i || e.map((t) => this.getSearchModel().formatItem(t));
            this.s(
                s(
                    {
                        useCustomList: true,
                        customList: o
                    },
                    this.getGoodsListChooseIndex(o, this.chooseList, 'customList')
                )
            );
        },
        hideCustomList() {
            this.s({
                useCustomList: false
            });
        },
        handleToggleSelectAll(t) {
            var { goodsList: s } = this;
            if (t) {
                this.s(
                    this.getGoodsListChooseIndex(
                        s,
                        s.map((t) => t.id)
                    )
                );
            } else {
                this.s(this.getGoodsListChooseIndex(s, []));
            }
            this.triggerListChangeEvent();
        },
        handleItemClick(t) {
            var { id: s, type: i } = (0, e.g)(t);
            var { chooseList: o } = this;
            this.t('onItemClick', {
                isSelect: o.indexOf(s) > -1,
                id: s,
                type: i
            });
        },
        handleItemSelect(t, e) {
            var { chooseList: i, customList: o, goodsList: a, singular: h } = this;
            if (!(i.length > 0 && h) && -1 === i.indexOf(t)) {
                var d = 'unShift' === e ? [t].concat(i) : i.concat(t);
                this.s(s(s({}, this.getGoodsListChooseIndex(a, d)), this.getGoodsListChooseIndex(o, d, 'customList')));
                this.triggerListChangeEvent();
            }
        },
        handleItemNotSelect(t) {
            var { customList: e, chooseList: i, goodsList: o } = this;
            if (i.indexOf(t) > -1) {
                var a = i.filter((s) => s !== t);
                this.s(s(s({}, this.getGoodsListChooseIndex(o, a)), this.getGoodsListChooseIndex(e, a, 'customList')));
                this.triggerListChangeEvent();
            }
        },
        handleToggleChoose(t) {
            var { isSelect: s, id: i } = (0, e.g)(t);
            s ? this.handleItemNotSelect(i) : this.handleItemSelect(i);
        },
        handleToDetail(t) {
            var { id: s } = (0, e.g)(t);
            this.$addNextShowCallback(() => {
                this.queryMomentsDetail(s);
            });
            (0, e.O)({
                url: e.L.xcMaterialDetail,
                params: {
                    moments_id: s
                }
            });
        },
        queryMomentsDetail: (0, e._)(function (o) {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest(
                        s(
                            s({}, i.q),
                            {},
                            {
                                data: {
                                    moments_id: o
                                }
                            }
                        )
                    )
                    .catch(e.e),
                function (e) {
                    var { result: i = {} } = e || {};
                    if (i && i.momentsInfoVo) {
                        var o;
                        var { momentsInfoVo: h = {} } = i;
                        var d = that.getSearchModel().formatItem(h);
                        var { goodsList: r } = that;
                        r.forEach((t, s) => {
                            if (t.id === d.id) {
                                o = s;
                            }
                        });
                        if (o >= 0) {
                            that.s(t({}, 'goodsList[' + o + ']', s(s({}, r[o]), d)));
                        }
                    }
                }
            );
        }),
        handlePreviewImg(t) {
            var { index: s, goodsListIndex: i } = (0, e.g)(t);
            var { useCustomList: o, customList: a, goodsList: h } = this;
            var d = (o ? a : h)[i].momentsResourceList;
            this.s({
                showMediaPreviewer: true,
                previewIndex: s,
                momentsImgaes: d.map((t) => {
                    var { url: s, type: e, coverUrl: i } = t;
                    return 1 === e
                        ? {
                              url: s,
                              type: 'video',
                              poster: i
                          }
                        : {
                              url: s,
                              type: 'image'
                          };
                })
            });
        },
        handleScrollTop() {
            (0, e.gi)(this, '.highlight-item', {
                skipNavBar: true
            });
        }
    }
});
</script>
<style>
.b9j {
    align-items: center;
    display: flex;
}
.apx {
    background-color: #fff;
}
.bm2 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-bottom: 8rpx;
}
.bk6 {
    background: #fff;
    color: #58595b;
    display: flex;
    flex: 1;
    flex-direction: column;
    position: relative;
}
.dx8:last-child .abe {
    border-bottom: none;
}
.abe {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    line-height: 1;
    padding: 26rpx 0;
}
.abe.highlight-item {
    background: #e6fff2;
}
.abe .left {
    height: 100%;
    width: 88rpx;
}
.abe .left,
.abe .left .dx {
    align-items: center;
    display: flex;
    justify-content: center;
}
.abe .left .dx {
    background-color: #fff;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 50%;
    color: #fff;
    font-size: 28rpx;
    height: 36rpx;
    width: 36rpx;
}
.abe .left .dx.h7 {
    background-color: var(--theme-color-green, #07c160);
    border: none;
}
.abe .chb {
    margin-left: 88rpx;
}
.abe .chb .qb {
    color: #ff6722;
    font-weight: 700;
    line-height: 1;
    margin-top: 8rpx;
}
.abe .chb .au_ {
    font-size: 24rpx;
}
.abe .chb .ep {
    font-size: 32rpx;
}
.abe .chb .amw {
    display: flex;
    flex-wrap: nowrap;
    margin-top: 16rpx;
}
.abe .chb .amw .uz {
    position: relative;
}
.abe .chb .amw .uz .eez {
    align-items: center;
    background: rgba(0, 0, 0, 0.32);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 122rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    top: 0;
    width: 122rpx;
    z-index: 9;
}
.abe .chb .amw .uz .b_z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/314b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 56rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 56rpx;
}
.abe .chb .aef {
    margin-right: 4rpx;
}
.abe .right {
    flex: 1;
}
.abe .right.ahj {
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 42rpx;
    padding-right: 30rpx;
}
.abe .right .im {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.abe .right .d0 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    overflow: hidden;
    text-align: justify;
    text-overflow: ellipsis;
    white-space: normal;
    width: 578rpx;
    word-break: break-all;
}
.abe .right .ee0 {
    color: #9c9c9c;
}
@import '@/packageCreateSub/b/k/a.css';
</style>
