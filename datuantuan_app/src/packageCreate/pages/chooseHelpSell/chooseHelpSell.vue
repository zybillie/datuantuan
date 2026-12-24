<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择团长帮卖"></el>
            <v class="b6p">
                <v @tap.native="chooseType($event, { type: PART_HELP_SELL_TYPE.ALL })" class="wz" :data-type="PART_HELP_SELL_TYPE.ALL">
                    <a :vClass="'ld ' + (type === PART_HELP_SELL_TYPE.ALL ? 'h7' : 'duk')"></a>
                    <v class="dul">
                        <v class="dum">所有团长可以帮卖</v>
                        <v class="dun">发布活动后邀请的团长都可帮卖</v>
                    </v>
                </v>
                <v @tap.native="chooseType($event, { type: PART_HELP_SELL_TYPE.PART })" class="wz option-part" :data-type="PART_HELP_SELL_TYPE.PART">
                    <a :vClass="'ld ' + (type === PART_HELP_SELL_TYPE.PART ? 'h7' : 'duk')"></a>
                    <v class="dul">
                        <v class="dum">部分团长可帮卖</v>
                        <v class="dun">选中的团长才可帮卖，发布活动后邀请团长需要勾选以后才可帮卖</v>
                        <v :class="type === PART_HELP_SELL_TYPE.ALL && 'dur'">
                            <block v-if="type === PART_HELP_SELL_TYPE.PART && groupList.length">
                                <v class="group-item" v-for="(groupId, index) in groupList" :key="index">
                                    <v class="duo">
                                        <v class="aiz">
                                            <v
                                                @tap.native.stop.prevent="changeSelectGroupId($event, { groupId })"
                                                :class="'ld ' + (groupMap[groupId].allSelectd ? 'h7' : 'duk')"
                                                :data-group-id="groupId"
                                            ></v>
                                            <v @tap.native.stop.prevent="lookGroupDetail($event, { groupId })" class="ahj" :data-group-id="groupId">
                                                <text class="j2">{{ groupMap[groupId].groupName }}</text>
                                                <text class="vz">({{ groupMap[groupId].total }})</text>
                                            </v>
                                        </v>
                                        <v @tap.native.stop.prevent="lookGroupDetail($event, { groupId })" class="dup" :data-group-id="groupId">
                                            <v :class="'duq ' + (selectGroupId === groupId ? 'vr' : '')"></v>
                                        </v>
                                    </v>

                                    <block v-if="selectGroupId === groupId && groupMap[groupId].list.length">
                                        <v class="p6">
                                            <v
                                                @tap.native.stop.prevent="chooseItem($event, { index })"
                                                :class="'ack ' + (item.userNo === currentUserNo && 'duj')"
                                                :data-index="index"
                                                v-for="(item, index1) in groupMap[groupId].list"
                                                :key="index1"
                                            >
                                                <a :vClass="'ld ' + (selectedMap[item.userNo] ? 'h7' : 'duk')"></a>

                                                <a :src="item.avatar" vClass="h"></a>

                                                <v class="g4">{{ ownSellRecord.nickname }}</v>
                                            </v>
                                        </v>
                                        <v @tap.native.stop.prevent="loadGroupMembers" class="dp-" v-if="groupMap[groupId].hasMore">
                                            <text>查看更多</text>
                                            <v class="duq"></v>
                                        </v>
                                    </block>
                                </v>
                            </block>
                        </v>
                    </v>
                </v>
            </v>
            <v class="awb">
                <v @tap.native="handleConfirm" class="lm">确定</v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var r = require('../../$/a5');
var l = require('../../c');
require('../../../n/bh/a');
(0, r.p)({
    pageProperties: l.ay,
    pageNumber: 1,
    data: {
        hasMore: true,
        type: l.az.ALL,
        PART_HELP_SELL_TYPE: l.az,
        collectionActivityNo: '',
        selectAll: false,
        selectedMap: {},
        createdMap: {},
        currentUserNo: '',
        groupList: [],
        groupMap: {},
        selectGroupId: ''
    },
    onLoad: (0, a._)(function (e) {
        var that = this;
        var { type: r = l.az.ALL, collection_activity_no: s = '' } = e;
        var { userNo: i } = (0, a.hq)();
        that.setData({
            type: r,
            collectionActivityNo: s,
            currentUserNo: i
        });
        that.unsubscribeToPartHelpSell = a.J.listen(155, function () {
            that.initSelectedList(...arguments);
        });
        that.loadFollowerGroup({
            collectionActivityNo: s
        });
        return (0, a.f)();
    }),
    onUnload() {
        if (this.unsubscribeToPartHelpSell) {
            this.unsubscribeToPartHelpSell();
        }
    },
    initSelectedList(e) {
        var { map: t } = e;
        var { selectedMap: a } = this;
        Object.keys(t).forEach((e) => (t[e] === l.aA.selected ? (a[e] = true) : (a[e] = false), e));
        this.selectedMap = a;
        this.setData({
            selectedMap: a
        });
    },
    loadFollowerGroup: (0, a._)(function (e) {
        var { collectionActivityNo: r } = e;
        var that = this;
        return (0, a.f)(
            (0, a.b)(
                t(
                    t({}, l.aB),
                    {},
                    {
                        data: {
                            collection_activity_no: r || ''
                        }
                    }
                )
            ).catch(() => {}),
            function (e) {
                var a = that.selectedMap;
                if (e && e.result) {
                    var r = {};
                    var { ownerGroupVolist: l = [], designateHelpSellUserNoList: i = [] } = e.result;
                    var o = (i || []).reduce((e, t) => ((e[t] = true), e), {});
                    var c = (l || []).map((e) => {
                        var l = e.groupId || -1;
                        var s = e.userNoList || [];
                        var i = s.length && s.every((e) => a[e] || (o[e] && false !== a[e]));
                        r[l] = t(
                            t({}, e),
                            {},
                            {
                                list: [],
                                allSelectd: i,
                                hasMore: true,
                                pageNumber: 1,
                                userNoList: s
                            }
                        );
                        return l;
                    });
                    that.setData({
                        groupList: c,
                        groupMap: r,
                        createdMap: o
                    });
                }
            }
        );
    }),
    lookGroupDetail(e) {
        var { groupId: t } = (0, a.g)(e);
        var { selectGroupId: r } = this;
        if (t === r) {
            this.setData({
                selectGroupId: ''
            });
        } else {
            var { groupMap: l } = this;
            var { list: s = [] } = l[t] || {};
            this.setData({
                selectGroupId: t
            });
            s.length || this.loadGroupMembers();
        }
    },
    loadGroupMembers: (0, a._)(function () {
        var that = this;
        var { selectGroupId: s, groupMap: i, selectedMap: o, collectionActivityNo: c } = that;
        if (s) {
            that.setData({
                isLoading: true
            });
            var { pageNumber: p, list: u, allSelectd: n } = i[s] || {};
            return (0, a.f)(
                (0, a.b)(
                    t(
                        t({}, l.aC),
                        {},
                        {
                            data: {
                                group_id: s,
                                page_number: p,
                                page_size: 10,
                                collection_activity_no: c || ''
                            }
                        }
                    )
                ).catch(() => {}),
                function (l) {
                    if (l && l.result) {
                        i[s].pageNumber++;
                        var c = ((0, a.k)(l || {}, 'result.helpSellInfoVolist') || []).map(
                            (e) => (
                                (e.helpSellOrderAmtYuan = a.N.price(e.helpSellOrderAmt, 100)), ((e.isDesignateHelpUser && false !== o[e.userNo]) || n) && (o[e.userNo] = true), e
                            )
                        );
                        var d = 1 === p ? c : u.concat(c);
                        that.setData(
                            e(
                                e(
                                    e(
                                        {},
                                        'groupMap.' + s,
                                        t(
                                            t({}, i[s]),
                                            {},
                                            {
                                                hasMore: c.length >= 5,
                                                list: d
                                            }
                                        )
                                    ),
                                    'isLoading',
                                    false
                                ),
                                'selectedMap',
                                o
                            )
                        );
                    } else {
                        that.setData({
                            isLoading: false
                        });
                    }
                }
            );
        }
    }),
    changeSelectGroupId(t) {
        var { groupId: r } = (0, a.g)(t);
        var { selectedMap: l, groupMap: s } = this;
        var { allSelectd: i, userNoList: o } = s[r] || {};
        (o || []).forEach((e) => {
            l[e] = !i;
        });
        this.setData(e(e({}, 'groupMap.' + r + '.allSelectd', !i), 'selectedMap', l));
    },
    chooseType(e) {
        var { PART_HELP_SELL_TYPE: t, groupList: r } = this;
        var l = !!r.length;
        var s = (0, a.g)(e, 'type');
        s !== t.PART || l
            ? this.setData({
                  type: s
              })
            : (0, a.h)({
                  title: '帮卖团长列表为空',
                  icon: 'none'
              });
    },
    chooseItem(e) {
        var { type: t, PART_HELP_SELL_TYPE: r, selectGroupId: l, groupMap: s, selectedMap: i } = this;
        if (t !== r.ALL) {
            var { list: o, userNoList: c } = s[l] || {};
            var p = (0, a.g)(e, 'index');
            var { userNo: u } = o[p] || {};
            i[u] = !i[u];
            i[u] ? i[u] && (s[l].allSelectd = c.every((e) => i[e])) : (s[l].allSelectd = false);
            this.setData({
                selectedMap: i,
                groupMap: s
            });
        }
    },
    checkNoneSelected() {
        var { type: e, collectionActivityNo: t } = this;
        if (e === l.az.ALL) {
            return false;
        }
        var { selectedMap: a = {} } = this;
        return Object.keys(a).length <= 0 && !t;
    },
    handleConfirm() {
        if (this.checkNoneSelected()) {
            (0, a.h)({
                title: '请选择帮卖团长',
                icon: 'none'
            });
        } else {
            var { type: e, selectedMap: t, createdMap: r } = this;
            var s = Object.keys(t).reduce((e, a) => (t[a] && !r[a] ? (e[a] = l.aA.selected) : !t[a] && r[a] && (e[a] = l.aA.notSelected), e), {});
            a.J.trigger(154, {
                type: e,
                helpSellUserDesignatedMap: s
            });
            (0, a.dy)();
        }
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.duj {
    display: none !important;
}
.ld {
    background-size: 36rpx 36rpx;
    flex-grow: 0;
    flex-shrink: 0;
    height: 36rpx;
    width: 36rpx;
}
.ld.h7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/758b.png.slim.png');
}
.ld.duk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bb4a.png.slim.png');
}
.b6p {
    padding-bottom: calc(138rpx + env(safe-area-inset-bottom));
}
.b6p .wz {
    align-items: flex-start;
    border-top: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding-left: 32rpx;
    padding-top: 44rpx;
}
.b6p .wz:first-child {
    border: none;
}
.b6p .wz .dul {
    margin-left: 16rpx;
    min-width: 0;
}
.b6p .wz .dul .dum {
    color: #151516;
    font-size: 32rpx;
    font-weight: 400;
    line-height: 32rpx;
    margin-bottom: 12rpx;
}
.b6p .wz .dul .dun {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 42rpx;
    margin-bottom: 32rpx;
    padding-right: 32rpx;
}
.b6p .wz .dul .group-item {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.b6p .wz .dul .group-item .duo {
    height: 96rpx;
    justify-content: space-between;
}
.b6p .wz .dul .group-item .aiz,
.b6p .wz .dul .group-item .duo {
    align-items: center;
    display: flex;
}
.b6p .wz .dul .group-item .aiz .ahj {
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 12rpx;
    min-width: 500rpx;
}
.b6p .wz .dul .group-item .aiz .ahj .j2 {
    display: inline-block;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.b6p .wz .dul .group-item .aiz .ahj .vz {
    display: inline-block;
    margin-left: 4rpx;
}
.b6p .wz .dul .dup {
    padding: 32rpx;
}
.b6p .wz .dul .duq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bfcd.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    width: 48rpx;
}
.b6p .wz .dul .duq.vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d1b6.png.slim.png');
}
.b6p .wz .dul .p6 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 28rpx 32rpx 0 48rpx;
}
.b6p .wz .dul .dp- {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 36rpx;
    padding-bottom: 30rpx;
    padding-left: 170rpx;
}
.b6p .wz .dul .ack {
    align-items: center;
    display: flex;
    padding-bottom: 28rpx;
}
.b6p .wz .dul .ack .ld {
    margin-right: 24rpx;
}
.b6p .wz .dul .ack .h {
    border-radius: 4rpx;
    height: 56rpx;
    margin-right: 16rpx;
    width: 56rpx;
}
.b6p .wz .dul .ack .g4 {
    color: #58595b;
    font-family: PingFangSC-Regular, PingFang SC;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.awb {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid #f0f0f0;
    bottom: 0;
    display: flex;
    padding: 24rpx 24rpx calc(24rpx + env(safe-area-inset-bottom));
    position: fixed;
    width: 100%;
}
.awb .lm {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    flex-grow: 1;
    font-family: PingFangSC-Regular, PingFang SC;
    font-size: 34rpx;
    font-weight: 400;
    line-height: 34rpx;
    padding: 28rpx 0;
    text-align: center;
}
.dur {
    display: none;
}
</style>
