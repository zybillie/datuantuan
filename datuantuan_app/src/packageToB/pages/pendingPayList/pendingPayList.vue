<template>
    <view>
        <r style="display: contents">
            <el usePlace title="待付款名单"></el>
            <v class="gur">
                <s @loadMore="loadUnpayList" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200" v-if="userList.length + hasNoticeList.length">
                    <u6
                        @onselect="handleSelect"
                        @onsendNotice="sendSingleNotice"
                        :noticeInfo="item"
                        :select="selectMap[item.userNo]"
                        v-for="(item, index) in userList"
                        :key="index"
                    ></u6>
                    <u6 disabled :noticeInfo="item" :select="selectMap[item.userNo]" v-for="(item, index) in hasNoticeList" :key="index"></u6>
                </s>
            </v>
            <t deltaHeight="164"></t>
            <v class="tl">
                <v class="ckr">
                    <v @tap.native="handleSelectAll" class="b-c">
                        <m :disabled="!userList.length" :select="selectAll"></m>
                        <text class="fc5">全选</text>
                    </v>
                    <v @tap.native="handleSubmit" class="lf">催付款（已选{{ selectCnt }}人）</v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../$/a5');
require('../../../n/bh/a');
var s = require('../../c');
(0, e.p)({
    pageProperties: s.dy,
    data: {
        collectionActivityNo: '',
        userList: [],
        hasNoticeList: [],
        hasMore: true,
        selectMap: {},
        selectAll: false,
        isLoading: false,
        selectCnt: 0
    },
    pageNumber: 1,
    pageSize: 20,
    loading: false,
    onLoad() {
        var { collection_activity_no: t } = this.$query;
        this.setData({
            collectionActivityNo: t
        });
        this.loadUnpayList({
            isInit: true
        });
    },
    loadUnpayList(e) {
        var { isInit: s = false } = e;
        var { collectionActivityNo: i, hasMore: a, isLoading: c } = this;
        if (a && i && !c) {
            this.setData({
                isLoading: true
            });
            if (s) {
                (0, t.i)({
                    title: '加载中',
                    mask: true
                });
            }
            var n = 1 === this.pageNumber;
            this.$baseRequest({
                url: '/api/ktt_group/draw/query_unpurchase_user_list',
                $c: true,
                $s: true,
                data: {
                    activity_no: i,
                    page_number: this.pageNumber,
                    page_size: this.pageSize
                }
            })
                .then((e) => {
                    if (s) {
                        (0, t.j)();
                    }
                    var { unPurchasedDrawWinnerList: i = [], hasMore: a } = (0, t.k)(e || {}, 'result') || {};
                    var { userList: c, hasNoticeList: l } = (i || []).reduce(
                        (t, e) => {
                            var { userList: s, hasNoticeList: i } = t;
                            var { canSendMsg: a } = e;
                            if (a) {
                                s.push(e);
                            } else {
                                i.push(e);
                            }
                            return {
                                userList: s,
                                hasNoticeList: i
                            };
                        },
                        {
                            userList: n ? [] : this.userList,
                            hasNoticeList: n ? [] : this.hasNoticeList
                        }
                    );
                    if (a) {
                        this.pageNumber++;
                    }
                    this.setData({
                        userList: c,
                        hasNoticeList: l,
                        hasMore: a,
                        isLoading: false
                    });
                })
                .catch((e) => {
                    if (s) {
                        (0, t.j)();
                    }
                    this.setData({
                        isLoading: false
                    });
                });
        }
    },
    handleSelect(e) {
        var { userNo: s } = (0, t.g)(e);
        var { selectMap: i, userList: a, selectCnt: c } = this;
        if (!i[s] && c >= 20) {
            this.$showToast({
                title: '最多只能选择20',
                icon: 'none'
            });
        } else {
            i[s] = !i[s];
            var n = Object.values(i || {}).filter((t) => t).length;
            this.setData({
                selectMap: i,
                selectCnt: n,
                selectAll: n === a.length
            });
        }
    },
    sendSingleNotice(e) {
        var { userNo: s } = (0, t.g)(e);
        var i = [s];
        this.$click({
            page_el_sn: 5705997
        });
        this.sendRemindMsg(i)
            .then((t) => {
                this.$showToast({
                    title: '已发送站内信给该团员',
                    icon: 'none'
                });
                this.initSelectData(i);
            })
            .catch((t) => {
                this.$showToast({
                    title: t.errMsg || '发送站内信失败',
                    icon: 'none'
                });
            });
    },
    initSelectData(t) {
        var {
            userList: e,
            hasNoticeList: s,
            selectMap: i
        } = t.reduce(
            (t, e) => {
                var s = t.userList.findIndex((t) => t.userNo === e);
                if (s > -1) {
                    var i = t.userList.splice(s, 1) || [];
                    t.hasNoticeList.push(...i);
                    t.selectMap[e] = false;
                }
                return t;
            },
            {
                userList: this.userList,
                hasNoticeList: this.hasNoticeList,
                selectMap: this.selectMap
            }
        );
        this.setData({
            selectCnt: Object.values(i || {}).filter((t) => t).length,
            selectMap: i,
            userList: e,
            hasNoticeList: s,
            selectAll: false
        });
    },
    sendRemindMsg(t) {
        var { collectionActivityNo: e } = this;
        return this.$baseRequest({
            url: '/api/ktt_group/draw/send_remind_msg',
            $c: true,
            $s: true,
            data: {
                activity_no: e,
                user_no_list: t
            }
        });
    },
    handleSubmit() {
        var { selectMap: t, selectCnt: e } = this;
        var s = Object.keys(t || {}).filter((e) => t[e]);
        e
            ? (this.$click({
                  page_el_sn: 5705998,
                  extParams: {
                      batch_notify_count: e
                  }
              }),
              this.sendRemindMsg(s)
                  .then((t) => {
                      this.$showToast({
                          title: '已发送站内信给' + e + '位团员',
                          icon: 'none'
                      });
                      this.initSelectData(s);
                  })
                  .catch((t) => {
                      this.$showToast({
                          title: t.errMsg || '发送站内信失败',
                          icon: 'none'
                      });
                  }))
            : this.$showToast({
                  title: '请选择发送团员',
                  icon: 'none'
              });
    },
    handleSelectAll() {
        var { userList: t, selectAll: e } = this;
        if (t.length) {
            var s = !e;
            var i = {
                selectAll: s,
                selectCnt: 0,
                selectMap: {}
            };
            if (s) {
                var { selectMap: a, selectCnt: c } = t.reduce(
                    (t, e) => {
                        if (t.selectCnt < 20) {
                            var { userNo: s } = e;
                            t.selectMap[s] = true;
                            t.selectCnt += 1;
                        }
                        return t;
                    },
                    {
                        selectMap: {},
                        selectCnt: 0
                    }
                );
                if (c >= 20 && t.length > 20) {
                    this.$showToast({
                        title: '最多只能选择20名团员',
                        icon: 'none'
                    });
                }
                i.selectMap = a;
                i.selectCnt = c;
            }
            this.setData(i);
        }
    }
});
</script>
<style>
.gur,
.tl {
    background-color: #fff;
}
.tl {
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.tl .ckr {
    justify-content: space-between;
}
.tl .b-c,
.tl .ckr {
    align-items: center;
    display: flex;
}
.tl .b-c {
    color: #58595b;
    font-size: 28rpx;
}
.tl .b-c .fc5 {
    margin-left: 16rpx;
}
.tl .lf {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 456rpx;
}
</style>
