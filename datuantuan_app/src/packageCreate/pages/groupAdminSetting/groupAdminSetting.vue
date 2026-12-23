<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团管理员设置"></el>
            <v class="be5">
                <v class="sticky-area" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                    <v class="t7">
                        <eg @onSearch="handleSearch" exClsSearchClass="ar4" placeholder="搜索微信昵称/备注" placeholderStyle="color: #9C9C9C" :searchValue="searchText"></eg>
                    </v>
                </v>
                <s @loadMore="loadUserList" exClsNoMoreClass="ts" :hasMore="hasMore" :loading="loading" noMoreText="没有更多了" :rootMargin="200" v-if="userList.length">
                    <v class="list-container">
                        <v class="ack" v-for="(item, index) in userList" :key="index">
                            <v class="d7w" v-if="index === firstNormalUserIndex"></v>

                            <v class="d7x">
                                <v class="d7n">
                                    <j externalClass="h" :src="item.avatar"></j>
                                    <v class="abm d7o" v-if="item.isGroupOwner">团长</v>
                                    <v class="abm d7p" v-else-if="item.isAdmin">管理员</v>
                                    <v class="abm d7q" v-else-if="item.isGroupAdmin">团管理员</v>
                                </v>
                                <v class="d7r">
                                    <v class="j2 rt">{{ ownSellRecord.nickname }}</v>
                                    <v class="d7s rt" v-if="item.recentVisitStr">
                                        {{ item.recentVisitStr }}前{{ item.activeText || '查看' }}{{ item.recentVisitActivityName || '' }}
                                    </v>
                                </v>
                                <v class="d7y" v-if="!item.isGroupOwner && !item.isAdmin">
                                    <v @tap.native="toggleUserGroupAdmin($event, { idx: index })" class="u6 btn" :data-idx="index" v-if="item.isGroupAdmin">取消团管理员</v>
                                    <v @tap.native="toggleUserGroupAdmin($event, { idx: index })" class="agb btn" :data-idx="index" v-else>设为团管理员</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </s>
                <v class="tt" v-else-if="!loading">
                    <a src="/static/packageCreate/pages/groupAdminSetting/wx/ed1f.png" vClass="bl4"></a>
                    <v class="lq">暂无数据</v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var r = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../$/a5');
var s = require('../../c');
(0, i.p)({
    mixins: [e.hm, e.gf],
    pageProperties: s.cO,
    pageNumber: 1,
    organizerInfo: {},
    data: {
        groupAdminList: [],
        searchText: '',
        firstNormalUserIndex: -1,
        userList: [],
        hasMore: true,
        loading: false
    },
    onLoad: (0, e._)(function () {
        var that = this;
        e.J.listen(98, (s) => {
            var { groupAdminList: n = [], organizerInfo: t } = s || {};
            that.setData({
                groupAdminList: n.map((e) =>
                    r(
                        r({}, e),
                        {},
                        {
                            isGroupAdmin: true
                        }
                    )
                )
            });
            that.organizerInfo = t || {};
            that.isGroupOwner = !that.organizerInfo.userNo || (0, e.cf)(that.organizerInfo.userNo);
            that.isAdmin = !!that.$getCurrentProxyUserNo();
            e.J.cancel(98);
        });
        that.$showLoading({
            title: '加载中',
            mask: true
        });
        return (0, e.f)(that.loadUserList(), function () {
            that.$hideLoading();
        });
    }),
    handleSearch(r) {
        var { value: i = '' } = (0, e.g)(r);
        this.setData({
            searchText: i.trim(),
            hasMore: true
        });
        this.pageNumber = 1;
        this.loadUserList();
    },
    loadUserList: (0, e._)(function () {
        var that = this;
        var { searchText: s = '', userList: n = [], groupAdminList: t = [], hasMore: a = true, loading: o = false } = that;
        if (a && !o) {
            that.setData({
                loading: true
            });
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/business/follow/query_follower_list',
                        $s: true,
                        $c: true,
                        $e: true,
                        data: {
                            pageNumber: that.pageNumber,
                            pageSize: 20,
                            searchKeyWord: s,
                            sortType: 16,
                            sortAsc: false
                        }
                    })
                    .catch(e.e),
                function (a) {
                    var { list: o = [] } = (a || {}).result || {};
                    return (0, e.f)(that.getGroupOwnerData(), function (e) {
                        var a = r(
                            r({}, e),
                            {},
                            {
                                isGroupOwner: true
                            }
                        );
                        var u = o.filter((r) => a.userNo !== r.userNo && t.every((e) => e.userNo !== r.userNo));
                        if (1 === that.pageNumber && that.isUserMatched(a, s)) {
                            u.unshift(a);
                        }
                        var d = (1 === that.pageNumber ? [] : n).concat(u);
                        var c = that.getNormalStartIndex(d);
                        if (1 === that.pageNumber) {
                            var m = t.filter((r) => that.isUserMatched(r, s));
                            c >= 0 ? (d.splice(c, 0, ...m), (c += m.length)) : d.splice(d.length, 0, ...m);
                        }
                        that.setData({
                            userList: d,
                            firstNormalUserIndex: c,
                            hasMore: !!o.length,
                            loading: false
                        });
                        that.pageNumber++;
                    });
                }
            );
        }
    }),
    toggleUserGroupAdmin: (0, e._)(function (i) {
        var that = this;
        var { idx: n } = (0, e.g)(i);
        var { userList: t = [], groupAdminList: a = [] } = that;
        that.$click({
            page_el_sn: t[n].isGroupAdmin ? 4778188 : 4778187
        });
        var o = t.concat();
        o[n].isGroupAdmin = !o[n].isGroupAdmin;
        var u = o[n];
        o = that.sortUserList(o);
        var d = a.concat();
        var c = d.findIndex((r) => r.userNo === t[n].userNo);
        c >= 0
            ? d.splice(c, 1)
            : d.push(
                  r(
                      r({}, u),
                      {},
                      {
                          isGroupAdmin: true
                      }
                  )
              );
        that.setData({
            userList: o,
            firstNormalUserIndex: that.getNormalStartIndex(o),
            groupAdminList: d
        });
        e.J.trigger(99, {
            groupAdminList: d
        });
        return (0, e.f)();
    }),
    getGroupOwnerData: (0, e._)(function () {
        var that = this;
        var s = null;
        return (0, e.d)(
            function () {
                if (!that.$query.collection_activity_no) {
                    return (0, e.D)(function () {
                        if (that.isAdmin) {
                            return (0, e.f)(that.g(), function (r) {
                                s = r;
                            });
                        }
                    });
                }
                s = that.organizerInfo;
            },
            function () {
                s = s || (0, e.c7)();
                return r(
                    r({}, s),
                    {},
                    {
                        nickname: s.nickname || s.userName || s.nickName
                    }
                );
            }
        );
    }),
    sortUserList: (r) =>
        r.sort((r, e) =>
            e.isGroupOwner
                ? r.isGroupOwner
                    ? 0
                    : 1
                : e.isAdmin
                ? r.isAdmin
                    ? 0
                    : r.isGroupOwner
                    ? -1
                    : 1
                : e.isGroupAdmin
                ? r.isGroupAdmin
                    ? 0
                    : r.isGroupOwner || r.isAdmin
                    ? -1
                    : 1
                : r.isGroupOwner || r.isAdmin || r.isGroupAdmin
                ? -1
                : 0
        ),
    getNormalStartIndex(r) {
        if (void 0 === r) {
            r = [];
        }
        for (var e = 0; e < r.length; e++) {
            if (!(r[e].isGroupOwner || r[e].isAdmin || r[e].isGroupAdmin)) {
                return e;
            }
        }
        return -1;
    },
    isUserMatched: (r, e) => (r.nickname || '').includes(e) || (r.remark || '').includes(e)
});
</script>
<style>
.btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 90rpx;
    width: 340rpx;
}
.be5 .list-container {
    background-color: #fff;
}
.be5 .list-container .ack {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.be5 .list-container .ack .d7w {
    background-color: #f0f0f0;
    height: 24rpx;
}
.be5 .list-container .d7x {
    display: flex;
    margin: 0 24rpx;
    padding: 24rpx 0;
}
.be5 .list-container .d7x .d7n {
    flex-shrink: 0;
    height: 84rpx;
    margin-right: 24rpx;
    position: relative;
    width: 84rpx;
}
.be5 .list-container .d7x .d7n .h,
.be5 .list-container .d7x .d7n image {
    border-radius: 8rpx;
    display: block;
    height: 100%;
    width: 100%;
}
.be5 .list-container .d7x .d7n .abm {
    border-radius: 0 0 8rpx 8rpx;
    bottom: 0;
    color: #fff;
    font-size: 18rpx;
    height: 28rpx;
    left: 0;
    line-height: 28rpx;
    position: absolute;
    text-align: center;
    width: 100%;
}
.be5 .list-container .d7x .d7n .abm.d7o,
.be5 .list-container .d7x .d7n .abm.d7p {
    background-color: #ff6722;
}
.be5 .list-container .d7x .d7n .abm.d7q {
    background-color: #fa9d3b;
}
.be5 .list-container .d7x .d7r {
    display: flex;
    flex-flow: 1;
    flex-direction: column;
    justify-content: center;
    margin-top: -6rpx;
    width: 382rpx;
}
.be5 .list-container .d7x .d7r .rt {
    flex-flow: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.be5 .list-container .d7x .d7r .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 48rpx;
}
.be5 .list-container .d7x .d7r .d7s {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 32rpx;
    margin-top: 10rpx;
}
.be5 .list-container .d7x .d7y {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    height: 84rpx;
}
.be5 .list-container .d7x .d7y .btn {
    border: 1px solid transparent;
    border-radius: 8rpx;
    font-size: 26rpx;
    height: 56rpx;
    line-height: 52rpx;
    margin-left: 24rpx;
    text-align: center;
    width: 188rpx;
}
.be5 .list-container .d7x .d7y .btn.u6 {
    border-color: rgba(0, 0, 0, 0.08);
    color: #58595b;
}
.be5 .list-container .d7x .d7y .btn.agb {
    border-color: rgba(7, 193, 96, 0.28);
    color: var(--theme-color-green, #07c160);
}
.be5 .lq {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 40rpx;
    padding: 24rpx;
}
.be5 .ts {
    padding-top: 48rpx;
}
.sticky-area {
    background-color: #fff;
    position: -webkit-sticky;
    position: sticky;
    z-index: 1;
}
.sticky-area .t7 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.sticky-area .t7 .ar4 {
    line-height: 80rpx;
    padding: 16rpx 24rpx;
}
.tt {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    height: 100vh;
    justify-content: center;
    left: 0;
    line-height: 1;
    position: fixed;
    text-align: center;
    top: 0;
    width: 100vw;
}
.tt v,
.tt view {
    margin-top: 32rpx;
}
.tt .bl4 {
    display: block;
    height: 260rpx;
    width: 260rpx;
}
.tt .lq {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    width: 494rpx;
}
.tt .agb {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
</style>
