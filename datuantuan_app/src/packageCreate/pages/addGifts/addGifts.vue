<template>
    <view>
        <r style="display: contents">
            <el usePlace title="设置赠品"></el>
            <v class="dr1">
                <eg doesLiveSearch @onSearch="handleSearch" exClsSearchClass="du4" placeholder="搜索商品名称" placeholderStyle="color: #9C9C9C"></eg>
                <v class="abe" v-for="(item, index) in showList" :key="index">
                    <lj @onBtnClick="handleAdd($event, { index: item })" :data-index="item" :goodsInfo="goodsList[item]"></lj>

                    <v class="dr2" v-if="goodsList[item].giveawayEditable">
                        <lk
                            @onDelete="handleDelete($event, { index: item })"
                            @onEdit="handleEdit($event, { index: item })"
                            :data-index="item"
                            :goodsInfo="goodsList[item].giveawayEditable"
                        ></lk>
                    </v>
                </v>
                <bw hintText="暂无搜索结果" type="search" v-if="showList.length === 0"></bw>
                <t></t>
                <v @tap.native="submit" class="ha">
                    <v class="b4o">确定</v>
                    <t></t>
                </v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.REJECT_MESSAGE = void 0;
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../$/a5');
var o = require('../../c');
require('../../../n/bh/a');
var s = (exports.REJECT_MESSAGE = '未通过审核，请返回修改后再次提交');
(0, a.p)({
    pageProperties: o.N,
    data: {
        goodsList: [],
        showList: [],
        buyAndGiftUniqueList: [],
        defaultImg: (0, i.ed)(),
        giveawayGroupConfig: {},
        isModify: false
    },
    onLoad() {
        this.$eventChannel.once(56, (e) => {
            var { goodsList: t, buyAndGiftUniqueList: i, giveawayGroupConfig: a, isModify: s } = e;
            var r = t.map((e) => (0, o.p)(e));
            this.preGiveawayEditableList = this._getGiveawayEditableList(r);
            this.setData({
                goodsList: r,
                showList: t.map((e, t) => t),
                buyAndGiftUniqueList: i,
                giveawayGroupConfig: a,
                isModify: s
            });
        });
    },
    handleSearch(e) {
        var { value: t = '' } = (0, i.g)(e);
        var { goodsList: a = [] } = this;
        t = t.trim();
        this.setData({
            showList: a.reduce((e, i, a) => ((i.goodsName || '').toLowerCase().includes(t) && e.push(a), e), [])
        });
    },
    handleAdd(e) {
        this.$eventChannel.cancel(54);
        this.handleAddGift(e);
    },
    handleAddGift(a) {
        var { index: o } = (0, i.g)(a);
        var { giveawayEditable: s } = this.goodsList[o] || {};
        this.$eventChannel.cancel(53);
        this.$eventChannel.onceOnShow(53, (i) => {
            var { goodsInfo: a } = i;
            var {
                goodsName: r,
                externalSkuId: n,
                marketPrice: d,
                quantity: u,
                categoryInfo: l,
                goodsPropertyList: c,
                totalQuantity: g,
                quantityType: v,
                goodsImg: y,
                sourceType: f,
                foreignGoodsId: h
            } = a || {};
            this.setData(
                e(
                    {},
                    'goodsList[' + o + '].giveawayEditable',
                    t(
                        t({}, s),
                        {},
                        {
                            goodsName: r,
                            externalSkuId: n,
                            marketPrice: d,
                            quantity: u,
                            categoryInfo: l,
                            goodsPropertyList: c,
                            totalQuantity: g,
                            quantityType: v,
                            catId: (null == l ? void 0 : l.catId) || '',
                            goodsCover: (null == y ? void 0 : y.url) || '',
                            sourceType: f,
                            foreignGoodsId: h
                        }
                    )
                )
            );
        });
        (0, i.O)({
            url: i.L.addGiftEdit
        });
    },
    handleEdit(e) {
        var { index: t } = (0, i.g)(e);
        this.$eventChannel.emitPromise(54, {
            goodsInfo: this.goodsList[t].giveawayEditable
        });
        this.handleAddGift(e);
    },
    handleDelete: (0, i._)(function (t) {
        var that = this;
        var { index: o } = (0, i.g)(t);
        return (0, i.f)(
            that.$showModal({
                content: '确认删除该赠品吗？',
                cancelText: '取消',
                confirmText: '确认'
            }),
            function (t) {
                if (t.confirm) {
                    that.setData(e({}, 'goodsList[' + o + '].giveawayEditable', null));
                }
            }
        );
    }),
    _getGiveawayEditableList: (e) => e.filter((e) => e.giveawayEditable).map((e) => e.giveawayEditable),
    submit: (0, i._)(function () {
        var e = false;
        var that = this;
        if (!that.submitLock) {
            var { isModify: o, goodsList: r, buyAndGiftUniqueList: n, giveawayGroupConfig: { activityNo: d } = {} } = that;
            var u = n.reduce((e, t) => ((e[t] = true), e), {});
            var l = [];
            var c = [];
            if (JSON.stringify(that.preGiveawayEditableList) === JSON.stringify(that._getGiveawayEditableList(r))) {
                return (0, i.dy)();
            }
            r.forEach((e) => {
                var { unique: t, giveawayEditable: i } = e;
                var a = u[t];
                i ? l.push(e) : a && c.push(e);
            });
            var g = l.map((e) =>
                t(
                    t({}, e.giveawayEditable),
                    {},
                    {
                        unique: e.unique
                    }
                )
            );
            return (0, i.d)(
                function () {
                    if (o && d) {
                        return (0, i.f)(
                            that.$showModal({
                                title: '确认赠品设置嘛？',
                                content: '新设置在您点击确认后即刻生效',
                                cancelText: '再想想',
                                confirmText: '确认'
                            }),
                            function (t) {
                                t.confirm || (e = true);
                            }
                        );
                    }
                },
                function (t) {
                    if (e) {
                        return t;
                    }
                    that.submitLock = true;
                    (0, i.i)();
                    that.$baseRequest({
                        url: d ? '/api/ktt_group/activity_operate/modify_giveaway_activity' : '/api/ktt_group/activity_operate/create_giveaway_activity',
                        convertToCamel: true,
                        convertRequestToSnake: true,
                        data: {
                            activityNo: d,
                            giveawayList: g,
                            realActivityNo: that.$query.collection_activity_no
                        }
                    })
                        .then((e) => {
                            var {
                                result: t,
                                result: { giveawayEditableList: o, alterStatus: r, activityNo: n }
                            } = e;
                            that.submitLock = false;
                            (0, i.j)();
                            if (2 === r) {
                                o.forEach((e, t) => {
                                    Object.assign(l[t].giveawayEditable, e);
                                });
                                that.$eventChannel.emitPromise(55, {
                                    updateList: l,
                                    delList: c,
                                    giveawayGroupConfig: {
                                        giveawayTypes: [1],
                                        activityNo: n
                                    }
                                });
                                (0, i.dy)();
                            } else {
                                that.$error({
                                    e: new i.bq({
                                        errMsg: '买赠提交失败',
                                        data: t
                                    }),
                                    msg: 'buy free submit error'
                                });
                                for (var d = 0; d < o.length; d++) {
                                    var u = o[d];
                                    var { goodsName: g, failGoodsId: v = '' } = u;
                                    if (3 == +u.checkStatus) {
                                        var y = u.checkMessage || s;
                                        var f = (0, i.eR)(g, 10);
                                        var h = v ? '商品ID：' + v + '，' : '';
                                        return void that.$showModal({
                                            content: '【' + h + '商品名称：' + f + '】' + y,
                                            showCancel: false
                                        });
                                    }
                                }
                                (0, i.h)({
                                    title: '设置失败，请稍后再试'
                                });
                            }
                        })
                        .catch((e) => {
                            that.submitLock = false;
                            (0, i.j)(true);
                        });
                }
            );
        }
    })
});
</script>
<style>
.dr1 {
    padding-bottom: 138rpx;
}
.abe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.dr2 {
    margin-top: 32rpx;
}
.ha {
    background: #fff;
    bottom: 0;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.ha .b4o {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
