<template>
    <view>
        <p slow @close="close" :show="show" title="选择自提点">
            <v class="a_2" slot="body">
                <eg @onSearch="handleSearch" exClsSearchClass="aea" placeholder="搜索自提点名称" placeholderStyle="color: #9C9C9C"></eg>
                <scroll-view scrollY class="a_3">
                    <s @loadMore="uW" :hasMore="hasMore" :loading="isLoading" noMoreBgColor="#fff" noMoreText="没有更多了" :rootMargin="100">
                        <v class="list-container">
                            <v @tap.native="handleClick($event, { item })" class="a_5" :data-item="item" v-for="(item, index) in showList" :key="index">
                                <v class="a_6">{{ item.siteName }}</v>

                                <icon class="icon-small" color="#07C160" size="18" type="success_no_circle" v-if="item.siteNo === selectSiteNo"></icon>
                            </v>
                        </v>
                    </s>
                </scroll-view>
                <v class="a_4"></v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import eg from '../../e/b4/k/b';
import __wtu_imp_s from '../../e/b4/h/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var s = {
    url: '/api/ktt_order/business/modify/self_site',
    $s: true
};
var i = {
    url: '/api/ktt_gateway/activity/site/page/get'
};
function a(s) {
    return (0, t.b)(
        e(
            e(e({}, i), s),
            {},
            {
                noErrorToast: true,
                convertRequestToSnake: true,
                convertToCamel: true
            }
        )
    )
        .then(function (e) {
            if (void 0 === e) {
                e = {};
            }
            return e.result;
        })
        .catch(() => []);
}
(0, t.p)({
    p: {
        orderSn: String,
        activityNo: String,
        itemActivityNo: String,
        isHelpSellOrder: [2, false],
        selfPickSiteNo: [0, '']
    },
    componentId: t.al.mentionAddressDialog,
    d: {
        show: false,
        selectSiteNo: '',
        searchValue: '',
        showList: [],
        isLoading: false,
        selectedSiteHasSiteManager: false
    },
    isLock: false,
    pageNumber: 1,
    attached() {
        this.pageNumber = 1;
        this.uU();
        this.uV();
        this.handleSearch = (0, t.bV)(this.handleSearch, 600);
    },
    m: {
        close() {
            this.t('close');
        },
        getListParams() {
            var { activityNo: e, itemActivityNo: t, isHelpSellOrder: s, searchValue: i } = this;
            return {
                keyword: i,
                collectionActivityNo: e,
                helpSellActivityNo: t,
                queryAllHelpSellSite: s
            };
        },
        uU() {
            var { selfPickSiteNo: t } = this;
            this.pageNumber = 1;
            a({
                data: e(
                    e({}, this.getListParams()),
                    {},
                    {
                        pageNo: 1,
                        pageSize: 10
                    }
                )
            })
                .then((e) => {
                    var s = (e || {}).addressInfoVos || [];
                    this.pageNumber++;
                    this.s({
                        show: true,
                        hasMore: true,
                        selectSiteNo: t,
                        showList: s
                    });
                })
                .catch(() => {
                    this.$showToast({
                        title: '无自提点可修改'
                    });
                });
        },
        uV: (0, t._)(function () {
            var that = this;
            var { selfPickSiteNo: i } = that;
            return (0, t.f)(
                that.$baseRequest(
                    e(
                        e({}, t.ft),
                        {},
                        {
                            data: {
                                collectionSiteNos: [i]
                            }
                        }
                    )
                ),
                function (e) {
                    if ((0, t.k)(e, 'result.addressInfoVos.0.siteManagerUserNo')) {
                        that.s({
                            selectedSiteHasSiteManager: true
                        });
                    }
                }
            );
        }),
        handleSearch(e) {
            var { value: s } = (0, t.g)(e);
            if (s !== this.searchValue) {
                this.s(
                    {
                        searchValue: s
                    },
                    () => {
                        this.pageNumber = 1;
                        this.uU();
                    }
                );
            }
        },
        uW() {
            var { isLoading: t } = this;
            if (!t) {
                this.s({
                    isLoading: true
                });
                var { showList: s = [] } = this;
                a({
                    data: e(
                        e({}, this.getListParams()),
                        {},
                        {
                            pageNo: this.pageNumber,
                            pageSize: 10
                        }
                    )
                })
                    .then((e) => {
                        var t = (e || {}).addressInfoVos || [];
                        if (t && t.length > 0) {
                            this.pageNumber++;
                            this.s({
                                showList: s.concat(t),
                                hasMore: true
                            });
                        } else {
                            if (1 === this.pageNumber) {
                                this.s({
                                    hasMore: false,
                                    showList: []
                                });
                            } else {
                                this.s({
                                    hasMore: false
                                });
                            }
                        }
                        this.s({
                            isLoading: false
                        });
                    })
                    .catch(() => {
                        this.s({
                            isLoading: false,
                            hasMore: false
                        });
                    });
            }
        },
        handleClick(e) {
            if (!this.isLock) {
                this.isLock = true;
                var { selectSiteNo: s } = this;
                var { item: i } = (0, t.g)(e);
                i.siteNo !== s
                    ? this.selectedSiteHasSiteManager
                        ? t.w
                              .showModal({
                                  title: '确认要更换自提点吗？',
                                  content: '若该自提点已设置佣金，则佣金仍给原自提点管理员。',
                                  confirmText: '确认更换',
                                  confirmColor: '#07c160'
                              })
                              .then((e) => {
                                  this.isLock = false;
                                  if (e && e.confirm) {
                                      this.handleModify(i);
                                  }
                              })
                        : this.handleModify(i)
                    : (this.isLock = false);
            }
        },
        handleModify(i) {
            var { orderSn: a } = this;
            (function (i) {
                if (void 0 === i) {
                    i = {};
                }
                return (0, t.b)(e(e({}, s), i));
            })({
                data: {
                    parentOrderSn: a,
                    selfSiteNo: i.siteNo
                }
            })
                .then((e) => {
                    this.isLock = false;
                    e && e.success
                        ? (this.s({
                              selectSiteNo: i.siteNo
                          }),
                          this.$showToast({
                              title: '修改自提点成功'
                          }),
                          this.uX(i),
                          this.close())
                        : this.$showToast({
                              title: '修改自提点失败'
                          });
                })
                .catch(() => {
                    this.isLock = false;
                });
        },
        uX(e) {
            var { mobile: t, receiveName: s, shippingAddress: i, siteName: a, siteNo: o } = e;
            this.t('submit', {
                selfPickSiteNo: o,
                selfPickUpAddress: i,
                selfPickUpContactMobile: t,
                selfPickUpContactName: s,
                selfPickUpSiteName: a
            });
        }
    }
});
</script>
<style>
.a_2 {
    background: #fff;
    overflow: hidden;
    width: 100%;
}
.a_2 .a_3 {
    height: 50vh;
    padding-bottom: 12rpx;
}
.a_2 .a_4 {
    height: 68rpx;
    height: calc(env(safe-area-inset-bottom) + 20rpx);
}
.list-container .a_5 {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.05);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.list-container .a_5:last-child {
    border-bottom: none;
}
.list-container .a_6 {
    line-height: 36rpx;
    max-width: 500rpx;
    word-break: break-all;
}
</style>
