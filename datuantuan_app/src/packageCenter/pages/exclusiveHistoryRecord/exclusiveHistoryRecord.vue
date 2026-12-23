<template>
    <view>
        <r style="display: contents">
            <el title="专属红包历史记录" :usePlace="packetList.length || hasMore"></el>
            <v class="c28" v-if="hasMore || packetList.length">
                <s @loadMore="queryExclusiveList" exClsNoMoreClass="b52" :hasMore="hasMore" :loading="loading" noMoreText="没有更多了">
                    <v :class="'kv ' + (item.status === EXCLUSIVE_STATUS.end ? 'b37' : '')" v-for="(item, index) in packetList" :key="index">
                        <v class="b8c">
                            <v class="agn">
                                <v class="c29">
                                    <text v-if="item.eventType === EXCLUSIVE_COUPON_TYPE.reduce">满{{ item.couponThresholdYuan }}减{{ item.couponAmountYuan }}</text>
                                    <text v-else>{{ item.couponAmountYuan }}元无门槛券</text>
                                    <v class="h9"></v>
                                    <text>{{ item.totalRedNum }}张</text>
                                    <v class="h9"></v>
                                    <text>共计：¥{{ item.totalAmountYuan }}</text>
                                </v>
                            </v>
                            <v @tap.native="handleViewActivity($event, { activityNo: item.activityNo })" class="akj c2_" :data-activity-no="item.activityNo" v-if="item.activityNo">
                                指定团购可用
                            </v>
                            <v class="akj" v-else>全部团购可用</v>
                            <v class="aya">
                                <v class="d1">{{ item.createdTime }}</v>
                                <v @tap.native.stop.prevent="addMembers($event, { index })" class="btn a1a" :data-index="index">添加成员</v>
                                <v @tap.native.stop.prevent="handleDetail($event, { index })" class="btn c2-" :data-index="index">查看详情</v>
                            </v>
                        </v>
                    </v>
                </s>
                <t></t>
            </v>
            <v class="tt" v-else>
                <bw hintText="暂无数据"></bw>
            </v>
            <p slow @close="cancelModal" :show="showRecordDetail" title="红包详情" titleClass="bk_">
                <v class="clp" slot="sup-title" v-if="selectedItem.totalNum">
                    共
                    <text>{{ selectedItem.totalNum }}</text>
                    人，每人
                    <text>{{ selectedItem.userLimit || 1 }}</text>
                    张
                </v>
                <v class="c3a" slot="body">
                    <scroll-view scrollY style="height: 626rpx; padding-bottom: 40rpx; padding-left: 32rpx">
                        <s @loadMore="queryDetailRecord" :hasMore="hasMoreDetail" :loading="detailLoading" noMoreText="">
                            <v class="l7" v-for="(item, index) in recordList" :key="index">
                                <v class="c3b">
                                    <j externalClass="h" :src="item.avatar"></j>
                                    <v class="j2">{{ item.userName }}</v>
                                </v>

                                <v class="c3c" v-if="item.expireTime">{{ item.expireTimeDesc }}到期</v>

                                <v class="c3c" v-else>
                                    <v class="c3d" v-if="item.status === RECORD_STATUS.received">已领取</v>
                                    <v class="c3d" v-else-if="item.status === RECORD_STATUS.expired">已过期</v>
                                    <v class="c3d" v-else-if="item.status === RECORD_STATUS.wait">未领取</v>
                                </v>
                            </v>
                        </s>
                    </scroll-view>
                    <v class="c3e">
                        <button @tap.stop.prevent="clickShare" class="b-" openType="share">提醒团员使用</button>
                        <t></t>
                    </v>
                </v>
            </p>
            <c @close="cancelModal" :showClose="false" v-if="showShareModal">
                <v class="ci5 c3g">
                    <v class="t">发送成功</v>
                    <v class="dd">红包接收团员将收到消息提醒，你可以分享给团员提醒他们使用</v>
                    <button class="b- c3h" openType="share">去分享</button>
                </v>
            </c>
            <j6 :activityInfo="activityInfo" @close="setDataBooleanChange($event, { path: 'showActivityDetail' })" data-path="showActivityDetail" :show="showActivityDetail"></j6>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var r = require('../../c');
var o = require('../../$/gb');
var { navBarHeight: s } = (0, a.H)();
(0, i.p)({
    mixins: [r.at],
    pageProperties: r.au,
    pageNumber: 1,
    detialPage: 1,
    data: {
        packetList: [],
        hasMore: true,
        EXCLUSIVE_STATUS: r.av,
        EXCLUSIVE_COUPON_TYPE: o.E,
        RECORD_STATUS: r.aw,
        exRedEventNo: '',
        showShareModal: false,
        showRecordDetail: false,
        recordList: [],
        hasMoreDetail: false,
        navBarHeight: s,
        selectedItem: {}
    },
    onLoad() {
        var { red_event_no: e, collection_activity_no: t } = this.$query;
        this.setData({
            exRedEventNo: e
        });
        this.queryExclusiveList();
        this.handleShare({
            eventNo: e,
            collectionActivityNo: t
        })
            .then(() => {
                this.setData({
                    showShareModal: !!e
                });
            })
            .catch((e) => {
                this.$error({
                    e: e,
                    msg: 'exclusiveHistoryRecord handleShare fail'
                });
            });
        (0, a.g2)();
    },
    queryExclusiveList: (0, a._)(function () {
        var that = this;
        var i = that.pageNumber;
        that.setData({
            loading: true
        });
        return (0, a.f)(
            (0, a.b)(
                t(
                    t({}, r.ax),
                    {},
                    {
                        data: {
                            page_number: i,
                            page_size: 10
                        }
                    }
                )
            ).catch(a.e),
            function (t) {
                that.setData({
                    loading: false
                });
                if (t && t.result) {
                    that.pageNumber++;
                    var { redPacketInfoList: r } = t.result || {};
                    var s = (r || []).map((e) => {
                        var { totalNum: t, userLimit: i } = e;
                        e.couponAmountYuan = e.couponAmount;
                        e.createdTime = a.N.formatTime(e.createdTime / 1000, 'YYYY/MM/dd hh:mm');
                        if (e.eventType === o.E.reduce) {
                            e.couponThresholdYuan = e.couponThreshold;
                        }
                        e.totalRedNum = t;
                        e.totalNum = t / i;
                        e.totalAmountYuan = Math.round(e.couponAmount * e.totalRedNum * 100) / 100;
                        return e;
                    });
                    that.setData({
                        packetList: 1 === i ? s : that.packetList.concat(s),
                        hasMore: s.length > 0
                    });
                }
            }
        );
    }),
    cancelModal() {
        this.setData({
            showShareModal: false,
            showRecordDetail: false
        });
    },
    handleShare(e) {
        var { eventNo: t = '', collectionActivityNo: i } = e;
        return (0, a.h0)(this, t, i);
    },
    onShareAppMessage() {
        return this.$share({
            type: a.gn.exclusiveShare
        });
    },
    queryDetailRecord: (0, a._)(function () {
        var that = this;
        var i = that.detialPage;
        that.setData({
            detailLoading: true
        });
        return (0, a.f)(
            (0, a.b)(
                t(
                    t({}, r.ay),
                    {},
                    {
                        data: {
                            page_number: i,
                            page_size: 10,
                            event_no: that.curEventNo
                        }
                    }
                )
            ).catch(a.e),
            function (r) {
                that.setData({
                    detailLoading: false
                });
                if (r && r.result) {
                    that.detialPage++;
                    var { userInfoList: o } = r.result;
                    var s = (o || []).map((e) =>
                        t(
                            t({}, e),
                            {},
                            {
                                expireTimeDesc: a.N.formatTime(e.expireTime / 1000, 'YYYY/M/d')
                            }
                        )
                    );
                    that.setData({
                        recordList: 1 === i ? s : that.recordList.concat(s),
                        hasMoreDetail: o.length > 0
                    });
                }
            }
        );
    }),
    handleDetail(e) {
        this.$click({
            page_el_sn: r.az.receiveDetailBtnEle
        });
        var { index: t } = (0, a.g)(e);
        var i = this.packetList[t] || {};
        var { eventNo: o, activityNo: s } = i;
        this.curEventNo = o;
        this.detialPage = 1;
        this.handleShare({
            eventNo: o,
            collectionActivityNo: s
        });
        this.setData({
            recordList: [],
            hasMoreDetail: true,
            showRecordDetail: true,
            selectedItem: i
        });
        this.queryDetailRecord();
    },
    addMembers(t) {
        var { index: i } = (0, a.g)(t);
        var o = this.packetList[i] || {};
        var { eventNo: s } = o;
        o.status !== r.av.end
            ? (this.$click({
                  page_el_sn: r.az.addMemberBtnEle
              }),
              this.cancelAddExclusive && this.cancelAddExclusive(),
              (this.cancelAddExclusive = a.J.listenOnce(205, (t) => {
                  var { userList: a } = t;
                  var { totalNum: r } = o;
                  o.totalNum = r + a.length;
                  o.totalRedNum = o.totalNum * (o.userLimit || 1);
                  o.totalAmountYuan = Math.round(o.couponAmount * o.totalRedNum * 100) / 100;
                  this.setData(e({}, 'packetList[' + i + ']', o));
              })),
              (0, a.O)({
                  url: a.L.exclusiveSelectMember,
                  params: {
                      red_event_no: s
                  }
              }))
            : (0, a.h)({
                  title: '已结束红包不可添加团员'
              });
    },
    clickShare() {
        this.$click({
            page_el_sn: r.az.remindMemberBtnEle
        });
    }
});
</script>
<style>
.c28 .b52 {
    color: #9c9c9c !important;
    padding-top: 64rpx;
}
.c28 .kv {
    background: #fff;
}
.c28 .kv:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.c28 .kv.b37 .b8c {
    opacity: 0.3;
}
.c28 .kv .b8c {
    padding: 32rpx;
}
.c28 .kv .b8c .agn {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.c28 .kv .b8c .agn .c29 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    height: 30rpx;
    line-height: 30rpx;
}
.c28 .kv .b8c .agn .c29 .h9 {
    background: rgba(0, 0, 0, 0.1);
    height: 24rpx;
    margin: 0 16rpx;
    width: 2rpx;
}
.c28 .kv .b8c .akj {
    color: #58595b;
    font-size: 30rpx;
    margin: 24rpx 24rpx 24rpx 0;
}
.c28 .kv .b8c .c2_ {
    align-items: center;
    display: flex;
}
.c28 .kv .b8c .c2_::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6e46.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 20rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.c28 .kv .b8c .aya {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding-top: 24rpx;
}
.c28 .kv .b8c .aya .d1 {
    color: #58595b;
    flex-grow: 1;
    font-size: 26rpx;
    line-height: 26rpx;
}
.c28 .kv .b8c .aya .btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    padding: 0 16rpx;
}
.c28 .kv .b8c .aya .btn.a1a {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
.c28 .kv .b8c .aya .btn.c2- {
    background: var(--theme-color-green, #07c160);
    color: #fff;
    margin-left: 24rpx;
}
.bk_ {
    align-items: center;
    display: flex;
    padding-left: 32rpx !important;
}
.clp {
    color: #58595b;
    font-size: 28rpx;
    line-height: 32rpx;
    margin-left: 12rpx;
}
.clp text {
    color: #ff6722;
}
.c3a {
    background: #fff;
}
.c3a .l7 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx 0 0;
}
.c3a .l7,
.c3a .l7 .c3b {
    align-items: center;
    display: flex;
}
.c3a .l7 .c3b .h {
    border-radius: 4rpx;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.c3a .l7 .c3b .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 32rpx;
    margin-left: 16rpx;
    max-width: 380rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c3a .l7 .c3c {
    align-items: center;
    display: flex;
}
.c3a .l7 .c3c,
.c3a .l7 .c3c .c3d {
    color: #9c9c9c;
    font-size: 28rpx;
}
.c3a .c3e {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.c3a .c3e .b- {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border: none;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.c3a .c3e .b-::after {
    content: none;
}
.b- {
    align-items: center;
    background-color: initial;
    border: none;
    color: var(--theme-color-green, #07c160);
    display: flex;
    justify-content: center;
}
.b-::after {
    content: none;
}
.ci5 {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.ci5 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.ci5 .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 24rpx;
    text-align: center;
    width: 516rpx;
}
.ci5.c3g {
    background: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    padding-top: 32rpx;
    width: 580rpx;
}
.ci5.c3g .c3h {
    align-items: center;
    background-color: initial;
    border: none;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    height: 112rpx;
    justify-content: center;
    margin-top: 48rpx;
    width: 100%;
}
</style>
