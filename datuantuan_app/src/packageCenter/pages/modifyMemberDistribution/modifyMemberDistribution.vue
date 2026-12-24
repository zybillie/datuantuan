<template>
    <view>
        <r style="display: contents">
            <el usePlace title="调整会员等级"></el>
            <v @tap.native="openAdjustRuleDialog" class="c9i">
                会员等级如何调整？
                <v class="ev"></v>
            </v>
            <v>
                <eg @onSearch="handleSearchUser" inputClass="search-input" placeholder="搜索微信昵称" placeholderStyle="color: #9C9C9C"></eg>
            </v>
            <v class="c24">
                成员列表
                <v @tap.native="openLevelFilterDialog" :class="'c9j ' + (selectedFilterLevels.length ? 'lz' : '')">
                    筛选
                    <v class="c9k"></v>
                </v>
            </v>
            <block v-if="userList.length || hasMore">
                <v class="b1l">
                    <s @loadMore="getMyFollowsList" :hasMore="hasMore" noMoreBgColor="transparent" :rootMargin="200">
                        <v>
                            <v @tap.native="changeSelectStatus($event, { userNo: item })" class="a5o" :data-user-no="item" v-for="(item, index) in userList" :key="index">
                                <m :select="userMap[item].checkStatus"></m>

                                <v class="dy">
                                    <a :src="userMap[item].avatar" vClass="h"></a>
                                    <v class="j2">{{ userMap[item].nickname }}</v>
                                    <a mode="heightFix" :src="imgUtil.getCDNImgURL(userMap[item].vipTagImg)" vClass="ado"></a>
                                </v>
                            </v>
                        </v>
                    </s>
                </v>
                <t></t>
            </block>
            <v class="tt" v-else>
                <bw :hintText="searchKeyWord || selectedFilterLevels.length ? '暂无筛选结果' : '暂无可添加的成员'" type="default"></bw>
            </v>
            <v class="ha">
                <v class="cy6">
                    <v @tap.native="handleAllSelectChange" :class="'c9l ' + (userList.length ? '' : 'b')">
                        <m :select="allSelected"></m>
                        <v class="lj">全选</v>
                    </v>
                    <v @tap.native="handleShowVipList" class="c9m" v-if="targetVipLevel !== null">
                        <v class="c9n">
                            调整到
                            <text v-if="targetVipLevel === 0">非VIP</text>
                            <text v-else-if="targetVipLevel === -1">黑名单</text>
                            <text v-else>VIP{{ targetVipLevel }}</text>
                        </v>
                        <v class="c9o"></v>
                    </v>
                    <v @tap.native="submit" :class="'hk ' + (selectUserList.length ? '' : 'c9p')">调整{{ selectUserList.length ? '(' + selectUserList.length + ')' : '' }}</v>
                </v>
                <t></t>
            </v>
            <io
                @close="closeSecondConfirmDialog"
                @confirm="secondSubmit"
                @openAdjustRuleDialog="openAdjustRuleDialog"
                :selectUserList="selectUserList"
                :targetVipLevel="targetVipLevel"
                :userMap="userMap"
                :vipLevelInfoList="vipLevelInfoList"
                v-if="showConfirmDialog"
            ></io>
            <km @close="handleVipLevelChange" :show="showVipList" :targetVipLevel="targetVipLevel" :vipLevelInfoList="vipLevelInfoList"></km>
            <kn @close="closeAdjustRuleDialog" v-if="showAdjustRuleDialog"></kn>
            <ko
                @close="closeLevelFilterDialog"
                @confirm="handleSelectedFilterLevelChange"
                :selectedFilterLevels="selectedFilterLevels"
                :show="showLevelFilterDialog"
                :vipLevelInfoList="vipLevelInfoList"
            ></ko>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var s = require('../../../c');
var i = require('../../$/a5');
var a = require('../../c');
var l = 50;
(0, i.p)({
    pageProperties: a.bY,
    pageNum: 1,
    pageSize: 50,
    hasModify: false,
    isFetching: false,
    data: {
        allSelected: false,
        selectUserList: [],
        showConfirmDialog: false,
        showVipList: false,
        showAdjustRuleDialog: false,
        userList: [],
        userMap: {},
        hasMore: true,
        searchKeyWord: '',
        isSearch: false,
        total: 0,
        vipLevelInfoList: [],
        targetVipLevel: null,
        selectedFilterLevels: []
    },
    onLoad() {
        this.getCurrentSetVipRuleList();
        this.getMyFollowsList();
    },
    onUnload() {
        if (this.hasModify) {
            s.J.trigger(174);
        }
    },
    getCurrentSetVipRuleList: (0, s._)(function () {
        var that = this;
        return (0, s.f)((0, a.bZ)().catch(s.h5), function (t) {
            var { vipLevelRule: i } = t || {};
            var { vipLevelInfoList: a } = i || {};
            var l = (a || []).map((e) => {
                var { discount: t, vipLevel: i } = e;
                var a = t ? parseFloat((t / 10).toFixed(1)) : '-';
                e.fmtDiscount = a + '折';
                e.vipTagImg = (0, s.h4)(i, {
                    showNotVip: true,
                    showBlacklist: true
                });
                return e;
            });
            if (l.length) {
                that.setData({
                    vipLevelInfoList: l,
                    targetVipLevel: l[0].vipLevel
                });
            }
        });
    }),
    getMyFollowsList: (0, s._)(function () {
        var that = this;
        var { searchKeyWord: i, selectedFilterLevels: l } = that;
        if (!that.isFetching) {
            that.isFetching = true;
            var r = 1 === that.pageNum;
            return (0, s.f)(
                (0, a.b_)({
                    data: {
                        pageNumber: that.pageNum++,
                        pageSize: that.pageSize,
                        searchKeyWord: i || '',
                        levels: l
                    }
                }).catch(() => {}),
                function (i) {
                    var a = {};
                    var l = (i && i.list) || [];
                    var h = (l || []).map((e) => {
                        var { vipLevel: i, userNo: l } = e;
                        a['userMap.' + l] = t(
                            t({}, e),
                            {},
                            {
                                vipLevel: i || 0,
                                vipTagImg: (0, s.h4)(i, {
                                    showNotVip: true,
                                    showBlacklist: true
                                }),
                                checkStatus: false
                            }
                        );
                        return l;
                    });
                    a.userList = r ? h : that.userList.concat(h);
                    a.hasMore = !!l.length;
                    that.setData(a);
                    that.isFetching = false;
                }
            );
        }
    }),
    handleSearchUser(e) {
        var { value: t } = (0, s.g)(e);
        this.pageNum = 1;
        this.$click({
            page_el_sn: a.bT.searchMember
        });
        this.setData(
            {
                hasMore: true,
                searchKeyWord: t,
                selectUserList: [],
                allSelected: false,
                selectedFilterLevels: []
            },
            () => {
                this.getMyFollowsList();
            }
        );
    },
    changeSelectStatus(t) {
        var { userNo: i } = (0, s.g)(t);
        var { userMap: a, selectUserList: r, allSelected: h, userList: o } = this;
        if (i) {
            var { checkStatus: c } = a[i] || {};
            var n = !c;
            var u = e({}, 'userMap.' + i + '.checkStatus', n);
            if (n && -1 === r.indexOf(i)) {
                u.selectUserList = r.concat(i);
                if (u.selectUserList.length > l) {
                    return void (0, s.h)({
                        title: '单次调整的人数不能超过50'
                    });
                }
                h || u.selectUserList.length !== o.length || (u.allSelected = true);
            }
            n || ((u.selectUserList = r.filter((e) => e !== i)), h && (u.allSelected = false));
            this.setData(u);
        }
    },
    submit() {
        var { selectUserList: e, targetVipLevel: t, userMap: i } = this;
        this.$click({
            page_el_sn: a.bT.submitBtn
        });
        if (e.length) {
            0 !== e.reduce((e, s) => (t !== i[s].vipLevel ? e + 1 : e), 0)
                ? this.setData({
                      showConfirmDialog: true
                  })
                : (0, s.h)({
                      title: '调整失败，所选成员当前已是' + (0 === t ? '非VIP' : 'VIP' + t),
                      icon: 'none'
                  });
        }
    },
    secondSubmit: (0, s._)(function () {
        var that = this;
        that.closeSecondConfirmDialog();
        var { selectUserList: t, targetVipLevel: i } = that;
        var r = (t || []).map((e) => ({
            user_no: e,
            vip_level: i
        }));
        if (!(r.length > l)) {
            that.$showLoading({
                title: '正在调整，请稍后'
            });
            return (0, s.G)(
                (0, s.o)(
                    function () {
                        return (0, s.f)(
                            (0, a.b$)({
                                data: {
                                    member_level_modify_list: r
                                }
                            }),
                            function (a) {
                                that.$hideLoading();
                                var { modifyResultList: l } = a || {};
                                var r = [];
                                var h = [];
                                (l || []).forEach((e) => {
                                    var { modifyResult: t, userNo: s } = e;
                                    t ? r.push(s) : h.push(s);
                                });
                                var o = 0 === i ? '非VIP' : -1 === i ? '黑名单' : 'VIP' + i;
                                (0, s.h)({
                                    title: h.length ? r.length + '人已成功调整至' + o + ', ' + h.length + '人调整失败' : t.length + '人已成功调整至' + o
                                });
                                if (r.length > 0) {
                                    that.clearCheckStatus(r);
                                }
                                that.hasModify || (that.hasModify = true);
                            }
                        );
                    },
                    function () {
                        (0, s.j)(true);
                    }
                )
            );
        }
        (0, s.h)({
            title: '单次调整的人数不能超过50'
        });
    }),
    clearCheckStatus(e) {
        var { selectUserList: t, targetVipLevel: i, selectedFilterLevels: a, userList: l } = this;
        var r = {
            allSelected: false
        };
        r.selectUserList = (t || []).reduce(
            (t, a) =>
                e.indexOf(a) > -1
                    ? ((r['userMap.' + a + '.vipLevel'] = i),
                      (r['userMap.' + a + '.checkStatus'] = false),
                      (r['userMap.' + a + '.vipTagImg'] = (0, s.h4)(i, {
                          showNotVip: true,
                          showBlacklist: true
                      })),
                      t)
                    : t.concat(a),
            []
        );
        if (a.length && -1 === a.indexOf(i)) {
            r.userList = l.filter((t) => -1 === e.indexOf(t));
        }
        this.setData(r);
    },
    handleVipLevelChange(e) {
        var { vipLevel: t } = (0, s.g)(e);
        this.setData({
            targetVipLevel: t
        });
        this.handleCloseVipList();
    },
    closeSecondConfirmDialog() {
        this.setData({
            showConfirmDialog: false
        });
    },
    handleShowVipList() {
        this.setData({
            showVipList: true
        });
    },
    handleCloseVipList() {
        this.setData({
            showVipList: false
        });
    },
    openAdjustRuleDialog() {
        this.setData({
            showAdjustRuleDialog: true
        });
    },
    closeAdjustRuleDialog() {
        this.setData({
            showAdjustRuleDialog: false
        });
    },
    openLevelFilterDialog() {
        this.setData({
            showLevelFilterDialog: true
        });
    },
    closeLevelFilterDialog() {
        this.setData({
            showLevelFilterDialog: false
        });
    },
    handleSelectedFilterLevelChange(e) {
        var { selectedFilterLevels: t } = (0, s.g)(e);
        this.pageNum = 1;
        this.setData(
            {
                hasMore: true,
                selectUserList: [],
                allSelected: false,
                selectedFilterLevels: t
            },
            () => {
                this.getMyFollowsList();
            }
        );
    },
    handleAllSelectChange(e) {
        var { allSelected: t, selectUserList: i, userList: a, userMap: r } = this;
        if (0 !== a.length) {
            var h = {
                allSelected: !t
            };
            t
                ? ((h.selectUserList = []),
                  i.forEach((e) => {
                      h['userMap.' + e + '.checkStatus'] = false;
                  }))
                : ((h.selectUserList = a.slice(0, l)),
                  a.forEach((e, t) => {
                      t < l && !r[e].checkStatus ? (h['userMap.' + e + '.checkStatus'] = true) : t >= l && r[e].checkStatus && (h['userMap.' + e + '.checkStatus'] = false);
                  }),
                  a.length > l &&
                      (0, s.h)({
                          title: '单次调整的人数不能超过50'
                      }));
            this.setData(h);
        }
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
page {
    background-color: #fff;
}
.c9i {
    align-items: center;
    background-color: #fff9e4;
    color: #ff7300;
    display: flex;
    font-size: 28rpx;
    height: 76rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.c9i .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.c24 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 30rpx;
    justify-content: space-between;
    padding: 32rpx 24rpx 12rpx;
}
.c24,
.c24 .c9j {
    align-items: center;
    display: flex;
    line-height: 1;
}
.c24 .c9j {
    color: #58595b;
    font-size: 28rpx;
}
.c24 .c9j .c9k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b5d9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 6rpx;
    width: 26rpx;
}
.c24 .c9j.lz {
    color: var(--theme-color-green, #07c160);
}
.c24 .c9j.lz .c9k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/220b.png.slim.png');
}
.b1l {
    background-color: #fff;
    min-height: 100vh;
    padding: 0 32rpx 138rpx;
}
.b1l .a5o {
    align-items: center;
    display: flex;
    padding: 20rpx 0;
}
.b1l .a5o:last-child {
    border-bottom: none;
}
.b1l .dy {
    align-items: center;
    display: flex;
    flex: 1;
    margin-left: 24rpx;
    overflow: hidden;
}
.b1l .dy .j2 {
    color: #151516;
    font-size: 30rpx;
    margin-left: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.b1l .dy .h {
    border-radius: 4rpx;
    display: flex;
    flex-shrink: 0;
    height: 56rpx;
    width: 56rpx;
}
.b1l .dy .ado {
    display: block;
    flex-shrink: 0;
    height: 34rpx;
    margin-left: 8rpx;
    width: 60rpx;
}
.ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    position: fixed;
    width: 100%;
}
.ha .cy6 {
    align-items: stretch;
    display: flex;
    justify-content: space-between;
    padding: 24rpx 24rpx 24rpx 0;
    width: 100%;
}
.ha .cy6 .c9l {
    align-items: center;
    display: flex;
    flex-grow: 1;
    padding: 0 24rpx;
}
.ha .cy6 .c9l .lj {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 16rpx;
}
.ha .cy6 .c9l.b {
    opacity: 0.3;
}
.ha .cy6 .c9m {
    align-items: center;
    display: flex;
    margin-right: 24rpx;
}
.ha .cy6 .c9m .c9n {
    color: #58595b;
    font-size: 28rpx;
    margin-right: 8rpx;
}
.ha .cy6 .c9m .c9n text {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.ha .cy6 .c9m .c9o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c6d4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 20rpx;
    transform: rotateZ(90deg);
    width: 28rpx;
}
.ha .cy6 .hk {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 234rpx;
}
.ha .cy6 .c9p {
    opacity: 0.3;
}
</style>
