<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团员详情"></el>
            <v class="fo">
                <v class="gkg">
                    <v class="t">{{ userGroupName }}</v>
                    <v class="vz">(共{{ total }}人)</v>
                </v>
                <v class="dl">{{ userGroupDesc }}</v>
            </v>
            <v class="acj" v-if="userInfoList.length">
                <s @loadMore="loadUserGroup" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" noMoreText="没有更多了~" :rootMargin="100">
                    <v>
                        <tw
                            @gotoChat="goToChat($event, { userNo: item.userNo })"
                            @itemClick="goToMemberPortrait($event, { userNo: item.userNo })"
                            :data-user-no="item.userNo"
                            :item="item"
                            v-for="(item, index) in userInfoList"
                            :key="index"
                        ></tw>
                    </v>
                </s>
            </v>
            <t :deltaHeight="140"></t>
            <v class="cy5">
                <button @tap="navToCreateProject" class="lm">创建运营计划</button>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var r = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
var s = require('../../c');
(0, a.p)({
    pageProperties: s.an,
    page: 1,
    lastOwnerUserNo: '',
    data: {
        hasMore: true,
        loading: false,
        userInfoList: [],
        userGroupName: '',
        userGroupDesc: '',
        total: 0
    },
    onLoad() {
        this.initQuery();
        this.initData();
    },
    initQuery() {
        this._userGroupSn = parseInt(this.$query.user_group_sn, 10);
        this._proxyNo = this.$query.scene_user_no;
    },
    initData() {
        this.loadUserGroupFirstPage();
    },
    loadUserGroupFirstPage() {
        this.page = 1;
        this.setData({
            hasMore: true
        });
        this.loadUserGroup();
    },
    loadUserGroup: (0, e._)(function () {
        var a;
        var that = this;
        var { hasMore: o, loading: u } = that;
        if (o && !u && that._userGroupSn) {
            that.setData({
                loading: true
            });
            var i = {
                pageSize: 10,
                userGroupSn: that._userGroupSn
            };
            if (that.page > 1 && '' !== that.lastOwnerUserNo) {
                i.lastOwnerUserNo = that.lastOwnerUserNo;
            }
            return (0, e.f)(
                (0, s.ao)({
                    data: i
                }),
                function (s) {
                    if (s && s.success) {
                        var o = 1 === that.page;
                        var { userGroupName: u = '', userGroupDesc: i = '', total: n = 0, userInfoList: p = [] } = s.result || {};
                        that.page++;
                        that.lastOwnerUserNo = (null === (a = p[p.length - 1]) || void 0 === a ? void 0 : a.userNo) || '';
                        that.setData({
                            userGroupName: u,
                            userGroupDesc: i,
                            total: n,
                            userInfoList: (o ? [] : that.userInfoList).concat(
                                p.map((a) =>
                                    r(
                                        r({}, a),
                                        {},
                                        {
                                            vipTagImg: (0, e.h4)(a.vipLevel),
                                            totalPayCountYuan: e.N.price(a.totalPayCount, 100)
                                        }
                                    )
                                )
                            ),
                            loading: false,
                            hasMore: p.length
                        });
                    } else {
                        that.setData({
                            loading: false
                        });
                    }
                }
            );
        }
    }),
    goToChat(r) {
        var { userNo: a } = (0, e.g)(r);
        if (a) {
            (0, e.Y)({
                toUserNo: a
            });
        }
    },
    getOwnerUserNo() {
        return this._proxyNo || (0, e.ae)();
    },
    navToCreateProject() {
        var { userGroupName: r = '', total: a = 0 } = this;
        (0, e.O)({
            url: e.L.createCrmProject,
            params: {
                user_group_sn: this._userGroupSn,
                user_group_name: r,
                user_count: a
            }
        });
    },
    goToMemberPortrait(r) {
        var { userNo: a } = (0, e.g)(r);
        if (a) {
            (0, e.O)({
                url: e.L.memberPortrait,
                params: {
                    follower_user_no: a
                }
            });
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
}
.fo {
    background-color: #fff;
    padding: 28rpx 24rpx;
}
.fo .gkg {
    align-items: flex-end;
    display: flex;
}
.fo .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.fo .dl,
.fo .vz {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
}
.fo .dl {
    align-items: center;
    display: flex;
    padding-top: 18rpx;
}
.acj {
    padding-top: 24rpx;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.cy5 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
}
</style>
