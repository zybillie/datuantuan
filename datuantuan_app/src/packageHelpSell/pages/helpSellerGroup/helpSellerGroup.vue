<template>
    <view class="placeholder">页面模板待修复</view>
    </template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
require('../../../n/bh/a');
(0, a.p)({
    behaviors: [r.aQ, t.a],
    pageProperties: r.aR,
    pageNumber: 1,
    data: {
        createOrModify: false,
        groupId: '',
        allGroupList: [],
        groupName: '',
        total: 0,
        deleteCount: 0,
        oldGroupName: '',
        showSelectPanel: false,
        groupMembersList: [],
        hasMore: false,
        newAddList: [],
        statusMap: {},
        STATUS: r.aS,
        showGroupListPanel: false,
        targetGroupId: ''
    },
    onLoad() {
        this.loadFollowerGroup({
            isFirst: true
        });
    },
    loadFollowerGroup: (0, t._)(function (a) {
        if (void 0 === a) {
            a = {};
        }
        var that = this;
        if (a.isFirst) {
            that.$showLoading({
                title: '加载中'
            });
        }
        return (0, t.f)(
            (0, t.b)(r.aT).catch(() => {}),
            function (r) {
                if (r && r.result) {
                    var { ownerGroupVolist: s = [] } = r.result;
                    that.setData({
                        allGroupList: s.map((a) =>
                            e(
                                e({}, a),
                                {},
                                {
                                    groupName: (0, t.eK)(a.groupName, 20)
                                }
                            )
                        )
                    });
                }
                if (a.isFirst) {
                    that.$hideLoading();
                }
            }
        );
    }),
    goGroupDetail: (0, t._)(function (e) {
        var that = this;
        var { index: o } = (0, t.g)(e);
        var { groupId: s, groupName: i, total: u } = that.allGroupList[o] || {};
        that.$click({
            page_el_sn: r.aU.lookEle
        });
        return (0, t.f)(
            that.$setDataAsync({
                groupId: s,
                total: u,
                oldGroupName: i,
                groupName: i,
                createOrModify: true
            }),
            function () {
                uni.pageScrollTo({
                    scrollTop: 0
                });
                if (-1 !== s) {
                    that.pageNumber = 1;
                    that.loadGroupMembers();
                }
            }
        );
    }),
    loadGroupMembers: (0, t._)(function () {
        var that = this;
        var { groupId: o, groupMembersList: s } = that;
        if (o) {
            that.setData({
                isLoading: true
            });
            var i = that.pageNumber;
            return (0, t.f)(
                (0, t.b)(
                    e(
                        e({}, r.aV),
                        {},
                        {
                            data: {
                                group_id: o,
                                page_number: i,
                                page_size: 10
                            }
                        }
                    )
                ).catch(() => {}),
                function (e) {
                    if (e && e.result) {
                        that.pageNumber++;
                        var r = ((0, t.k)(e || {}, 'result.helpSellInfoVolist') || []).map((e) => ((e.helpSellOrderAmtYuan = t.N.price(e.helpSellOrderAmt, 100)), e));
                        that.setData({
                            groupMembersList: 1 === i ? r : s.concat(r),
                            hasMore: r.length > 0,
                            isLoading: false
                        });
                    } else {
                        that.setData({
                            isLoading: false
                        });
                    }
                }
            );
        }
    }),
    delete: (0, t._)(function () {
        var that = this;
        var { groupId: o } = that;
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, r.aW),
                    {},
                    {
                        data: {
                            group_id: o
                        }
                    }
                )
            ).catch(() => {}),
            function (e) {
                if (e && e.success) {
                    that.initData();
                    that.closeModal();
                    that.loadFollowerGroup();
                    that.showToast({
                        title: '删除成功'
                    });
                }
            }
        );
    }),
    closeModal() {
        this.setData({
            showSelectPanel: false,
            showDeleteModal: false,
            showBackModal: false
        });
    },
    openDeleteModal() {
        this.setData({
            showDeleteModal: true
        });
    },
    changeGroupName(e) {
        var { value: t } = e.detail;
        this.setData({
            groupName: t
        });
    },
    openSelectPanel(e) {
        var { create: a } = (0, t.g)(e);
        this.setData({
            showSelectPanel: true,
            isNewGroup: !!a
        });
        if (a) {
            this.initData();
            this.$click({
                page_el_sn: r.aU.createEle
            });
        }
    },
    deleteGrouped(e) {
        var { index: a } = (0, t.g)(e);
        var { statusMap: o, groupMembersList: s, deleteCount: i } = this;
        var { userNo: u } = s[a] || {};
        o[u] = r.aS.DEL;
        this.setData({
            statusMap: o,
            deleteCount: i + 1
        });
    },
    deleteNewAdd(e) {
        var { index: a } = (0, t.g)(e);
        var { statusMap: r, newAddList: o } = this;
        var { userNo: s } = o[a] || {};
        delete r[s];
        var i = o.filter((e) => e.userNo !== s);
        this.setData({
            newAddList: i,
            statusMap: r
        });
    },
    selectSeller(e) {
        var { curSelectMap: t = {} } = e.detail;
        var { newAddList: a, statusMap: o, isNewGroup: s, groupMembersList: i } = this;
        var u = Object.entries(t)
            .map((e) => {
                var [t, a] = e;
                var { selectStatus: r } = a;
                if (r) {
                    o[t] = r;
                }
                return a;
            })
            .filter((e) => e.selectStatus === r.aS.ADD);
        this.setData({
            newAddList: a.concat(u),
            statusMap: o,
            deleteCount: Object.values(o).filter((e) => e === r.aS.DEL).length,
            createOrModify: true,
            showSelectPanel: false,
            groupMembersList: s ? [] : i
        });
    },
    submit: (0, t._)(function () {
        var a = false;
        var that = this;
        var { groupId: s, newAddList: i, statusMap: u, groupName: l } = that;
        if (l) {
            var n;
            var d = i.map((e) => e.userNo);
            return (0, t.d)(
                function () {
                    if (s) {
                        var i = Object.entries(u)
                            .filter((e) => {
                                var [t, a] = e;
                                return a === r.aS.DEL;
                            })
                            .map((e) => e[0]);
                        return (0, t.f)(
                            (0, t.b)(
                                e(
                                    e({}, r.aX),
                                    {},
                                    {
                                        data: {
                                            group_id: s,
                                            group_name: l,
                                            add_user_no_list: d,
                                            delete_user_no_list: i
                                        }
                                    }
                                )
                            ).catch(() => {}),
                            function (e) {
                                n = e;
                            }
                        );
                    }
                    if (!d.length) {
                        var p = that.showToast({
                            title: '请选择要分组的帮卖团长'
                        });
                        a = true;
                        return p;
                    }
                    return (0, t.f)(
                        (0, t.b)(
                            e(
                                e({}, r.aY),
                                {},
                                {
                                    data: {
                                        group_name: l,
                                        user_no_list: d
                                    }
                                }
                            )
                        ).catch(() => {}),
                        function (e) {
                            n = e;
                        }
                    );
                },
                function (e) {
                    if (a) {
                        return e;
                    }
                    if (n && n.success) {
                        that.loadFollowerGroup();
                        that.initData();
                        that.showToast({
                            title: '保存成功'
                        });
                    }
                }
            );
        }
        that.showToast({
            title: '请输入分组名称'
        });
    }),
    showToast(e) {
        var { title: a } = e;
        (0, t.h)({
            title: a,
            icon: 'none'
        });
    },
    handleBack() {
        var { oldGroupName: e, groupName: a, newAddList: r, statusMap: o, createOrModify: s } = this;
        s
            ? a !== e || r.length || Object.keys(o).length
                ? this.setData({
                      showBackModal: true
                  })
                : this.setData({
                      createOrModify: false
                  })
            : (0, t.dy)();
    },
    back() {
        this.closeModal();
        this.initData();
    },
    initData() {
        this.setData({
            createOrModify: false,
            groupId: '',
            newAddList: [],
            total: 0,
            deleteCount: 0,
            statusMap: {},
            groupName: '',
            oldGroupName: '',
            targetGroupId: ''
        });
    },
    handleSetMemberGroup() {
        var { curSelectSize: e } = this;
        if (e <= 0) {
            return this.$showToast({
                title: '请选择帮卖团长'
            });
        }
        this.setData({
            showGroupListPanel: true
        });
    },
    handleChangeTargetGroupId(e) {
        var { id: a } = (0, t.g)(e);
        this.setData({
            targetGroupId: a
        });
    },
    handleChooseGroup: (0, t._)(function () {
        var that = this;
        var { targetGroupId: o, allGroupList: s, curSelectMap: i } = that;
        if (!o) {
            return that.$showToast({
                title: '请选择分组'
            });
        }
        var u = s.findIndex((e) => e.groupId === o);
        return (0, t.D)(function () {
            if (u >= 0) {
                var { groupId: o, groupName: l } = s[u];
                that.$showLoading();
                return (0, t.f)(
                    (0, t.b)(
                        e(
                            e({}, r.aX),
                            {},
                            {
                                data: {
                                    group_id: o,
                                    group_name: l,
                                    add_user_no_list: Object.keys(i),
                                    delete_user_no_list: []
                                }
                            }
                        )
                    ).then(() => {
                        that.$showToast({
                            title: '设置成功'
                        });
                        var e = that.zpSelectComponent('#selectUnGroupHelpSellList');
                        if (e) {
                            e.reloadList().then(function (e) {
                                var { total: t } = void 0 === e ? {} : e;
                                var { createOrModify: r, groupId: o } = that;
                                if (void 0 !== t && r && -1 === o) {
                                    that.setData({
                                        total: t
                                    });
                                }
                            });
                        }
                        that.setData({
                            showGroupListPanel: false,
                            curSelectMap: {},
                            targetGroupId: '',
                            curSelectSize: 0
                        });
                        that.loadFollowerGroup();
                    }),
                    function () {
                        that.$hideLoading();
                    }
                );
            }
        });
    })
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
.byq .euv {
    background-color: #fff;
    padding: 0 32rpx;
    width: 100%;
}
.byq .euv .euw {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
}
.byq .euv .euw .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
}
.byq .euv .euw .bld {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    font-weight: 400;
    height: 56rpx;
    line-height: 56rpx;
    padding: 0 18rpx;
}
.byq .euv .p6 {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
}
.byq .euv .p6 .aiz {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 42rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.byq .euv .p6 .a34 {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    margin-left: 12rpx;
}
.byq .euv .p6 .a34 .c3v {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
}
.byq .euv .p6 .a34 .eux {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2d03.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
.byq .euy {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-top: 496rpx;
}
.byq .euy .k1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ff48.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 260rpx;
    width: 260rpx;
}
.byq .euy .bm2 {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 26rpx;
}
.byq .euy .bld {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    font-weight: 400;
    height: 60rpx;
    line-height: 60rpx;
    margin-top: 40rpx;
    padding: 0 28rpx;
}
.duo {
    align-items: center;
    background: #fff;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    padding: 0 12rpx 0 32rpx;
}
.duo .dl {
    color: #151516;
    font-weight: 500;
}
.duo .cx1 {
    color: #58595b;
    flex: 1;
    margin-left: 40rpx;
    width: 560rpx;
}
.duo .euz {
    color: #9c9c9c;
}
.c3y {
    background: #fff;
    margin-top: 24rpx;
}
.c3y .eu0 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.c3y .eu0 .l4 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 500;
}
.c3y .eu0 .eu1 {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    font-weight: 400;
    height: 56rpx;
    line-height: 56rpx;
    padding: 0 18rpx;
}
.c3y .eu2 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
    position: relative;
}
.c3y .eu2:last-child {
    border-bottom: none;
}
.c3y .eu2 .b34 {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
    position: absolute;
    right: 32rpx;
    top: 32rpx;
}
.cy5 {
    background: #fff;
    bottom: 0;
    box-shadow: 0rpx -1px 0rpx 0rpx rgba(0, 0, 0, 0.03);
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 11;
}
.cy5 .jr {
    justify-content: space-between;
    padding: 24rpx;
}
.cy5 .jr,
.cy5 .jr .dph {
    align-items: center;
    display: flex;
}
.cy5 .jr .dph {
    color: #9c9c9c;
    flex-direction: column;
    font-size: 22rpx;
    line-height: 1;
    margin-right: 24rpx;
    width: 140rpx;
}
.cy5 .jr .dph::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/41b7.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 48rpx;
    margin-bottom: 8rpx;
    width: 48rpx;
}
.cy5 .jr .btn {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    flex: 1;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.cy5 .jr .hk {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
.cy5 .jr .hk.eu3 {
    width: 702rpx;
}
.eu4,
.tt {
    background-color: #fff;
}
.eu4 .arz {
    height: 496rpx;
}
.eu4 .aiz {
    margin-left: 24rpx;
}
.eu4 .group-item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    line-height: 36rpx;
    min-height: 96rpx;
    padding: 30rpx 32rpx;
}
</style>
