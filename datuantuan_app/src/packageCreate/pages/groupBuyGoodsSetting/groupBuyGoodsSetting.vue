<template>
    <view>
        <r style="display: contents">
            <el usePlace title="拼团商品设置"></el>
            <v class="d5t">
                <v class="b2s">设置拼团商品实现裂变，带来更多销量</v>
                <v class="dzm"></v>
                <v @tap.native="handleGotoGuide" class="d73">查看案例</v>
            </v>
            <v class="b9e">
                <v class="bt-">拼团商品设置</v>
                <v class="bua">团员以拼团价购买商品，在24小时内拉够人一同拼团即拼团成功，未拉够人则拼团失败。</v>
            </v>
            <v class="b9e">
                <v class="bt-">100%免拼</v>
                <v class="de3">
                    <v>
                        <v class="bua">开启后，拼团团员将自动拼成，无需退款</v>
                        <v class="bua">关闭后，拼团失败将自动退款</v>
                    </v>
                    <switch @change="handleSwitchChange" :checked="defaultSuccess" color="#07C160" style="scale: 0.88"></switch>
                </v>
            </v>
            <v class="a61" :data-idx="idx" v-for="(item, idx) in selectedGoodsList" :key="idx">
                <dp class="d7z" :goodsInfo="item.goods"></dp>

                <v class="d70">
                    <v class="t">拼团人数(人)</v>
                    <input
                        @blur="handleGroupPurchase"
                        @input="handleGroupPurchase"
                        @tap="handleCheckModify"
                        class="y4"
                        :data-idx="idx"
                        placeholder="设置拼团人数"
                        placeholderClass="aam"
                        type="number"
                        :value="item.groupBuyObj.num"
                    />
                </v>

                <v class="d70">
                    <v class="t">拼团价格(¥)</v>
                    <input
                        @blur="handleGroupPrice"
                        @input="handleGroupPrice"
                        @tap="handleCheckModify"
                        class="y4"
                        :data-idx="idx"
                        data-type="price"
                        :disabled="item.goods.needGoToMulSku"
                        placeholder="设置拼团价格"
                        placeholderClass="aam"
                        type="digit"
                        :value="item.groupBuyObj.price"
                    />
                    <v class="right">
                        <v class="an2" v-if="item.groupBuyObj.discount">优惠¥{{ item.groupBuyObj.discount }}</v>
                        <v class="d" v-if="item.goods.needGoToMulSku"></v>
                    </v>
                </v>

                <v @tap.native="onDelete($event, { idx })" class="b34" :data-idx="idx"></v>
            </v>
            <v @tap.native="handleAddGoods" class="d71">
                <v class="aar"></v>
                <text class="d72">添加商品</text>
            </v>
            <v class="a4-"></v>
            <v class="s-">
                <v @tap.native="onConfirm" class="zw">确定{{ selectedGoodsList.length > 0 ? '(' + selectedGoodsList.length + ')' : '' }}</v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../c');
var s = require('../../$/a5');
require('../../../n/bh/a');
var i = require('../../c');
(0, s.p)({
    pageProperties: i.cP,
    data: {
        selectedGoodsList: [],
        deleteedGoodsList: [],
        defaultSuccess: true
    },
    staticData: {
        allGoodsList: [],
        selectedIdxs: []
    },
    onLoad() {
        if (this.cancelGroupBuySetting) {
            this.cancelGroupBuySetting();
        }
        this.cancelGroupBuySetting = t.J.listenOnce(132, (e) => {
            var { allGoodsList: s, settedIdxs: i, selectedIdxs: a, activityInfo: o } = e;
            this.staticData.allGoodsList = s;
            this.staticData.selectedIdxs = i.concat(a);
            this.staticData.activityInfo = o;
            var c = [];
            this.staticData.selectedIdxs.forEach((e) => {
                var i = (0, t.dB)(s[e]);
                var { price: a, discount: o, hasNewEmptyGroupBuyPrice: r } = this._getPrice(i);
                if (r) {
                    i.hasNewEmptyGroupBuyPrice = true;
                }
                c.push({
                    goods: i,
                    groupBuyObj: {
                        num: (0, t.k)(i, 'goodsGroupPurchase.groupParticipantsNum'),
                        price: a,
                        discount: o
                    },
                    idx: e
                });
            });
            var r = !c.some((e) => {
                var { goods: s } = e;
                return false === (0, t.k)(s, 'goodsGroupPurchase.defaultSuccess');
            });
            this.setData({
                selectedGoodsList: c,
                defaultSuccess: r
            });
            t.J.cancelEvent(132);
        });
        this.addPickerListener();
    },
    onUnload() {
        if (this.cancelGroupBuySetting) {
            this.cancelGroupBuySetting();
        }
        if (this.cancelGroupBuyPickerSave) {
            this.cancelGroupBuyPickerSave();
        }
        if (this.cancelSetSkuToCreateActivityV2) {
            this.cancelSetSkuToCreateActivityV2();
        }
    },
    addPickerListener() {
        if (this.cancelGroupBuyPickerSave) {
            this.cancelGroupBuyPickerSave();
        }
        this.cancelGroupBuyPickerSave = t.J.listenOnce(137, (e) => {
            var { allGoodsList: s, addedIdxs: i, activityInfo: a } = e;
            this.staticData.allGoodsList = s;
            this.staticData.activityInfo = a;
            var { selectedGoodsList: o, deleteedGoodsList: c } = this;
            i.forEach((e) => {
                var i = c.findIndex((t) => t.idx === e);
                if (-1 !== i) {
                    o.push(c[i]);
                    c.splice(i, 1);
                } else {
                    var a = (0, t.dB)(s[e]);
                    o.push({
                        goods: a,
                        groupBuyObj: {
                            num: '',
                            price: ''
                        },
                        idx: e
                    });
                }
            });
            this.staticData.selectedIdxs = this.staticData.selectedIdxs.concat(i);
            this.setData({
                selectedGoodsList: o
            });
            t.J.cancelEvent(137);
        });
    },
    handleSwitchChange: (0, t._)(function (e) {
        var that = this;
        var { value: i } = e.detail;
        var a = i;
        return (0, t.d)(
            function () {
                if (!i) {
                    return (0, t.f)(
                        that.$showModal({
                            content: '关闭后若帮卖团长或推荐团长余额不足，无法自动退款'
                        }),
                        function (e) {
                            if (e.cancel) {
                                a = true;
                            }
                        }
                    );
                }
            },
            function () {
                that.setData({
                    defaultSuccess: a
                });
            }
        );
    }),
    handleAddGoods() {
        t.J.trigger(136, {
            allGoodsList: this.staticData.allGoodsList,
            selectedIdxs: this.staticData.selectedIdxs,
            activityInfo: this.staticData.activityInfo
        });
        this.addPickerListener();
        (0, t.O)({
            url: t.L.goodsPicker,
            params: {
                need_back: 1,
                goods_pick_type: i.b2.GROUP_BUY_GOODS_SETTING
            }
        });
    },
    handleCheckModify(s) {
        var { idx: a, type: o } = (0, t.g)(s);
        var { groupBuyObj: c, goods: r } = this.selectedGoodsList[a];
        if (r.needGoToMulSku && 'price' === o) {
            var d = this.staticData.activityInfo.isModify;
            if (this.cancelSetSkuToCreateActivityV2) {
                this.cancelSetSkuToCreateActivityV2();
            }
            this.cancelSetSkuToCreateActivityV2 = t.J.listen(141, (t) => {
                var { skuList: s } = t;
                var { skuList: o, quantityType: u } = (0, i.D)(s);
                var n = (0, i.bL)(o, {
                    isModify: d,
                    goodsInfo: r
                });
                n.quantityType = u;
                Object.assign(r, n);
                Object.assign(c, this._getPrice(r));
                this.setData(e({}, 'selectedGoodsList[' + a + '].groupBuyObj', c));
            });
            var { skuInfoList: u, specIdsMapSku: n } = r;
            var l = (0, t.dB)(u) || [];
            var p = (0, t.dB)(n) || {};
            t.J.cancel(123);
            t.J.trigger(123, {
                skuInfoList: l,
                specIdsMapSku: p,
                isFrom: true,
                editConfig: {
                    showGroupPrice: true,
                    canEditPrice: false,
                    showBatSetPrice: false,
                    showImage: false,
                    showQuantity: false
                }
            });
            (0, t.O)({
                url: t.L.addGoodsMultiSpec
            });
        }
    },
    handleGroupPurchase(e) {
        var { idx: s, value: i } = (0, t.g)(e);
        var { selectedGoodsList: a } = this;
        a[s].groupBuyObj.num = i;
    },
    handleGroupPrice(s) {
        var { idx: a, value: o } = (0, t.g)(s);
        var { goods: c, groupBuyObj: r } = this.selectedGoodsList[a];
        r.price = o;
        r.discount = ((0, i.z)((0, t.k)(c, 'skuList[0].priceInYuan')) - (0, i.z)(o)) / 100;
        this.setData(e({}, 'selectedGoodsList[' + a + '].groupBuyObj.discount', r.discount));
    },
    onDelete(e) {
        var { idx: s } = (0, t.g)(e);
        var { selectedGoodsList: i, deleteedGoodsList: a } = this;
        var o = i[s];
        var { goods: c, idx: r } = o;
        o.groupBuyObj = {
            num: '',
            price: ''
        };
        delete c.goodsGroupPurchase;
        c.skuList.forEach((e) => {
            delete e.groupPrice;
        });
        Object.values(c.specIdsMapSku || {}).forEach((e) => {
            delete e.groupPrice;
        });
        this.staticData.selectedIdxs = this.staticData.selectedIdxs.filter((e) => e !== r);
        a.push(o);
        i.splice(s, 1);
        this.setData({
            selectedGoodsList: i
        });
    },
    onConfirm() {
        for (var { selectedGoodsList: e, deleteedGoodsList: s, defaultSuccess: a } = this, o = new t.bN(), c = 0; c < e.length; c++) {
            var { groupBuyObj: r, goods: d } = e[c];
            o.add('required', r.num, '请设置第' + (c + 1) + '个商品的拼团人数');
            o.add('onlyPositiveNumber', r.num, '第' + (c + 1) + '个商品的拼团人数格式错误');
            o.add('numberRange', r.num, 2, 5, '第' + (c + 1) + '个商品拼团人数不得小于1，大于5');
            o.add('required', r.price, '请设置第' + (c + 1) + '个商品的拼团价格');
            d.needGoToMulSku ||
                (o.add('shouldBePrice', r.price, '第' + (c + 1) + '个商品的拼团价格格式错误'),
                o.add('lessThan', r.price, +(0, t.k)(d, 'skuList[0].priceInYuan'), '第' + (c + 1) + '个商品拼团价格必须低于商品价格'));
        }
        var u = o.validate();
        if (u) {
            (0, t.h)({
                title: u,
                icon: 'none'
            });
        } else {
            e.forEach((e) => {
                var { groupBuyObj: t, goods: s } = e;
                s.goodsGroupPurchase = {
                    groupParticipantsNum: +t.num,
                    defaultSuccess: a
                };
                s.needGoToMulSku || (s.skuList[0].groupPrice = (0, i.z)(t.price));
            });
            t.J.triggerOnce(135, {
                selectedGoodsList: e,
                deleteedGoodsList: s
            });
            (0, t.dy)();
        }
    },
    _getPrice(e) {
        if (e.needGoToMulSku) {
            var s = [];
            var a = [];
            var o = false;
            e.skuList.forEach((e) => {
                s.push(e.groupPrice);
                a.push((0, i.z)(e.priceInYuan) - e.groupPrice);
                e.groupPrice || (o = true);
            });
            if (o) {
                return {
                    price: '',
                    discount: '',
                    hasNewEmptyGroupBuyPrice: o
                };
            }
            var c = Math.min(...s) / 100;
            var r = Math.max(...s) / 100;
            var d = c === r ? c : c + '-' + r;
            var u = Math.min(...a) / 100;
            var n = Math.max(...a) / 100;
            return {
                price: d,
                discount: u === n ? u : u + '~' + n,
                hasNewEmptyGroupBuyPrice: o
            };
        }
        return {
            price: (0, t.k)(e, 'skuList[0].groupPrice') / 100,
            discount: ((0, i.z)((0, t.k)(e, 'skuList[0].priceInYuan')) - (0, t.k)(e, 'skuList[0].groupPrice')) / 100,
            hasNewEmptyGroupBuyPrice: false
        };
    },
    handleGotoGuide() {
        (0, t.O)({
            url: t.L.groupBuyGuide,
            params: {
                from_group_buy_setting: 1
            }
        });
        this.$click({
            page_el_sn: i.a_.groupBuyGuideTip
        });
    }
});
</script>
<style>
.b9e {
    background-color: #fff;
    padding: 32rpx;
}
.b9e:not(:last-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.b9e .bt- {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 40rpx;
    margin-bottom: 12rpx;
}
.b9e .bua {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.b9e .de3 {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.a61 {
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    margin: 24rpx 24rpx 0;
    overflow: hidden;
    position: relative;
}
.a61 .d7z {
    margin: 32rpx 24rpx 36rpx;
}
.a61 .b34 {
    background-color: #d6d6d6;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/07ab.png.slim.png');
    background-position: 14rpx 34rpx;
    background-repeat: no-repeat;
    background-size: 16rpx 16rpx;
    border-radius: 100%;
    height: 64rpx;
    position: absolute;
    right: -24rpx;
    top: -24rpx;
    width: 64rpx;
}
.a61 .d70 {
    align-items: center;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    height: 92rpx;
    padding-left: 24rpx;
    padding-right: 32rpx;
    position: relative;
}
.a61 .d70 .t {
    flex-shrink: 0;
    width: 202rpx;
}
.a61 .d70 .t,
.a61 .d70 .y4 {
    font-size: 30rpx;
    line-height: 92rpx;
}
.a61 .d70 .y4 {
    color: #58595b;
    flex-grow: 1;
}
.a61 .d70 .aam {
    color: #9c9c9c;
}
.a61 .d70 .right {
    align-items: center;
    display: flex;
    position: absolute;
    right: 32rpx;
}
.a61 .d70 .an2 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-right: 6rpx;
}
.a61 .d70 .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 48rpx;
}
.d71 {
    align-items: center;
    background: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: center;
    margin: 24rpx;
}
.d71 .aar {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8cb8.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin: 0 12rpx 0 16rpx;
    width: 26rpx;
}
.d71 .d72 {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    font-weight: 400;
    height: 34rpx;
    line-height: 34rpx;
    margin-left: 4rpx;
}
.a4- {
    height: 138rpx;
    height: calc(138rpx + constant(safe-area-inset-bottom));
    height: calc(138rpx + env(safe-area-inset-bottom));
}
.s- {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 10;
}
.zw {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 90rpx;
    margin: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
    text-align: center;
}
.d5t {
    background-color: #fff9e4;
    display: flex;
    padding: 0 24rpx;
}
.d5t .b2s {
    color: #ff6722;
    font-size: 24rpx;
    line-height: 58rpx;
}
.d5t .dzm {
    flex-grow: 1;
}
.d5t .d73 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 58rpx;
    text-decoration: underline;
}
</style>
