<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团员专属红包"></el>
            <v class="c3s">
                <v class="byr" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                    <eg @onSearch="handleSearch" exClsSearchClass="bys" placeholder="搜索微信昵称或备注" placeholderStyle="color: #9C9C9C" :searchValue="searchKeyWord"></eg>
                </v>
                <e @onImpr="selectedMemberImpr" v-if="selectUserList.length">
                    <v class="b0c">
                        <scroll-view scrollX :scrollLeft="scrollLeft + 'rpx'" style="height: 76rpx; width: 536rpx; white-space: nowrap; padding-left: 32rpx">
                            <v @tap.native.stop.prevent="deleteUser($event, { index })" class="c3v" :data-index="index" v-for="(item, index) in selectUserList" :key="index">
                                <j externalClass="c3x" :src="memberMap[item].avatar"></j>
                            </v>
                        </scroll-view>
                        <v class="c3w">
                            已选择
                            <text>{{ selectUserList.length }}</text>
                            人
                        </v>
                    </v>
                </e>
                <v class="c3y">
                    <v class="tab-wrap">
                        <v @tap.native.stop.prevent="changeTab($event, { type: TABS_TYPE.spending })" class="tab-item" :data-type="TABS_TYPE.spending">
                            <text>消费金额</text>
                            <v :class="'gp ' + (sortAsc ? 'c3z' : 'bsc')" v-if="sortType === TABS_TYPE.spending"></v>
                            <v class="gp" v-else></v>
                        </v>
                        <v @tap.native.stop.prevent="changeTab($event, { type: TABS_TYPE.followUp })" class="tab-item" :data-type="TABS_TYPE.followUp">
                            <text>跟团次数</text>
                            <v :class="'gp ' + (sortAsc ? 'c3z' : 'bsc')" v-if="sortType === TABS_TYPE.followUp"></v>
                            <v class="gp" v-else></v>
                        </v>
                    </v>
                    <v class="eu2">
                        <s @loadMore="getMemberList" exClsNoMoreClass="b52" :hasMore="hasMore" :loading="loading">
                            <v @tap.native.stop.prevent="changeSelectStatus($event, { index })" class="c30" :data-index="index" v-for="(item, index) in memberList" :key="index">
                                <v class="vr c3t" v-if="addUserMap[item]"></v>

                                <v :class="'vr ' + (selectUserMap[item] ? 'gv' : 'c3u')" v-else></v>

                                <v class="c31">
                                    <j externalClass="c3x" :src="memberMap[item].avatar"></j>
                                </v>

                                <v class="f6">
                                    <v class="j2">{{ memberMap[item].nickname }}</v>
                                    <v class="c29">
                                        <v class="g5">消费{{ memberMap[item].orderAmtYuan }}元</v>
                                        <v class="h9"></v>
                                        <v class="numbers">跟团次数{{ memberMap[item].orderCnt }}次</v>
                                    </v>
                                </v>
                            </v>
                        </s>
                    </v>
                </v>
                <v class="aya">
                    <v class="jr">
                        <v @tap.native.stop.prevent="handleSelectAll" class="c3w">
                            <v :class="'vr ' + (allSelect ? 'gv' : 'c3u')"></v>
                            <text>全选</text>
                        </v>
                        <v @tap.native.stop.prevent="submit" class="c32">完成</v>
                    </v>
                    <t></t>
                </v>
                <t></t>
            </v>
            <j7
                isExclusivePacket
                @cancel="cancelPacketModal"
                @submit="addUsers"
                :everyNumber="userLimit"
                :oneAmount="couponAmount"
                :packetNum="selectUserList.length"
                :totalAmount="payAmount"
                v-if="showConfirmRedPacketModal"
            ></j7>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var s = require('../../$/a5');
var r = require('../../c');
var a = require('../../$/cj');
var i = {
    followUp: 3,
    spending: 4
};
(0, s.p)({
    pageProperties: r.aC,
    mixins: [a.c, t.gf],
    pageNumber: 1,
    data: {
        selectUserList: [],
        selectUserMap: {},
        addUserMap: {},
        sortAsc: false,
        sortType: i.spending,
        TABS_TYPE: i,
        searchKeyWord: '',
        memberList: [],
        memberMap: {},
        hasMore: true,
        allSelect: false,
        scrollLeft: 0
    },
    onLoad() {
        var { red_event_no: e } = this.$query;
        if (e) {
            this.exRedEventNo = e;
            this.queryRedPacket();
        } else {
            t.J.listenOnce(204, (e) => {
                var { packetUserList: s = [] } = e;
                var r = s.reduce((e, t) => ((e[t] = true), e), {});
                this.setData({
                    selectUserList: (0, t.dB)(s),
                    selectUserMap: r
                });
            });
        }
    },
    queryRedPacket: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, r.aD),
                    {},
                    {
                        data: {
                            event_no: that.exRedEventNo
                        }
                    }
                )
            ).catch(() => {
                (0, t.dy)();
            }),
            function (e) {
                if (e && e.result) {
                    var { userNoList: t, exclusiveRedPacketInfo: r } = e.result;
                    var a = (t || []).reduce((e, t) => ((e[t] = true), e), {});
                    var { couponAmount: i, userLimit: l } = r;
                    that.setData({
                        addUserMap: a,
                        couponAmount: i,
                        userLimit: l
                    });
                }
            }
        );
    }),
    getMemberList: (0, t._)(function () {
        var that = this;
        var a = that.pageNumber;
        var { searchKeyWord: i, sortAsc: l, sortType: c, memberList: n, memberMap: o, selectUserList: h, selectUserMap: d, allSelect: u, addUserMap: p } = that;
        if (1 === a) {
            (0, t.i)();
        }
        that.setData({
            loading: true
        });
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, r.aE),
                    {},
                    {
                        data: {
                            page_number: a,
                            page_size: 10,
                            search_key_word: i,
                            sort_type: c,
                            sort_asc: l
                        }
                    }
                )
            ).catch(t.e),
            function (e) {
                if (1 === a) {
                    (0, t.j)();
                }
                that.setData({
                    loading: false
                });
                var r = h.length;
                if (e && e.result) {
                    that.pageNumber++;
                    var { followerList: i } = e.result;
                    var l = (i || [])
                        .filter((e) => !(0, t.cf)(e.userNo))
                        .map((e) => {
                            var { userNo: s } = e;
                            e.orderAmtYuan = t.N.price(e.orderAmt, 100);
                            o[s] = e;
                            if (u && r < 50 && !p[s] && !d[s]) {
                                h.push(s);
                                d[s] = true;
                                r++;
                            }
                            return s;
                        });
                    if (u && r >= 50) {
                        (0, t.h)({
                            title: '一次最多可添加50团员'
                        });
                    }
                    that.setData({
                        memberList: 1 === a ? l : n.concat(l),
                        hasMore: i.length > 0,
                        memberMap: o,
                        selectUserList: h,
                        selectUserMap: d
                    });
                }
            }
        );
    }),
    changeTab(e) {
        var { type: s } = (0, t.g)(e);
        var { sortType: a, sortAsc: l } = this;
        this.pageNumber = 1;
        this.$click({
            page_el_sn: s === i.spending ? r.az.memberSortAmountEle : r.az.memberSortFollowEle
        });
        s === a
            ? this.setData({
                  sortAsc: !l
              })
            : this.setData({
                  sortAsc: false,
                  sortType: s
              });
        this.getMemberList();
    },
    handleSearch(e) {
        this.$click({
            page_el_sn: r.az.memberSearchBtnEle
        });
        var { value: s } = (0, t.g)(e);
        this.setData({
            searchKeyWord: s
        });
        this.pageNumber = 1;
        this.getMemberList();
    },
    deleteUser(e) {
        var { index: s } = (0, t.g)(e);
        var { selectUserList: r, selectUserMap: a } = this;
        var i = r[s];
        r.splice(s, 1);
        delete a[i];
        this.setData({
            selectUserList: r,
            selectUserMap: a
        });
    },
    changeSelectStatus(e) {
        var { index: s } = (0, t.g)(e);
        var { memberList: r } = this;
        var { selectUserList: a, selectUserMap: i, addUserMap: l } = this;
        var c = r[s];
        if (!l[c]) {
            if (i[c]) {
                var n = a.findIndex((e) => e === c);
                a.splice(n, 1);
                delete i[c];
            } else {
                if (a.length >= 50) {
                    return void (0, t.h)({
                        title: '一次最多可添加50团员'
                    });
                }
                a.push(c);
                i[c] = true;
            }
            this.setData({
                scrollLeft: 100 * a.length,
                selectUserList: a,
                selectUserMap: i
            });
        }
    },
    handleSelectAll() {
        this.$click({
            page_el_sn: r.az.memberAllSelectBtnEle
        });
        var { selectUserList: e, selectUserMap: s, addUserMap: a, memberList: i, allSelect: l } = this;
        if (l) {
            this.setData({
                selectUserList: [],
                selectUserMap: {},
                allSelect: false,
                scrollLeft: 0
            });
        } else {
            for (var c = e.length, n = 0; n < i.length; n++) {
                var o = i[n];
                if (c >= 50) {
                    (0, t.h)({
                        title: '一次最多可添加50团员'
                    });
                    break;
                }
                a[o] || s[o] || ((s[o] = true), e.push(o), c++);
            }
            this.setData({
                selectUserList: e,
                selectUserMap: s,
                allSelect: true,
                scrollLeft: 100 * e.length
            });
        }
    },
    submit() {
        var { selectUserList: e, couponAmount: s, userLimit: a } = this;
        if (e.length) {
            if (e.length > 50) {
                (0, t.h)({
                    title: '一次最多可添加50团员'
                });
            } else {
                this.$click({
                    page_el_sn: r.az.memberSubmitBtnEle
                });
                if (this.exRedEventNo) {
                    var i = Math.round(parseFloat(s) * a * e.length * 100) / 100;
                    this.setData({
                        payAmount: i
                    });
                    this.openPacketModal();
                } else {
                    t.J.triggerOnce(205, {
                        userList: this.selectUserList
                    });
                    (0, t.dy)();
                }
            }
        } else {
            (0, t.h)({
                title: '请选择需要添加的团员'
            });
        }
    },
    addUsers: (0, t._)(function () {
        var { selectUserList: s } = this;
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, r.aF),
                    {},
                    {
                        data: {
                            user_no_list: s,
                            event_no: this.exRedEventNo
                        }
                    }
                )
            ).catch(t.e),
            function (e) {
                return (0, t.D)(function () {
                    if (e && e.result) {
                        return (0, t.f)(
                            (0, t.aj)({
                                title: '添加成功'
                            }),
                            function () {
                                t.J.triggerOnce(205, {
                                    userList: s
                                });
                                (0, t.dy)();
                            }
                        );
                    }
                });
            }
        );
    }),
    selectedMemberImpr() {
        this.$impr({
            page_el_sn: r.az.selectedMembersImpr
        });
    }
});
</script>
<style>
.c3s {
    padding-bottom: 138rpx;
}
.c3s .vr {
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.c3s .vr.c3t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/667f.png.slim.png');
}
.c3s .vr.gv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b9ae.png.slim.png');
}
.c3s .vr.c3u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8596.png.slim.png');
}
.byr {
    background: #fff;
    padding: 16rpx 32rpx;
    position: -webkit-sticky;
    position: sticky;
    z-index: 99;
}
.byr .bys {
    padding: 0;
}
.b0c {
    align-items: center;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx 0;
}
.b0c .c3v {
    border-radius: 8rpx;
    display: inline-block;
    height: 76rpx;
    margin-right: 24rpx;
    overflow: hidden;
    width: 76rpx;
}
.b0c .c3v:last-child {
    margin-right: 0;
}
.b0c .c3w {
    color: #58595b;
    font-size: 28rpx;
    line-height: 30rpx;
    padding-right: 32rpx;
}
.b0c .c3w text {
    color: #ff6722;
}
.c3x {
    border-radius: 8rpx;
    height: 76rpx;
    overflow: hidden;
    width: 76rpx;
}
.c3y .tab-wrap {
    align-items: center;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.c3y .tab-wrap .tab-item {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-grow: 1;
    font-size: 28rpx;
    height: 80rpx;
    justify-content: center;
}
.c3y .tab-wrap .tab-item .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aff3.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.c3y .tab-wrap .tab-item .gp.c3z {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/014a.png.slim.png');
}
.c3y .tab-wrap .tab-item .gp.bsc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6cc7.png.slim.png');
}
.c3y .b52 {
    color: #9c9c9c !important;
    padding-top: 64rpx;
}
.c3y .c30 {
    align-items: center;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx 32rpx;
}
.c3y .c30 .c31 {
    height: 76rpx;
    margin-left: 32rpx;
    width: 76rpx;
}
.c3y .c30 .f6 {
    padding-left: 24rpx;
}
.c3y .c30 .f6 .j2 {
    color: #151516;
    font-size: 30rpx;
    height: 30rpx;
    line-height: 30rpx;
    max-width: 480rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c3y .c30 .f6 .c29 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    height: 30rpx;
    margin-top: 16rpx;
}
.c3y .c30 .f6 .c29 .h9 {
    background: rgba(0, 0, 0, 0.06);
    height: 18rpx;
    margin: 0 16rpx;
    width: 2rpx;
}
.aya {
    background: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    z-index: 9;
}
.aya .jr {
    justify-content: space-between;
    padding: 24rpx 24rpx 24rpx 32rpx;
    width: 750rpx;
}
.aya .c3w,
.aya .jr {
    align-items: center;
    display: flex;
}
.aya .c3w text {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.aya .c32 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 456rpx;
}
</style>
