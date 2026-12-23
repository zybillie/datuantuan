<template>
    <view>
        <r style="display: contents">
            <el usePlace title="新消息"></el>
            <v class="ezg">
                <s @loadMore="queryReplyMsg" :hasMore="hasMore" :loading="isLoading" noMoreText="" v-if="messageList.length || hasMore">
                    <e useNew @onImpr="handleImpr($event, { id: item.id })" :data-id="item.id" v-for="(item, index) in messageList" :key="index">
                        <v @tap.native="handleToDetail($event, { contentNo: item.contentNo })" class="message-item" :data-content-no="item.contentNo">
                            <v class="apx">
                                <j externalClass="h" :src="item.avatar"></j>
                                <v class="gn">
                                    <v class="j2">{{ item.nickName }}</v>
                                    <v class="d1">{{ item.pushTime }}</v>
                                </v>
                            </v>
                            <v class="gk">
                                <v class="cl_">
                                    回复我：
                                    <text>{{ item.message }}</text>
                                </v>
                                <j externalClass="fj">
                                    <g class="fj" externalClass="fj" mode="aspectFill" resizeWidth="132" :src="item.activityPicUrl"></g>
                                </j>
                            </v>
                        </v>
                    </e>
                </s>
                <t></t>
            </v>
            <v class="tt" v-if="!messageList.length && !hasMore">
                <bw hintText="当前暂无新消息"></bw>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var s = require('../../../c');
var t = require('../../$/a5');
var i = require('../../c');
class r extends s.B {
    constructor(s) {
        if (void 0 === s) {
            s = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_scm/message_box/supply/score_reply_msg',
                    $e: true,
                    $c: true,
                    $s: true
                },
                s
            ),
            pageNumberKey: 'pageNo',
            pageSizeKey: 'pageSize',
            pageSize: 20,
            useListId: true,
            key: 'id',
            name: 'MessageModel'
        });
    }
    formatList(t) {
        return t.messageList.map((t) =>
            (function (t) {
                return e(
                    e({}, t),
                    {},
                    {
                        activityPicUrl: t.activityPicUrl || (0, s.ed)(),
                        pushTime: s.N.formatTime(t.pushTs / 1000, 'YYYY/MM/dd hh:mm')
                    }
                );
            })(t)
        );
    }
}
(0, t.p)({
    pageProperties: i.bt,
    data: {
        messageList: [],
        isLoading: true,
        hasMore: false
    },
    model: void 0,
    isHelpSeller: '',
    userNo: '',
    readTimer: null,
    imprMsgMp: {},
    onLoad() {
        var { is_help_seller: e, user_no: s } = this.$query;
        this.isHelpSeller = e || '';
        this.userNo = s || '';
        this.queryReplyMsg();
    },
    onUnload() {
        if (this.readTimer) {
            clearTimeout(this.readTimer);
        }
        this.readSupplyMessage();
    },
    getModel() {
        this.model ||
            (this.model = new r({
                data: {
                    type: this.isHelpSeller ? 0 : 1,
                    from_uin: this.userNo
                }
            }));
        return this.model;
    },
    queryReplyMsg: (0, s._)(function () {
        var that = this;
        var t = that.getModel();
        that.setData({
            isLoading: true
        });
        t.getNextPage()
            .then((s) => {
                var { hasMore: t, list: i, pageNumber: r, abort: a } = s;
                a ||
                    that.setData({
                        hasMore: t,
                        messageList: 1 === r ? i : that.messageList.concat(i || []),
                        isLoading: false
                    });
            })
            .catch(() => {
                that.setData({
                    isLoading: false,
                    hasMore: false
                });
            });
        return (0, s.f)();
    }),
    readSupplyMessage() {
        var e = Object.keys(this.imprMsgMp);
        if (e.length) {
            this.$baseRequest({
                url: '/api/ktt_scm/message_box/read',
                $c: true,
                $s: true,
                data: {
                    msgIdList: e
                }
            })
                .then(() => {
                    e.forEach((e) => {
                        delete this.imprMsgMp[e];
                    });
                })
                .catch(s.e);
        }
    },
    handleToDetail(e) {
        this.$click({
            page_el_sn: 7175080
        });
        var { contentNo: t } = (0, s.g)(e);
        (0, s.O)({
            url: s.L.commentDetail,
            params: {
                comment_content_no: t,
                is_help_seller: this.isHelpSeller
            }
        });
    },
    handleImpr(e) {
        this.$impr({
            page_el_sn: 7175080
        });
        var { id: t } = (0, s.g)(e);
        this.imprMsgMp[t] = true;
        if (this.readTimer) {
            clearTimeout(this.readTimer);
        }
        Object.keys(this.imprMsgMp).length > 20
            ? this.readSupplyMessage()
            : (this.readTimer = setTimeout(() => {
                  this.readSupplyMessage();
              }, 2000));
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
.ezg,
page {
    background: #fff;
}
.message-item {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
    width: 100%;
}
.message-item .apx {
    align-items: center;
    display: flex;
}
.message-item .apx .h {
    border-radius: 4rpx;
    height: 72rpx;
    width: 72rpx;
}
.message-item .apx .gn {
    margin-left: 16rpx;
}
.message-item .apx .gn .j2 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    max-width: 580rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.message-item .apx .gn .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 8rpx;
}
.message-item .gk {
    align-items: flex-start;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
}
.message-item .gk .cl_ {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    width: 574rpx;
    word-break: break-all;
}
.message-item .gk .cl_ text {
    color: #151516;
}
.message-item .gk .fj {
    border-radius: 8rpx;
    height: 88rpx;
    width: 88rpx;
}
</style>
