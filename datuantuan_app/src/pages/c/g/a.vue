<template>
    <view>
        <v class="eh1">
            <v class="fo">
                <v class="eh2"></v>
                <v class="eh3">
                    <v @tap.native="ah7" class="eh4">
                        <block v-if="totalCount">
                            <text>已有</text>
                            <text class="eh5">{{ totalCount }}</text>
                            <text>条留言</text>
                        </block>
                        <text v-else>快来说说感想吧！</text>
                    </v>
                    <v @tap.native="ah5" class="wz" v-if="isB">
                        <g :src="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/3deb.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/604a.png.slim.png'"></g>
                        设置
                    </v>
                    <v @tap.native="ah7" class="hbe">
                        <g :src="$isAcgTheme ? 'https://promotion.pddpic.com/promo/ktt/wx/3f68.png.slim.png' : 'https://promotion.pddpic.com/promo/ktt/wx/f5fb.png.slim.png'"></g>
                        留言
                    </v>
                </v>
            </v>
            <v class="eh6" v-if="messageList.length > 0">
                <s @loadMore="loadMore" :hasMore="hasMore" noMoreText="" observerBgColor="#ffffff">
                    <v class="gm">
                        <v class="ack" v-for="(item, index) in messageList" :key="index">
                            <bv :avatarUrl="item.commenterAvatar" :disable="!isB" externalClass="h" :userNo="item.userNo"></bv>

                            <v class="cml">
                                <v class="eh7">
                                    <v class="hbf">
                                        <v :class="'et ' + (!!item.remark && isB ? 'hbg' : '')">
                                            <text class="j2" v-if="item.commenterName">{{ item.commenterName }}</text>
                                            <v class="am0" v-if="!!item.remark && isB">
                                                <text class="r0">(</text>
                                                <text class="am1">{{ item.remark }}</text>
                                                <text class="r0">)</text>
                                            </v>
                                        </v>
                                        <text class="d1">{{ item.commentTime }}前</text>
                                    </v>
                                    <v class="hbh">
                                        <v
                                            @tap.native="ah_($event, { commentNo: item.commentNo, hasThumbUp: item.hasThumbUp, index })"
                                            class="hbj hbm"
                                            :data-comment-no="item.commentNo"
                                            :data-has-thumb-up="item.hasThumbUp"
                                            :data-index="index"
                                        >
                                            <g :externalClass="'hbk ' + (item.hasThumbUp && 'hbl')"></g>
                                            {{ item.thumbUpNum }}
                                        </v>
                                    </v>
                                </v>
                                <v class="bvn">
                                    <text class="hbn" space="nbsp" :userSelect="isAdmin || isSelf">
                                        {{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}
                                    </text>
                                    <v class="hbp" v-if="item.imgUrlList.length > 0">
                                        <wd :item="item" :url="url" v-for="(url, urlIdx) in item.imgUrlList" :key="urlIdx"></wd>
                                    </v>
                                </v>
                                <v class="hbq" v-if="item.replyList.length > 0">
                                    <v class="hbr">{{ isB ? '我的回复' : '团长回复' }}</v>
                                    <v
                                        @tap.native="aia($event, { comment: item, reply })"
                                        class="hbs"
                                        :data-comment="item"
                                        :data-reply="reply"
                                        v-for="(reply, index1) in item.replyList"
                                        :key="index1"
                                    >
                                        <text space="nbsp" :userSelect="isAdmin || isSelf">{{ reply.content }}</text>
                                    </v>
                                </v>
                                <v class="hbi" v-if="isB && !isGroupAdmin">
                                    <v @tap.native="goToChat($event, { userNo: item.userNo })" class="hbj" :data-user-no="item.userNo">
                                        <g :src="imgUtil.getCDNImgURL('wx/8b51')"></g>
                                        聊天
                                    </v>
                                    <v @tap.native="handleDelete($event, { item })" class="hbj" :data-item="item">
                                        <g :src="imgUtil.getCDNImgURL('wx/b344')"></g>
                                        删除
                                    </v>
                                    <v
                                        @tap.native="ah7($event, { commentNo: item.commentNo, replyCount: item.replyList.length })"
                                        class="hbj"
                                        :data-comment-no="item.commentNo"
                                        :data-reply-count="item.replyList.length"
                                    >
                                        <g :src="imgUtil.getCDNImgURL('wx/6d4a')"></g>
                                        回复
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </s>
            </v>
        </v>
        <we
            :active="canComment"
            @close="ah6"
            @setSuccess="aic"
            :collectionActivityNo="collectionActivityNo"
            :currentAuth="canCommentRole"
            :currentSort="showCommentOrder"
            :currentType="commentSettingType"
            v-if="isB && showOptionDialog"
        ></we>
        <wf @close="ah8" @submitSuccess="onSubmitSuccess" :collectionActivityNo="collectionActivityNo" :isB="isB" :replyCommentNo="commentNo" :show="showWriteMessageDialog"></wf>
    </view>
</template>

<script>
import wd from '../../../activityAsy/a/bb';
import we from './b/a';
import wf from '../../../activityAsy/a/bc';
import s from '../../../e/b4/h/b';
import bv from '../../../e/n/a';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
require('../../../n/bh/a');
var i = require('..');
function n(i) {
    if (!i) {
        return [];
    }
    var n = parseInt(new Date().getTime() / 1000, 10);
    return i.map((i) =>
        t(
            t({}, i),
            {},
            {
                commentTime: i.commentTime ? e.N.timeSpan(parseInt(i.commentTime / 1000, 10), n) : ''
            }
        )
    );
}
(0, e.p)({
    p: {
        isB: [2, false],
        collectionActivityNo: [0, ''],
        canComment: [1, i.C.CAN],
        showCommentOrder: [1, i.c.TIME],
        canCommentRole: [1, i.d.ALL],
        commentSettingType: [1, i.e.NORMAL],
        currUserCanComment: [2, true],
        ownerUserNo: [0, ''],
        isGroupAdmin: [2, false],
        isAdmin: [2, false],
        isSelf: [2, false]
    },
    d: {
        totalCount: 0,
        showOptionDialog: false,
        showWriteMessageDialog: false,
        messageList: [],
        hasMore: true,
        commentNo: ''
    },
    m: {
        ah5() {
            this.isGroupAdmin
                ? (0, e.h)({
                      title: '无权限',
                      icon: 'none'
                  })
                : this.s({
                      showOptionDialog: true
                  });
        },
        ah6() {
            this.s({
                showOptionDialog: false
            });
        },
        ah7(t) {
            var { canComment: n, isB: o, currUserCanComment: s } = this;
            if (!o) {
                if (n === i.C.CANT) {
                    return void (0, e.h)({
                        title: '团购留言功能关闭',
                        icon: 'none'
                    });
                }
                if (!s) {
                    return void (0, e.h)({
                        title: '您还未跟团，尚不能留言，快去跟团吧',
                        icon: 'none'
                    });
                }
            }
            var a = (0, e.g)(t, 'commentNo');
            (0, e.g)(t, 'replyCount') >= 5
                ? (0, e.h)({
                      title: '最多五条回复',
                      icon: 'none'
                  })
                : this.s({
                      showWriteMessageDialog: true,
                      commentNo: a
                  });
        },
        ah8() {
            this.s({
                showWriteMessageDialog: false,
                commentNo: ''
            });
        },
        handleDelete: (0, e._)(function (t) {
            var that = this;
            var n = (0, e.g)(t, 'item');
            return (0, e.f)(
                e.w.showModal({
                    title: '操作提示',
                    content: '确认删除此留言？',
                    cancelText: '取消',
                    confirmText: '确认',
                    confirmColor: '#07C160'
                }),
                function (t) {
                    if (t.confirm) {
                        that.ah9(n);
                    }
                }
            );
        }),
        ah9: (0, e._)(function (t) {
            if (void 0 === t) {
                t = {};
            }
            var that = this;
            var { collectionActivityNo: o } = that;
            return (0, e.f)(
                (0, i.Z)({
                    data: {
                        activity_no: o,
                        comment_no: t.commentNo
                    }
                }).catch((t) => ({})),
                function (i) {
                    var { result: o, errorMsg: s } = i;
                    if (o) {
                        (0, e.h)({
                            title: '删除成功',
                            icon: 'none'
                        });
                        var { messageList: a, totalCount: r } = that;
                        var c = a.filter((e) => e.commentNo !== t.commentNo);
                        var m = 1 + t.replyList.length;
                        that.s({
                            messageList: c,
                            totalCount: r - m
                        });
                    } else {
                        (0, e.h)({
                            title: s || '删除失败',
                            icon: 'none'
                        });
                    }
                }
            );
        }),
        ah_: (0, e.bX)(
            (0, e._)(function () {
                var that = this;
                var { collectionActivityNo: n } = that;
                var o = (arguments.length <= 0 ? void 0 : arguments[0]) || {};
                var { commentNo: s = '', index: a, hasThumbUp: r } = (0, e.g)(o);
                return (0, e.G)(
                    (0, e.o)(function () {
                        return (0, e.f)(
                            (0, i._)({
                                data: {
                                    action: r ? 1 : 0,
                                    activity_no: n,
                                    comment_no: s
                                }
                            }).catch((t) => ({})),
                            function (e) {
                                var { result: i } = e;
                                var { action: n, isSuccess: o } = i || {};
                                if (o) {
                                    var { messageList: s } = that;
                                    s[a].hasThumbUp = 0 === n;
                                    s[a].thumbUpNum += 0 === n ? 1 : -1;
                                    that.s({
                                        messageList: s
                                    });
                                }
                            }
                        );
                    }, e.q)
                );
            }),
            500
        ),
        aia: (0, e._)(function (t) {
            var that = this;
            var { isB: n, isGroupAdmin: o } = that;
            if (n && !o) {
                var { reply: s, comment: a } = (0, e.g)(t);
                var r = '确认删除该回复？';
                if (s.content && !s.isContentAuditing) {
                    r = '确认删除回复“' + (s.content.length > 6 ? s.content.slice(0, 6) + '...' : s.content) + '”？';
                }
                return (0, e.f)(
                    e.w.showModal({
                        title: '操作提示',
                        content: r,
                        cancelText: '取消',
                        confirmText: '确认',
                        confirmColor: '#07C160'
                    }),
                    function (t) {
                        if (t.confirm) {
                            that.aib(s, a);
                        }
                    }
                );
            }
        }),
        aib: (0, e._)(function (t, n) {
            if (void 0 === t) {
                t = {};
            }
            if (void 0 === n) {
                n = {};
            }
            var that = this;
            var { commentNo: s = '' } = t || {};
            var { collectionActivityNo: a } = that;
            return (0, e.f)(
                (0, i.Z)({
                    data: {
                        activity_no: a,
                        comment_no: s
                    }
                }).catch((t) => ({})),
                function (t) {
                    var { result: i, errorMsg: a } = t;
                    if (i) {
                        (0, e.h)({
                            title: '删除成功',
                            icon: 'none'
                        });
                        var { messageList: r, totalCount: c } = that;
                        var m = -1;
                        r.find((t, e) => {
                            if (t.commentNo === n.commentNo) {
                                m = e;
                                return true;
                            }
                        });
                        if (m <= -1) {
                            return;
                        }
                        var h = r[m].replyList || [];
                        Object.assign(r[m], {
                            replyList: h.filter((t) => t.commentNo !== s)
                        });
                        that.s({
                            messageList: r,
                            totalCount: c - 1
                        });
                    } else {
                        (0, e.h)({
                            title: a || '删除失败',
                            icon: 'none'
                        });
                    }
                }
            );
        }),
        aic(t) {
            var { canComment: e, canCommentRole: i, showCommentOrder: n, commentSettingType: o } = t.detail || {};
            this.s(
                {
                    canComment: e,
                    canCommentRole: i,
                    showCommentOrder: n,
                    commentSettingType: o
                },
                () => {
                    this.refreshList();
                    this.ah6();
                }
            );
        },
        onSubmitSuccess() {
            this.refreshList();
            this.ah8();
        },
        loadMore: (0, e._)(function () {
            var that = this;
            if (!that.loading) {
                that.loading = true;
                var { collectionActivityNo: i, showCommentOrder: o, messageList: s } = that;
                if (i) {
                    return (0, e.G)(
                        (0, e.o)(
                            function () {
                                that.pageNumber++;
                                var a = {
                                    activity_no: i,
                                    sort_type: o,
                                    page_number: that.pageNumber,
                                    page_size: that.pageSize
                                };
                                return (0, e.f)(
                                    that.getListMethod({
                                        data: a
                                    }),
                                    function (e) {
                                        var { result: i } = e;
                                        var { commentInfoList: o = [], totalCommentAndReply: a = 0 } = i;
                                        that.s(
                                            {
                                                hasMore: o.length > 0,
                                                messageList: 1 === that.pageNumber ? n(o) : s.concat(n(o)),
                                                totalCount: a
                                            },
                                            () => {
                                                that.loading = false;
                                            }
                                        );
                                    }
                                );
                            },
                            function () {
                                that.loading = false;
                                that.s({
                                    hasMore: false
                                });
                            }
                        )
                    );
                }
                that.loading = false;
            }
        }),
        refreshList() {
            this.pageNumber = 0;
            this.loadMore();
        },
        goToChat(t) {
            var { userNo: i = '' } = (0, e.g)(t);
            (0, e.Y)({
                toUserNo: i
            });
        }
    },
    lifetimes: {
        attached() {
            this.pageNumber = 0;
            this.loading = false;
            var { isB: t } = this;
            this.getListMethod = t ? i.X : i.Y;
            this.pageSize = t ? 5 : 20;
            this.refreshList = this.refreshList.bind(this);
            this.unsubscribeInitMessage = e.J.listen(165, this.refreshList.bind(this));
        },
        detached() {
            if (this.unsubscribeInitMessage) {
                this.unsubscribeInitMessage();
            }
        }
    }
});
</script>
<style>
.eh1 {
    background-color: #fff;
}
.eh1 .fo {
    height: 108rpx;
    padding: 0rpx 32rpx 0rpx 0rpx;
}
.eh1 .fo,
.eh1 .fo .wz {
    align-items: center;
    display: flex;
}
.eh1 .fo .wz {
    color: var(--theme-color-green, #07c160);
    flex-grow: 0;
    flex-shrink: 0;
    font-size: 32rpx;
    line-height: 32rpx;
    padding-left: 40rpx;
    position: relative;
    top: 2rpx;
}
.eh1 .fo .wz image {
    height: 40rpx;
    margin-right: 4rpx;
    width: 40rpx;
}
.eh1 .fo .eh2 {
    height: 32rpx;
    width: 2rpx;
}
.eh1 .fo .eh3 {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
    margin-left: 16rpx;
}
.eh1 .fo .eh3 .eh4 {
    color: #9c9c9c;
    flex: 1;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-right: -40rpx;
    padding-left: 16rpx;
}
.eh1 .fo .eh3 .eh4 .eh5 {
    color: #ff6722;
    margin: 0 4rpx;
}
.eh1 .fo .eh3 .hbe {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    flex-grow: 0;
    flex-shrink: 0;
    font-size: 32rpx;
    line-height: 32rpx;
    padding-left: 32rpx;
    position: relative;
    top: 2rpx;
}
.eh1 .fo .eh3 .hbe image {
    height: 40rpx;
    margin-right: 4rpx;
    width: 40rpx;
}
.eh1 .eh6 {
    border-top: 1px solid #f4f4f4;
}
.eh1 .eh6 .ack {
    align-items: flex-start;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.eh1 .eh6 .ack:first-child {
    border: none;
}
.eh1 .eh6 .ack .h {
    border-radius: 4rpx;
    flex-basis: 68rpx;
    flex-grow: 0;
    flex-shrink: 0;
    height: 68rpx;
    margin: 7rpx 16rpx 0 0;
    overflow: hidden;
    width: 68rpx;
}
.eh1 .eh6 .ack .cml {
    flex-grow: 1;
    flex-shrink: 1;
    width: 590rpx;
}
.eh1 .eh6 .ack .cml .eh7 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 9rpx;
}
.eh1 .eh6 .ack .cml .eh7 .hbf {
    align-items: center;
    align-self: flex-start;
    display: flex;
}
.eh1 .eh6 .ack .cml .eh7 .hbf .et {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    margin-right: 12rpx;
    overflow: hidden;
}
.eh1 .eh6 .ack .cml .eh7 .hbf .et .j2 {
    line-height: 44rpx;
    max-width: 160rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eh1 .eh6 .ack .cml .eh7 .hbf .et.hbg {
    margin-right: 4rpx;
}
.eh1 .eh6 .ack .cml .eh7 .hbf .et.hbg .j2 {
    max-width: calc(30rpx * 2);
}
.eh1 .eh6 .ack .cml .eh7 .hbf .et .am0 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    max-width: 110rpx;
    overflow: hidden;
}
.eh1 .eh6 .ack .cml .eh7 .hbf .et .am0 .am1 {
    flex-shrink: 1;
    line-height: 1.3;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.eh1 .eh6 .ack .cml .eh7 .hbf .et .am0 .r0 {
    flex-shrink: 0;
}
.eh1 .eh6 .ack .cml .eh7 .hbf .d1 {
    align-self: center;
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 24rpx;
    white-space: nowrap;
}
.eh1 .eh6 .ack .cml .eh7 .hbh {
    align-items: center;
    display: flex;
    flex-grow: 0;
    flex-shrink: 0;
}
.eh1 .eh6 .ack .cml .hbi {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    margin-top: 28rpx;
}
.eh1 .eh6 .ack .cml .hbj {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    line-height: 28rpx;
}
.eh1 .eh6 .ack .cml .hbj:not(:first-of-type) {
    margin-left: 52rpx;
}
.eh1 .eh6 .ack .cml .hbj image {
    flex-basis: 36rpx;
    flex-grow: 0;
    flex-shrink: 0;
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.eh1 .eh6 .ack .cml .hbj image.hbk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4deb.png.slim.png');
    background-size: cover;
}
.eh1 .eh6 .ack .cml .hbj image.hbk.hbl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/de1b.png.slim.png');
}
.eh1 .eh6 .ack .cml .hbm {
    margin-right: -20rpx;
    padding: 0 20rpx;
}
.eh1 .eh6 .ack .cml .bvn {
    color: #151516;
    font-size: 30rpx;
    line-height: 44rpx;
    overflow: hidden;
    word-break: break-all;
}
.eh1 .eh6 .ack .cml .bvn > text {
    line-height: 44rpx;
}
.eh1 .eh6 .ack .cml .bvn .hbn {
    max-width: 602rpx;
    word-break: break-word;
}
.eh1 .eh6 .ack .cml .bvn .hbp {
    display: flex;
    padding-top: 12rpx;
}
.eh1 .eh6 .ack .cml .bvn .hbp image {
    border-radius: 8rpx;
    height: 184rpx;
    margin-right: 8rpx;
    width: 184rpx;
}
.eh1 .eh6 .ack .cml .hbq {
    font-size: 30rpx;
    line-height: 30rpx;
    margin: 16rpx 0 15rpx;
}
.eh1 .eh6 .ack .cml .hbq .hbr {
    color: var(--theme-color-green, #07c160);
    margin-bottom: 12rpx;
}
.eh1 .eh6 .ack .cml .hbq .hbs {
    color: #151516;
    line-height: 38rpx;
    word-break: break-word;
}
.eh1 .eh6 .ack .cml .hbq .hbs:not(:last-of-type) {
    margin-bottom: 24rpx;
}
.eh1 .eh6 .ack:last-of-type .bvn,
.eh1 .eh6 .ack:last-of-type .cml,
.eh1 .eh6 .ack:last-of-type .hbq {
    margin-bottom: 0;
}
</style>
