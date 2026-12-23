<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="byr">
                <eg
                    focus
                    @onSearch="handleSearch"
                    exClsSearchClass="bys"
                    :placeholder="isB ? '搜索快团团昵称/微信昵称/聊天记录' : '搜索快团团昵称/微信昵称'"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchValue"
                ></eg>
            </v>
            <v class="fks" v-if="isB && conversations.length && messageConversations.length">
                <v @tap.native="selectedPanel($event, { type: SEARCH_TAB_TYPE.member })" class="b2c" :data-type="SEARCH_TAB_TYPE.member">
                    <text :class="selected == SEARCH_TAB_TYPE.member ? 'lz' : ''">{{ isB ? '团员' : '团长' }}</text>
                </v>
                <v @tap.native="selectedPanel($event, { type: SEARCH_TAB_TYPE.messageHistory })" class="cl_" :data-type="SEARCH_TAB_TYPE.messageHistory">
                    <text :class="selected == SEARCH_TAB_TYPE.messageHistory ? 'lz' : ''">聊天记录</text>
                </v>
            </v>
            <v class="search-list" v-if="selected == SEARCH_TAB_TYPE.member && conversations.length">
                <s @loadMore="searchMoreList" :hasMore="hasMoreLeaderGroup" :loading="isLoading" :noMoreBgColor="'#f0f0f0'" noMoreText="没有更多了" :rootMargin="400">
                    <qi
                        @tap.native="tapChatItem($event, { item })"
                        :chatItem="item"
                        :data-item="item"
                        :keyword="searchValue"
                        v-for="(item, index) in conversations"
                        :key="index"
                    ></qi>
                </s>
            </v>
            <v class="search-list" v-if="selected == SEARCH_TAB_TYPE.messageHistory && messageConversations.length">
                <s @loadMore="searchMoreList" :hasMore="hasMoreMessage" :loading="isLoading" :noMoreBgColor="'#f0f0f0'" noMoreText="没有更多了" :rootMargin="400">
                    <qi
                        @tap.native="tapChatItem($event, { item })"
                        :chatItem="item"
                        :data-item="item"
                        :keyword="searchValue"
                        v-for="(item, index) in messageConversations"
                        :key="index"
                    ></qi>
                </s>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var s = require('../../$/a5');
var t = require('../../c');
var r = {
    member: 'member',
    messageHistory: 'messageHistory'
};
(0, s.p)({
    pageProperties: t.a5,
    data: {
        title: '',
        SEARCH_TAB_TYPE: r,
        selected: 'member',
        isB: false,
        focus: true,
        isLoading: false,
        hasMoreLeaderGroup: true,
        hasMoreMessage: true,
        conversations: [],
        messageConversations: [],
        searchValue: ''
    },
    onSignIn() {},
    onLoad() {
        var { chat_search_type: e } = this.$query;
        this.setData({
            title: 'isB' === e ? '在我是团长中搜索' : '在我是团员中搜索',
            isB: 'isB' === e
        });
    },
    selectedPanel(e) {
        var { type: s } = (0, a.g)(e);
        s === r.member
            ? this.setData({
                  selected: r.member
              })
            : this.setData({
                  selected: r.messageHistory
              });
    },
    resetData() {
        this.pageNumber = 1;
        this.messagePageNumber = 1;
        this.setData({
            conversations: [],
            messageConversations: [],
            hasMoreLeaderGroup: true,
            hasMoreMessage: true
        });
    },
    handleSearch: (0, a.bX)(
        (0, a.bM)(
            (0, a._)(function (e) {
                var that = this;
                var { value: t } = (0, a.g)(e);
                if (t !== that.searchValue) {
                    that.resetData();
                    that.setData({
                        searchValue: t
                    });
                    if (t) {
                        Promise.all([that.loadMoreGroup(true), that.csSearchConversationsReq(true)]).then((e) => {
                            that.handleResetSearch();
                        });
                    }
                    return (0, a.f)();
                }
            })
        ),
        1000,
        {
            trailing: true
        }
    ),
    handleResetSearch() {
        var { messageConversations: e, conversations: s } = this;
        s.length
            ? this.selectedPanel({
                  detail: {
                      type: r.member
                  }
              })
            : e.length &&
              !s.length &&
              this.selectedPanel({
                  detail: {
                      type: r.messageHistory
                  }
              });
        e.length ||
            s.length ||
            (0, a.h)({
                title: '未搜索到结果'
            });
    },
    searchMoreList() {
        this.selected === r.member ? this.loadMoreGroup() : this.csSearchConversationsReq();
    },
    pageNumber: 1,
    messagePageNumber: 1,
    csSearchConversationsReq: (0, a._)(function (s) {
        if (void 0 === s) {
            s = false;
        }
        var that = this;
        var { searchValue: o, hasMoreMessage: n, messageConversations: u } = that;
        if (
            (!s && o) ||
            (that.setData({
                messageConversations: [],
                noConversations: true,
                hasMoreMessage: true
            }),
            (that.messagePageNumber = 1),
            o)
        ) {
            var h = e(
                e({}, t.a6),
                {},
                {
                    data: {
                        page: that.messagePageNumber,
                        size: 10,
                        keyword: o
                    }
                }
            );
            return (0, a.o)(
                function () {
                    if (n) {
                        that.setData({
                            isLoading: true
                        });
                        return (0, a.f)(that.$baseRequest(h), function (e) {
                            that.setData({
                                isLoading: false
                            });
                            var a = e.result;
                            var t = a.visitorList || [];
                            that.messagePageNumber++;
                            that.setData({
                                hasMoreMessage: a.hasMore,
                                messageConversations: u.concat(t),
                                noConversations: 1 === that.messagePageNumber && !t.length
                            });
                            return {
                                isReset: s,
                                type: r.messageHistory
                            };
                        });
                    }
                },
                function (e) {
                    that.setData({
                        isLoading: false
                    });
                    (0, a.h)({
                        title: (e && e.errMsg) || '未搜索到结果'
                    });
                }
            );
        }
    }),
    tapChatItem(e) {
        var { item: s = {} } = (0, a.g)(e);
        var { isB: t } = this;
        if (this.selected === r.messageHistory) {
            (0, a.O)({
                url: a.L.chatSearchMessage,
                params: {
                    user_no: s.userNo,
                    avatar: s.avatar,
                    isB: t,
                    nickname: s.nickname,
                    title: this.title,
                    search_value: this.searchValue
                }
            });
        } else {
            var i = s.userNo;
            if (!i) {
                return;
            }
            t
                ? (0, a.Y)({
                      toUserNo: i
                  })
                : (0, a.jh)(i);
        }
    },
    loadMoreGroup: (0, a._)(function (s) {
        if (void 0 === s) {
            s = false;
        }
        var that = this;
        var { isB: o, searchValue: n, hasMoreLeaderGroup: u, conversations: h } = that;
        var g = e(
            e({}, o ? t.a7 : t.a8),
            {},
            {
                data: {
                    pageNumber: that.pageNumber,
                    pageSize: 10,
                    keyword: n,
                    searchType: 2
                }
            }
        );
        if (
            (!s && n) ||
            (that.setData({
                conversations: [],
                noConversations: true,
                hasMoreLeaderGroup: true
            }),
            (that.pageNumber = 1),
            n)
        ) {
            return (0, a.o)(
                function () {
                    if (u) {
                        var e = {};
                        return (0, a.n)(
                            (0, a.o)(
                                function () {
                                    that.setData({
                                        isLoading: true
                                    });
                                    return (0, a.f)(that.$baseRequest(g), function (a) {
                                        e = a;
                                        that.setData({
                                            isLoading: false
                                        });
                                    });
                                },
                                function (e) {
                                    that.setData({
                                        isLoading: false
                                    });
                                    (0, a.h)({
                                        title: e.errMsg
                                    });
                                }
                            ),
                            function () {
                                var t = o ? (0, a.k)(e, 'result.followers') : e.result;
                                var n = that.formatGroupList(t);
                                that.pageNumber++;
                                that.setData({
                                    hasMoreLeaderGroup: 10 === t.length,
                                    conversations: h.concat(n),
                                    noConversations: 1 === that.pageNumber && !n.length
                                });
                                return {
                                    isReset: s,
                                    type: r.member
                                };
                            }
                        );
                    }
                },
                function (e) {
                    that.setData({
                        isLoading: false
                    });
                    (0, a.h)({
                        title: (e && e.errMsg) || '未搜索到结果'
                    });
                }
            );
        }
    }),
    formatGroupList: function (a, s) {
        if (void 0 === a) {
            a = [];
        }
        return a.map((a) => {
            var s = {
                nickname: a.nickName || a.nickname
            };
            return e(e({}, a), s);
        });
    }
});
</script>
<style>
.byr {
    background-color: #fff;
    width: 100%;
}
.fks {
    background-color: #fff;
    border-bottom: 1px solid #f7f7f7;
    height: 96rpx;
    width: 100%;
}
.fks,
.fks v,
.fks view {
    align-items: center;
    display: flex;
    justify-content: center;
}
.fks v,
.fks view {
    flex: 1;
    height: 100%;
}
.fks v text,
.fks view text {
    color: #151516;
    display: inline-block;
    font-size: 34rpx;
    height: 100%;
    line-height: 96rpx;
}
.fks v .lz,
.fks view .lz {
    border-bottom: 4rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
</style>
