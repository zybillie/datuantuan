<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'已删除' + goodsName"></el>
            <v class="fo" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                <eg @onSearch="handleSearch" exClsSearchClass="t7 d50" :placeholder="'搜索' + goodsName + '名称'" placeholderStyle="color: #9c9c9c" :searchValue="searchKey"></eg>
                <scroll-view enableFlex scrollX class="w_" v-if="tabList.length > 1 || (tabList[0] && tabList[0] !== defaultCategoryKey)">
                    <v class="d51"></v>
                    <v
                        @tap.native="handleTabChange($event, { index })"
                        :class="'tab-item ' + (activeTabIndex === index ? 'lz' : '')"
                        :data-index="index"
                        v-for="(item, index) in tabList"
                        :key="index"
                    >
                        {{ item.categoryName }}

                        <v class="ak1">({{ item.goodsNumber }})</v>
                    </v>
                    <v class="d51"></v>
                </scroll-view>
            </v>
            <s
                @loadMore="loadMore"
                :hasMore="tabList[activeTabIndex].hasMore"
                :loadMoreError="tabList[activeTabIndex].loadMoreError"
                :loading="tabList[activeTabIndex].loading"
                :rootMargin="300"
                v-if="tabList[activeTabIndex].list.length"
            >
                <v class="d5w">
                    <v
                        @tap.native="gotoGoodsDetail($event, { index })"
                        :class="'dx8 ' + (index === 0 ? 'uh' : '')"
                        :data-index="index"
                        v-for="(item, index) in tabList[activeTabIndex].list"
                        :key="index"
                    >
                        <dp :goodsInfo="item"></dp>

                        <v class="d52">
                            <v class="d53" v-if="item.isGoodsBlocked">商品屏蔽中</v>
                            <v class="d54">
                                <v @tap.native.stop.prevent="handleGoodsRestore($event, { index, log: '6708838' })" class="bcz" :data-index="index" data-log="6708838">恢复</v>
                                <v
                                    @tap.native.stop.prevent="gotoGoodsDetail($event, { index, log: '6708839' })"
                                    class="bcz"
                                    :data-index="index"
                                    data-log="6708839"
                                    v-if="!isSignUpActivity"
                                >
                                    查看详情
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </s>
            <v class="tt" v-else-if="(!hasMore || !tabList.length) && !loading">
                <bw :hintText="searchKey ? '暂无搜索结果' : '暂无删除' + goodsName" :type="searchKey ? 'search' : 'order'"></bw>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var o = require('../../$/a5');
var s = require('../../c');
var i = require('../../$/kx');
class r extends a.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_group/group_query/query_hide_goods_list',
                    $s: true,
                    $c: true
                },
                t
            ),
            pageSize: 20,
            key: 'goodsId',
            name: 'HideGoodsListModal'
        });
    }
    formatList(t) {
        var { goodsInfoWithSkuVoList: a = [] } = t;
        return a.map((t) =>
            e(
                e({}, (0, s.bd)(t).goodsInfo),
                {},
                {
                    isBackEnd: true
                }
            )
        );
    }
    setHasMore(t) {
        var e;
        this.hasMore = !!(null === (e = null == t ? void 0 : t.goodsInfoWithSkuVoList) || void 0 === e ? void 0 : e.length);
    }
}
(0, o.p)({
    mixins: [a.gf, a.hh],
    pageProperties: s.ce,
    data: {
        goodsName: '商品',
        searchKey: '',
        defaultCategoryKey: s.ba,
        activeTabIndex: 0,
        tabList: [],
        hasMore: true,
        loading: false
    },
    localTabsMap: {},
    listModelMap: {},
    allGoodsMap: {},
    selectTabKey: '',
    isSupplyChain: false,
    scInfoForEdit: {},
    onLoad() {
        this.$eventChannel.once(35, (t) => {
            var { allGoodsMap: e, deleteGoodsListMap: a, selectTabKey: o, isSupplyChain: s, scInfoForEdit: i } = t;
            this.localTabsMap = a;
            this.allGoodsMap = e;
            this.selectTabKey = o;
            this.isSupplyChain = s;
            this.scInfoForEdit = i;
        });
        this.queryTab();
    },
    handleSearch(t) {
        var { value: e } = (0, a.g)(t);
        var o = (e || '').trim();
        if (o !== this.searchKey) {
            this.setData({
                searchKey: o
            });
            Object.values(this.listModelMap).forEach((t) =>
                t
                    .updateRequestParams({
                        data: {
                            keyword: this.searchKey
                        }
                    })
                    .reset()
            );
            this.queryTab();
        }
    },
    handleTabChange(t) {
        var { index: e } = (0, a.g)(t);
        this.setData({
            activeTabIndex: e
        });
        this.loadMore();
    },
    queryTab() {
        var { searchKey: t } = this;
        this.$baseRequest(
            e(
                e({}, s.b6),
                {},
                {
                    data: {
                        collectionActivityNo: this.$query.collection_activity_no,
                        goodsNameLike: t
                    }
                }
            )
        ).then((a) => {
            var { result: { categoryGoodsNumberList: o = [] } = {} } = a;
            var s = e({}, this.localTabsMap);
            var r = o
                .map((e) => {
                    var { categoryName: a = '', goodsNumber: o = 0 } = e;
                    var r = (0, i.t)(a);
                    var d = ((s[r] || {}).list || []).filter((e) => !t || e.goodsName.indexOf(t) > -1);
                    delete s[r];
                    return {
                        categoryName: a,
                        tabKey: r,
                        list: d,
                        loading: false,
                        hasMore: true,
                        loadMoreError: false,
                        goodsNumber: d.filter((t) => !t.isBackEnd).length + o - Object.values(this.allGoodsMap).filter((t) => t && !t.isDeleted && t.tabKey === r).length
                    };
                })
                .concat(
                    Object.keys(s).map((e) => {
                        var a = ((s[e] || {}).list || []).filter((e) => !t || e.goodsName.indexOf(t) > -1);
                        return {
                            categoryName: (0, i.a)(e),
                            tabKey: e,
                            list: a,
                            loading: false,
                            hasMore: true,
                            loadMoreError: false,
                            goodsNumber: a.length
                        };
                    })
                )
                .filter((t) => t.goodsNumber);
            this.setData({
                tabList: r.reduce((t, e) => ((null == e ? void 0 : e.tabKey) === this.selectTabKey ? t.unshift(e) : t.push(e), t), []),
                activeTabIndex: 0
            });
            this.loadMore();
        });
    },
    handleGoodsRestore(t) {
        this.standardLogClick(t);
        var { index: e } = (0, a.g)(t);
        var { tabList: o, activeTabIndex: s } = this;
        var i = o[s].list[e];
        this._handleGoodsRestore({
            index: e,
            activeTabIndex: s,
            goodsInfo: i
        });
    },
    _handleGoodsRestore: (0, a._)(function (e) {
        var { index: o, activeTabIndex: s, goodsInfo: i } = e;
        var r = false;
        var that = this;
        var { tabList: l } = that;
        var { goodsId: n, unique: c, supplierRestrict: { canResume: h = true } = {} } = i;
        var { list: u, goodsNumber: g, tabKey: b } = l[s];
        var y = that.$query.collection_activity_no;
        return h
            ? (0, a.d)(
                  function () {
                      if (that.isSupplyChain) {
                          return (0, a.f)(
                              that
                                  .$baseRequest({
                                      url: '/api/ktt_group/supplychain/group/goods_can_sell',
                                      $e: true,
                                      data: {
                                          ktt_goods_id: n,
                                          collection_activity_no: y
                                      }
                                  })
                                  .then((t) => {
                                      var {
                                          result: { can: e }
                                      } = t;
                                      e ||
                                          (that.scInfoForEdit && that.scInfoForEdit.scResourceSn
                                              ? that.$showToast({
                                                    title: '该商品已不在活动中，暂无法恢复'
                                                })
                                              : that.$showToast({
                                                    title: '该商品属于活动商品，暂无法恢复，请前往活动页开团'
                                                }));
                                      return e;
                                  })
                                  .catch(
                                      (t) => (
                                          that.$showToast({
                                              title: t.errMsg || '恢复失败，请稍后再试'
                                          }),
                                          false
                                      )
                                  ),
                              function (t) {
                                  t || (r = true);
                              }
                          );
                      }
                  },
                  function (e) {
                      if (r) {
                          return e;
                      }
                      var a = that.localTabsMap[b];
                      if (a) {
                          a.list = a.list.filter((t) => t.unique !== c);
                      }
                      u.splice(o, 1);
                      that.setData(t(t({}, 'tabList[' + s + '].list', u), 'tabList[' + s + '].goodsNumber', g - 1));
                      that.allGoodsMap[n] = {
                          tabKey: b,
                          isDeleted: false
                      };
                      that.$eventChannel.emit(34, {
                          goodsInfo: i
                      });
                      that.$showToast({
                          title: '已恢复至团编辑页'
                      });
                  }
              )
            : that.$showToast({
                  title: '该商品不可恢复'
              });
    }),
    gotoGoodsDetail(t) {
        this.standardLogClick(t);
        var { index: o } = (0, a.g)(t);
        var { tabList: i, activeTabIndex: r } = this;
        var d = i[r].list[o];
        var l = (0, s.o)();
        Object.keys(l).forEach((t) => {
            l[t][s.m.canEdit] = false;
        });
        this.$eventChannel.onceOnShow(106, (t) => {
            var {
                goodsInfo: { unique: e }
            } = t;
            if (d.unique === e) {
                this._handleGoodsRestore({
                    index: o,
                    activeTabIndex: r,
                    goodsInfo: d
                });
            }
        });
        a.J.trigger(107, {
            goodsInfo: e(
                e({}, d),
                {},
                {
                    goodsConfig: l
                }
            ),
            isDeleteGoods: true,
            disableMsg: '已删除商品不可编辑，如需编辑请先恢复'
        });
        (0, a.O)({
            url: a.L.goodsEdit,
            params: {
                is_modify: 1
            }
        });
    },
    loadMore: (0, a._)(function () {
        var that = this;
        var { activeTabIndex: o, tabList: s } = that;
        var i = s[o];
        if (i) {
            var { categoryName: r, tabKey: d } = i;
            that.setData(t({}, 'tabList[' + o + '].loading', true));
            that.$showLoading();
            return (0, a.f)(
                that
                    .getListModel(r, d)
                    .getNextPage()
                    .then((a) => {
                        var { abort: s, list: i = [], hasMore: r } = a;
                        s ||
                            ((i = that.tabList[o].list.concat(
                                i.filter((t) => {
                                    var { goodsId: a } = t;
                                    return !that.allGoodsMap[a];
                                })
                            )),
                            that.setData(t(t({}, 'tabList[' + o + '].list', i), 'tabList[' + o + '].hasMore', r)));
                    })
                    .catch(() => {
                        that.setData(t(t({}, 'tabList[' + o + '].loadMoreError', true), 'tabList[' + o + '].hasMore', false));
                    }),
                function () {
                    that.$hideLoading();
                    that.setData(t({}, 'tabList[' + o + '].loading', false));
                }
            );
        }
    }),
    getListModel(t, e) {
        this.listModelMap[e] ||
            (this.listModelMap[e] = new r({
                data: {
                    categoryName: t,
                    keyword: this.searchKey,
                    collectionActivityNo: this.$query.collection_activity_no
                }
            }));
        return this.listModelMap[e];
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
.t7.d50 {
    padding: 16rpx 32rpx;
}
.fo {
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.w_ {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.w_,
.w_ .tab-item {
    display: flex;
    height: 96rpx;
}
.w_ .tab-item {
    align-items: center;
    color: #58595b;
    flex-shrink: 0;
    font-size: 32rpx;
    justify-content: center;
    line-height: 32rpx;
    padding: 0 32rpx;
}
.w_ .tab-item .ak1 {
    color: #2e2323;
    font-size: 24rpx;
}
.w_ .tab-item.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.w_ .tab-item.lz .ak1 {
    color: var(--theme-color-green, #07c160);
    font-weight: 400;
}
.w_ .tab-item.lz::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    display: block;
    height: 4rpx;
    left: 56rpx;
    position: absolute;
    right: 56rpx;
}
.w_ .d51 {
    flex-shrink: 0;
    width: 32rpx;
}
.dx8 {
    background-color: #fff;
    margin-top: 24rpx;
    padding: 24rpx;
}
.dx8.uh {
    margin-top: 0;
}
.dx8 .d52 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
}
.dx8 .d52 .d53 {
    color: #fa5151;
    font-size: 26rpx;
    line-height: 1;
}
.dx8 .d54 {
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
}
.dx8 .d54 .bcz {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx;
    line-height: 56rpx;
    margin-left: 16rpx;
    min-width: 120rpx;
    padding: 0 16rpx;
    text-align: center;
}
</style>
