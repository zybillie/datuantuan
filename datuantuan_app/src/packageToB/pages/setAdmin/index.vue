<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isSetAdminPage ? '管理员设置' : '帮卖团长设置'"></el>
            <v class="fqe" :style="'top: ' + navBarHeight + 'px'">
                <v class="nj" v-if="isSetAdminPage">
                    <v class="azl">什么是管理员：</v>
                    <v class="cz_">管理员可以切换为团长身份，替团长完成开团/发货/核销/售后操作(不可提现)，请谨慎设置。</v>
                </v>
                <v class="nj" v-else>
                    <v class="azl">什么是帮卖团长：</v>
                    <v class="cz_">如果团长在开团设置【允许帮卖】，则帮卖团长可发起帮卖团，帮真正的团长卖货，赚取佣金</v>
                </v>
                <v class="gu_"></v>
                <v class="f8l">
                    <input
                        @confirm="trySearch"
                        @input="onSearchTextChange"
                        class="ar4"
                        confirmType="search"
                        placeholder="搜索微信昵称/备注"
                        placeholderClass="gu-"
                        type="search"
                        :value="searchInputText"
                    />
                    <v @tap.native="clearSearch" class="u6" v-if="!!searchInputText">取消</v>
                </v>
            </v>
            <v class="b6p">
                <v class="gn8">
                    <s @loadMore="loadMore" :hasMore="hasMore" :noMoreText="followerList.length > 0 ? '没有更多了' : ''" :rootMargin="200" v-if="followerList.length">
                        <v class="bsf">
                            <block v-for="(item, index) in followerList" :key="index">
                                <v class="h9" v-if="index !== 0"></v>

                                <mt @handleItemClick="handleItemClick" :curUserNo="curUserNo" :index="index" :isSetAdmin="isSetAdminPage" :item="item"></mt>
                            </block>
                        </v>
                    </s>
                    <v class="gn_" v-else-if="!hasMore">
                        <v class="m4"></v>
                        <v class="dl">暂无搜索结果</v>
                    </v>
                </v>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var r = require('../../$/a5');
var i = require('../../c');
require('../../../n/bh/a');
var a = (r) => {
    if (!r) {
        return [];
    }
    var i = parseInt(new Date().getTime() / 1000, 10);
    return r.map((r) =>
        e(
            e({}, r),
            {},
            {
                recentVisitStr: r.recentVisitAt ? t.N.timeSpan(parseInt(r.recentVisitAt / 1000, 10), i) : '',
                orderAmtStr: t.N.price(r.orderAmt, 100)
            }
        )
    );
};
var { navBarHeight: n } = (0, t.H)();
(0, r.p)({
    pageProperties: i.dM,
    mixins: [t.gZ],
    pageNumber: 1,
    data: {
        navBarHeight: n,
        isSelf: true,
        curUserNo: '',
        followerList: [],
        hasMore: true,
        total: 0,
        searchInputText: '',
        realSearchText: '',
        isSetAdminPage: false,
        freqShowStore: {
            22: false,
            23: false
        }
    },
    nextPullId: 1,
    listLoading: false,
    adminSetting: false,
    onLoad: (0, t._)(function (e) {
        var that = this;
        var i = (0, t.ae)();
        var { type: a } = that.$query;
        (0, t.aq)({
            page_el_sn: 3100514,
            extParams: {
                type: that.$query.type
            }
        });
        that.query = e || {};
        var n = that.$getCurrentProxyUserNo() || i;
        that.setData(
            {
                curUserNo: that.$getCurrentProxyUserNo() || i,
                isSelf: n === i,
                isSetAdminPage: 'admin' === a
            },
            () => {
                that.loadFirstPage();
            }
        );
        that.checkFrequencyShow();
        return (0, t.f)();
    }),
    loadFirstPage: (0, t._)(function (e) {
        var that = this;
        var { realSearchText: n } = that;
        return (0, t.G)(
            (0, t.o)(
                function () {
                    that.nextPullId = 1;
                    that.listLoading = true;
                    that.$showLoading({
                        title: '加载中'
                    });
                    return (0, t.f)(
                        (0, i.dN)({
                            data: {
                                pull_id: that.nextPullId,
                                size: e || 10,
                                search_key_word: n || ''
                            }
                        }),
                        function (e) {
                            that.listLoading = false;
                            that.$hideLoading();
                            var { list: t, nxPullId: i } = e;
                            t && t.length
                                ? (uni.pageScrollTo({
                                      scrollTop: 0
                                  }),
                                  (that.nextPullId = i),
                                  that.setData({
                                      followerList: a(t),
                                      hasMore: true
                                  }))
                                : that.setData({
                                      followerList: [],
                                      hasMore: false
                                  });
                        }
                    );
                },
                function () {
                    that.$hideLoading();
                    that.listLoading = false;
                }
            )
        );
    }),
    loadMore() {
        var { followerList: e = [], realSearchText: t } = this;
        if (!this.listLoading) {
            this.listLoading = true;
            return (0, i.dN)({
                data: {
                    pull_id: this.nextPullId,
                    size: 10,
                    search_key_word: t || ''
                }
            })
                .then((t) => {
                    var { list: r, nxPullId: i } = t || {};
                    this.listLoading = false;
                    r && r.length
                        ? ((this.nextPullId = i),
                          this.setData({
                              followerList: (1 === this.nextPullId ? [] : e).concat(a(r)),
                              hasMore: true
                          }))
                        : this.setData({
                              hasMore: false
                          });
                })
                .catch(() => {
                    this.listLoading = false;
                });
        }
    },
    trySearch() {
        var { searchInputText: e } = this;
        this.setData({
            realSearchText: e
        });
        this.loadFirstPage();
    },
    onSearchTextChange(e) {
        var t = e.detail.value;
        var { realSearchText: r } = this;
        this.setData({
            searchInputText: t
        });
        if (!t && r) {
            this.trySearch();
        }
    },
    clearSearch() {
        var { realSearchText: e } = this;
        this.setData({
            searchInputText: ''
        });
        if (e) {
            this.trySearch();
        }
    },
    handleItemClick: (0, t._)(function (e) {
        var that = this;
        (0, t.y)({
            page_el_sn: 3100514,
            extParams: {
                type: that.$query.type
            }
        });
        var i = e.detail.item || {};
        var a = e.detail.index || 0;
        if (that.isSetAdminPage) {
            that.setAdmin(i, a);
            return (0, t.f)();
        }
        that.setHelpSell(i, a);
    }),
    setAdmin: (0, t._)(function (e, r) {
        var a = false;
        var that = this;
        var { isAdmin: o, userNo: s, isBlacklist: l, nickname: c } = e;
        return (0, t.d)(
            function () {
                if (!o && (0, t.k)(that, 'freqShowStore.23')) {
                    return (0, t.f)(
                        that.$showModal({
                            title: '确认将' + c + '设为管理员？',
                            content: '管理员可帮助团长完成开团/发货/核销/售后操作（不可提现），具体权限可在【管理员信息】页管理',
                            cancelText: '再想想',
                            confirmText: '设为管理员',
                            confirmColor: '#07C160'
                        }),
                        function (e) {
                            that.hideFrequencyShow(23);
                            (e && e.confirm) || (a = true);
                        }
                    );
                }
            },
            function (c) {
                if (a) {
                    return c;
                }
                var { isSelf: d, curUserNo: u } = that;
                var h = o ? 0 : 1;
                return (function () {
                    if (d && s !== u && !l) {
                        var { isAdmin: a } = e || {};
                        if (that.adminSetting) {
                            return;
                        }
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    that.adminSetting = true;
                                    return (0, t.f)(
                                        (0, i.dO)({
                                            data: {
                                                user_no: e.userNo,
                                                op: h
                                            }
                                        }),
                                        function () {
                                            that.adminSetting = false;
                                            (0, t.h)({
                                                title: a ? '管理员身份已取消' : '管理员设置成功',
                                                icon: 'none'
                                            });
                                            var { followerList: e } = that;
                                            e[r].isAdmin = !e[r].isAdmin;
                                            that.setData({
                                                followerList: e
                                            });
                                        }
                                    );
                                },
                                function () {
                                    (0, t.h)({
                                        title: '设置失败',
                                        icon: 'none'
                                    });
                                    that.adminSetting = false;
                                }
                            )
                        );
                    }
                })();
            }
        );
    }),
    setHelpSell: (0, t._)(function (e, r) {
        var a = false;
        var that = this;
        var { userNo: o = '', isHelpSell: s, nickname: l } = e || {};
        return (0, t.d)(
            function () {
                if (!s && (0, t.k)(that, 'freqShowStore.22')) {
                    return (0, t.f)(
                        that.$showModal({
                            title: '确认将' + l + '设为帮卖团长？',
                            content: '帮卖团长可以看到商品的帮卖价格与帮卖佣金，帮你卖货，并为你推荐更多帮卖团长',
                            cancelText: '再想想',
                            confirmText: '设为帮卖团长',
                            confirmColor: '#07C160'
                        }),
                        function (e) {
                            that.hideFrequencyShow(22);
                            (e && e.confirm) || (a = true);
                        }
                    );
                }
            },
            function (e) {
                return a
                    ? e
                    : (0, t.G)(
                          (0, t.o)(
                              function () {
                                  return (0, t.f)(
                                      (0, i.dP)({
                                          data: {
                                              user_no: o,
                                              op: s ? 0 : 1
                                          }
                                      }),
                                      function () {
                                          var { followerList: e } = that;
                                          e[r].isHelpSell = !e[r].isHelpSell;
                                          that.setData({
                                              followerList: e
                                          });
                                          (0, t.h)({
                                              title: s ? '帮卖团长身份已取消' : '帮卖团长设置成功',
                                              icon: 'none'
                                          });
                                      }
                                  );
                              },
                              function () {
                                  (0, t.h)({
                                      title: '设置失败',
                                      icon: 'none'
                                  });
                              }
                          )
                      );
            }
        );
    })
});
</script>
<style>
.fqe {
    background-color: #fff;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 1;
}
.fqe .gu_ {
    background: #f4f4f3;
    height: 24rpx;
    width: 100%;
}
.fqe .nj {
    padding: 40rpx 24rpx;
    width: 100%;
}
.fqe .nj .azl {
    color: #000;
    font-size: 28rpx;
    margin-bottom: 16rpx;
}
.fqe .nj .cz_ {
    color: #58595b;
    font-size: 26rpx;
}
.fqe .f8l {
    align-items: center;
    background-color: #fff;
    display: flex;
    padding: 24rpx 24rpx 10rpx;
}
.fqe .f8l .ar4 {
    background-color: #f0f0f0;
    border-radius: 16rpx;
    box-sizing: border-box;
    color: #151516;
    display: block;
    flex-grow: 1;
    font-size: 32rpx;
    height: 76rpx;
    padding: 0 34rpx 0 80rpx;
    position: relative;
}
.fqe .f8l .ar4:after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/658c.png.slim.png');
    background-size: contain;
    content: '';
    height: 30rpx;
    left: 34rpx;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 30rpx;
}
.fqe .f8l .gu-,
.fqe .f8l .u6 {
    color: #9c9c9c;
    font-size: 32rpx;
}
.fqe .f8l .u6 {
    align-items: center;
    box-sizing: border-box;
    display: flex;
    height: 76rpx;
    justify-content: center;
    margin-right: -24rpx;
    width: 120rpx;
}
.b6p {
    padding-bottom: calc(40rpx + env(safe-area-inset-bottom));
}
.b6p .gn8 .bsf {
    background-color: #fff;
    padding-bottom: 8rpx;
}
.b6p .gn8 .bsf .h9 {
    background: #f4f4f4;
    height: 2rpx;
    margin-left: 32rpx;
    width: 686rpx;
}
.b6p .gn8 .gn_ {
    padding-top: 156rpx;
}
.b6p .gn8 .gn_ .m4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/652b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: block;
    height: 160rpx;
    margin: 0 auto 60rpx;
    width: 160rpx;
}
.b6p .gn8 .gn_ .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    text-align: center;
}
</style>
