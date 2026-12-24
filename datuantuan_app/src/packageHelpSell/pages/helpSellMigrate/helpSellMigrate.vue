<template>
    <view>
        <r style="display: contents">
            <el usePlace title="帮卖迁移"></el>
            <v class="erg">
                <v class="erh">
                    <block v-if="migrateState === 'completed'">
                        <v class="eri">迁移完成</v>
                        <v class="erj">原账号的{{ helpSellCount }}位帮卖团长已成功迁移至账号“{{ targetName }}”</v>
                    </block>
                    <block v-else-if="migrateState === 'migrated'">
                        <v class="eri">迁移已发起，待团长确认</v>
                        <v class="erj">已通知全部{{ helpSellCount }}位帮卖团长，迁入账号“{{ targetName }}”</v>
                    </block>
                    <block v-else-if="migrateState === 'bound'">
                        <v class="eri">新旧账号已绑定，发起迁移</v>
                        <v class="erj">发起后将通知全部{{ helpSellCount }}位帮卖团长，仅能发起一次，各帮卖团长同意后则关系迁移成功</v>
                        <v class="erk">
                            <v class="ctz">
                                <a mode="aspectFill" :src="originProfile" vClass="erm"></a>
                                <v class="cbu">我</v>
                            </v>
                            <a mode="aspectFit" :src="migrateArrow" vClass="ern"></a>
                            <v class="ctz">
                                <a mode="aspectFill" :src="targetProfile" vClass="erm"></a>
                                <v class="cbu">{{ targetName }}</v>
                            </v>
                        </v>
                    </block>
                    <block v-else>
                        <a mode="aspectFit" :src="heroImage" vClass="erl"></a>
                        <v class="eri">将帮卖关系迁移至新账号</v>
                        <v class="erj">各帮卖团长同意后则关系迁移成功</v>
                    </block>
                </v>
                <v class="dah ero" v-if="isStarted">
                    <v class="h6">
                        <v @tap.native="handleSwitchTab($event, { tab: 'migrated' })" :class="'a1f ' + (activeTab === 'migrated' ? 'erq' : '')" data-tab="migrated">
                            <v class="erp">已迁移({{ finishCnt }})</v>
                        </v>
                        <v @tap.native="handleSwitchTab($event, { tab: 'pending' })" :class="'a1f ' + (activeTab === 'pending' ? 'erq' : '')" data-tab="pending">
                            <v class="erp">待确认({{ waitCnt }})</v>
                        </v>
                    </v>
                    <v class="err" v-if="activeTab === 'pending'">可点击头像联系帮卖团长尽快确认迁移</v>
                    <block v-if="captainList.length">
                        <s @loadMore="handleLoadMore" :hasMore="expanded && listHasMore" :loadMoreError="listLoadError" :loading="listLoading" noMoreText="" :rootMargin="200">
                            <v class="ers">
                                <v @tap.native="IJ($event, { userNo: item.userNo })" class="ert" :data-user-no="item.userNo" v-for="(item, index) in visibleList" :key="index">
                                    <oc :item="item"></oc>
                                </v>
                            </v>
                        </s>
                        <v @tap.native="handleExpand" class="bn-" v-if="showExpand">
                            <text>展开更多团长</text>
                            <a mode="aspectFit" :src="expandArrow" vClass="c0c"></a>
                        </v>
                    </block>
                    <v class="a9p" v-else>{{ emptyText }}</v>
                </v>
                <v class="dah eru">
                    <v class="b3l">迁移流程</v>
                    <v class="erv">
                        <v class="erw" v-for="(item, index) in flowSteps" :key="index">
                            <v class="erx" v-if="index > 0"></v>

                            <a mode="aspectFit" :src="item.icon" vClass="erz"></a>

                            <v class="ery">{{ item.label }}</v>
                        </v>
                    </v>
                </v>
                <v class="dah er0">
                    <v class="b3l">迁移说明</v>
                    <v class="ai2" v-for="(item, index) in migrateRules" :key="index">{{ index + 1 }}.{{ item }}</v>
                </v>
            </v>
            <oa @close="IH" @confirm="II" :targetName="targetName" :targetProfile="targetProfile" v-if="showMigrateConfirm"></oa>
            <ob @close="IG" v-if="showInviteDialog"></ob>
            <t v-if="isStarted"></t>
            <hw @confirm="IE" :okText="migrateState === 'bound' ? '发起迁移' : '绑定新账号'" v-if="!isStarted"></hw>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var i = require('../../../c');
var a = require('../../$/ko');
var r = require('../../c');
var n = {
    url: a.S + '/query_migration_entry/click',
    convertToCamel: true,
    convertRequestToSnake: true
};
var s = {
    url: a.S + '/query_migration_record',
    convertToCamel: true,
    convertRequestToSnake: true
};
var o = {
    url: a.S + '/submit_migration',
    convertToCamel: true,
    convertRequestToSnake: true
};
var d = 'unbound';
var l = 'bound';
var c = 'migrated';
var h = 'completed';
var u = 'migrated';
var g = e(e({}, u, '暂无已迁移的帮卖团长'), 'pending', '暂无待确认的帮卖团长');
var b = e(e(e(e({}, 0, d), 1, l), 2, c), 3, h);
(0, i.f_)({
    pageProperties: r.a6,
    behaviors: [],
    initProperties: {},
    data: {
        migrateState: d,
        heroImage: 'bn/6aaa37',
        migrateArrow: 'bn/9e1e8d',
        expandArrow: 'bn/a19f2e',
        originProfile: '',
        originName: '',
        targetProfile: '',
        targetName: '',
        bindId: '',
        helpSellCount: 0,
        showMigrateConfirm: false,
        submitting: false,
        showInviteDialog: false,
        inviteShareImage: '',
        inviteShareTitle: '',
        inviteTicket: '',
        cooling: false,
        bindDate: '',
        bindNickname: '',
        bindGap: 3,
        isStarted: false,
        activeTab: u,
        finishCnt: 0,
        waitCnt: 0,
        captainList: [],
        visibleList: [],
        recordLastId: 0,
        listHasMore: true,
        listLoading: false,
        listLoadError: false,
        expanded: false,
        showExpand: false,
        emptyText: g[u],
        flowSteps: [
            {
                label: '新旧账号绑定',
                icon: 'bn/d52acc'
            },
            {
                label: '原账号发起迁移',
                icon: 'bn/ca4758'
            },
            {
                label: '帮卖团长同意',
                icon: 'bn/b34854'
            }
        ],
        migrateRules: [
            '绑定账号关系仅适用于帮卖关系迁移，不涉及别的场景应用；',
            '帮卖团长收到通知后，可以自行选择是否迁移，以及是否保留原账号的帮卖关系；',
            '迁移不涉及原账号帮卖关系之外的逻辑的调整，不影响管理员等关系；如原账号帮卖有专属帮卖佣金等设置，迁移至新账号需重新设置；',
            '原专属帮卖、普通帮卖迁移后，统一为新账号的普通帮卖；',
            '仅允许绑定1个新号，且绑定后不支持修改；仅支持发起迁移1次；绑定后只支持原账号迁移至新账号，不支持新号迁移原账号；'
        ]
    },
    methods: {
        onLoad() {
            (0, i.g2)();
            this.IB();
        },
        IB: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.$baseRequest(t({}, n)).catch(i.e), function (t) {
                if (null == t ? void 0 : t.result) {
                    that.IC(t.result);
                }
            });
        }),
        IC(t) {
            var {
                scene: e,
                bindId: i = '',
                totalCnt: a = 0,
                originName: r = '',
                originProfile: n = '',
                targetName: s = '',
                targetProfile: o = '',
                lastBindTime: l = '',
                lastOriginName: m = '',
                bindGap: p = 0
            } = t;
            var v = Number(e);
            var f = b[v] || d;
            this.s(
                {
                    bindId: i,
                    helpSellCount: a,
                    originProfile: n,
                    originName: r,
                    targetProfile: o,
                    targetName: s,
                    bindDate: l,
                    bindNickname: m,
                    bindGap: p || 3,
                    migrateState: f,
                    isStarted: f === c || f === h,
                    cooling: 5 === v,
                    activeTab: u,
                    emptyText: g[u],
                    captainList: [],
                    visibleList: [],
                    recordLastId: 0,
                    listHasMore: true,
                    listLoading: false,
                    listLoadError: false,
                    expanded: false,
                    showExpand: false
                },
                () => {
                    if (5 === v) {
                        this.ID();
                    }
                }
            );
            (f !== c && f !== h) || this.IL(true);
        },
        ID() {
            var { bindDate: t, bindNickname: e, bindGap: i } = this;
            var a = i || 3;
            this.$showModal({
                title: '温馨提示',
                content: '识别到您' + t + '与“' + e + '”账号绑定，绑定后' + a + '个月内不支持新的绑定和帮卖迁移，感谢您的理解',
                showCancel: false,
                confirmText: '确定',
                showClose: true
            });
        },
        IE: (0, i._)(function () {
            var that = this;
            if (that.cooling) that.ID();
            else if (that.migrateState !== l) {
                if (that.migrateState === d) {
                    return (0, i.f)(that.IF(), function (e) {
                        if (e) {
                            that.s({
                                showInviteDialog: true
                            });
                        }
                    });
                }
            } else {
                that.s({
                    showMigrateConfirm: true
                });
            }
        }),
        IF: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$generalShareTicket({
                        data: {
                            shareScene: 132
                        },
                        noErrorToast: false
                    })
                    .catch(i.e),
                function (e) {
                    var { ticket: a = '', imageUrl: r = '' } = (0, i.k)(e || {}, 'result') || {};
                    if (!a) {
                        return false;
                    }
                    var n =
                        (function (t) {
                            if (void 0 === t) {
                                t = '';
                            }
                            var e = Array.from(t || '团长');
                            return e.length > 4 ? e.slice(0, 4).join('') + '...' : e.join('');
                        })(that.originName) + '邀请你和TA账号绑定';
                    that.s({
                        inviteTicket: a,
                        inviteShareImage: r,
                        inviteShareTitle: n
                    });
                    return (0, i.f)(
                        that.$prepareShare(
                            {
                                card: {
                                    title: n,
                                    imageUrl: r,
                                    path: i.L.captain,
                                    params: {
                                        need_query_bind_relation: a,
                                        user_no: that.$getCurrentUserNo()
                                    }
                                }
                            },
                            132
                        ),
                        function () {
                            return true;
                        }
                    );
                }
            );
        }),
        onShareAppMessage() {
            return this.$share({
                type: 132,
                defaultShareInfo: {
                    title: this.inviteShareTitle,
                    imageUrl: this.inviteShareImage,
                    path: i.L.captain,
                    params: {
                        need_query_bind_relation: this.inviteTicket,
                        user_no: this.$getCurrentUserNo()
                    }
                }
            });
        },
        IG() {
            this.s({
                showInviteDialog: false
            });
        },
        IH() {
            this.s({
                showMigrateConfirm: false
            });
        },
        II: (0, i._)(function () {
            var that = this;
            var { bindId: a, submitting: r } = that;
            if (a && !r) {
                that.s({
                    submitting: true
                });
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, o),
                                {},
                                {
                                    data: {
                                        bindId: a
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (t) {
                        that.s({
                            submitting: false
                        });
                        if (t) {
                            var { total: i = that.helpSellCount } = (null == t ? void 0 : t.result) || {};
                            that.s({
                                migrateState: c,
                                isStarted: true,
                                showMigrateConfirm: false,
                                activeTab: u,
                                emptyText: g[u],
                                helpSellCount: i,
                                waitCnt: i,
                                finishCnt: 0,
                                captainList: [],
                                visibleList: [],
                                recordLastId: 0,
                                listHasMore: true,
                                expanded: false,
                                showExpand: false
                            });
                            that.$showToast({
                                title: '迁移通知已发送至所有帮卖团长'
                            });
                            that.IL(true);
                        }
                    }
                );
            }
        }),
        handleSwitchTab(t) {
            var { tab: e } = (0, i.g)(t);
            if (e && e !== this.activeTab) {
                this.s({
                    activeTab: e,
                    emptyText: g[e],
                    captainList: [],
                    visibleList: [],
                    recordLastId: 0,
                    listHasMore: true,
                    listLoadError: false,
                    listLoading: false,
                    expanded: false,
                    showExpand: false
                });
                this.IL(true);
            }
        },
        IJ(t) {
            var { userNo: e } = (0, i.g)(t);
            if (e) {
                (0, i.O)({
                    url: i.L.captain,
                    params: {
                        user_no: e
                    }
                });
            }
        },
        handleExpand() {
            this.s({
                expanded: true,
                showExpand: false,
                visibleList: this.captainList
            });
            this.IL();
        },
        handleLoadMore() {
            return this.IL();
        },
        IK(t) {
            var { expanded: e, listHasMore: i } = this;
            var a = e ? t : t.slice(0, 20);
            this.s({
                captainList: t,
                visibleList: a,
                showExpand: !e && (i || t.length > 20)
            });
        },
        IL: (0, i._)(function (e) {
            if (void 0 === e) {
                e = false;
            }
            var that = this;
            var { listLoading: r, listHasMore: n, activeTab: o, bindId: d } = that;
            if (d && !r && (e || n)) {
                that.s({
                    listLoading: true,
                    listLoadError: false
                });
                var l = o;
                var c = e ? 0 : that.recordLastId;
                var h = l === u ? 1 : 0;
                return (0, i.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, s),
                                {},
                                {
                                    data: {
                                        bindId: d,
                                        type: h,
                                        lastId: c,
                                        pageSize: 20
                                    }
                                }
                            )
                        )
                        .catch(i.e),
                    function (t) {
                        if (l === that.activeTab) {
                            if (t) {
                                var i = (null == t ? void 0 : t.result) || {};
                                var { recordList: r = [], finishCnt: n = that.finishCnt, waitCnt: s = that.waitCnt, hasMore: o, lastId: d } = i;
                                var c = e ? r : that.captainList.concat(r);
                                that.s({
                                    finishCnt: n,
                                    waitCnt: s,
                                    helpSellCount: that.helpSellCount || n + s,
                                    recordLastId: d || 0,
                                    listHasMore: !!o,
                                    listLoading: false
                                });
                                that.IK(c);
                            } else {
                                that.s({
                                    listLoading: false,
                                    listLoadError: true
                                });
                            }
                        }
                    }
                );
            }
        })
    }
});
</script>
<style>
page {
    background-color: #f0f0f0;
}
.erg {
    padding-bottom: 24rpx;
}
.erh {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    padding: 40rpx 32rpx 32rpx;
}
.erh .eri {
    color: #151516;
    font-size: 36rpx;
    font-weight: 500;
    line-height: 1.2;
    text-align: center;
}
.erh .erj {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
    text-align: center;
}
.erh .erk {
    align-items: flex-start;
    display: flex;
    justify-content: center;
    margin-top: 32rpx;
}
.erh .ctz {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 248rpx;
}
.erh .cbu {
    color: #58595b;
    font-size: 26rpx;
    line-height: 1.2;
    margin-top: 16rpx;
    max-width: 248rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.erl {
    height: 136rpx;
    width: 196rpx;
}
.erm {
    background-color: #f0f0f0;
    border-radius: 8rpx;
    height: 112rpx;
    width: 112rpx;
}
.ern {
    height: 72rpx;
    margin: 20rpx 0 0;
    width: 122rpx;
}
.dah {
    background-color: #fff;
    margin-top: 24rpx;
    padding: 32rpx;
}
.dah .b3l {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
    line-height: 1;
}
.ero {
    overflow: hidden;
    padding: 0;
}
.ero .h6 {
    border-bottom: 1rpx solid #f4f4f4;
    display: flex;
}
.ero .a1f {
    align-items: center;
    display: flex;
    flex: 1;
    height: 96rpx;
    justify-content: center;
    position: relative;
}
.ero .erp {
    color: #58595b;
    font-size: 32rpx;
    font-weight: 500;
    line-height: 1;
}
.ero .erq .erp {
    color: var(--theme-color-green, #07c160);
}
.ero .erq::after {
    background-color: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 156rpx;
}
.ero .err {
    align-items: center;
    background-color: #fff9e4;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: center;
    line-height: 36rpx;
    padding: 0 24rpx;
    text-align: center;
}
.ero .ers {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    margin-bottom: -24rpx;
    padding: 16rpx 24rpx 0;
}
.ero .ert {
    margin-bottom: 32rpx;
    margin-right: 24rpx;
    width: 121rpx;
}
.ero .ert:nth-child(5n) {
    margin-right: 0;
}
.ero .bn- {
    align-items: center;
    border-top: 1rpx solid #f4f4f4;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 78rpx;
    justify-content: center;
    line-height: 1;
}
.ero .a9p {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    padding: 80rpx 0 140rpx;
    text-align: center;
}
.eru .erv {
    display: flex;
    margin-top: 32rpx;
}
.eru .erw {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    position: relative;
}
.eru .erx {
    border-top: 4rpx dashed #d7f5e5;
    left: calc(-50% + 46rpx);
    position: absolute;
    top: 44rpx;
    width: calc(100% - 92rpx);
}
.eru .ery {
    color: #151516;
    font-size: 28rpx;
    line-height: 1.2;
    margin-top: 16rpx;
    white-space: nowrap;
}
.erz {
    height: 92rpx;
    width: 92rpx;
}
.c0c {
    height: 26rpx;
    margin-left: 14rpx;
    width: 16rpx;
}
.er0 {
    padding-bottom: 40rpx;
}
.er0 .ai2 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 48rpx;
    margin-top: 24rpx;
}
</style>
