<template>
    <view>
        <r style="display: contents">
            <el usePlace title="添加素材库"></el>
            <v class="dsx">
                <s
                    @loadMore="loadMoreGoodsImage"
                    :hasMore="hasMore"
                    :loadMoreError="loadMoreError"
                    :loading="isLoading"
                    noMoreText=""
                    :rootMargin="200"
                    v-if="showGoodsList.length || hasMore"
                >
                    <v class="ao5" v-for="(item, index) in showGoodsList" :key="index">
                        <v class="j2">{{ item.goodsName }}</v>

                        <v class="e9">
                            <v
                                @tap.native="handleClickItem($event, { url: imgUrl })"
                                class="uz"
                                :data-url="imgUrl"
                                v-for="(imgUrl, index1) in item.goodsDetailImageUrls"
                                :key="index1"
                            >
                                <j>
                                    <g lazyLoad class="sk" externalClass="sk" mode="aspectFill" resizeWidth="165" :src="imgUrl"></g>
                                </j>

                                <v class="gu">
                                    <m :select="selectMap[imgUrl]"></m>
                                </v>

                                <v class="dsy" v-if="disableSelectMap[imgUrl]">已添加</v>
                            </v>
                        </v>
                    </v>
                </s>
                <v class="s-">
                    <v class="jr">
                        <v @tap.native="handleSelectAll" class="b-c">
                            <m :select="isAllSelected"></m>
                            <v class="dsz">全选</v>
                        </v>
                        <v @tap.native="handleSubmit" class="akt">立即添加</v>
                    </v>
                    <t></t>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../$/a5');
var s = require('../../c');
(0, t.p)({
    pageProperties: s.$,
    goodsList: [],
    filterMap: {},
    data: {
        disableSelectMap: {},
        isAllSelected: false,
        maxSize: 0,
        selectMap: {},
        curSelectedSize: 0,
        showGoodsList: [],
        hasMore: false,
        isLoading: false,
        loadMoreError: false
    },
    onLoad() {
        var that = this;
        this.$eventChannel.once(
            227,
            (0, e._)(function (s) {
                var { imgMap: a, goodsList: o, maxSize: i, curSelectedSize: r, frontChainType: l, supplierUserNo: d, activityNo: n } = s;
                that.goodsList = o;
                that.setData({
                    disableSelectMap: a,
                    maxSize: i,
                    curSelectedSize: r,
                    frontChainType: l,
                    supplierUserNo: d,
                    activityNo: n
                });
                that.$showLoading({
                    title: '加载中'
                });
                return (0, e.f)(that.loadMoreGoodsImage().catch(e.e), function () {
                    that.$hideLoading();
                });
            })
        );
    },
    getIsAllSelected() {
        var { selectMap: e, showGoodsList: t } = this;
        var s = t.every((t) => t.goodsDetailImageUrls.every((t) => e[t]));
        this.setData({
            isAllSelected: t.length === this.goodsList.length && s
        });
    },
    handleSelectAll() {
        var { isAllSelected: e, selectMap: t, maxSize: s, curSelectedSize: a, showGoodsList: o } = this;
        if (e) {
            this.setData({
                selectMap: {},
                isAllSelected: false
            });
        } else {
            var i = Object.keys(t).filter((e) => t[e]).length + a;
            o.forEach((e) => {
                e.goodsDetailImageUrls.forEach((e) => {
                    t[e] || (i < s && (t[e] = true), i++);
                });
            });
            if (i > s) {
                this.$showToast({
                    title: '最多只能添加' + s + '个素材'
                });
            }
            this.setData({
                selectMap: t,
                isAllSelected: i <= s && o.length === this.goodsList.length
            });
        }
    },
    handleClickItem(t) {
        var { selectMap: s, maxSize: a, curSelectedSize: o } = this;
        var { url: i } = (0, e.g)(t);
        if (Object.keys(s).filter((e) => s[e]).length + o >= a && !s[i]) {
            this.$showToast({
                title: '最多只能添加' + a + '个素材'
            });
        } else {
            s[i] = !s[i];
            this.setData({
                selectMap: s
            });
            this.getIsAllSelected();
        }
    },
    handleSubmit() {
        var { selectMap: t, maxSize: s, curSelectedSize: a } = this;
        var o = Object.keys(t).filter((e) => t[e]);
        if (o.length) {
            o.length > s - a
                ? this.$showToast({
                      title: '最多只能添加' + s + '个素材'
                  })
                : (this.$eventChannel.emit(228, {
                      imgList: o
                  }),
                  (0, e.dy)());
        } else {
            this.$showToast({
                title: '请选择素材'
            });
        }
    },
    loadMoreGoodsImage: (0, e._)(function () {
        var that = this;
        var { showGoodsList: a, frontChainType: o, supplierUserNo: i, activityNo: r } = that;
        var l = a.length;
        var d = that.goodsList.slice(l, l + 5);
        that.setData({
            isLoading: true,
            loadMoreError: false
        });
        var n = [];
        return (0, e.d)(
            function () {
                return o === s.a0.supply
                    ? (0, e.f)(
                          that
                              .$baseRequest({
                                  url: '/api/supply_chain/promotion/goods_list',
                                  $c: true,
                                  $s: true,
                                  data: {
                                      page_number: 1,
                                      page_size: 5,
                                      scene: 'recallByGoodsIdList',
                                      goods_id_list: d.map((e) => e.pddGoodsId)
                                  }
                              })
                              .catch((e) => {
                                  throw (
                                      (that.setData({
                                          isLoading: false,
                                          loadMoreError: true
                                      }),
                                      e)
                                  );
                              }),
                          function (s) {
                              n = ((0, e.k)((s = s || {}), 'result.promotionGoodsList') || []).map((e) => {
                                  var { goodsName: s, goodsDetailImageUrls: a } = e;
                                  return {
                                      goodsName: s,
                                      goodsDetailImageUrls: a.filter((e) => !that.filterMap[e] && ((that.filterMap[e] = true), true))
                                  };
                              });
                          }
                      )
                    : (0, e.D)(function () {
                          if (o === s.a0.newSettle) {
                              return (0, e.f)(
                                  that
                                      .$baseRequest({
                                          url: '/api/purchase/goods/library/owner/owner_query_library_goods_info_for_group',
                                          $c: true,
                                          $s: true,
                                          data: {
                                              page_no: 1,
                                              page_size: 5,
                                              goods_id_list: d.map((e) => e.pddGoodsId || e.foreignGoodsId),
                                              supplier_uin: i,
                                              activity_no: r
                                          }
                                      })
                                      .catch((e) => {
                                          throw (
                                              (that.setData({
                                                  isLoading: false,
                                                  loadMoreError: true
                                              }),
                                              e)
                                          );
                                      }),
                                  function (s) {
                                      n = ((0, e.k)((s = s || {}), 'result.goodsList') || []).map((e) => {
                                          var { goodsName: s, detailGallery: a } = e;
                                          return {
                                              goodsName: s,
                                              goodsDetailImageUrls: a
                                                  .filter((e) => {
                                                      var { url: s, type: a } = e;
                                                      return !that.filterMap[s] && 0 === a && ((that.filterMap[s] = true), true);
                                                  })
                                                  .map((e) => e.url)
                                          };
                                      });
                                  }
                              );
                          }
                      });
            },
            function () {
                var e = a.concat(n);
                that.setData({
                    showGoodsList: e,
                    hasMore: e.length < that.goodsList.length,
                    isLoading: false
                });
            }
        );
    })
});
</script>
<style>
.dsx,
page {
    background: #fff;
}
.dsx {
    padding: 32rpx 0 140rpx;
}
.dsx .ao5 {
    margin-top: 40rpx;
    padding-left: 32rpx;
}
.dsx .ao5:first-child {
    margin-top: 0;
}
.dsx .ao5 .j2 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 44rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 640rpx;
}
.dsx .ao5 .e9 {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    margin-top: 24rpx;
}
.dsx .ao5 .e9 .uz {
    height: 220rpx;
    margin-left: 14rpx;
    position: relative;
    width: 220rpx;
}
.dsx .ao5 .e9 .uz:nth-child(n + 4) {
    margin-top: 14rpx;
}
.dsx .ao5 .e9 .uz:nth-child(3n + 1) {
    margin-left: 0;
}
.dsx .ao5 .e9 .uz .sk {
    height: 220rpx;
    width: 220rpx;
}
.dsx .ao5 .e9 .uz .gu {
    left: 8rpx;
    position: absolute;
    top: 8rpx;
}
.dsx .ao5 .e9 .uz .dsy {
    background: rgba(0, 0, 0, 0.3);
    border-radius: 0 0 0 8rpx;
    color: #fff;
    font-size: 24rpx;
    height: 30rpx;
    line-height: 30rpx;
    position: absolute;
    right: 0;
    text-align: center;
    top: 0;
    width: 80rpx;
}
.dsx .s- {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    justify-content: space-between;
    left: 0;
    padding: 24rpx 28rpx;
    position: fixed;
    width: 100%;
    z-index: 9;
}
.dsx .s- .b-c,
.dsx .s- .jr {
    align-items: center;
    display: flex;
}
.dsx .s- .jr {
    justify-content: space-between;
    width: 100%;
}
.dsx .s- .dsz {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 12rpx;
}
.dsx .s- .akt {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 524rpx;
}
</style>
