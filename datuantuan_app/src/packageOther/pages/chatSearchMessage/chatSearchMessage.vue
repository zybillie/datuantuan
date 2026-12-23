<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="byr">
                <eg
                    @onSearch="handleSearch"
                    exClsSearchClass="bys"
                    placeholder="搜索快团团昵称/微信昵称/聊天记录"
                    placeholderStyle="color: #9C9C9C"
                    :searchValue="searchValue"
                ></eg>
            </v>
            <qi hasRightArrow @tap.native="tapChatItem($event, { userNo })" :chatItem="chatItem" :data-user-no="userNo"></qi>
            <v class="fkt">相关聊天记录</v>
            <s @loadMore="loadMessageList" :hasMore="hasMoreMessageList" :loading="isLoading" :noMoreBgColor="'#f0f0f0'" noMoreText="没有更多了" :rootMargin="400">
                <ox
                    @tap.native="tapChatItem($event, { item, userNo })"
                    :conversation="item"
                    :data-item="item"
                    :data-user-no="userNo"
                    :idx="idx"
                    :keyword="searchValue"
                    v-for="(item, index) in conversations"
                    :key="index"
                ></ox>
            </s>
            <v class="acr" v-if="!conversations.length">
                <a src="/static/packageOther/pages/chatSearchMessage/wx/16e9.png" vClass="epk"></a>
                <text>在“聊天记录”中搜索</text>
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
(0, s.p)({
    pageProperties: t.a5,
    data: {
        title: '',
        SEARCH_TAB_TYPE: {
            member: 'member',
            messageHistory: 'messageHistory'
        },
        selected: 'member',
        isB: false,
        hasMoreMessageList: true,
        chatItem: {},
        searchValue: '',
        userNo: '',
        conversations: [],
        nickname: '',
        isLoading: false,
        avatar: '',
        userInfo: {}
    },
    onSignIn() {},
    pageNumber: 1,
    onLoad() {
        var { user_no: e, avatar: a, title: s, search_value: t, nickname: r, isB: i } = this.$query;
        this.setData({
            title: s,
            chatItem: {
                avatar: a,
                nickname: r
            },
            userNo: e,
            nickname: r,
            searchValue: t,
            isB: i,
            avatar: a
        });
        this.loadMessageList({
            reset: true
        });
    },
    loadMessageList: (0, a._)(function (s) {
        var { reset: r = false } = void 0 === s ? {} : s;
        var that = this;
        var { searchValue: o, hasMoreMessageList: n, userNo: u, conversations: g } = that;
        if (r) {
            that.setData({
                hasMoreMessageList: false,
                conversations: []
            });
        }
        var m = e(
            e({}, t.a9),
            {},
            {
                data: {
                    page: that.pageNumber,
                    size: 10,
                    keyword: o,
                    visitorUserNo: u
                }
            }
        );
        return (0, a.o)(
            function () {
                if (n) {
                    that.setData({
                        isLoading: true
                    });
                    return (0, a.f)(that.$baseRequest(m), function (e) {
                        that.setData({
                            isLoading: false
                        });
                        var s = e.result;
                        var t = s.messageRecords;
                        if (r && !t.length) {
                            (0, a.h)({
                                title: '未搜索到消息'
                            });
                        }
                        t.map((e) => {
                            that.formatNewMessageItem(e);
                        });
                        that.pageNumber++;
                        that.setData({
                            hasMoreMessageList: s.hasMore,
                            conversations: g.concat(t),
                            noConversations: 1 === that.pageNumber && !t.length
                        });
                    });
                }
            },
            function () {
                that.setData({
                    isLoading: false,
                    hasMoreMessageList: false
                });
            }
        );
    }),
    handleSearch: (0, a.bX)(
        (0, a.bM)(
            (0, a._)(function (e) {
                var that = this;
                var { value: t } = (0, a.g)(e);
                t
                    ? ((that.pageNumber = 1),
                      that.setData({
                          searchValue: t,
                          conversations: [],
                          hasMoreMessageList: true
                      }),
                      that.loadMessageList({
                          reset: true
                      }))
                    : ((that.pageNumber = 1),
                      that.setData({
                          conversations: [],
                          hasMoreMessageList: true,
                          searchValue: ''
                      }));
                return (0, a.f)();
            })
        ),
        1000,
        {
            trailing: true
        }
    ),
    tapChatItem(e) {
        var { userNo: s } = (0, a.g)(e);
        var { isB: t } = this;
        t
            ? (0, a.Y)({
                  toUserNo: s
              })
            : (0, a.jh)(s);
    },
    formatNewMessageItem(e) {
        var { message: s, fromUserInfo: r } = e;
        if (s && s.ts) {
            s.time = t.t.formateDate(s.ts, 'YYYY年MM月DD日');
        }
        s = (0, a.gA)(s);
        r.name = r.nickname;
        r.unreadCount = 0;
        var i = r;
        e.convInfo = i;
        e.message = s;
        return {
            convInfo: i,
            message: s
        };
    }
});
</script>
<style>
.byr {
    background-color: #fff;
}
.byr,
.fkt {
    width: 100%;
}
.fkt {
    background: #efefef;
    color: #9c9c9c;
    font-size: 28rpx;
    height: 78rpx;
    line-height: 78rpx;
    padding-left: 24rpx;
}
.acr {
    align-items: center;
    color: #576b95;
    display: flex;
    font-size: 34rpx;
    justify-content: center;
    line-height: 34rpx;
    margin-top: 119rpx;
}
.acr .epk {
    height: 48rpx;
    margin-right: 4rpx;
    position: relative;
    top: -1px;
    width: 48rpx;
}
</style>
