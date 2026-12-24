<template>
    <view>
        <r style="display: contents">
            <el usePlace title="搜索"></el>
            <v class="f8l">
                <v class="ar4">
                    <eg
                        focus
                        onBlurSearch
                        @onSearch="handleSearch"
                        exClsSearchAreaClass="epl"
                        exClsSearchClass="bys"
                        placeholder="搜索微信昵称/备注"
                        placeholderStyle="color: #9C9C9C"
                        :searchValue="realSearchText"
                    ></eg>
                </v>
            </v>
            <v class="b6p">
                <v :class="'gn8 __' + newbieMaskTargetClass" v-if="followerList.length">
                    <s @loadMore="loadMore" :hasMore="hasMore" :loadMoreError="loadMoreError" :noMoreText="followerList.length > 0 ? '没有更多了' : ''" :rootMargin="200">
                        <v class="bsf">
                            <v class="follower-item-container" v-for="(item, index) in followerList" :key="index">
                                <v class="h9" v-if="index !== 0"></v>

                                <mt
                                    @handleItemClick="goToMemberPortrait($event, { log: '3433078' })"
                                    :curUserNo="curUserNo"
                                    data-log="3433078"
                                    :index="index"
                                    :item="item"
                                    :sortType="sortType"
                                ></mt>
                            </v>
                        </v>
                    </s>
                    <t :deltaHeight="138"></t>
                </v>
            </v>
            <v class="tt" v-if="!followerList.length && !hasMore && !loading">
                <bw hintText="暂无数据"></bw>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../../@babel/runtime/a');
var t = require('../../../c');
var a = require('../../$/a5');
var o = require('../../c');
var { navBarHeight: s } = (0, t.H)();
(0, a.p)({
    pageProperties: o.bJ,
    mixins: [t.hm, t.h9, t.hh],
    data: {
        userInfo: {
            userNo: ''
        },
        navBarHeight: s,
        followerList: [],
        hasMore: true,
        curFollowerInfo: {},
        newbieMaskTargetClass: 'newbie-mask-target-class',
        realSearchText: ''
    },
    onUnload() {
        if (this.cancelAdminPermEditSave) {
            this.cancelAdminPermEditSave();
        }
    },
    onShow() {
        if (this.hasLoad) {
            this.queryGroupDetail();
        }
    },
    loadFirstPage: (0, t._)(function (e) {
        var that = this;
        that.hasLoad = true;
        var { realSearchText: a } = that;
        that.$showLoading({
            title: '加载中'
        });
        var o = that.getUserFollowWithSortModel();
        o.reset();
        o.updateRequestParams({
            data: {
                pageSize: e || 10,
                searchKeyWord: a || ''
            }
        });
        that.setData({
            loading: true,
            loadMoreError: false
        });
        return (0, t.f)(
            o
                .getNextPage()
                .then((e) => {
                    var { abort: t, list: a, hasMore: o } = e;
                    t ||
                        (uni.pageScrollTo({
                            scrollTop: 0
                        }),
                        that.setData({
                            followerList: a,
                            hasMore: o,
                            loading: false
                        }));
                })
                .catch(() => {
                    that.setData({
                        hasMore: false,
                        loading: false,
                        loadMoreError: true
                    });
                }),
            function () {
                that.$hideLoading();
            }
        );
    }),
    getAdminFollowListModel() {
        this.adminFollowListModel || (this.adminFollowListModel = new o.bF());
        return this.adminFollowListModel;
    },
    loadAdminList: (0, t._)(function (e) {
        var that = this;
        var { realSearchText: a, followerList: o } = that;
        var s = that.getAdminFollowListModel();
        if (e) {
            s.reset();
            s.updateRequestParams({
                data: {
                    searchKeyWord: a || ''
                }
            });
        }
        that.setData({
            loading: true,
            loadMoreError: false
        });
        s.getNextPage()
            .then((t) => {
                var { abort: a, hasMore: s, list: i, pageNumber: l } = t;
                a ||
                    (that.setData({
                        followerList: 1 === l ? i : o.concat(i),
                        hasMore: s,
                        loading: false
                    }),
                    i.length > 0 &&
                        e &&
                        uni.pageScrollTo({
                            scrollTop: 0
                        }));
            })
            .catch(() => {
                that.setData({
                    hasMore: false,
                    loading: false,
                    loadMoreError: true
                });
            });
        return (0, t.f)();
    }),
    getUserFollowWithSortModel() {
        this.userFollowWithSortModel || (this.userFollowWithSortModel = new o.bG());
        return this.userFollowWithSortModel;
    },
    loadMore() {
        var { followerList: e = [], loadMoreError: r } = this;
        if (r) {
            this.setData({
                loadMoreError: false
            });
        }
        return this.getUserFollowWithSortModel()
            .getNextPage()
            .then((r) => {
                var { pageNumber: t, abort: a, list: o, hasMore: s } = r;
                a ||
                    this.setData({
                        followerList: 1 === t ? o : e.concat(o),
                        hasMore: s
                    });
            })
            .catch(() => {
                this.setData({
                    hasMore: false,
                    loadMoreError: true
                });
            });
    },
    handleSearch(e) {
        this.$click({
            page_el_sn: 3497102
        });
        var { value: r } = e.detail || {};
        this.setData({
            realSearchText: r
        });
        this.loadFirstPage();
    },
    gotoSetPerm(e) {
        if (this.$getCurrentProxyUserNo()) {
            (0, t.h)({
                title: '无权限',
                icon: 'none'
            });
        } else {
            var { index: a, item: o } = (0, t.g)(e);
            var { userNo: s } = o;
            if (this.cancelAdminPermEditSave) {
                this.cancelAdminPermEditSave();
            }
            this.cancelAdminPermEditSave = t.J.listenOnce(186, (e) => {
                var { permissionMap: t = {} } = e;
                var o = this.followerList[a];
                o.permissionVolist = Object.keys(t).map((e) => t[e]);
                this.setData(r({}, 'followerList[' + a + ']', o));
            });
            this.selectUserNo = s;
            (0, t.O)({
                url: t.L.setAdminPerm,
                params: {
                    user_no: s
                }
            });
        }
    },
    goToMemberPortrait(e) {
        var { item: r } = (0, t.g)(e);
        this.standardLogClick(e);
        if (r && r.userNo) {
            this.selectUserNo = r.userNo;
            (0, t.O)({
                url: t.L.memberPortrait,
                params: {
                    follower_user_no: r.userNo
                }
            });
        }
    },
    queryGroupDetail: (0, t._)(function () {
        var that = this;
        if (that.selectUserNo) {
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, o.bI),
                            {},
                            {
                                data: {
                                    userNo: that.selectUserNo
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (t) {
                    if (t && t.result) {
                        var { followerList: o } = that;
                        var { followerInfo: s } = t.result;
                        var { fromRemark: i, userNo: l } = s;
                        delete s.avatar;
                        delete s.nickName;
                        var n = o.findIndex((e) => e.userNo === l);
                        if (n < 0) {
                            return;
                        }
                        var h = o[n] || {};
                        that.setData(
                            r(
                                {},
                                'followerList[' + n + ']',
                                e(
                                    e(e({}, h), s),
                                    {},
                                    {
                                        remark: i
                                    }
                                )
                            )
                        );
                    }
                }
            );
        }
    })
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
.f8l {
    align-items: center;
    background-color: #fff;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 16rpx 24rpx;
}
.f8l .ar4 {
    background: rgba(0, 0, 0, 0.03);
    flex-grow: 1;
}
.f8l .bys {
    padding: 0;
}
.f8l .epl {
    border-radius: 8rpx;
}
.b6p .gn8 .bsf {
    background-color: #fff;
}
.b6p .gn8 .bsf .h9 {
    background: #f4f4f4;
    height: 2rpx;
    width: 100%;
}
</style>
