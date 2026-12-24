<template>
    <view>
        <r style="display: contents">
            <el usePlace title="管理供货团长"></el>
            <v class="b69">
                <v class="bww">
                    <v class="ezd">可帮卖供货团长数上限{{ cntLimit }}，当前已有{{ auditOwnerCnt + ownerCnt }}（我的供货团长{{ ownerCnt }}，申请中{{ auditOwnerCnt }}）</v>
                    <v class="b9t">
                        <v class="e2d">管理供货团长数量：</v>
                        <v>1. 删除不常帮卖的供货团长或者撤销长时间未通过的申请</v>
                        <v>
                            2. 提升带货等级，增加可帮卖供货团长数量
                            <text @tap="goToCargoGrade" class="e2e">去提升等级</text>
                        </v>
                    </v>
                </v>
                <v class="tab-wrap">
                    <v @tap.native="changeTab($event, { type: TAB_MAP.HAS })" class="tab-item" :data-type="TAB_MAP.HAS">
                        <v :class="'a1f ' + (activeTab === TAB_MAP.HAS ? 'a0l' : '')">
                            我的供货
                            <text class="e2c">({{ ownerCnt > 99 ? '99+' : ownerCnt }})</text>
                        </v>
                    </v>
                    <v @tap.native="changeTab($event, { type: TAB_MAP.APPLY })" class="tab-item" :data-type="TAB_MAP.APPLY">
                        <v :class="'a1f ' + (activeTab === TAB_MAP.APPLY ? 'a0l' : '')">
                            申请中
                            <text class="e2c">({{ auditOwnerCnt > 99 ? '99+' : auditOwnerCnt }})</text>
                        </v>
                    </v>
                    <v @tap.native="changeTab($event, { type: TAB_MAP.NOT })" class="tab-item" :data-type="TAB_MAP.NOT">
                        <v :class="'a1f ' + (activeTab === TAB_MAP.NOT ? 'a0l' : '')">
                            申请未通过
                            <text class="e2c">({{ refuseOwnerCnt > 99 ? '99+' : refuseOwnerCnt }})</text>
                        </v>
                    </v>
                </v>
                <block v-if="listData.length">
                    <e useNew :log="activeTab === TAB_MAP.HAS ? 7615307 : 7615308">
                        <s @loadMore="loadSupplyerData" :hasMore="hasMore" :loading="loading" :rootMargin="400">
                            <v
                                @tap.native="changeSelect($event, { userNo: item.ownerUserNo })"
                                class="e2f"
                                :data-user-no="item.ownerUserNo"
                                v-for="(item, index) in listData"
                                :key="index"
                            >
                                <v class="d_h">
                                    <m :select="selectMap[item.ownerUserNo]"></m>
                                </v>

                                <j externalClass="h" :src="item.avatar"></j>

                                <v class="f6">
                                    <v class="ahj">
                                        <v class="j2">
                                            {{ item.nickName }}
                                            <text v-if="item.remark">({{ item.remark }})</text>
                                        </v>
                                        <v class="dl" v-if="activeTab === TAB_MAP.HAS">{{ item.timeSpan ? item.timeSpan + '帮卖' : '从未帮ta卖过' }}</v>
                                        <v class="dl" v-else>{{ item.timeSpan }}申请帮卖</v>
                                    </v>
                                    <v class="g5" v-if="activeTab === TAB_MAP.HAS">
                                        帮卖金额：
                                        <text>¥{{ item.helpSellOrderAmtYuan }}</text>
                                    </v>
                                    <v class="g5" v-else-if="activeTab === TAB_MAP.NOT && item.refuseReason">未通过原因:{{ item.refuseReason }}</v>
                                </v>
                            </v>
                        </s>
                    </e>
                    <t></t>
                    <v class="aya">
                        <v class="jr">
                            <v @tap.native="handleAllSelect" class="gu">
                                <m :select="allSelect"></m>
                                <v class="b0c">
                                    <text>选择前{{ oneNum }}个</text>
                                </v>
                            </v>
                            <v @tap.native="handleDelete" :class="'btn ' + (selectNum ? '' : 'bk0')" v-if="activeTab === TAB_MAP.HAS">删除({{ selectNum }})</v>
                            <block v-else-if="activeTab === TAB_MAP.APPLY">
                                <v @tap.native="handleDelete" :class="'btn bm1 etn ' + (selectNum ? '' : 'bk0')">撤销申请</v>
                                <v @tap.native="handleSendMessage($event, { action: '提醒' })" :class="'btn bm1 as9 ' + (selectNum ? '' : 'bk0')" data-action="提醒">提醒团长</v>
                            </block>
                            <v
                                @tap.native="handleSendMessage($event, { action: '申请' })"
                                :class="'btn ' + (selectNum ? '' : 'bk0')"
                                data-action="申请"
                                v-else-if="activeTab === TAB_MAP.NOT"
                            >
                                重新申请
                            </v>
                        </v>
                        <t></t>
                    </v>
                </block>
            </v>
            <v class="tt" v-if="!listData.length && !loading && !hasMore">
                <bw hintText="暂无供货团长"></bw>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var l = require('../../$/a5');
var i = require('../../c');
function s(e) {
    var { lstPayTime: l = '', helpSellOrderAmt: i } = e;
    var s = l ? (0, a.ao)((0, a.bW)(l).getTime()) : '';
    return t(
        t({}, e),
        {},
        {
            helpSellOrderAmtYuan: a.N.price(i, 100),
            timeSpan: s
        }
    );
}
class n extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/help_sell/page_query_supply_owner_for_manage',
                    $c: true
                },
                e
            ),
            name: 'SupplyerModel',
            key: 'ownerUserNo',
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 50
        });
        this.showCaptLevelEntry = false;
    }
    formatList(e) {
        var t = e.supplyOwnerManageVos || [];
        this.showCaptLevelEntry = e.showCaptLevelEntry;
        return t.map(s);
    }
}
function r(e) {
    var { createdAt: l, userNo: i, nickname: s } = e;
    var n = l ? (0, a.ao)(l) : '';
    return t(
        t({}, e),
        {},
        {
            timeSpan: n,
            ownerUserNo: i,
            nickName: s
        }
    );
}
class o extends a.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/rec_help_sell/page_query_audit_owner',
                    $c: true
                },
                e
            ),
            name: 'SupplyerAuditModel',
            key: 'userNo',
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 50
        });
    }
    formatList(e) {
        return (e.recAuditOwnerInfoVolist || []).map(r);
    }
}
var u = {
    HAS: 1,
    APPLY: 2,
    NOT: 3
};
(0, l.p)({
    pageProperties: i.bY,
    supplyModel: null,
    suppltyAuditModel: null,
    notSupplyAuditModel: null,
    data: {
        oneNum: 20,
        listData: [],
        loading: true,
        hasMore: false,
        selectNum: 0,
        selectMap: {},
        allSelect: false,
        auditOwnerCnt: 0,
        refuseOwnerCnt: 0,
        cntLimit: 0,
        ownerCnt: 0,
        showCaptLevelEntry: false,
        activeTab: u.HAS,
        TAB_MAP: u
    },
    onLoad() {
        var e = +this.$query.active_tab;
        this._handleChangeTab(Object.values(u).indexOf(e) > -1 ? e : u.HAS);
    },
    initData: (0, a._)(function () {
        var that = this;
        var t = that.getModel();
        that.loadRelaCntWithLimit();
        t.reset();
        that.$showLoading({
            title: '加载中...'
        });
        return (0, a.f)(that.loadSupplyerData().catch(a.e), function () {
            that.$hideLoading();
        });
    }),
    loadRelaCntWithLimit: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.$baseRequest(i.bZ).catch(a.e), function (t) {
            var { result: a } = t || {};
            if (a) {
                var { auditOwnerCnt: l = 0, cntLimit: i = 0, ownerCnt: s = 0, refuseOwnerCnt: n = 0 } = a;
                that.setData({
                    auditOwnerCnt: l,
                    refuseOwnerCnt: n,
                    cntLimit: i,
                    ownerCnt: s
                });
            }
        });
    }),
    getModel() {
        var { activeTab: e } = this;
        return e === u.HAS ? this.getSupplyModel() : e === u.NOT ? this.getNotAuditSupplyModel() : this.getAuditSupplyModel();
    },
    getSupplyModel() {
        this.supplyModel || (this.supplyModel = new n());
        return this.supplyModel;
    },
    getAuditSupplyModel() {
        this.suppltyAuditModel ||
            (this.suppltyAuditModel = new o({
                data: {
                    audit_status: 0
                }
            }));
        return this.suppltyAuditModel;
    },
    getNotAuditSupplyModel() {
        this.notSupplyAuditModel ||
            (this.notSupplyAuditModel = new o({
                data: {
                    audit_status: 2
                }
            }));
        return this.notSupplyAuditModel;
    },
    loadSupplyerData: (0, a._)(function () {
        var that = this;
        var a = that.getModel();
        that.setData({
            loading: true
        });
        return a
            .getNextPage()
            .then((l) => {
                var { list: i = [], isFirstPage: s, abort: n, originList: r = [] } = l;
                if (!n) {
                    var { activeTab: o, listData: c } = that;
                    var p = {};
                    if (s && o === u.HAS) {
                        p.showCaptLevelEntry = a.showCaptLevelEntry;
                    }
                    that.setData(
                        t(
                            {
                                loading: false,
                                listData: (s ? [] : c).concat(i),
                                hasMore: r.length > 0
                            },
                            p
                        )
                    );
                }
            })
            .catch(() => {
                that.setData({
                    loading: false,
                    hasMore: false
                });
            });
    }),
    changeSelect(t) {
        var { userNo: l } = (0, a.g)(t);
        var { selectMap: i, selectNum: s } = this;
        var n = i[l];
        this.setData(e(e({}, 'selectMap.' + l, !n), 'selectNum', n ? s - 1 : s + 1));
    },
    handleAllSelect() {
        var { listData: e, oneNum: t, selectMap: a, allSelect: l } = this;
        if (e.length) {
            e.slice(0, t).forEach((e) => {
                a[e.ownerUserNo] = !l;
            });
            var i = Object.values(a).filter((e) => e).length;
            this.setData({
                selectMap: a,
                selectNum: i,
                allSelect: !l
            });
        } else {
            this.$showToast({
                title: '当前暂无可选择的供货团长'
            });
        }
    },
    handleSendMessage: (0, a._)(function (e) {
        var that = this;
        var { selectMap: l } = that;
        var i = Object.keys(l).filter((e) => l[e]);
        if (that.checkSelectCount()) {
            that.$showLoading();
            that.$baseRequest({
                url: '/api/ktt_gateway/rec_help_sell/update_apply',
                $c: true,
                data: {
                    owner_user_no_list: i
                }
            })
                .then(() => {
                    var { action: l } = (0, a.g)(e);
                    that.$showToast({
                        title: l + '成功'
                    });
                })
                .catch(() => {
                    that.$hideLoading();
                });
            return (0, a.f)();
        }
    }),
    checkSelectCount() {
        var { selectNum: e, activeTab: t } = this;
        return e
            ? !(
                  e > 20 &&
                  t !== u.HAS &&
                  (this.$showToast({
                      title: '撤销申请的团长一次不能超过20个'
                  }),
                  1)
              )
            : (this.$showToast({
                  title: '请选择供货团长'
              }),
              false);
    },
    handleDelete: (0, a._)(function () {
        var that = this;
        var { selectMap: t, selectNum: l, activeTab: i } = that;
        var s = i === u.APPLY;
        that.$click({
            page_el_sn: s ? 7615309 : 7615310
        });
        if (that.checkSelectCount()) {
            return (0, a.f)(
                that.$showModal({
                    content: s ? '确定将这' + l + '个供货团长撤销申请吗？' : '确定将这' + l + '个供货团长删除？',
                    confirmText: s ? '撤销' : '删除',
                    cancelText: '我再想想'
                }),
                function (l) {
                    if (null == l ? void 0 : l.confirm) {
                        that.$showLoading();
                        var i = Object.keys(t).filter((e) => t[e]);
                        var n = s ? '/api/ktt_gateway/rec_help_sell/batch_delete_audit_owner' : '/api/ktt_gateway/help_sell/batch_delete_supply_owner';
                        return (0, a.f)(
                            that
                                .$baseRequest({
                                    url: n,
                                    convertToCamel: true,
                                    data: {
                                        owner_user_no_list: i
                                    }
                                })
                                .catch(a.e),
                            function (t) {
                                if (null == t ? void 0 : t.success) {
                                    return (0, a.f)((0, a.cP)(3000), function () {
                                        that.$hideLoading();
                                        that.$showToast({
                                            title: s ? '撤销申请成功' : '删除成功'
                                        });
                                        that.initData();
                                        that.setData({
                                            selectMap: {},
                                            selectNum: 0,
                                            allSelect: false
                                        });
                                    });
                                }
                                that.$hideLoading();
                            }
                        );
                    }
                }
            );
        }
    }),
    goToCargoGrade() {
        (0, a.O)({
            url: a.L.cargoGrade
        });
    },
    changeTab(e) {
        var { type: t } = (0, a.g)(e);
        if (this.activeTab !== t) {
            this._handleChangeTab(t);
        }
    },
    _handleChangeTab(e) {
        this.setData({
            activeTab: e,
            listData: [],
            selectMap: {},
            selectNum: 0,
            allSelect: false
        });
        this.initData();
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
.e2c {
    font-size: 24rpx;
}
.b69 {
    padding-bottom: 162rpx;
}
.b69 .bww {
    background: #fff;
    margin-bottom: 24rpx;
    padding: 24rpx 32rpx;
}
.b69 .bww .ezd {
    color: #151516;
    font-size: 30rpx;
    line-height: 42rpx;
}
.b69 .bww .ezd text {
    color: #58595b;
}
.b69 .bww .b9t {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-top: 20rpx;
}
.b69 .bww .b9t .e2d {
    color: #58595b;
}
.b69 .bww .b9t .e2e {
    color: var(--theme-color-green, #07c160);
}
.b69 .tab-wrap {
    align-items: center;
    background: #fff;
    display: flex;
    padding: 0 24rpx;
    width: 100%;
}
.b69 .tab-wrap .tab-item {
    flex: 1;
}
.b69 .tab-wrap .a1f,
.b69 .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    justify-content: center;
}
.b69 .tab-wrap .a1f {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
}
.b69 .tab-wrap .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.b69 .tab-wrap .a1f.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.b69 .e2f {
    align-items: flex-start;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.b69 .e2f .d_h {
    align-items: center;
    display: flex;
    height: 76rpx;
}
.b69 .e2f .h {
    border-radius: 8rpx;
    height: 76rpx;
    margin-left: 24rpx;
    width: 76rpx;
}
.b69 .e2f .f6 {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: center;
    margin-left: 20rpx;
    min-height: 76rpx;
}
.b69 .e2f .f6 .ahj {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.b69 .e2f .f6 .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 40rpx;
    max-width: 346rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.b69 .e2f .f6 .dl {
    flex-shrink: 0;
}
.b69 .e2f .f6 .dl,
.b69 .e2f .f6 .g5 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.b69 .e2f .f6 .g5 {
    margin-top: 14rpx;
}
.b69 .e2f .f6 .g5 text {
    color: #ff6722;
}
.aya {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 11;
}
.aya .jr {
    justify-content: space-between;
}
.aya .jr,
.aya .jr .gu {
    align-items: center;
    display: flex;
}
.aya .jr .gu {
    flex: 1;
}
.aya .jr .b0c {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
}
.aya .jr .b0c text {
    margin: 0 16rpx;
}
.aya .jr .b0c image {
    height: 24rpx;
    width: 36rpx;
}
.aya .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 352rpx;
}
.aya .jr .btn.bk0 {
    opacity: 0.4;
}
.aya .jr .btn.bm1 {
    border-radius: 8rpx;
    height: 90rpx;
    margin-left: 24rpx;
    width: 184rpx;
}
.aya .jr .btn.etn {
    background-color: #fff;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
</style>
