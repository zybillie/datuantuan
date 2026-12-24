<template>
    <view>
        <v class="aiy fo">
            <v class="dy">
                <j externalClass="bb8" :src="avatar || followerInfo.avatar">
                    <v :class="'bb9 ' + (followerInfo.isBlacklist ? 'bb_' : '')" v-if="avatarText">{{ avatarText }}</v>
                </j>
                <v class="right">
                    <v class="bb-">
                        <text class="j">{{ nickName || followerInfo.nickName }}</text>
                        <v class="abm ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(followerInfo.vipTagImg) + ');'" v-if="followerInfo.vipTagImg"></v>
                        <v class="abm bb5" v-if="followerInfo.subscribed">订</v>
                        <v class="abm bb7" v-if="followerInfo.isDedicated">专属</v>
                        <v class="abm bb6" v-else-if="followerInfo.isHelpSell && !noShowHelpSellTag">帮</v>
                    </v>
                    <v class="bca">
                        <v class="bcb" v-if="followerInfo.fromRemark">备注：{{ followerInfo.fromRemark }}</v>
                        <v class="bcb v4" v-else>设置备注</v>
                        <v @tap.native="hN($event, { key: 'showRemarkPopup' })" class="bcc" data-key="showRemarkPopup"></v>
                    </v>
                    <v class="bcd bce" v-if="beHelpSellSourceStr">
                        <text>来源：</text>
                        <block v-if="recUserNo">
                            <text>由</text>
                            <v @tap.native.stop.prevent="hR" class="bcf">{{ beHelpSellSourceStr }}</v>
                            <text>推荐</text>
                        </block>
                        <text v-else>{{ beHelpSellSourceStr }}</text>
                    </v>
                    <v @tap.native.stop.prevent="parseEventDynamicCode($event, showMoreApplyRemark ? 'handleShowAll' : '')" class="bcg" v-if="applyRemark">
                        <text>帮卖备注：</text>
                        <text class="bch">{{ applyRemark }}</text>
                        <v class="a4u" v-if="showMoreApplyRemark"></v>
                    </v>
                </v>
            </v>
            <block v-if="!isCaptainFollower && !noShowOperate">
                <v class="bci">
                    <v @tap.native="hM" class="a4p lz" v-if="showCouponBtn">发专属红包</v>
                    <v
                        @tap.native="hH($event, { value: ADMIN_OPERATYION_ID })"
                        :class="'a4p ' + (!followerInfo.isAdmin ? 'lz' : '') + ' ' + (isCaptain || isSelfAdmin ? '' : 'b')"
                        :data-value="ADMIN_OPERATYION_ID"
                    >
                        {{ followerInfo.isAdmin ? '取消' : '设为' }}管理员
                    </v>
                    <v @tap.native="hH($event, { value: HELPSELL_OPERATYION_ID })" :class="'a4p ' + (!followerInfo.isHelpSell ? 'lz' : '')" :data-value="HELPSELL_OPERATYION_ID">
                        {{ followerInfo.isHelpSell ? '取消' : '设为' }}帮卖团长
                    </v>
                    <v @tap.native="hN($event, { key: 'showOperationPanel' })" class="a4p bcj" data-key="showOperationPanel"></v>
                </v>
                <v @tap.native="hP" :class="'m0 ' + (showCouponBtn ? 'bck' : '')" v-if="!isAdminPermPage && followerInfo.isAdmin">
                    <text class="lj">管理员权限</text>
                    <v class="lk">
                        已有{{ adminAuthCnt }}项
                        <v class="bcl" v-if="!isAdminPermPage"></v>
                    </v>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = exports.f = void 0;
var t = require('../../@babel/runtime/a');
var e = require('../../@babel/runtime/w');
var n = require('../../c');
var i = require('./h1.js');
var a = require('./hw.js');
var o = require('./hy.js');
var r = require('./hx.js');
var l = require('./ig.js');
var s = require('./kt.js');
require('../../n/bh/a');
var c = 9999999;
function f(t) {
    if (void 0 === t) {
        t = {};
    }
    return Object.keys(t)
        .filter((e) => t[e].selected)
        .sort();
}
var u = {
    ADMIN_OPERATYION_ID: a.A,
    HELPSELL_OPERATYION_ID: o.H,
    BLACK_OPERATION_ID: r.B,
    followStatData: {
        orderAmount: 0,
        orderAmountBack: 0,
        orderCnt: 0,
        visitCnt: 0,
        bringUserCnt: 0,
        lastBuyTime: '',
        mallPoint: null
    },
    followerUserNo: '',
    isSelfAdmin: false,
    isCaptain: true,
    isCaptainFollower: false,
    canSetBlack: false,
    avatarText: '',
    showRemarkPopup: false,
    showOperationPanel: false,
    showConfirmDialog: false,
    operations: [],
    confirmTextData: {
        title: '',
        contentText: '',
        cancelText: '取消',
        submitText: '确认'
    },
    activeOperation: -1,
    adminAuthCnt: 0,
    permissionVolist: [],
    hasFollerDetailAuth: false,
    freqShowStore: {
        22: false,
        23: false
    },
    followerInfo: void 0,
    showApplyRemarkPanel: false
};
var h = {
    initData: (0, n._)(function (t) {
        var that = this;
        that.hF(t);
        (0, n.i)({
            title: '加载中'
        });
        return (0, n.f)(that.hG(), function () {
            that.hO();
            that.checkFrequencyShow();
            (0, n.j)();
        });
    }),
    hF(t) {
        var e = t;
        var i = !this.$getCurrentProxyUserNo();
        this.setData({
            followerUserNo: e,
            isCaptain: i,
            isCaptainFollower: (i && (0, n.cf)(e)) || this.$getCurrentProxyUserNo() === e,
            isSelfAdmin: this.$getCurrentProxyUserNo() && (0, n.cf)(e)
        });
    },
    hG: (0, n._)(function (t) {
        if (void 0 === t) {
            t = false;
        }
        var a;
        var o = false;
        var that = this;
        return (0, n.n)(
            (0, n.o)(
                function () {
                    return (0, n.f)(
                        (0, n.b)(
                            e(
                                e({}, s.q),
                                {},
                                {
                                    data: {
                                        userNo: that.followerUserNo
                                    }
                                }
                            )
                        ),
                        function (t) {
                            a = t;
                        }
                    );
                },
                function (e) {
                    (0, n.j)();
                    return (function () {
                        if (t) {
                            throw e;
                        }
                        var { errorCode: i, errorMsg: a } = e || {};
                        return (0, n.D)(function () {
                            if (35013 === i || 39000 === i) {
                                var t = '暂无查看权限';
                                if (39000 === i) {
                                    t = '非社群成员，无法查看';
                                }
                                return (0, n.f)(
                                    (0, n.aj)({
                                        title: t
                                    }),
                                    function () {
                                        (0, n.dy)();
                                        o = true;
                                    }
                                );
                            }
                            (0, n.h)({
                                title: a,
                                icon: 'none'
                            });
                        });
                    })();
                }
            ),
            function (t) {
                if (o) {
                    return t;
                }
                var { followerInfo: s = {}, followStatInfo: f = {}, pointMallInfo: u = {}, vipInfo: h = {} } = (a || {}).result || {};
                var d = f.orderAmountUpdateAt && 1000 !== f.orderAmountUpdateAt ? (0, i.f)(f.orderAmountUpdateAt, true) : '暂无';
                var p = u && u.pointMallStatus === l.P.OPEN ? Number(parseFloat(u.point || 0).toFixed()) : null;
                if (p && p > c) {
                    p = c + '+';
                }
                that.setData({
                    followerInfo: e(
                        e({}, s),
                        {},
                        {
                            vipTagImg: (0, n.h4)(h.vipLevel)
                        }
                    ),
                    hasFollerDetailAuth: true,
                    adminAuthCnt: s.adminAuthCnt || 0,
                    avatarText: that.hJ(s),
                    canSetBlack: that.hK(s),
                    operations: that.hI(s),
                    followStatData: {
                        orderAmount: n.N.price(f.orderAmount, 100) || 0,
                        orderAmountBack: n.N.price(f.orderAmountBack, 100) || 0,
                        orderCnt: f.orderCnt || 0,
                        visitCnt: f.visitCnt || 0,
                        bringUserCnt: f.bringUserCnt || 0,
                        lastBuyTime: d,
                        mallPoint: p
                    }
                });
            }
        );
    }),
    hH(t) {
        var { value: e } = (0, n.g)(t);
        var { isCaptain: i, canSetBlack: l, followerInfo: s, isSelfAdmin: c } = this;
        var { isBlacklist: f, isAdmin: u, isHelpSell: h } = s || {};
        switch (e) {
            case a.A:
                if (!i && !c) {
                    return void (0, n.h)({
                        title: '无权限',
                        icon: 'none'
                    });
                }
                if (!u && f) {
                    return void (0, n.h)({
                        title: '请先解除团员的屏蔽状态',
                        icon: 'none'
                    });
                }
                this.setAdmin();
                break;
            case o.H:
                if (!h && f) {
                    return void (0, n.h)({
                        title: '请先解除团员的屏蔽状态',
                        icon: 'none'
                    });
                }
                this.setHelpSell();
                break;
            case r.B:
                if (!l) {
                    return void (0, n.h)({
                        title: '无权限',
                        icon: 'none'
                    });
                }
                if (f) {
                    this.setData({
                        confirmTextData: {
                            title: '取消屏蔽该团员吗？',
                            contentText: '取消屏蔽后该团员可正常查看你的团购，确认取消屏蔽？',
                            cancelText: '关闭',
                            submitText: '取消屏蔽'
                        },
                        showOperationPanel: false,
                        showConfirmDialog: true,
                        activeOperation: r.B
                    });
                } else {
                    if (u || h) {
                        var d = u && h ? '管理员和帮卖团长' : u ? '管理员' : h ? '帮卖团长' : '';
                        return void (
                            d &&
                            (0, n.h)({
                                title: '请先取消团员的' + d + '身份',
                                icon: 'none'
                            })
                        );
                    }
                    this.setData({
                        confirmTextData: {
                            title: '确认屏蔽该团员吗？',
                            contentText: '屏蔽后该团员将无法看到你的所有团购，确认屏蔽？',
                            cancelText: '关闭',
                            submitText: '确认'
                        },
                        showOperationPanel: false,
                        showConfirmDialog: true,
                        activeOperation: r.B
                    });
                }
        }
    },
    setAdmin: (0, n._)(function () {
        var t = false;
        var that = this;
        if (!that.pending) {
            var { isAdmin: a, nickName: o } = that.followerInfo || {};
            return (0, n.d)(
                function () {
                    if (!a && (0, n.k)(that, 'freqShowStore.23')) {
                        return (0, n.f)(
                            that.$showModal({
                                title: '确认将' + (that.nickName || o) + '设为管理员？',
                                content: '管理员可帮助团长完成开团/发货/核销/售后操作（不可提现），具体权限可在【管理员信息】页管理',
                                cancelText: '再想想',
                                confirmText: '设为管理员'
                            }),
                            function (e) {
                                that.hideFrequencyShow(23);
                                (e && e.confirm) || (t = true);
                            }
                        );
                    }
                },
                function (o) {
                    return t
                        ? o
                        : (0, n.G)(
                              (0, n.o)(
                                  function () {
                                      that.pending = true;
                                      return (0, n.f)(
                                          (0, s.s)({
                                              data: {
                                                  userNo: that.followerUserNo,
                                                  op: a ? 0 : 1
                                              }
                                          }),
                                          function () {
                                              var t = e(
                                                  e({}, that.followerInfo),
                                                  {},
                                                  {
                                                      isAdmin: !a
                                                  }
                                              );
                                              that.setData({
                                                  followerInfo: t,
                                                  avatarText: that.hJ(t),
                                                  canSetBlack: that.hK(t),
                                                  operations: that.hI(t)
                                              });
                                              a || that.hO();
                                              that.pending = false;
                                              if (that.tackingInfo) {
                                                  that.$click({
                                                      page_el_sn: a ? that.tackingInfo.CANCEL_ADMIN : that.tackingInfo.SET_ADMIN
                                                  });
                                              }
                                              var { isSelfAdmin: o } = that;
                                              return (0, n.f)(
                                                  (0, n.aj)({
                                                      title: a ? (o ? '您已不是管理员,将切回自己身份' : '管理员身份已取消') : '已设为管理员'
                                                  }),
                                                  function () {
                                                      o
                                                          ? (that.$currentPage && (that.$currentPage.$abortProxyChangeUpdate = true),
                                                            (0, n.iC)(),
                                                            (0, n.bk)({
                                                                url: n.L.personal
                                                            }))
                                                          : that.isAdminPermPage && a && (0, n.dy)();
                                                  }
                                              );
                                          }
                                      );
                                  },
                                  function () {
                                      (0, n.h)({
                                          title: '设置失败，请重试',
                                          icon: 'none'
                                      });
                                      that.pending = false;
                                  }
                              )
                          );
                }
            );
        }
    }),
    setHelpSell: (0, n._)(function () {
        var t = false;
        var that = this;
        if (!that.pending) {
            var { isHelpSell: a, nickName: o, isDedicated: r } = that.followerInfo || {};
            return (0, n.d)(
                function () {
                    return r
                        ? (0, n.f)(
                              that.$showModal({
                                  content: '取消帮卖关系需要先取消专属帮卖团长身份',
                                  confirmText: '去取消',
                                  cancelText: '再想想'
                              }),
                              function (e) {
                                  if (e.confirm) {
                                      (0, n.dz)({
                                          url: n.L.helpSellDetail,
                                          params: {
                                              help_sell_user_no: that.followerUserNo
                                          }
                                      });
                                  }
                                  t = true;
                              }
                          )
                        : a
                        ? (0, n.f)(
                              that.$showModal({
                                  title: '是否取消帮卖团长身份',
                                  content: '解除后该团长将无法为你帮卖，谨慎操作',
                                  confirmText: '确认'
                              }),
                              function (e) {
                                  if (e && e.cancel) {
                                      t = true;
                                  }
                              }
                          )
                        : (function () {
                              if ((0, n.k)(that, 'freqShowStore.22')) {
                                  return (0, n.f)(
                                      that.$showModal({
                                          title: '确认将' + (that.nickName || o) + '设为帮卖团长？',
                                          content: '帮卖团长可以看到商品的帮卖价格与帮卖佣金，帮你卖货，并为你推荐更多帮卖团长',
                                          cancelText: '再想想',
                                          confirmText: '设为帮卖团长'
                                      }),
                                      function (e) {
                                          that.hideFrequencyShow(22);
                                          (e && e.confirm) || (t = true);
                                      }
                                  );
                              }
                          })();
                },
                function (o) {
                    return t
                        ? o
                        : (0, n.G)(
                              (0, n.o)(
                                  function () {
                                      that.pending = true;
                                      return (0, n.f)(
                                          (0, s.a)({
                                              data: {
                                                  userNo: that.followerUserNo,
                                                  op: a ? 0 : 1
                                              }
                                          }),
                                          function () {
                                              var t = e(
                                                  e({}, that.followerInfo),
                                                  {},
                                                  {
                                                      isHelpSell: !a
                                                  }
                                              );
                                              that.setData({
                                                  followerInfo: t,
                                                  avatarText: that.hJ(t)
                                              });
                                              that.pending = false;
                                              (0, n.h)({
                                                  title: a ? '帮卖团长身份已取消' : '已设为帮卖团长',
                                                  icon: 'none'
                                              });
                                              n.J.triggerOnce(213, a);
                                              if (that.tackingInfo) {
                                                  that.$click({
                                                      page_el_sn: a ? that.tackingInfo.CANCEL_HELPSELL : that.tackingInfo.SET_HELPSELL
                                                  });
                                              }
                                          }
                                      );
                                  },
                                  function (t) {
                                      var { errorMsg: e } = t;
                                      (0, n.h)({
                                          title: e || '设置失败，请重试',
                                          icon: 'none'
                                      });
                                      that.pending = false;
                                  }
                              )
                          );
                }
            );
        }
    }),
    setBlackList: (0, n._)(function () {
        var that = this;
        if (!that.pending && that.canSetBlack) {
            var { isBlacklist: i } = that.followerInfo || {};
            return (0, n.G)(
                (0, n.o)(
                    function () {
                        that.pending = true;
                        return (0, n.f)(
                            (0, s.b)({
                                data: {
                                    userNo: that.followerUserNo,
                                    op: i ? 0 : 1
                                }
                            }),
                            function () {
                                var a = e(
                                    e({}, that.followerInfo),
                                    {},
                                    {
                                        isBlacklist: !i
                                    }
                                );
                                that.setData({
                                    followerInfo: a,
                                    avatarText: that.hJ(a),
                                    operations: that.hI(a),
                                    showConfirmDialog: false
                                });
                                that.pending = false;
                                (0, n.h)({
                                    title: i ? '已取消屏蔽' : '屏蔽成功',
                                    icon: 'none'
                                });
                                if (that.tackingInfo) {
                                    that.$click({
                                        page_el_sn: i ? that.tackingInfo.CANCEL_BLACKLIST : that.tackingInfo.SET_BLACKLIST
                                    });
                                }
                            }
                        );
                    },
                    function () {
                        (0, n.h)({
                            title: '屏蔽失败，请重试',
                            icon: 'none'
                        });
                        that.pending = false;
                    }
                )
            );
        }
    }),
    setRemark: (0, n._)(function (t) {
        var that = this;
        var { value: a = '' } = (0, n.g)(t);
        if (!that.pending) {
            return (0, n.G)(
                (0, n.o)(
                    function () {
                        that.pending = true;
                        return (0, n.f)(
                            (0, s.c)({
                                data: {
                                    userNo: that.followerUserNo,
                                    remark: a
                                }
                            }),
                            function () {
                                that.setData({
                                    followerInfo: e(
                                        e({}, that.followerInfo),
                                        {},
                                        {
                                            fromRemark: a
                                        }
                                    ),
                                    showRemarkPopup: false
                                });
                                that.pending = false;
                                if (that.tackingInfo) {
                                    that.$click({
                                        page_el_sn: that.tackingInfo.SET_REMARK
                                    });
                                }
                            }
                        );
                    },
                    function () {
                        that.pending = false;
                    }
                )
            );
        }
    }),
    hI(t) {
        var { isBlacklist: e, isAdmin: n } = t;
        return [
            {
                value: r.B,
                label: e ? '取消屏蔽' : '屏蔽该团员',
                disabled: !this.hK({
                    isAdmin: n
                })
            }
        ];
    },
    hJ(t) {
        var { isBlacklist: e, isAdmin: n } = t;
        return e ? '已屏蔽' : this.isCaptainFollower ? '团长' : n ? '管理员' : '';
    },
    hK(t) {
        var { isAdmin: e } = t;
        var { isCaptain: n, followerUserNo: i } = this;
        return n || (this.$getCurrentProxyUserNo() !== i && !e);
    },
    hL() {
        var { activeOperation: t } = this;
        if (t === r.B) {
            this.setBlackList();
        }
    },
    hM() {
        this.$click({
            page_el_sn: 5446408
        });
        this.setData({
            showCouponSetDialog: true
        });
    },
    hN(e) {
        var { key: i } = (0, n.g)(e);
        if (i) {
            var a = this[i];
            this.setData(t({}, i, !a));
            'showOperationPanel' !== i ||
                a ||
                (this.tackingInfo &&
                    this.$click({
                        page_el_sn: this.tackingInfo.MORE_OPERATION
                    }));
        }
    },
    hO: (0, n._)(function () {
        var that = this;
        var { followerInfo: e = {}, isCaptain: i, followerUserNo: a } = that;
        if (i && e.isAdmin) {
            return (0, n.f)(
                (0, s.g)({
                    data: {
                        followerUserNo: a
                    }
                }).catch(() => {}),
                function (e) {
                    var { result: n } = e || {};
                    if (n && Array.isArray(n.permissionVolist)) {
                        var { permissionVolist: i = [] } = n;
                        i = i.filter((t) => 'view_helpsellbonus' !== t.permissionCode);
                        that.setData(
                            {
                                adminAuthCnt: i.filter((t) => t.selected).length
                            },
                            () => {
                                if (that.setPermissionlistCallback) {
                                    that.setPermissionlistCallback(i);
                                }
                            }
                        );
                    }
                }
            );
        }
    }),
    cancelAdminPermEditSave() {},
    hP() {
        var { isCaptain: t } = this;
        t
            ? (this.cancelAdminPermEditSave && this.cancelAdminPermEditSave(),
              (this.cancelAdminPermEditSave = n.J.listenOnce(186, (t) => {
                  var { permissionMap: e = {} } = t;
                  this.setData({
                      adminAuthCnt: f(e).length
                  });
              })),
              this.tackingInfo &&
                  this.$click({
                      page_el_sn: this.tackingInfo.GOTO_AUTHPERMS
                  }),
              (0, n.O)({
                  url: n.L.setAdminPerm,
                  params: {
                      user_no: this.followerUserNo
                  }
              }))
            : (0, n.h)({
                  title: '无权限',
                  icon: 'none'
              });
    },
    hQ(t) {
        this.setData({
            adminAuthCnt: t
        });
    },
    handleShowAll() {
        this.setData({
            showApplyRemarkPanel: !this.showApplyRemarkPanel
        });
    },
    hR() {
        var { recUserNo: t } = this;
        (0, n.O)({
            url: n.L.helpSellDetail,
            params: {
                help_sell_user_no: t
            }
        });
    }
};
exports.g = e(
    {
        data: u
    },
    h
);
exports.f = (0, n.b$)({
    d: u,
    m: h,
    initProperties: {
        pending: void 0,
        tackingInfo: void 0
    }
});
</script>
<style></style>
