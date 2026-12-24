<template>
    <view>
        <r style="display: contents">
            <el usePlace title="会员管理"></el>
            <v class="dg8">
                <v :class="'fo __' + ('vip-' + vipLevel)">
                    <v class="left">
                        <v class="c9n" v-if="vipLevel === 0">非会员</v>
                        <v class="c9n" v-else-if="vipLevel === -1">黑名单</v>
                        <v class="c9n" v-else>VIP{{ vipLevel }}</v>
                        <v class="an2">
                            <block v-if="vipLevel === 0 || vipLevel === -1">不享折扣</block>
                            <block v-else>享{{ discount }}折</block>
                        </v>
                    </v>
                    <v class="dg9">共{{ memberNum }}人</v>
                </v>
                <v class="t7" v-if="showSearch">
                    <eg @onSearch="handleSearch" exClsSearchClass="aea" placeholder="搜索微信昵称" placeholderStyle="color: #9C9C9C" :searchValue="searchValue"></eg>
                </v>
                <v class="b1l">
                    <v class="c24">
                        <v class="sort-item dg-">
                            <text>成员</text>
                        </v>
                        <v class="sort-item mp">
                            <text>成长值</text>
                        </v>
                        <v class="sort-item dha">
                            <text>累计消费金额</text>
                        </v>
                        <v class="sort-item mq">
                            <text>操作</text>
                        </v>
                    </v>
                    <v class="list-container" v-if="userList && userList.length">
                        <s @loadMore="getSpecialLevelInfo" :hasMore="hasMore">
                            <v class="ack" v-for="(item, index) in userList" :key="index">
                                <v class="dy dg-">
                                    <bv :avatarUrl="item.avatar" externalClass="h" :userNo="item.userNo"></bv>
                                    <v class="amt">{{ item.nickName }}</v>
                                    <v class="abm" v-if="item.isSubscribed">订</v>
                                </v>

                                <v class="mp">{{ item.fmtScore }}</v>

                                <v class="dha">￥{{ item.fmtCostAmount }}</v>

                                <v @tap.native="handleModifyScore($event, { index, item })" class="mq" :data-index="index" :data-item="item">
                                    <text class="cxn">修改</text>
                                </v>
                            </v>
                        </s>
                    </v>
                    <v class="tt" v-else>
                        <bw hintText="暂无搜索结果" type="search"></bw>
                    </v>
                </v>
            </v>
            <i
                customWXContentSlot
                highlightBtn
                overHeader
                showClose
                wxModal
                @close="handleModifyScoreClose"
                @confirm="handleModifyScoreConfirm"
                confirmText="确认"
                :contentClass="'dhc ' + (scoreErrorText ? 'dhd' : '')"
                highLightClass="dhe"
                :show="showModifyScoreModal"
                title="修改成长值"
                wrapClass="dhb"
            >
                <v class="dhf">
                    <v class="dhg">
                        <v class="dhh">成员昵称</v>
                        <v class="dhi">{{ selectedUser.nickName }}</v>
                    </v>
                    <v class="dhg">
                        <v class="dhh">当前成长值</v>
                        <v class="dhi">{{ selectedUser.fmtScore }}</v>
                    </v>
                    <v :class="'dhg dhk ' + (scoreErrorText ? 'dhm' : '')">
                        <v class="dhh">新成长值</v>
                        <v class="dhl">
                            <input @input="handleScoreInput" class="dhj" :placeholder="scoreRangeText" placeholderStyle="color: #DADADA" type="number" :value="newScore" />
                            <v class="dhn" v-if="scoreErrorText">{{ scoreErrorText }}</v>
                        </v>
                    </v>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var r = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/m1');
var o = require('../../$/m2');
var i = require('../../$/a5');
var l = require('../../c');
var n = require('../../$/ih');
(0, i.p)({
    pageProperties: l.de,
    data: {
        userList: [],
        hasMore: true,
        memberNum: 0,
        vipLevel: '',
        discount: '',
        scoreGenerateRule: null,
        vipLevelRule: null,
        searchValue: '',
        showSearch: false,
        canModifyScore: false,
        selectedUser: {},
        scoreRangeText: '',
        newScore: '',
        showModifyScoreModal: false,
        scoreErrorText: ''
    },
    pageNum: 1,
    pageSize: 20,
    fetching: false,
    onLoad() {
        t.J.listen(176, (e) => {
            var { vipLevel: r, discount: t, vipStatus: a, score_generate_rule: o, vip_level_rule: i, canModifyScore: l } = e;
            this.vipLevel = r;
            this.setData(
                {
                    vipLevel: r,
                    discount: t,
                    scoreGenerateRule: o,
                    vipLevelRule: i,
                    showSearch: a === n.V.OPEN || a === n.V.CLOSED,
                    canModifyScore: l
                },
                () => {
                    this.getSpecialLevelInfo();
                }
            );
        });
    },
    onUnload() {
        t.J.cancel(176);
    },
    getSpecialLevelInfo: (0, t._)(function () {
        var that = this;
        var { scoreGenerateRule: a, vipLevelRule: o, searchValue: i } = that;
        if (!that.fetching) {
            that.fetching = true;
            var n = 1 === that.pageNum;
            var s = {
                page_num: that.pageNum++,
                page_size: that.pageSize,
                vip_level: that.vipLevel,
                keyword: i || null
            };
            if (a && o) {
                s.score_generate_rule = a;
                s.vip_level_rule = o;
            }
            return (0, t.f)(
                (0, l.df)({
                    data: r({}, s)
                }).catch(t.h5),
                function (r) {
                    var { memberNum: a, memberInfoList: o = [] } = r || {};
                    (o || []).forEach((e) => {
                        var { costAmount: r, score: a } = e;
                        e.fmtCostAmount = t.N.price(r || 0, 100);
                        e.fmtScore = Math.floor(a || 0);
                    });
                    that.setData({
                        userList: n ? o : that.userList.concat(o),
                        hasMore: o.length > 0,
                        memberNum: a || that.memberNum
                    });
                    that.fetching = false;
                }
            );
        }
    }),
    handleSearch(e) {
        var { value: r } = (0, t.g)(e);
        this.setData({
            searchValue: r,
            hasMore: true
        });
        this.pageNum = 1;
        this.getSpecialLevelInfo();
    },
    getScoreRange(e, r) {
        var t = (r && r.vip_level_info_list) || [];
        var a = t.findIndex((r) => r.vip_level === e);
        if (-1 === a && 0 !== e) {
            return null;
        }
        var o = -1 === a ? 0 : t[a].score_threshold;
        var i = -1 === a ? t[0] : t[a + 1];
        return {
            lower: o,
            upper: i ? i.score_threshold : null
        };
    },
    handleScoreInput(e) {
        this.setData({
            newScore: e.detail.value.replace(/\D/g, ''),
            scoreErrorText: ''
        });
    },
    handleModifyScore(e) {
        var { canModifyScore: r, vipLevel: a, vipLevelRule: o } = this;
        if (r) {
            var { item: i, index: l } = (0, t.g)(e);
            var { userNo: n, nickName: s, fmtScore: c } = i;
            var u = this.getScoreRange(a, o);
            var v = '';
            if (u) {
                v = null !== u.upper ? u.lower + '-' + (u.upper - 1) : u.lower + '以上';
            }
            this.setData({
                selectedUser: {
                    userNo: n,
                    nickName: s,
                    fmtScore: c,
                    index: l
                },
                scoreRangeText: v,
                showModifyScoreModal: true
            });
        } else {
            this.$showToast({
                title: '预览状态下不允许修改成长值'
            });
        }
    },
    handleModifyScoreClose() {
        this.setData({
            showModifyScoreModal: false,
            newScore: '',
            scoreErrorText: ''
        });
    },
    handleModifyScoreConfirm: (0, t._)(function () {
        var r = false;
        var that = this;
        var { newScore: n, vipLevel: s, vipLevelRule: c, selectedUser: u } = that;
        var { userNo: v, index: h } = u;
        if (n) {
            var d = Number(n);
            var f = that.getScoreRange(s, c);
            if (!f || !(d < f.lower || (null !== f.upper && d >= f.upper))) {
                that.$showLoading({
                    title: '修改中'
                });
                return (0, t.n)(
                    (0, a._)(
                        function () {
                            return (0, t.o)(
                                function () {
                                    return (0, t.a8)(
                                        (0, l.dg)({
                                            data: {
                                                user_no: v,
                                                target_score: d
                                            }
                                        })
                                    );
                                },
                                function () {
                                    r = true;
                                }
                            );
                        },
                        function (e, r) {
                            that.$hideLoading();
                            return (0, o._)(e, r);
                        }
                    ),
                    function (t) {
                        if (r) {
                            return t;
                        }
                        that.handleModifyScoreClose();
                        that.$showToast({
                            title: '修改成功'
                        });
                        that.setData(e({}, 'userList[' + h + '].fmtScore', d));
                    }
                );
            }
            that.setData({
                scoreErrorText: '超出当前等级范围'
            });
        } else {
            that.setData({
                scoreErrorText: '请输入新成长值'
            });
        }
    })
});
</script>
<style>
.dg8 .fo {
    align-items: center;
    background: linear-gradient(135deg, #9cb1ba, #8b9da6);
    display: flex;
    justify-content: space-between;
    padding: 26rpx 32rpx;
}
.dg8 .fo.__vip--1 {
    background: linear-gradient(135deg, #cacaca, #b4b4b4);
}
.dg8 .fo.__vip-0 {
    background: linear-gradient(135deg, #9cb1ba, #8b9da6);
}
.dg8 .fo.__vip-1 {
    background: linear-gradient(135deg, #7accaa, #4dbf8f);
}
.dg8 .fo.__vip-2 {
    background: linear-gradient(135deg, #7ac5cc, #49aeb8);
}
.dg8 .fo.__vip-3 {
    background: linear-gradient(135deg, #8fa8cc, #698dbf);
}
.dg8 .fo.__vip-4 {
    background: linear-gradient(135deg, #9a95cc, #7973bf);
}
.dg8 .fo.__vip-5 {
    background: linear-gradient(135deg, #b095cc, #9973bf);
}
.dg8 .fo.__vip-6 {
    background: linear-gradient(135deg, #d49bcf, #c777c0);
}
.dg8 .fo.__vip-7 {
    background: linear-gradient(135deg, #d998ad, #cc708f);
}
.dg8 .fo.__vip-8 {
    background: linear-gradient(135deg, #db9f9a, #cf7972);
}
.dg8 .fo.__vip-9 {
    background: linear-gradient(135deg, #e6b08a, #d99362);
}
.dg8 .fo.__vip-10 {
    background: linear-gradient(135deg, #f2ca79, #e6ab45);
}
.dg8 .fo .left {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.dg8 .fo .c9n {
    color: #fff;
    font-size: 36rpx;
    line-height: 36rpx;
}
.dg8 .fo .an2 {
    color: #fff;
    font-size: 24rpx;
    line-height: 26rpx;
    padding-left: 4rpx;
}
.dg8 .fo .dg9 {
    color: #fff;
    font-size: 26rpx;
}
.dg8 .t7 .aea {
    padding: 16rpx 32rpx;
}
.dg8 .dg- {
    width: 240rpx;
}
.dg8 .mp {
    width: 100rpx;
}
.dg8 .dha,
.dg8 .mp {
    justify-content: center;
    text-align: center;
}
.dg8 .dha {
    width: 170rpx;
}
.dg8 .mq {
    justify-content: center;
    text-align: center;
    width: 60rpx;
}
.dg8 .c24 {
    background-color: #fff;
    border-bottom: 1px solid #f4f4f4;
    justify-content: space-between;
    padding: 26rpx 32rpx;
}
.dg8 .c24,
.dg8 .sort-item {
    align-items: center;
    display: flex;
}
.dg8 .sort-item text {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
}
.dg8 .ack {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    justify-content: space-between;
    padding: 26rpx 32rpx;
}
.dg8 .ack:last-of-type {
    border-bottom: none;
}
.dg8 .ack .dg- {
    width: 240rpx;
}
.dg8 .ack .mp {
    text-align: center;
    width: 100rpx;
}
.dg8 .ack .dha {
    text-align: center;
    width: 170rpx;
}
.dg8 .ack .mq {
    text-align: center;
    width: 60rpx;
}
.dg8 .ack .dy {
    align-items: center;
    display: flex;
}
.dg8 .ack .dy .h {
    border-radius: 8rpx;
    height: 60rpx;
    overflow: hidden;
    width: 60rpx;
}
.dg8 .ack .dy .amt {
    margin-left: 20rpx;
    max-width: 116rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.dg8 .ack .dy .abm {
    align-items: center;
    background-color: rgba(7, 193, 96, 0.14);
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    margin-left: 8rpx;
    width: 36rpx;
}
.dg8 .ack .cxn,
.dg8 .ack .dy .abm {
    color: var(--theme-color-green, #07c160);
}
.dg8 .ack .cxn {
    font-size: 30rpx;
    line-height: 30rpx;
}
.tt {
    background-color: #fff;
    min-height: 826rpx;
    position: relative;
}
.dhb .dhc {
    padding-bottom: 72rpx !important;
    padding-left: 40rpx !important;
    padding-right: 40rpx !important;
}
.dhb .dhd {
    padding-bottom: 30rpx !important;
}
.dhb .dhe {
    margin: 0 40rpx 46rpx;
}
.dhb .dhf .dhg {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    box-sizing: border-box;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    text-align: left;
}
.dhb .dhf .dhg .dhh {
    flex-shrink: 0;
    line-height: 30rpx;
    width: 192rpx;
}
.dhb .dhf .dhg .dhi {
    flex: 1;
    line-height: 42rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.dhb .dhf .dhg .dhj {
    caret-color: var(--theme-color-green, #07c160);
    color: #151516;
    width: 100%;
}
.dhb .dhf .dhk .dhh {
    color: #151516;
}
.dhb .dhf .dhk .dhl {
    display: flex;
    flex: 1;
    flex-direction: column;
}
.dhb .dhf .dhk.dhm {
    height: 138rpx;
}
.dhb .dhf .dhk.dhm .dhh {
    align-self: flex-start;
    margin-top: 33rpx;
}
.dhb .dhf .dhk .dhn {
    color: #fa5151;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
</style>
