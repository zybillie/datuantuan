<template>
    <view>
        <r style="display: contents">
            <el usePlace title="排表/汇总表"></el>
            <v class="bcw">
                <v class="tab-wrap">
                    <v class="tab-item">
                        <v @tap.native="_s" :class="'a1f ' + (isSortTab ? 'a0l' : '')">排表</v>
                    </v>
                    <v class="tab-item">
                        <v @tap.native="_t" :class="'a1f ' + (!isSortTab ? 'a0l' : '')">汇总表</v>
                    </v>
                </v>
                <block v-if="isSortTab">
                    <v class="bcx">
                        <scroll-view enableFlex scrollX class="bcy" v-if="acgActGoodsList.length > 1">
                            <v
                                @tap.native="_v($event, { goodsId: goods.goodsId })"
                                :class="'bcz ' + (goodsInfo.goodsId === goods.goodsId ? 'lz' : '')"
                                :data-goods-id="goods.goodsId"
                                v-for="(goods, index) in acgActGoodsList"
                                :key="index"
                            >
                                {{ goods.goodsName }}
                            </v>
                            <v class="bc0"></v>
                        </scroll-view>
                        <em :goodsItem="goodsInfo" :isB="isB"></em>
                    </v>
                    <v class="bcx">
                        <v class="bc1">
                            <v class="t">当前成盒情况预览</v>
                            <v class="bc2">
                                <v class="bc3"></v>
                                已成盒
                            </v>
                            <v class="bc2">
                                <v class="bc4"></v>
                                未成盒
                            </v>
                            <v class="bc6"></v>
                            <v class="bc2">
                                <v class="bc5"></v>
                                未支付
                            </v>
                        </v>
                        <s @loadMore="_r" :hasMore="false" :loading="sortIsLoading" noMoreText="" :rootMargin="250">
                            <v class="a4w">
                                <v class="bc7">
                                    <v class="ky">角色</v>
                                    <v class="ky">单价</v>
                                    <v :class="'ky ' + (firstColumn[index] ? 'bc8' : 'bc9')" v-for="(item, index) in sortList" :key="index">序号{{ index + 1 }}</v>
                                </v>
                                <scroll-view enableFlex scrollX class="bc_">
                                    <v :class="'bc- __table-column-' + sortSkuList.length" v-for="(skuItem, index) in sortSkuList" :key="index">
                                        <v class="a4z bda">{{ skuItem.specName || '默认规格' }}</v>

                                        <v class="a4z">¥{{ skuItem.priceYuan }}</v>

                                        <block v-for="(item, idx) in sortList" :key="idx">
                                            <v :class="'a4z ' + (sortSkuMap[skuItem.skuId][idx].acgOrderPayStatus ? '' : 'bc5')" v-if="sortSkuMap[skuItem.skuId][idx]">
                                                <g :src="sortSkuMap[skuItem.skuId][idx].avatar"></g>
                                                <text>{{ sortSkuMap[skuItem.skuId][idx].nickName }}</text>
                                            </v>

                                            <v class="a4z" v-else></v>
                                        </block>
                                    </v>
                                </scroll-view>
                            </v>
                        </s>
                    </v>
                </block>
                <v class="bdb bcx" v-else>
                    <s @loadMore="_u" :hasMore="false" :loading="allIsLoading" noMoreText="" :rootMargin="250">
                        <v class="schedule-wrap">
                            <scroll-view enableFlex scrollX class="bdj">
                                <v class="bdc">
                                    <v class="ky bdf bdi">总金额</v>
                                    <v class="ky" v-for="(item, index) in allList" :key="index">¥{{ item.totalAmountYuan }}</v>
                                </v>
                                <v class="bdc">
                                    <v class="ky bdf bdi">运费</v>
                                    <v class="ky" v-for="(item, index) in allList" :key="index">¥{{ item.shippingAmount }}</v>
                                </v>
                                <v class="bdc">
                                    <v class="ky bdf bdi">商品总额</v>
                                    <v class="ky" v-for="(item, index) in allList" :key="index">¥{{ item.amountYuan }}</v>
                                </v>
                                <v class="bdc observer-line">
                                    <v class="ky bdi"></v>
                                    <v class="ky" v-for="(item, index) in allList" :key="index"></v>
                                </v>
                                <v class="bdc bdd v4">
                                    <v class="ky bdi"></v>
                                    <v class="ky" v-for="(item, index) in allList" :key="index"></v>
                                </v>
                                <v :class="'bdc bdd ' + (fixedColumn ? 'ae3' : 'bde')">
                                    <v class="ky bdf">商品</v>
                                    <v class="ky bdf">角色</v>
                                    <v class="ky bdf">单价</v>
                                    <v class="ky bdf ad7">
                                        <v class="bdg">昵称</v>
                                        <v class="bdh">总数</v>
                                    </v>
                                    <v class="ky bdf" v-for="(item, index) in allList" :key="index">{{ item.nickName }}</v>
                                </v>
                                <v class="bdo">
                                    <v class="bdp">
                                        <v class="bdk" :style="'width: calc(128rpx * ' + (goods.count + 1) + ')'" v-for="(goods, index) in allGoodsList" :key="index">
                                            <v class="bdl">{{ goods.goodsName }}</v>
                                        </v>
                                    </v>
                                    <v class="bdp">
                                        <block v-for="(goodItem, index) in allGoodsList" :key="index">
                                            <v class="bdk">
                                                <v class="bdl bdn">对应商品总额</v>
                                                <v class="bdl" v-for="(item, index1) in allList" :key="index1">¥{{ item.goodsData[goodItem.goodsId] || 0 }}</v>
                                            </v>

                                            <v class="bdk" v-for="(skuItem, index1) in goodsSkuMap[goodItem.goodsId].skuList" :key="index1">
                                                <v class="bdl">{{ skuItem.specName || '默认规格' }}</v>

                                                <v class="bdl">¥{{ skuItem.priceYuan }}</v>

                                                <v class="bdl">{{ skuItem.total }}</v>

                                                <v class="bdl" v-for="(item, index2) in allList" :key="index2">{{ item.skuData[skuItem.skuId] || 0 }}</v>
                                            </v>
                                        </block>
                                    </v>
                                </v>
                            </scroll-view>
                        </v>
                    </s>
                </v>
            </v>
            <t deltaHeight="138"></t>
            <v class="aya">
                <v :class="'bdr ' + (isB ? '' : 'bds')" v-if="isSortTab">
                    <v @tap.native="parseEventDynamicCode($event, isStopped ? '' : '_C')" :class="'btn ' + (isStopped ? 'b' : '')" data-action="cut" v-if="isB">
                        <g :src="ICON.cut"></g>
                        <text>砍配</text>
                    </v>
                    <v @tap.native="parseEventDynamicCode($event, isStopped ? '' : '_C')" :class="'btn ' + (isStopped ? 'b' : '')" data-action="sort" v-if="isB">
                        <g :src="ICON.sort"></g>
                        <text>提配</text>
                    </v>
                    <v @tap.native="_F" class="btn" v-if="isB">
                        <g :src="ICON.cancel"></g>
                        <text>撤排</text>
                    </v>
                    <v @tap.native="_C($event, { action: 'cancel' })" :class="'btn ' + (isStopped ? 'b' : '')" data-action="cancel" v-else>
                        <g :src="ICON.cancel"></g>
                        <text>撤排</text>
                    </v>
                    <v @tap.native="_H" class="btn">
                        <g :src="ICON.image"></g>
                        <text>余量图</text>
                    </v>
                    <v @tap.native="_I" class="btn">
                        <g :src="ICON.list"></g>
                        <text>排表图</text>
                    </v>
                    <v @tap.native="_w" class="btn">
                        <g :src="ICON.export"></g>
                        <text>导出排表</text>
                    </v>
                </v>
                <v class="jr" v-else>
                    <v @tap.native="_A" class="ve">
                        <g externalClass="iq" src="https://promotion.pddpic.com/promo/ktt/wx/0dc4.png.slim.png"></g>
                        <v class="ir">下载链接</v>
                    </v>
                    <v @tap.native="_y" class="bdq">导出汇总表到邮箱</v>
                </v>
                <t></t>
            </v>
            <d2 @cancel="closeChooseMask" @chooseChange="_G" :options="cancelOperateList" :show="cancelMaskVisible"></d2>
            <d2 @cancel="closeChooseMask" @chooseChange="onOperateChange" :options="operateList" :show="chooseMaskVisible"></d2>
            <c @close="_y" closeType="inner" v-if="showAddressDialog">
                <v class="aq4">
                    <v class="aq5">邮箱地址</v>
                    <v class="bdt">
                        <input @blur="_x" @input="_x" class="y4" placeholder="请输入邮箱地址" placeholderClass="c" type="text" :value="emailValue" />
                    </v>
                    <v @tap.native="submitAddress" class="aq8">发送</v>
                </v>
            </c>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../@babel/runtime/w');
var o = require('../../c');
var i = require('../c');
var a = require('../$/f2');
var s = require('../$/w');
(0, o.f_)({
    pageProperties: i.A,
    behaviors: [o.gM, s.p],
    initProperties: {
        pollingLock: false,
        columnObserver: void 0
    },
    data: {
        ICON: {
            cut: 'https://promotion.pddpic.com/promo/ktt/wx/4dbc.png.slim.png',
            sort: 'https://promotion.pddpic.com/promo/ktt/wx/eb49.png.slim.png',
            cancel: 'https://promotion.pddpic.com/promo/ktt/wx/cb43.png.slim.png',
            image: 'https://promotion.pddpic.com/promo/ktt/wx/b76f.png.slim.png',
            list: 'https://promotion.pddpic.com/promo/ktt/wx/60ba.png.slim.png',
            export: 'https://promotion.pddpic.com/promo/ktt/wx/b909.png.slim.png'
        },
        isSortTab: true,
        isStopped: false,
        isB: false,
        collectionActivityNo: '',
        acgActGoodsList: [],
        goodsInfo: {},
        sortSkuMap: {},
        sortList: [],
        goodsSkuMap: {},
        sortSkuList: [],
        firstColumn: [],
        canCancel: false,
        sortIsLoading: true,
        allList: [],
        allSkuList: [],
        allGoodsList: [],
        allIsLoading: true,
        fixedColumn: false,
        emailValue: '',
        operateList: ['下载链接', '导出到邮箱'],
        chooseMaskVisible: false,
        showAddressDialog: false,
        cancelMaskVisible: false,
        cancelOperateList: ['单商品撤排', '删除所有未成盒']
    },
    methods: {
        onSign: (0, o._)(function () {
            var that = this;
            var { collection_activity_no: i, is_b: a } = that.$query;
            that.s({
                collectionActivityNo: i,
                isB: !!a
            });
            return (0, o.f)(that._q(), function () {
                that.initData();
                that._z();
            });
        }),
        onShow() {
            if (this.$hasShow) {
                this.initData();
            }
        },
        initData() {
            if (this.isSortTab) {
                this._r();
            } else {
                this.s({
                    allHasMore: false
                });
                this._u();
            }
        },
        _q: (0, o._)(function () {
            var that = this;
            that.$showLoading();
            var { collectionActivityNo: i } = that;
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt/acg/data/query_goods_list',
                        $c: true,
                        data: {
                            activity_no: i
                        }
                    })
                    .catch(o.e),
                function (i) {
                    that.$hideLoading();
                    if (null == i ? void 0 : i.result) {
                        var a = i.result.acgActGoodsVolist.map((t) => {
                            var { goodsId: i, goodsName: a, goodsDesc: s, minOnSaleNormalPrice: e, maxOnSaleNormalPrice: r } = t;
                            return {
                                goodsId: i,
                                goodsName: a,
                                goodsDesc: s,
                                imgUrl: t.picUrlList[0] || (0, o.ed)(true),
                                fmtPrice: (0, o.gY)(e, r, 100, '-')
                            };
                        });
                        var s = a[0];
                        that.s({
                            acgActGoodsList: a,
                            goodsInfo: s
                        });
                    }
                }
            );
        }),
        _r: (0, o._)(function () {
            var that = this;
            var { collectionActivityNo: a, goodsInfo: s } = that;
            that.s({
                sortIsLoading: true
            });
            that.$showLoading();
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt/acg/data/query_sort_order_list',
                        $c: true,
                        data: {
                            activity_no: a,
                            goods_id: s.goodsId
                        }
                    })
                    .catch(o.e),
                function (a) {
                    that.s({
                        sortIsLoading: false
                    });
                    that.$hideLoading();
                    if (null == a ? void 0 : a.result) {
                        var s = {};
                        var { firstColumn: e, list: r, titleDataList: n, canCancel: c, activityStatus: d } = a.result;
                        (r || []).forEach((t) => {
                            var { skuId: o, data: i } = t;
                            s[o] = i || [];
                        });
                        var l = (n || []).map((i) => {
                            var a = s[i.skuId] || [];
                            return t(
                                t({}, i),
                                {},
                                {
                                    priceYuan: o.N.price(i.price, 100),
                                    soldQuantity: a.length
                                }
                            );
                        });
                        var u = ((t) => {
                            if (t.some((t) => 0 !== t.soldQuantity)) {
                                var o = t.map((t) => t.soldQuantity).filter((t) => !!t);
                                return Math.max(...o);
                            }
                            if (t.every((t) => 1 === t.quantityType)) {
                                return 1;
                            }
                            var i = t
                                .filter((t) => 1 !== t.quantityType)
                                .map((t) => t.quantity)
                                .filter((t) => !!t);
                            return Math.min(Math.max(...i), 99);
                        })(l);
                        var h = d === o.M.STOPPED;
                        that.s({
                            sortList: Array.from(
                                {
                                    length: u
                                },
                                (t, o) => o
                            ),
                            sortSkuMap: s,
                            sortSkuList: l,
                            firstColumn: e,
                            canCancel: c,
                            isStopped: h
                        });
                    }
                }
            );
        }),
        _s() {
            if (!this.isSortTab) {
                var { acgActGoodsList: t, goodsInfo: o } = this;
                var i = t[0];
                var a = {
                    isSortTab: true
                };
                if (o.goodsId !== i.goodsId) {
                    a.goodsInfo = i;
                }
                this.s(a);
                this.initData();
            }
        },
        _t() {
            if (this.isSortTab) {
                this.s({
                    isSortTab: false
                });
                this.initData();
                this.resetObserver();
            }
        },
        _u: (0, o._)(function () {
            var that = this;
            var { collectionActivityNo: a } = that;
            that.s({
                allIsLoading: true
            });
            that.$showLoading();
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt/acg/data/query_statistics_list',
                        $c: true,
                        data: {
                            activity_no: a
                        }
                    })
                    .catch(o.e),
                function (a) {
                    that.s({
                        allIsLoading: false
                    });
                    that.$hideLoading();
                    if (null == a ? void 0 : a.result) {
                        var { rowList: s, titleDataList: e } = a.result;
                        var r = (s || []).map((i) => {
                            var { amount: a, shippingAmount: s, totalAmount: e, goodsData: r } = i;
                            Object.keys(r).forEach((t) => {
                                r[t] = o.N.price(r[t], 100);
                            });
                            return t(
                                t({}, i),
                                {},
                                {
                                    amountYuan: o.N.price(a, 100),
                                    shippingAmount: o.N.price(s, 100),
                                    totalAmountYuan: o.N.price(e, 100),
                                    goodsData: r
                                }
                            );
                        });
                        var n = {};
                        var c = (e || []).map((i) => {
                            var { goodsId: a, goodsName: s } = i;
                            var e = t(
                                t({}, i),
                                {},
                                {
                                    priceYuan: o.N.price(i.price, 100)
                                }
                            );
                            n[a]
                                ? n[a].skuList.push(e)
                                : (n[a] = {
                                      count: 0,
                                      goodsName: s,
                                      skuList: [e]
                                  });
                            n[a].count += 1;
                            return e;
                        });
                        var d = Array.from(new Set(c.map((t) => t.goodsId))).map((t) => {
                            var { count: o, goodsName: i } = n[t];
                            return {
                                goodsId: t,
                                goodsName: i,
                                count: o
                            };
                        });
                        that.s({
                            allList: r,
                            allSkuList: c,
                            allGoodsList: d,
                            goodsSkuMap: n
                        });
                    }
                }
            );
        }),
        _v(t) {
            var { goodsId: i } = (0, o.g)(t);
            var { acgActGoodsList: a } = this;
            var s = a.find((t) => t.goodsId === i);
            this.s({
                goodsInfo: s
            });
            this.initData();
        },
        resetObserver() {
            this.columnObserver = uni.createIntersectionObserver(this);
            this.columnObserver
                .relativeTo('.schedule-wrap', {
                    left: 0
                })
                .observe('.observer-line', (t) => {
                    t && t.intersectionRatio > 0
                        ? this.s({
                              fixedColumn: false
                          })
                        : this.s({
                              fixedColumn: true
                          });
                });
        },
        _w() {
            this.s({
                chooseMaskVisible: !this.chooseMaskVisible
            });
        },
        onOperateChange(t) {
            var { type: o } = t.detail;
            this._w();
            '导出到邮箱' === o ? this._y() : '下载链接' === o && this._A();
        },
        _x(t) {
            var { value: i } = (0, o.g)(t);
            this.s({
                emailValue: i
            });
        },
        _y() {
            var { showAddressDialog: t } = this;
            this.s({
                showAddressDialog: !t
            });
        },
        _z: (0, o._)(function () {
            var that = this;
            return (0, o.f)((0, o.ah)().catch(o.e), function (o) {
                if (o && o.emailAddress) {
                    that.s({
                        emailValue: o.emailAddress
                    });
                }
            });
        }),
        submitAddress() {
            var { emailValue: t } = this;
            var o = (t || '').trim().replace(/ /g, '');
            o.indexOf('@') > 0
                ? this._B(o)
                : this.$showToast({
                      title: '邮箱格式不正确！'
                  });
        },
        _A() {
            this._B();
        },
        _B: (0, o._)(function (t) {
            if (void 0 === t) {
                t = '';
            }
            var that = this;
            var { goodsInfo: a, collectionActivityNo: s } = that;
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_export/order/acg_async_preview_excel',
                        data: {
                            activityNo: s,
                            goodsId: a.goodsId,
                            emailAddress: t
                        }
                    })
                    .catch(o.e),
                function (a) {
                    if (a && a.success) {
                        return (0, o.D)(function () {
                            if (!t) {
                                that.$showLoading();
                                return (0, o.f)(that.je().catch(o.e), function (t) {
                                    that.$hideLoading();
                                    if (t) {
                                        (0, o.P)({
                                            data: t
                                        });
                                    }
                                });
                            }
                            that._y();
                            that.$showToast({
                                title: '已导出到邮箱'
                            });
                        });
                    }
                }
            );
        }),
        je: (0, o._)(function () {
            var that = this;
            var { collectionActivityNo: i, goodsInfo: s } = that;
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_export/order/query_poll_acg_preview_excel',
                        data: {
                            activityNo: i,
                            goodsId: s.goodsId
                        }
                    })
                    .catch(o.e),
                function (i) {
                    var s = (0, o.k)(i, 'result.status');
                    var e = (0, o.k)(i, 'result.url') || '';
                    return s === a.E.ONGOING
                        ? (0, o.f)((0, o.cP)(2000), function () {
                              return that.je();
                          })
                        : e;
                }
            );
        }),
        _C(t) {
            var { isB: i, isStopped: a, canCancel: s } = this;
            var { action: e } = (0, o.gb)(t);
            'cancel' !== e || i || (!a && s)
                ? this._D(e)
                : this.$showToast({
                      title: '团购不支持撤排'
                  });
        },
        _D(t) {
            var { goodsInfo: i, collectionActivityNo: a, isB: s } = this;
            var e = {
                collection_activity_no: a,
                goods_id: i.goodsId,
                action: t
            };
            if ('cancel' === t && !s) {
                var r = (0, o.c7)();
                e.follower_user_no = r.userNo;
            }
            (0, o.T)({
                pageName: 'ktt_acg_excel',
                params: e
            });
        },
        _E: (0, o._)(function () {
            var that = this;
            var { collectionActivityNo: i, goodsInfo: a } = that;
            return (0, o.f)(
                that.$showModal({
                    title: '确定删除全部未成盒吗?',
                    content: '删除即为取消未成盒订单，操作不可撤销，请谨慎操作',
                    cancelText: '取消',
                    confirmText: '确定'
                }),
                function (s) {
                    if (s.confirm) {
                        that.$baseRequest({
                            url: '/api/ktt_order/business/cancel/acg_cancel_unpacked',
                            $c: true,
                            data: {
                                activity_no: i,
                                goods_id: a.goodsId
                            }
                        })
                            .then(
                                (0, o._)(function () {
                                    that.$showToast({
                                        title: '已移除'
                                    });
                                    that.$showLoading();
                                    return (0, o.f)((0, o.cP)(3500), function () {
                                        that.initData();
                                        that.$hideLoading();
                                    });
                                })
                            )
                            .catch(o.e);
                    }
                }
            );
        }),
        _F() {
            this.s({
                cancelMaskVisible: !this.cancelMaskVisible
            });
        },
        _G(t) {
            var { type: o } = t.detail;
            this._F();
            '单商品撤排' === o ? this._D('cancel') : '删除所有未成盒' === o && this._E();
        },
        _H() {
            this._K(120);
        },
        _I() {
            this._K(121);
        },
        _K(t) {
            var { goodsInfo: i, collectionActivityNo: a } = this;
            var s = (0, o.k)(this, '$currentPage.pageProperties.page_sn') + '_bottom_poster';
            var e = this.v({
                defaultShareInfo: {
                    path: o.L.activity,
                    params: {
                        collection_activity_no: a
                    }
                },
                extUrlParams: {
                    _x_ref_share_src: s
                }
            });
            var { path: r = '' } = e || {};
            r = r.replace('ref_share_channel=message', 'ref_share_channel=poster');
            this.bV(
                {
                    shareScene: t,
                    collectionActivityNo: a,
                    goodsId: i.goodsId,
                    path: o.L.activity,
                    params: {
                        collection_activity_no: a
                    }
                },
                r
            );
        }
    }
});
</script>
<style>
.bcw {
    padding-bottom: 24rpx;
}
.bcw .bcx {
    background: #fff;
}
.bcw .tab-wrap {
    align-items: center;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.bcw .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    justify-content: center;
    width: 50%;
}
.bcw .tab-wrap .tab-item .a1f {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
}
.bcw .tab-wrap .tab-item .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.bcw .tab-wrap .tab-item .a1f.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.bcw .bcy {
    box-shadow: inset 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    padding: 18rpx 0;
}
.bcw .bcy .bcz {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    flex-shrink: 0;
    flex-wrap: nowrap;
    font-size: 28rpx;
    font-weight: 400;
    height: 60rpx;
    line-height: 60rpx;
    max-width: 312rpx;
    overflow: hidden;
    padding: 0 16rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: auto;
}
.bcw .bcy .bcz:first-child {
    margin-left: 32rpx;
}
.bcw .bcy .bcz + .bcz {
    margin-left: 16rpx;
}
.bcw .bcy .bcz.lz {
    background: rgba(7, 193, 96, 0.12);
    color: #07c160;
}
.bcw .bcy .bc0 {
    flex-shrink: 0;
    height: 60rpx;
    width: 32rpx;
}
.bcw .bc1 {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
    padding: 32rpx 32rpx 0;
}
.bcw .bc1 .t {
    color: #58595b;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 1;
}
.bcw .bc1 .bc2 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
}
.bcw .bc1 .bc2 .bc3 {
    background: var(--theme-color-green, #07c160);
}
.bcw .bc1 .bc2 .bc3,
.bcw .bc1 .bc2 .bc4 {
    border-radius: 50%;
    height: 12rpx;
    margin-right: 8rpx;
    width: 12rpx;
}
.bcw .bc1 .bc2 .bc4 {
    background: #ff6722;
    margin-left: 24rpx;
}
.bcw .bc1 .bc2 .bc5 {
    background: rgba(250, 202, 59, 0.2);
    border: 2rpx solid rgba(0, 0, 0, 0.03);
    border-radius: 4rpx;
    height: 30rpx;
    margin-right: 8rpx;
    width: 30rpx;
}
.bcw .bc1 .bc6 {
    background: rgba(0, 0, 0, 0.06);
    height: 20rpx;
    margin: 0 22rpx;
    width: 2rpx;
}
.bcw .a4w {
    align-items: flex-start;
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin: 26rpx auto 34rpx;
    width: 686rpx;
}
.bcw .a4w .bc7 {
    background: rgba(0, 0, 0, 0.02);
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    flex-shrink: 0;
    width: 120rpx;
}
.bcw .a4w .bc7 .ky {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 22rpx;
    height: 68rpx;
    justify-content: center;
    text-align: center;
    width: 100%;
}
.bcw .a4w .bc7 .ky:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.bcw .a4w .bc7 .ky:nth-child(n + 3) {
    height: 95rpx;
}
.bcw .a4w .bc7 .ky.bc8 {
    color: var(--theme-color-green, #07c160);
}
.bcw .a4w .bc7 .ky.bc9 {
    color: #ff6722;
}
.bcw .a4w .bc_ {
    align-items: flex-start;
    display: flex;
    flex-grow: 1;
    flex-wrap: nowrap;
    margin: 0;
    padding: 0;
    white-space: nowrap;
    width: 566rpx;
}
.bcw .a4w .bc_ .bc- {
    display: inline-block;
    flex-shrink: 0;
    width: 176rpx;
}
.bcw .a4w .bc_ .bc-:not(:first-child) {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
}
.bcw .a4w .bc_ .bc-.__table-column-1 {
    width: 568rpx;
}
.bcw .a4w .bc_ .bc-.__table-column-2 {
    width: 284rpx;
}
.bcw .a4w .bc_ .bc-.__table-column-3 {
    width: 190rpx;
}
.bcw .a4w .bc_ .bc- .a4z {
    color: #58595b;
    font-size: 24rpx;
    height: 68rpx;
    line-height: 68rpx;
    overflow: hidden;
    padding: 0 16rpx;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.bcw .a4w .bc_ .bc- .a4z.bda {
    background: rgba(0, 0, 0, 0.02);
}
.bcw .a4w .bc_ .bc- .a4z:nth-child(2) {
    color: #151516;
}
.bcw .a4w .bc_ .bc- .a4z:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.bcw .a4w .bc_ .bc- .a4z:nth-child(n + 3) {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 95rpx;
    justify-content: center;
    padding: 0 16rpx;
}
.bcw .a4w .bc_ .bc- .a4z:nth-child(n + 3) image {
    border-radius: 8rpx;
    height: 36rpx;
    width: 36rpx;
}
.bcw .a4w .bc_ .bc- .a4z:nth-child(n + 3) text {
    color: #151516;
    font-size: 22rpx;
    line-height: 22rpx;
    margin-top: 8rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.bcw .a4w .bc_ .bc- .a4z.bc5 {
    background: rgba(250, 202, 59, 0.1);
}
.bcw .a4w .bc_ .bc- .a4z.bc5 image {
    opacity: 0.8;
}
.bcw .a4w .bc_ .bc- .a4z.bc5 text {
    opacity: 0.6;
}
.bdb {
    padding: 34rpx;
}
.schedule-wrap {
    align-items: flex-start;
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin: 0 auto;
    position: relative;
    transform: translate(0, 0);
    width: 100%;
}
.schedule-wrap .bdc {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    flex-shrink: 0;
    text-align: center;
    width: 144rpx;
}
.schedule-wrap .bdc.observer-line {
    background: none;
    border-right: 0;
    height: 100%;
    left: 432rpx;
    overflow: hidden;
    position: absolute;
    top: 0;
    width: 1px;
}
.schedule-wrap .bdc.bdd {
    width: 128rpx;
}
.schedule-wrap .bdc.bdd.bde {
    left: 432rpx;
    position: absolute;
    top: 0;
}
.schedule-wrap .bdc.bdd.ae3 {
    background: #fff;
    left: 0;
    position: fixed;
    z-index: 2;
}
.schedule-wrap .bdc.bdd.ae3 > .ky {
    background: rgba(0, 0, 0, 0.02) !important;
    position: relative;
    z-index: 2 !important;
}
.schedule-wrap .bdc.v4 {
    visibility: hidden;
}
.schedule-wrap .bdc .ky {
    color: #58595b;
    font-size: 24rpx;
    height: 68rpx;
    line-height: 68rpx;
    overflow: hidden;
    padding: 0 16rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.schedule-wrap .bdc .ky:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.schedule-wrap .bdc .ky.bdf {
    background: rgba(0, 0, 0, 0.02);
}
.schedule-wrap .bdc .ky.ad7 {
    position: relative;
}
.schedule-wrap .bdc .ky.ad7:before {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1rpx;
    left: 0;
    position: absolute;
    top: 0;
    transform: rotate(26.5deg);
    transform-origin: top left;
    width: 150rpx;
}
.schedule-wrap .bdc .ky.ad7 .bdg {
    bottom: 8rpx;
    font-size: 24rpx;
    left: 10rpx;
    line-height: 1;
    position: absolute;
}
.schedule-wrap .bdc .ky.ad7 .bdh {
    font-size: 24rpx;
    line-height: 1;
    position: absolute;
    right: 10rpx;
    top: 8rpx;
}
.schedule-wrap .bdc .ky.bdi {
    height: 272rpx;
    line-height: 272rpx;
}
.schedule-wrap .bdj {
    align-items: flex-start;
    display: flex;
    flex-grow: 1;
    flex-wrap: nowrap;
    margin: 0;
    padding: 0;
    white-space: nowrap;
}
.schedule-wrap .bdj .bdk {
    display: inline-block;
    flex-shrink: 0;
    text-align: center;
    width: 128rpx;
}
.schedule-wrap .bdj .bdk .bdl {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 24rpx;
    height: 68rpx;
    line-height: 68rpx;
    overflow: hidden;
    padding: 0 16rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.schedule-wrap .bdj .bdk .bdl.bdn {
    align-items: center;
    display: flex;
    height: 204rpx;
    line-height: 36rpx;
    overflow: auto;
    white-space: normal;
}
.schedule-wrap .bdj .bdk .bdl:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.schedule-wrap .bdj .bdk:last-child .bdl {
    border-right: 0;
}
.schedule-wrap .bdo {
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
}
.schedule-wrap .bdo .bdp {
    display: flex;
}
.schedule-wrap .bdo .bdp:not(:first-child) .bdl:first-child {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.aya {
    background: #fff;
    bottom: 0;
    box-shadow: inset 0rpx 1rpx 0rpx 0rpx #ededed;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.aya .jr {
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.aya .jr,
.aya .jr .bdq {
    align-items: center;
    display: flex;
}
.aya .jr .bdq {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 574rpx;
}
.aya .jr .ve {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-direction: column;
    font-size: 22rpx;
    line-height: 1;
}
.aya .jr .ve .iq {
    height: 48rpx;
    margin-bottom: 8rpx;
    width: 48rpx;
}
.aya .bdr {
    justify-content: space-between;
    padding: 16rpx 23rpx;
}
.aya .bdr,
.aya .bdr .btn {
    align-items: center;
    display: flex;
}
.aya .bdr .btn {
    background: #fff;
    flex-direction: column;
    height: 84rpx;
    width: 80rpx;
}
.aya .bdr .btn image {
    flex: 0 0 auto;
    height: 56rpx;
    width: 56rpx;
}
.aya .bdr .btn text {
    color: #58595b;
    font-size: 20rpx;
    line-height: 20rpx;
    margin-top: 8rpx;
}
.aya .bdr .btn.b {
    opacity: 0.6;
}
.aya .bdr.bds {
    padding: 16rpx 54rpx;
}
.aq4 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: auto;
    padding: 40rpx;
    width: 590rpx;
}
.aq4 .aq5 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 40rpx;
}
.aq4 .bdt {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    margin-bottom: 40rpx;
    padding: 0 24rpx;
    width: 100%;
}
.aq4 .bdt .y4 {
    color: #151516;
    height: 30rpx;
    width: 100%;
}
.aq4 .bdt .c {
    color: #9c9c9c;
}
.aq4 .aq8 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 502rpx;
}
</style>
