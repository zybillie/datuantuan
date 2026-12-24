<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团员改地址"></el>
            <v class="ai1">
                <v class="ai3">审核规则</v>
                <v @tap.native="Yb" class="u">
                    {{ ruleMap[modifyShippingAddressRule] || '' }}
                    <v class="ev"></v>
                </v>
            </v>
            <v class="gtc">
                <eg @onSearch="handleSearch" exClsSearchClass="gtd" placeholder="搜索订单编号" placeholderStyle="color: #9C9C9C" :searchValue="searchValue"></eg>
                <v class="tab-wrap">
                    <v
                        @tap.native="SM($event, { log: item.log, type: item.type })"
                        class="tab-item"
                        :data-log="item.log"
                        :data-type="item.type"
                        v-for="(item, index) in TAB_LIST"
                        :key="index"
                    >
                        <v :class="'a1f ' + (item.type === tabKey ? 'a0l' : '')">
                            {{ item.name }}
                            <text v-if="tabMpNum[item.type]">({{ tabMpNum[item.type] > 99 ? '99+' : tabMpNum[item.type] }})</text>
                        </v>
                    </v>
                </v>
            </v>
            <v v-if="listData.length || hasMore">
                <s @loadMore="X9" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300">
                    <v class="ads" v-for="(item, index) in listData" :key="index">
                        <uz
                            @handleModifyAddress="handleModifyAddress"
                            @toggleRealReceiveInfo="toggleRealReceiveInfo"
                            @updateListItem="updateListItem"
                            :ignoreEmoji="$gray.orderListIgnoreEmoji"
                            :index="index"
                            :item="item"
                        ></uz>
                    </v>
                </s>
                <t></t>
            </v>
            <v class="tt" v-else-if="!isLoading">
                <bw :hintText="searchValue ? '暂无搜索结果' : '暂无数据'" :type="searchValue ? 'search' : 'default'"></bw>
            </v>
            <p slow @close="Yb" :show="showRulePanel" title="审核规则">
                <v class="dns" slot="body">
                    <v @tap.native="Ya($event, { type: item.key })" class="arl" :data-type="item.key" v-for="(item, index) in ruleList" :key="index">
                        <v class="f_x">{{ item.title }}</v>

                        <v class="vr" v-if="item.key === ruleKey"></v>
                    </v>
                    <v class="jr">
                        <v @tap.native="Yc" class="btn">确定</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <gu
                isB
                @close="changeModifyOrderAddressPanel"
                @reviewModifyAddress="eF"
                :customModifyAddress="reviewOrder.customModifyAddress"
                :orderInfo="reviewOrder"
                v-if="showModifyOrderAddressPanel"
            ></gu>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var s = require('../../c');
class r extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_order/business/search/search_modify_address_order',
                    $c: true
                },
                e
            ),
            pageSizeKey: 'page_size',
            pageNumberKey: 'page_number',
            pageSize: 10,
            key: 'parentOrderSn',
            name: 'OrderModifyAddressModel',
            useListId: true
        });
        this.total = 0;
    }
    formatData(e) {
        var { list: t = [], total: s, hasNext: r } = (null == e ? void 0 : e.result) || {};
        this.total = s;
        this.hasMore = r;
        return (t || []).map(a.cM);
    }
}
var i = [
    {
        title: '团员可修改地址但需要团长人工审核',
        key: 2
    },
    {
        title: '团员可修改地址且发货前自动审核通过',
        key: 1
    },
    {
        title: '团员不可修改地址',
        key: 0
    }
];
(0, a.f_)({
    pageProperties: s.de,
    behaviors: [],
    initProperties: {
        orderModel: void 0
    },
    data: {
        ruleList: i,
        ruleKey: 1,
        TAB_LIST: [
            {
                name: '全部',
                type: -1,
                log: 9509304
            },
            {
                name: '待审核',
                type: 0,
                log: 9509305
            },
            {
                name: '已通过',
                type: 1,
                log: 9509306
            },
            {
                name: '已驳回',
                type: 2,
                log: 9509307
            }
        ],
        tabKey: 0,
        tabMpNum: {},
        showRulePanel: false,
        listData: [],
        isLoading: true,
        hasMore: false,
        $gray: {
            orderListIgnoreEmoji: false
        },
        showModifyOrderAddressPanel: false,
        reviewOrder: {},
        modifyShippingAddressRule: 2,
        ruleMap: i.reduce((e, t) => ((e[t.key] = t.title), e), {})
    },
    methods: {
        onSign() {
            this.X8();
            this.X_();
        },
        getModel() {
            this.orderModel || (this.orderModel = new r());
            return this.orderModel;
        },
        X8() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            e.updateRequestParams({
                data: {
                    apply_modify_address_status: this.tabKey
                }
            });
            return e
                .getNextPage()
                .then((t) => {
                    var { abort: a, list: s = [], pageNumber: r, hasMore: i } = t;
                    if (!a) {
                        var { tabMpNum: d, tabKey: o } = this;
                        if (1 === r) {
                            d[o] = e.total;
                        }
                        this.s({
                            listData: (1 === r ? [] : this.listData).concat(s),
                            hasMore: i,
                            isLoading: false,
                            tabMpNum: d
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        X9() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            return e
                .getNextPage()
                .then((t) => {
                    var { abort: a, list: s = [], pageNumber: r, hasMore: i } = t;
                    if (!a) {
                        var { tabMpNum: d, tabKey: o } = this;
                        if (1 === r) {
                            d[o] = e.total;
                        }
                        this.s({
                            listData: (1 === r ? [] : this.listData).concat(s),
                            hasMore: i,
                            isLoading: false,
                            tabMpNum: d
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        X_() {
            var that = this;
            this.$baseRequest({
                url: '/api/ktt_gateway/user/setting/modify_shipping_address_rule/query',
                $c: true
            })
                .then(function (t) {
                    var {
                        result: { modifyShippingAddressRule: a }
                    } = void 0 === t ? {} : t;
                    that.s({
                        modifyShippingAddressRule: a
                    });
                })
                .catch(a.e);
        },
        Ya(e) {
            var { type: t } = (0, a.g)(e);
            this.s({
                ruleKey: t
            });
        },
        Yb() {
            this.$click({
                page_el_sn: 9509302
            });
            var { modifyShippingAddressRule: e, showRulePanel: t } = this;
            this.s({
                showRulePanel: !t,
                ruleKey: e
            });
        },
        Yc() {
            var { ruleKey: e, modifyShippingAddressRule: s } = this;
            s !== e
                ? this.$baseRequest(
                      t(
                          t({}, a.f7),
                          {},
                          {
                              data: {
                                  modify_shipping_address_rule: e
                              }
                          }
                      )
                  ).then(() => {
                      this.$showToast({
                          title: '保存成功'
                      });
                      this.s({
                          modifyShippingAddressRule: e,
                          showRulePanel: false
                      });
                  })
                : this.Yb();
        },
        handleSearch: (0, a._)(function (e) {
            var that = this;
            var { value: s } = (0, a.g)(e);
            that.s({
                searchValue: s,
                listData: [],
                hasMore: false
            });
            that.$showLoading();
            that.getModel().reset();
            that.getModel().updateRequestParams({
                data: {
                    parent_order_sn: s
                }
            });
            return (0, a.f)(that.X9(), function () {
                that.$hideLoading();
            });
        }),
        SM: (0, a._)(function (e) {
            var that = this;
            var { type: s, log: r } = (0, a.g)(e);
            that.$click({
                page_el_sn: r
            });
            that.s({
                tabKey: s,
                listData: [],
                hasMore: false
            });
            that.$showLoading();
            that.getModel().reset();
            that.getModel().updateRequestParams({
                data: {
                    apply_modify_address_status: -1 === s ? null : s
                }
            });
            return (0, a.f)(that.X9(), function () {
                that.$hideLoading();
            });
        }),
        toggleRealReceiveInfo(s) {
            var { isRealReceiveInfo: r, privateInfo: i, realInfo: d, index: o } = (0, a.g)(s);
            var n = this.listData[o] || {};
            r
                ? Object.assign(
                      n,
                      t(
                          {
                              isRealReceiveInfo: r,
                              privateInfo: i
                          },
                          d
                      )
                  )
                : Object.assign(
                      n,
                      t(
                          {
                              isRealReceiveInfo: r
                          },
                          i
                      )
                  );
            this.s(e({}, 'listData[' + o + ']', n));
        },
        handleModifyAddress(e) {
            var { orderItem: t } = (0, a.g)(e);
            this.s({
                showModifyOrderAddressPanel: true,
                reviewOrder: t
            });
        },
        changeModifyOrderAddressPanel() {
            this.s({
                showModifyOrderAddressPanel: !this.showModifyOrderAddressPanel
            });
        },
        eF: (0, a._)(function (t) {
            var that = this;
            var { isPass: r } = (0, a.g)(t);
            var { listData: i, reviewOrder: d, tabMpNum: o, tabKey: n } = that;
            var { parentOrderSn: l, customModifyAddress: h } = d || {};
            return (0, a.f)(
                that.$showModal({
                    title: r ? '确定要通过申请吗？' : '确定要拒绝申请吗？',
                    content: '操作不可撤销，请谨慎',
                    cancelText: '取消',
                    confirmText: '确认',
                    isInPage: true
                }),
                function (t) {
                    if (null == t ? void 0 : t.confirm) {
                        var d = r ? '/api/ktt_order/business/modify/approve_modify_address' : '/api/ktt_order/business/modify/reject_modify_address';
                        that.$baseRequest({
                            url: d,
                            convertToCamel: true,
                            data: {
                                parent_order_sn: l
                            }
                        })
                            .then(() => {
                                that.$showToast({
                                    title: r ? '已通过申请' : '已拒绝申请'
                                });
                                that.changeModifyOrderAddressPanel();
                                var t = i.findIndex((e) => e.parentOrderSn === l);
                                if (!(t < 0)) {
                                    var a = o[n] || 0;
                                    if (0 === n) {
                                        o[n] = a > 0 ? a - 1 : 0;
                                        i.splice(t, 1);
                                        that.s({
                                            listData: i,
                                            tabMpNum: o
                                        });
                                    } else {
                                        var d = i[t];
                                        h.applyModifyAddressStatus = r ? 1 : 2;
                                        Object.assign(d, {
                                            customModifyAddress: h
                                        });
                                        that.s(e({}, 'listData[' + t + ']', d));
                                    }
                                }
                            })
                            .catch(a.e);
                    }
                }
            );
        }),
        updateListItem: (0, a._)(function (t) {
            var that = this;
            var { index: r, item: i } = (0, a.g)(t);
            var { parentOrderSn: d } = i;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_order/business/query/order_detail',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            parentOrderSn: d
                        }
                    })
                    .catch(a.e),
                function (t) {
                    var i = null == t ? void 0 : t.result;
                    if (i) {
                        that.s(e({}, 'listData[' + r + ']', (0, a.cM)(i)));
                    }
                }
            );
        })
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.ai1 {
    background: #fff;
    color: #151516;
    font-size: 30rpx;
    height: 96rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
}
.ai1,
.ai1 .u {
    align-items: center;
    display: flex;
}
.ai1 .u {
    color: #58595b;
}
.ai1 .u .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.gtc {
    background: #fff;
    margin-top: 16rpx;
}
.gtc .gtd {
    padding: 16rpx 32rpx !important;
}
.gtc .tab-wrap {
    align-items: center;
    display: flex;
    width: 100%;
}
.gtc .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: center;
    width: 25%;
}
.gtc .tab-wrap .tab-item .a1f {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 1;
    position: relative;
}
.gtc .tab-wrap .tab-item .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.gtc .tab-wrap .tab-item .a1f.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.gtc .tab-wrap .tab-item .a1f.a0l text {
    color: var(--theme-color-green, #07c160);
}
.gtc .tab-wrap .tab-item .a1f text {
    color: #58595b;
    font-size: 24rpx;
    margin-left: 4rpx;
}
.dns {
    background: #fff;
}
.dns .arl {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 112rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
}
.dns .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/760a.png.slim.png');
    background-size: contain;
    height: 44rpx;
    width: 44rpx;
}
.dns .jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.dns .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
</style>
