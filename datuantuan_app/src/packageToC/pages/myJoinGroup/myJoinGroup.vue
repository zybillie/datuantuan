<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="followingCountReady ? '共' + followingCount + '个社群' : '我的社群'"></el>
            <v>
                <v class="g5n">
                    <v class="g5r" :style="'top: ' + navBarHeight + 'px'">订阅后，团长发布活动时将第一时间通知您</v>
                    <v class="g5s"></v>
                    <v class="group-list-container">
                        <v class="t7">
                            <eg
                                @onSearch="handleSearch"
                                exClsSearchClass="g5t"
                                inputClass="search-input"
                                placeholder="输入社群名"
                                placeholderStyle="color: #9C9C9C"
                                :searchValue="searchValue"
                            ></eg>
                        </v>
                        <s
                            @loadMore="loadMoreGroup"
                            exClsNoMoreClass="f1a"
                            :hasMore="hasMore"
                            :loading="isLoading"
                            noMoreBgColor="#fff"
                            :noMoreText="groupList.length > 0 ? '没有更多了' : ''"
                            :rootMargin="300"
                            v-if="groupList.length"
                        >
                            <v class="p6">
                                <v
                                    @tap.native="handleItemClick($event, { item })"
                                    :class="'g3g ' + (item.isTop ? 'c51' : '')"
                                    :data-item="item"
                                    v-for="(item, index) in groupList"
                                    :key="index"
                                >
                                    <v :class="'a48 ' + (item.isLiveShowNow ? 'g3h' : '')">
                                        <bs style="position: absolute" v-if="item.isLiveShowNow"></bs>
                                        <a :src="item.avatar" vClass="a49"></a>
                                    </v>

                                    <v class="g3i">
                                        <v class="g3j">
                                            <v class="amt">{{ item.nickName || '' }}</v>
                                            <a src="wx/297a" vClass="adj" v-if="item.isEnterpriseTagUser"></a>
                                            <a mode="heightFix" :src="imgUtil.getCDNImgURL(item.vipTagBg)" vClass="ado" v-if="item.vipTagBg"></a>
                                            <cp externalClass="g5u" :organizer="item"></cp>
                                        </v>
                                        <v class="g3k" v-if="item.followerCount >= 0">成员数{{ item.followerCountStr || '' }}</v>
                                    </v>

                                    <block v-if="!item.self">
                                        <v
                                            @tap.native.stop.prevent="Z5($event, { index })"
                                            class="g5o g5p"
                                            :data-index="index"
                                            v-if="item.isSub && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true)"
                                        >
                                            已订阅
                                        </v>
                                        <v @tap.native.stop.prevent="Z5($event, { index })" class="g5o" :data-index="index" v-else>订阅</v>
                                    </block>

                                    <v bubbles @tap.native.stop.prevent="Jo($event, { index })" class="g3l" :data-index="index" v-if="!item.self">
                                        <v class="g5q"></v>
                                        <v class="g5q"></v>
                                        <v class="g5q"></v>
                                    </v>
                                </v>
                            </v>
                        </s>
                    </v>
                </v>
            </v>
            <v class="tt" v-if="!hasMore && !groupList.length">
                <bw hintText="暂无搜索结果" type="search"></bw>
            </v>
            <t></t>
            <d2 @cancel="Z3" @chooseChange="onChooseChange" :options="operateList" :show="chooseMaskVisible"></d2>
            <an id="_wxModal"></an>
            <bp @onSubscribeChange="onSubscribeChange($event, { tagId: 'follow' })" id="follow" :locationSubscribeMessage="$gray.locationSubscribeMessage" useExternal="0"></bp>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var s = require('../../../c');
var i = require('../../$/fb');
var o = require('../../$/r');
var a = require('../../c');
function extractFollowingList(result) {
    if (Array.isArray(result)) {
        return result;
    }
    if (result && Array.isArray(result.list)) {
        return result.list;
    }
    return [];
}
var { navBarHeight: n } = (0, s.H)();
var u = (e) => {
    var { vipLevel: i, followerCount: o } = e;
    return t(
        t({}, e),
        {},
        {
            self: (0, s.cf)(e.userNo),
            isSub: !!e.subscribed,
            vipTagBg: (0, s.h4)(i),
            followerCountStr: o >= 1000000 ? '10万+' : (0, s.fJ)(o)
        }
    );
};
(0, s.f_)({
    behaviors: [
        (0, s.bI)({
            mapState: {
                lockSubStatusVal: s.gX
            }
        }),
        o.m,
        s.dF,
        s.jP
    ],
    noNeedProxy: true,
    pageProperties: a.a2,
    data: {
        SUBSCRIBE_STATUS: s.cl,
        navBarHeight: n,
        chooseMaskVisible: false,
        selectGroup: null,
        selectIndex: 0,
        groupList: [],
        isLoading: false,
        hasMore: true,
        searchValue: '',
        followingCount: 0,
        followingCountReady: false,
        operateList: [],
        $gray: {
            locationSubscribeMessage: false
        }
    },
    initProperties: {
        noNeedProxy: true,
        pageNumber: 1,
        isFetching: false,
        listHelper: null,
        followComponent: null
    },
    methods: {
        onSignIn() {
            this.s({
                followingCount: 0,
                followingCountReady: false
            });
            this.getSubscribeInfo();
            this.initData();
        },
        onShow() {
            if (this.hasShow) {
                this.ax();
            }
        },
        onUnload() {
            this.listHelper = null;
        },
        initData() {
            this.pageNumber = 1;
            this.listHelper
                ? this.listHelper.reset()
                : (this.listHelper = new s.ap({
                      uniqueKey: 'userNo'
                  }));
            this.loadMoreGroup();
        },
        syncFollowingCountFromList(list) {
            var rows = Array.isArray(list) ? list : [];
            this.s({
                followingCount: rows.length,
                followingCountReady: true
            });
        },
        updateUserInfo() {
            if (!this.searchValue && this.followingCountReady) {
                this.syncFollowingCountFromList(this.groupList);
            }
        },
        Jo(e) {
            var { groupList: t } = this;
            var s = e.currentTarget.dataset.index;
            var i = t[s] || {};
            var o = ['退出社群'];
            i.isTop ? o.unshift('取消置顶') : o.unshift('置顶该团长');
            i.banActivity ? o.push('看TA的团') : o.push('不看TA的团');
            this.s({
                chooseMaskVisible: true,
                selectGroup: i,
                selectIndex: s,
                operateList: o
            });
        },
        onChooseChange(e) {
            var { type: t } = e.detail;
            var { selectGroup: s, selectIndex: i } = this;
            switch ((this.Z3(), t)) {
                case '退出社群':
                    this.Z4();
                    break;
                case '置顶该团长':
                    this.handleSetTop(true);
                    break;
                case '取消置顶':
                    this.handleSetTop(false);
                    break;
                case '看TA的团':
                    this._ao(null == s ? void 0 : s.userNo, 0, i);
                    break;
                case '不看TA的团':
                    this._ao(null == s ? void 0 : s.userNo, 1, i);
            }
        },
        _overWriteHandleAfterBlackGroup: function () {
            var { selectIndex: t, selectGroup: i } = this;
            this.s(e(e({}, 'groupList[' + t + '].banActivity', !(null == i ? void 0 : i.banActivity)), 'chooseMaskVisible', false));
            s.J.trigger(305);
        },
        Z3() {
            this.s({
                chooseMaskVisible: false
            });
        },
        Z4: (0, s._)(function () {
            var that = this;
            return (0, s.f)(
                that.$showModal({
                    title: '确认退出该社群吗？',
                    content: '退出后该团长将不在列表中显示，您将无法继续享受团长的优质好货',
                    cancelText: '再想想',
                    confirmText: '确认'
                }),
                function (t) {
                    if (t.confirm) {
                        var { selectGroup: i } = that;
                        var { groupList: o } = that;
                        return (0, s.d)(
                            function () {
                                if (i && i.userNo) {
                                    return (0, s.f)(
                                        (0, a.a3)({
                                            data: {
                                                toUserNo: i.userNo
                                            }
                                        }),
                                        function (t) {
                                            if (t && t.success) {
                                                o = o.filter((e) => e.userNo !== i.userNo);
                                            }
                                        }
                                    );
                                }
                            },
                            function () {
                                var nextState = {
                                    chooseMaskVisible: false,
                                    groupList: o,
                                    selectGroup: null
                                };
                                if (!that.searchValue) {
                                    nextState.followingCount = o.length;
                                    nextState.followingCountReady = true;
                                } else if (that.followingCountReady) {
                                    nextState.followingCount = Math.max(0, Number(that.followingCount || 0) - 1);
                                }
                                that.s(nextState);
                            }
                        );
                    }
                }
            );
        }),
        Z5(e) {
            var { index: t } = (0, s.g)(e);
            var { groupList: i } = this;
            var { userNo: o, isSub: a } = i[t];
            this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
            if (this.followComponent) {
                this.followComponent.s({
                    userNo: o,
                    isFollow: a,
                    hasFollow: a
                });
                var r = this.followComponent.getSubscribeMsgComp();
                if (r) {
                    r.s({
                        bizData: {
                            groupUserNo: o
                        }
                    });
                }
                this.s({
                    selectIndex: t
                });
                this.followComponent.handleFollow();
            }
        },
        handleItemClick(e) {
            var t = e.currentTarget.dataset.item;
            if (t && t.userNo) {
                (0, s.O)({
                    url: s.L.captain,
                    params: {
                        user_no: t.userNo
                    }
                });
            }
        },
        onSubscribeChange(t) {
            var { isFollow: i } = (0, s.g)(t);
            var { selectIndex: o } = this;
            this.s(e({}, 'groupList[' + o + '].isSub', i));
        },
        loadMoreGroup() {
            if (!this.isFetching) {
                this.isFetching = true;
                this.s({
                    isLoading: true
                });
                var e = this.pageNumber;
                var { searchValue: i, groupList: o } = this;
                this.$baseRequest(
                    t(
                        t({}, s.i1),
                        {},
                        {
                            data: {
                                pageNumber: e,
                                pageSize: 10,
                                keyword: i
                            }
                        }
                    )
                )
                    .then((t) => {
                        if (!t || t.success === false) {
                            return Promise.reject(t || {});
                        }
                        var s = extractFollowingList(t.result).map(u);
                        var i = this.listHelper.formatListData(s);
                        this.pageNumber++;
                        this.isFetching = false;
                        var nextList = 1 === e ? i : o.concat(i);
                        var nextState = {
                            isLoading: false,
                            hasMore: s.length > 0,
                            groupList: nextList
                        };
                        if (!this.searchValue) {
                            nextState.followingCount = nextList.length;
                            nextState.followingCountReady = true;
                        }
                        this.s(nextState);
                    })
                    .catch(() => {
                        this.isFetching = false;
                        var failState = {
                            isLoading: false
                        };
                        if (1 === e) {
                            failState.groupList = [];
                            failState.hasMore = false;
                            failState.followingCountReady = false;
                        }
                        this.s(failState);
                    });
            }
        },
        handleAddSubscribe(i) {
            var { groupList: o, showSubscribeGuide: a } = this;
            var { index: r } = (0, s.g)(i);
            var { userNo: n } = o[r];
            this.$click({
                page_el_sn: 4460310
            });
            if (!this.isSubscribeGuideInit) {
                this.getSubscribeInfo();
                return void (0, s.aJ)({
                    msg: 'getSubscribeInfo fail myJoinGroup'
                });
            }
            if (a && this._bK) {
                this._bK();
            }
            this.$baseRequest(
                t(
                    t({}, s.z),
                    {},
                    {
                        data: {
                            user_no: n,
                            type: 1
                        }
                    }
                )
            )
                .then(() => {
                    this.s(e({}, 'groupList[' + r + '].isSub', true));
                    if (!a) {
                        this.showToast('订阅成功');
                    }
                })
                .catch(s.e);
        },
        o1(i) {
            var { index: o } = (0, s.g)(i);
            var { groupList: a } = this;
            var { userNo: r } = a[o];
            this.$baseRequest(
                t(
                    t({}, s.z),
                    {},
                    {
                        data: {
                            user_no: r,
                            type: 2
                        }
                    }
                )
            )
                .then(() => {
                    this.s(e({}, 'groupList[' + o + '].isSub', false));
                    this.showToast('已退订');
                })
                .catch(s.e);
        },
        showToast(e) {
            (0, s.h)({
                title: e,
                icon: 'none'
            });
        },
        getSubscribeInfo() {
            if (this._bI) {
                this._bI(i.M.FOLLOW_LEADER_GUIDE);
            }
        },
        handleSearch: (0, s.t)(function (e) {
            var { value: t } = (0, s.g)(e);
            this.s({
                searchValue: t
            });
            this.initData();
        }),
        handleSetTop: (0, s._)(function (e) {
            var that = this;
            var { selectIndex: o, groupList: r } = that;
            var n = r[o];
            var { userNo: u } = n;
            return (0, s.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, a.a4),
                            {},
                            {
                                data: {
                                    owner_user_no: u,
                                    op: e ? 1 : 0
                                }
                            }
                        )
                    )
                    .catch(s.e),
                function (t) {
                    if ((t = t || {}).success) {
                        (0, s.h)({
                            title: e ? '置顶成功' : '取消置顶成功'
                        });
                        r.splice(o, 1);
                        e ? ((n.isTop = true), r.unshift(n)) : ((n.isTop = false), r.push(n));
                        that.s({
                            groupList: r
                        });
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
.g5n,
page {
    background-color: #fff;
}
.g5n .f1a {
    color: #9c9c9c;
    height: 108rpx !important;
    padding-top: 24rpx !important;
}
.g5n .p6 {
    background: #fff;
    position: relative;
}
.g5n .g3g {
    align-items: center;
    display: flex;
    padding: 20rpx 10rpx 20rpx 32rpx;
    position: relative;
    width: 100%;
}
.g5n .g3g.c51 {
    background: rgba(7, 193, 96, 0.04);
}
.g5n .g3g .a48 {
    border-radius: 8rpx;
    box-sizing: initial;
    flex-shrink: 0;
    height: 72rpx;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
    width: 72rpx;
}
.g5n .g3g .a48.g3h {
    overflow: inherit;
}
.g5n .g3g .a49 {
    border-radius: 8rpx;
    height: 100%;
    width: 100%;
}
.g5n .g3g .g3i {
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 72rpx;
    justify-content: space-between;
}
.g5n .g3g .g5o {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 48rpx;
    justify-content: center;
    margin-right: 10rpx;
    width: 104rpx;
}
.g5n .g3g .g5o.g5p {
    opacity: 0.29;
}
.g5n .g3g .adj {
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 4rpx;
    width: 56rpx;
}
.g5n .g3g .g3j {
    align-items: center;
    display: flex;
    max-width: 390rpx;
}
.g5n .g3g .g3j .amt {
    color: #151516;
    font-size: 26rpx;
    line-height: 32rpx;
    max-width: 280rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.g5n .g3g .g3j .ado {
    display: block;
    flex-shrink: 0;
    height: 28rpx;
    margin-left: 6rpx;
    width: 50rpx;
}
.g5n .g3g .g3k {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.g5n .g3g .g3l {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    height: 100%;
    justify-content: space-between;
    padding: 20rpx 22rpx;
    width: 80rpx;
}
.g5n .g3g .g3l .g5q {
    background: #d8d8d8;
    border-radius: 50%;
    height: 8rpx;
    width: 8rpx;
}
.g5r {
    align-items: center;
    background: #fff9e4;
    color: #ff7300;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    left: 0;
    position: fixed;
    right: 0;
    text-align: center;
    width: 100%;
    z-index: 1;
}
.g5r,
.g5s {
    height: 70rpx;
}
.g5t {
    padding: 24rpx 32rpx 12rpx !important;
}
.g5u {
    margin-left: 6rpx;
}
</style>
