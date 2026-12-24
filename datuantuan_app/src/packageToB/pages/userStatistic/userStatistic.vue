<template>
    <view>
        <r style="display: contents">
            <el usePlace title="用户分析"></el>
            <v class="bj-">
                <bv :avatarUrl="avatar" externalClass="a48" :userNo="''"></bv>
                <v class="gxt">
                    <v class="dy">
                        <v class="gxu">
                            <v class="j">{{ nickname }}</v>
                            <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(vipTagImg) + ');'" v-if="vipTagImg"></v>
                        </v>
                        <v class="dl">
                            <text v-if="visitCount">
                                <text>{{ activityText }}</text>
                                <text class="cld">{{ visitCount }}</text>
                                <text>次</text>
                            </text>
                            <v class="fl" v-if="visitCount && attractCount"></v>
                            <text>分享带来</text>
                            <text class="cld">{{ attractCount }}</text>
                            <text>人</text>
                        </v>
                    </v>
                    <g @tap.native.stop.prevent="goToChat($event, { userNo })" :data-user-no="userNo" externalClass="adp" :src="imgUtil.getCDNImgURL('wx/a8c9')"></g>
                </v>
            </v>
            <v class="tab-wrap">
                <v @tap.native="switchTab($event, { type: item.type })" class="tab-item" :data-type="item.type" v-for="(item, index) in TAB" :key="index">
                    <v :class="'e_0 ' + (item.active ? 'lz' : '')">{{ item.value }}</v>
                </v>
            </v>
            <v class="gxv" v-if="tabVisibleMap[TAB_TYPE.PARTICIPATE] && behaviorList.length">
                <s
                    @loadMore="getUserBehaviorLog"
                    :hasMore="behaviorListHasMore"
                    :loading="behaviorListPending"
                    noMoreText=""
                    observerBgColor="transparent"
                    v-if="behaviorList.length"
                >
                    <v class="gxw" v-for="(item, index) in behaviorList" :key="index">
                        <v class="left">
                            <v class="ly"></v>
                        </v>

                        <v class="right">
                            <v class="gxx">{{ item.log }}</v>
                            <v class="d1">{{ item.time }}</v>
                        </v>
                    </v>
                </s>
            </v>
            <v class="d0i" v-if="tabVisibleMap[TAB_TYPE.SHARE]">
                <s
                    @loadMore="getUsers"
                    :hasMore="hasMore"
                    :loading="pending"
                    noMoreBgColor="#fff"
                    noMoreText=""
                    observerBgColor="transparent"
                    :rootMargin="200"
                    v-if="userList.length"
                >
                    <v class="gxy" v-for="(item, index) in userList" :key="index">
                        <v class="gxz">
                            <v class="gx0">
                                <v class="gl9">
                                    <g :src="item.avatar"></g>
                                </v>
                                <v @tap.native.stop.prevent="goToChat($event, { userNo: item.userNo })" class="fgx" :data-user-no="item.userNo">
                                    <v class="j2">
                                        <v class="b__">{{ ownSellRecord.nickname }}</v>
                                        <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                                        <g externalClass="adp" :src="imgUtil.getCDNImgURL('wx/f1ac')"></g>
                                    </v>
                                    <v class="dl">
                                        <text v-if="item.visitCount">
                                            <text>{{ item.activityText }}</text>
                                            <text class="cld">{{ item.visitCount }}</text>
                                            <text>次</text>
                                        </text>
                                        <v class="fl" v-if="item.visitCount"></v>
                                        <text>{{ item.formattedTime }}{{ item.activityText }}</text>
                                    </v>
                                </v>
                            </v>
                            <v class="gx1">
                                <text class="gqw lz" v-if="item.hasOrder">已跟团</text>
                                <text class="gqw" v-else>未跟团</text>
                            </v>
                        </v>
                    </v>
                </s>
            </v>
            <v class="tt" v-if="((tabVisibleMap[TAB_TYPE.PARTICIPATE] && !behaviorList.length) || (tabVisibleMap[TAB_TYPE.SHARE] && !userList.length)) && firstLoaded">
                <bw hintText="暂无数据" type="default"></bw>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var e = require('../../../c');
var i = require('../../$/a5');
var s = require('../../c');
var r = {
    PARTICIPATE: 1,
    SHARE: 2
};
(0, i.p)({
    pageProperties: s.el,
    page: 1,
    pageNum: 1,
    data: {
        TAB: [
            {
                type: r.PARTICIPATE,
                value: '本人跟团记录',
                active: true
            },
            {
                type: r.SHARE,
                value: '分享带来团员',
                active: false
            }
        ],
        TAB_TYPE: r,
        tabVisibleMap: a(a({}, r.PARTICIPATE, true), r.SHARE, false),
        collectionActivityNo: '',
        userNo: '',
        pending: false,
        hasMore: true,
        behaviorList: [],
        behaviorListPending: false,
        behaviorListHasMore: true,
        nickname: '',
        avatar: '',
        userList: [],
        vipTagImg: '',
        attractCount: 0,
        visitCount: 0,
        activityText: '查看',
        firstLoaded: false
    },
    onLoad() {
        this.initQuery();
        this.initTabVisibleMap();
        this.initData();
        this.getUserBehaviorLog();
        this.getUsers();
    },
    initQuery() {
        var { collection_activity_no: t, user_no: a, nick_name: e, attract_count: i, avatar: s, vip_tag_img: r, visit_count: o, activity_text: n } = this.$query;
        this.setData({
            collectionActivityNo: t,
            userNo: a,
            attractCount: i,
            nickname: e,
            avatar: s,
            vipTagImg: r,
            visitCount: o,
            activityText: n
        });
    },
    initTabVisibleMap() {
        var { TAB: t } = this;
        var a = {};
        t.forEach((t) => {
            a[t.type] = !!t.active;
        });
        this.setData({
            tabVisibleMap: a
        });
    },
    initData: (0, e._)(function () {
        var that = this;
        return (0, e.f)(Promise.all([that.getUserBehaviorLog(), that.getUsers()]), function () {
            that.setData({
                firstLoaded: true
            });
        });
    }),
    getUserBehaviorLog: (0, e._)(function () {
        var that = this;
        var { behaviorListPending: a, behaviorListHasMore: i, userNo: r, collectionActivityNo: o, behaviorList: n } = that;
        if (!a && i) {
            that.setData({
                behaviorListPending: true
            });
            return (0, e.f)(
                (0, s.em)({
                    convertRequestToSnake: true,
                    data: {
                        activityNo: o,
                        userNo: r,
                        page: that.pageNum,
                        size: 10
                    }
                }).catch(e.e),
                function (a) {
                    if (a) {
                        var { list: i = [] } = a;
                        var s = 1 === that.pageNum;
                        that.pageNum++;
                        var r = i.map((t) => ((t.time = e.N.formatTime(t.time / 1000, 'MM-dd hh:mm')), t));
                        that.setData({
                            behaviorList: (s ? [] : n).concat(r),
                            behaviorListHasMore: i.length > 0,
                            behaviorListPending: false
                        });
                    } else {
                        that.setData({
                            behaviorListPending: false
                        });
                    }
                }
            );
        }
    }),
    getUsers: (0, e._)(function () {
        var that = this;
        var { collectionActivityNo: i, userNo: r, pending: o, hasMore: n, attractCount: c } = that;
        if (!o && n && i && r) {
            that.setData({
                pending: true
            });
            return (0, e.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.en),
                            {},
                            {
                                data: {
                                    user_no: r,
                                    activity_no: i,
                                    page: that.page,
                                    size: 10
                                }
                            }
                        )
                    )
                    .catch(e.e),
                function (e) {
                    if (e) {
                        var { list: i, total: r } = e;
                        var o = 1 === that.page;
                        that.page++;
                        var n = i.map(s.aQ);
                        var v = {};
                        if (r && r > parseInt(c, 10)) {
                            Object.assign(v, {
                                attractCount: r
                            });
                        }
                        that.setData(
                            t(
                                t({}, v),
                                {},
                                {
                                    hasMore: i.length > 0,
                                    userList: (o ? [] : that.userList).concat(n),
                                    pending: false
                                }
                            )
                        );
                    } else {
                        that.setData({
                            pending: false
                        });
                    }
                }
            );
        }
    }),
    goToChat(t) {
        var { userNo: a } = (0, e.g)(t);
        (0, e.Y)({
            toUserNo: a
        });
    },
    switchTab(t) {
        var { type: a } = (0, e.g)(t);
        var { TAB: i } = this;
        this.setData({
            TAB: i.map((t) => ((t.active = a === t.type), t))
        });
        this.initTabVisibleMap();
    }
});
</script>
<style>
page {
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
page {
    flex-direction: column;
    min-height: 100vh;
}
.bj-,
page {
    display: flex;
}
.bj- {
    align-items: center;
    background-color: #fff;
    padding: 32rpx;
}
.bj- .a48 {
    border-radius: 8rpx;
    height: 80rpx;
    overflow: hidden;
    width: 80rpx;
}
.bj- .gxt {
    align-items: center;
    display: flex;
    flex: auto;
    padding-left: 16rpx;
}
.bj- .dy {
    flex: auto;
}
.bj- .dy .gxu {
    align-items: center;
    display: flex;
    height: 30rpx;
}
.bj- .dy .j {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
}
.bj- .dy .ado {
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-left: 8rpx;
    width: 56rpx;
}
.bj- .dy .dl {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    line-height: 28rpx;
    padding-top: 14rpx;
}
.bj- .dy .dl .fl {
    background: rgba(0, 0, 0, 0.06);
    height: 24rpx;
    margin: 0 8rpx;
    width: 2rpx;
}
.bj- .dy .dl .cld {
    color: #58595b;
}
.bj- .adp {
    display: block;
    flex: none;
    height: 56rpx;
    margin-left: 12rpx;
    width: 56rpx;
}
.tab-wrap {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 24rpx;
}
.tab-wrap,
.tab-wrap .tab-item {
    align-items: center;
    display: flex;
}
.tab-wrap .tab-item {
    flex: 1;
    height: 96rpx;
    justify-content: center;
}
.tab-wrap .tab-item .e_0 {
    color: #58595b;
    font-size: 32rpx;
    height: 100%;
    line-height: 96rpx;
    position: relative;
}
.tab-wrap .tab-item .e_0.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.tab-wrap .tab-item .e_0.lz::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    display: block;
    height: 4rpx;
    position: absolute;
    width: 100%;
}
.gxv {
    background-color: #fff;
    padding: 32rpx;
}
.gxv .gxw {
    align-items: center;
    display: flex;
}
.gxv .gxw:not(:first-child) {
    padding-top: 32rpx;
}
.gxv .gxw .left {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.gxv .gxw .left .ly {
    background-color: #9c9c9c;
    border-radius: 50%;
    height: 6rpx;
    width: 6rpx;
}
.gxv .gxw .right {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-left: 12rpx;
}
.gxv .gxw .right .gxx {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gxv .gxw .right .d1 {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-left: 12rpx;
}
.d0i {
    background-color: #fff;
}
.gxy {
    height: 128rpx;
    position: relative;
}
.gxy:last-child .gxz {
    border-bottom: none;
}
.gxy .gxz {
    border-bottom: 2rpx solid #f4f4f4;
    height: 100%;
    margin-left: 32rpx;
    position: relative;
}
.gxy .gxz .gx0 {
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
}
.gxy .gxz .gx0 .gl9 {
    height: 64rpx;
    left: 0;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 64rpx;
}
.gxy .gxz .gx0 .gl9 image {
    border-radius: 8rpx;
    height: 64rpx;
    width: 64rpx;
}
.gxy .gxz .gx0 .fgx {
    left: 80rpx;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
}
.gxy .gxz .gx0 .fgx .j2 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 40rpx;
    white-space: nowrap;
}
.gxy .gxz .gx0 .fgx .j2 .ado {
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 6rpx;
    width: 48rpx;
}
.gxy .gxz .gx0 .fgx .j2 .adp {
    height: 36rpx;
    margin-left: 16rpx;
    width: 36rpx;
}
.gxy .gxz .gx0 .fgx .j2 .b__ {
    max-width: 364rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.gxy .gxz .gx0 .fgx .dl {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 24rpx;
    padding-top: 14rpx;
}
.gxy .gxz .gx0 .fgx .dl .fl {
    background: rgba(0, 0, 0, 0.06);
    height: 20rpx;
    margin: 0 8rpx;
    width: 2rpx;
}
.gxy .gxz .gx0 .fgx .dl .cld {
    color: #58595b;
}
.gxy .gxz .gx1 {
    position: absolute;
    right: 32rpx;
    top: 50%;
    transform: translateY(-50%);
}
.gxy .gxz .gx1 .gqw {
    color: #151516;
    display: block;
    font-size: 26rpx;
    text-align: right;
}
.gxy .gxz .gx1 .gqw.lz {
    color: var(--theme-color-green, #07c160);
}
</style>
