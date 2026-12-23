<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团购服务承诺"></el>
            <v class="t-">快递订单发货时间大于72h， 团员订单将展示承诺发货时间</v>
            <v class="list-container">
                <s @loadMore="loadMore" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="isLoading" :rootMargin="200">
                    <v class="aiy" v-for="(item, index) in list" :key="index">
                        <v class="fo">
                            <v class="t">{{ item.promiseTemplateName }}</v>
                            <v class="ebw">
                                <v @tap.native="edit($event, { id: item.promiseTemplateId })" class="btn" :data-id="item.promiseTemplateId">编辑</v>
                                <v @tap.native="deletePromise($event, { id: item.promiseTemplateId })" class="btn" :data-id="item.promiseTemplateId">删除</v>
                                <v @tap.native="active($event, { id: item.promiseTemplateId })" :class="'btn ' + (item.isInUse ? 'b' : 'b2n')" :data-id="item.promiseTemplateId">
                                    {{ item.isInUse ? '已使用' : '立即使用' }}
                                </v>
                            </v>
                        </v>

                        <v class="dd">
                            <block
                                v-if="
                                    (item.deliveryAddress && item.deliveryAddress.provinceName) ||
                                    item.deliveryExpress ||
                                    (item.deliveryTimeType && item.deliveryTimeType !== ExpressTypeEnum.None)
                                "
                            >
                                <v class="t">物流配送</v>
                                <v class="dl">
                                    <v>
                                        <text class="sy dtw" v-if="item.deliveryTimeType && item.deliveryTimeType !== ExpressTypeEnum.None">
                                            下单后{{ ExpressTypeMap[item.deliveryTimeType] }}内发货
                                        </text>
                                        <text class="dtw" v-if="item.deliveryAddress && item.deliveryAddress.provinceName">
                                            {{ item.deliveryAddress.provinceName + item.deliveryAddress.cityName + item.deliveryAddress.districtName }}发出
                                        </text>
                                    </v>
                                    <v v-if="item.deliveryExpress">发货快递: {{ item.deliveryExpress }}</v>
                                </v>
                            </block>
                            <block v-if="item.afterSaleService">
                                <v class="t">售后标准</v>
                                <v class="dl">
                                    <rich-text class="lk" :nodes="item.serviceRichText"></rich-text>
                                </v>
                            </block>
                            <block v-if="item.otherInfo">
                                <v class="t">服务详情</v>
                                <v class="dl">
                                    <rich-text class="lk" :nodes="item.richText"></rich-text>
                                </v>
                            </block>
                        </v>
                    </v>
                </s>
                <t :deltaHeight="138"></t>
            </v>
            <v class="fe">
                <v @tap.native="create" class="a4p">
                    <v class="ax3"></v>
                    创建新的服务承诺
                </v>
                <t></t>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var i = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../$/a5');
var a = require('../../c');
var d = require('../../$/ht');
var l = require('../../$/hu');
var o = require('../../$/k7');
require('../../../n/bh/a');
var n = (e, i) => {
    var t;
    var r;
    var a;
    var d;
    var l;
    var o;
    return (
        (null == e ? void 0 : e.afterSaleService) === (null == i ? void 0 : i.afterSaleService) &&
        (null == e ? void 0 : e.deliveryExpress) === (null == i ? void 0 : i.deliveryExpress) &&
        (null == e ? void 0 : e.deliveryTimeType) === (null == i ? void 0 : i.deliveryTimeType) &&
        (null == e ? void 0 : e.otherInfo) === (null == i ? void 0 : i.otherInfo) &&
        (null === (t = null == e ? void 0 : e.deliveryAddress) || void 0 === t ? void 0 : t.provinceId) ===
            (null === (r = null == i ? void 0 : i.deliveryAddress) || void 0 === r ? void 0 : r.provinceId) &&
        (null === (a = null == e ? void 0 : e.deliveryAddress) || void 0 === a ? void 0 : a.cityId) ===
            (null === (d = null == i ? void 0 : i.deliveryAddress) || void 0 === d ? void 0 : d.cityId) &&
        (null === (l = null == e ? void 0 : e.deliveryAddress) || void 0 === l ? void 0 : l.districtId) ===
            (null === (o = null == i ? void 0 : i.deliveryAddress) || void 0 === o ? void 0 : o.districtId)
    );
};
function s(e, t) {
    return e.map((e) =>
        i(
            i({}, e),
            {},
            {
                isInUse: n(e, t),
                serviceRichText: (0, o.g)(null == e ? void 0 : e.afterSaleService),
                richText: (0, o.g)(null == e ? void 0 : e.otherInfo)
            }
        )
    );
}
function v(t) {
    return t.reduce((t, r) => i(i({}, t), {}, e({}, r.promiseTemplateId, i({}, r))), {});
}
(0, r.p)({
    mixins: [t.gf],
    pageProperties: a.dK,
    data: {
        list: [],
        ExpressTypeEnum: d.E,
        ExpressTypeMap: l.E,
        hasMore: true,
        loadMoreError: false,
        isLoading: true
    },
    activeProjectTemplate: {},
    map: {},
    onLoad: function () {
        t.J.listen(8, (e) => {
            this.activeProjectTemplate = e;
        });
        this.initData();
    },
    onUnload() {
        t.J.cancel(8);
    },
    pageNumber: 1,
    initData: (0, t._)(function () {
        var that = this;
        that.$showLoading();
        that.pageNumber = 1;
        return (0, t.f)(
            (0, a.bk)({
                pageNumber: that.pageNumber,
                pageSize: 20
            }),
            function (i) {
                var t = i.length > 0;
                if (t) {
                    that.pageNumber++;
                }
                that.map = v(i);
                var r = that.activeProjectTemplate;
                that.setData({
                    list: s(i, r).filter((e) => !(0, a.bi)(e)),
                    hasMore: t,
                    isLoading: false
                });
                that.$hideLoading();
            }
        );
    }),
    loadMore() {
        var { isLoading: e } = this;
        if (!e) {
            this.setData({
                isLoading: true
            });
            var t = this.activeProjectTemplate;
            (0, a.bk)({
                pageNumber: this.pageNumber,
                pageSize: 20
            })
                .then((e) => {
                    var r = {
                        isLoading: false
                    };
                    if (e && e.length > 0) {
                        var { list: d } = this;
                        this.pageNumber++;
                        var l = s(e, t) || [];
                        this.map = i(i({}, this.map), v(e));
                        r.list = d.concat(l).filter((e) => !(0, a.bi)(e));
                        r.hasMore = true;
                    } else {
                        r.hasMore = false;
                    }
                    this.setData(r);
                })
                .catch(() => {
                    this.setData({
                        isLoading: false,
                        hasMore: false
                    });
                });
        }
    },
    edit(e) {
        var { id: i } = (0, t.g)(e);
        var { list: r } = this;
        t.J.trigger(6, {
            promiseTemplate: this.map[i]
        });
        this.$addNextShowCallback(() => {
            this.initData();
        });
        (0, t.O)({
            url: t.L.addServicePromise,
            params: {
                index: r.length + 1,
                id: i
            }
        });
    },
    deletePromise: (0, t._)(function (e) {
        var that = this;
        var { id: r } = (0, t.g)(e);
        return (0, t.f)(
            that.$showModal({
                isInPage: true,
                title: '确定删除此服务承诺吗？',
                content: ''
            }),
            function (e) {
                return (0, t.D)(function () {
                    if (e.confirm) {
                        that.$showLoading();
                        return (0, t.f)((0, a.dL)(r), function (e) {
                            if (e) {
                                that.setData({
                                    list: that.list.filter((e) => (null == e ? void 0 : e.promiseTemplateId) !== r)
                                });
                                that.$hideLoading();
                                that.$showToast({
                                    title: '删除成功'
                                });
                            }
                            that.$hideLoading();
                        });
                    }
                });
            }
        );
    }),
    active(e) {
        var { id: i } = (0, t.g)(e);
        t.J.trigger(9, this.map[i]);
        (0, t.dy)();
    },
    create() {
        var { list: e } = this;
        this.$addNextShowCallback(() => {
            this.initData();
        });
        (0, t.O)({
            url: t.L.addServicePromise,
            params: {
                index: e.length + 1
            }
        });
    }
});
</script>
<style>
.t- {
    align-items: center;
    background-color: #fff9e4;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 24rpx;
}
.list-container {
    padding: 24rpx 24rpx 0;
}
.aiy {
    background: #fff;
    width: 702rpx;
}
.aiy:not(:first-child) {
    margin-top: 24rpx;
}
.aiy {
    border-radius: 16rpx;
    overflow: hidden;
}
.aiy .fo {
    box-shadow: 0rpx 1px 0rpx 0rpx rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.aiy .fo .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 50rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.aiy .fo .ebw {
    display: flex;
    justify-content: space-between;
    min-width: 410rpx;
}
.aiy .fo .ebw .btn {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
    justify-content: center;
    line-height: 26rpx;
    margin-left: 16rpx;
    padding: 12rpx 24rpx;
    text-align: center;
}
.aiy .fo .ebw .b2n {
    background: #07c160;
    border: none;
    color: #fff;
}
.aiy .fo .ebw .b {
    background: #07c160;
    color: #fff;
    opacity: 0.3;
}
.aiy .dd {
    color: #58595b;
    display: flex;
    flex-direction: column;
    font-size: 26rpx;
    line-height: 38rpx;
    padding: 24rpx 24rpx 6rpx;
}
.aiy .dd .t {
    color: #151516;
    font-size: 26rpx;
    font-weight: 700;
    margin-bottom: 12rpx;
}
.aiy .dd .dl {
    margin-bottom: 20rpx;
    text-align: justify;
}
.aiy .dd .dtw:not(:last-child)::after {
    border: 1px solid rgba(0, 0, 0, 0.08);
    content: '';
    display: inline-block;
    height: 24rpx;
    margin: 0 16rpx;
    position: relative;
    top: 6rpx;
}
.aiy .dd .sy {
    color: #07c160;
}
.aiy .dd .item {
    display: flex;
    flex-direction: row;
    margin-bottom: 20rpx;
}
.aiy .dd .item .lk {
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 498rpx;
    word-break: break-all;
}
.fe {
    background: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100vw;
}
.fe .a4p .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7bae.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.fe .a4p {
    align-items: center;
    border: 2rpx solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    text-align: center;
    width: 702rpx;
}
</style>
