<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" title="管理员信息"></el>
            <v class="be5">
                <!-- parse <include src="../../$/ku.wxml"></include> -->
                <block>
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
                                <v
                                    @tap.native="hH($event, { value: HELPSELL_OPERATYION_ID })"
                                    :class="'a4p ' + (!followerInfo.isHelpSell ? 'lz' : '')"
                                    :data-value="HELPSELL_OPERATYION_ID"
                                >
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
                </block>
                <v class="gk">
                    <v class="sticky-area" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx'">
                        <v class="fo">
                            <text>权限设置</text>
                            <v @tap.native="Yp" class="x4" v-if="needSave">保存权限</v>
                        </v>
                    </v>
                    <v class="bk6">
                        <v class="ciu" v-for="(item, index) in permissionIdList" :key="index">
                            <v class="t">
                                <v class="d4">{{ item.moduleName }}</v>
                                <v @tap.native="handleModuleSwitchChange($event, { moduleIndex: index })" class="gva" :data-module-index="index">
                                    {{ item.selected ? '全部关闭' : '全部打开' }}
                                </v>
                            </v>

                            <v class="item" v-if="!(permCode == PermCode.bankWithdraw && isRealNameAuth && !isDomestic)" v-for="(permCode, idx) in item.idList" :key="idx">
                                <v class="d5p">
                                    <v class="j2">{{ permissionMap[permCode].permissionDesc }}</v>
                                    <v class="dl">{{ permissionMap[permCode].permissionExplanation }}</v>
                                </v>

                                <switch
                                    @change="handleSwitchChange"
                                    :checked="permissionMap[permCode].selected"
                                    color="#07C160"
                                    :data-module-index="index"
                                    :data-perm-code="permCode"
                                ></switch>
                            </v>
                        </v>
                    </v>
                </v>
                <t></t>
            </v>
            <i @cancel="handleCancel" @confirm="back" cancelText="再想想" confirmText="确认离开" contentClass="den" v-if="showCancelModal">
                <v class="dl">有修改内容尚未保存，确认离开？</v>
            </i>
            <!-- parse <include src="../../$/kv.wxml"></include> -->
            <block>
                <k6
                    @close="hN($event, { key: 'showRemarkPopup' })"
                    @confirm="setRemark($event, { key: 'showRemarkPopup' })"
                    class="bcq"
                    data-key="showRemarkPopup"
                    :followerInfo="followerInfo"
                    :initValue="followerInfo.fromRemark"
                    v-if="showRemarkPopup"
                ></k6>
                <p @close="cancel" maskBgColor="rgba(0,0,0,0.8)" :show="showOperationPanel">
                    <v class="bcm" slot="body">
                        <v
                            @tap.native.stop.prevent="hH($event, { index, value: item.value })"
                            :class="'item ' + (item.disabled ? 'b' : '')"
                            :data-index="index"
                            :data-value="item.value"
                            v-for="(item, index) in operations"
                            :key="index"
                        >
                            <v>{{ item.label }}</v>
                        </v>
                        <v class="bcn"></v>
                        <v @tap.native="hN($event, { key: 'showOperationPanel' })" class="item" data-key="showOperationPanel">取消</v>
                        <t></t>
                    </v>
                </p>
                <c @close="hN($event, { key: 'showConfirmDialog' })" data-key="showConfirmDialog" :showClose="false" v-if="showConfirmDialog">
                    <v class="bco">
                        <v class="fo">
                            <v class="t">{{ confirmTextData.title }}</v>
                        </v>
                        <v class="aw2">
                            <v class="dd">{{ confirmTextData.contentText }}</v>
                        </v>
                        <v class="ha">
                            <v @tap.native="hN($event, { key: 'showConfirmDialog' })" class="a4p zx" data-key="showConfirmDialog">{{ confirmTextData.cancelText }}</v>
                            <v @tap.native="hL" class="a4p bcp">{{ confirmTextData.submitText }}</v>
                        </v>
                    </v>
                </c>
                <p show @close="handleShowAll" title="帮卖备注" v-if="showApplyRemarkPanel">
                    <v class="bcv" slot="body">{{ applyRemark }}</v>
                </p>
            </block>
            <an id="_wxModal"></an>
            <i overDialog wxModal id="wx_confirm_set_admin">
                <v class="gvb" v-if="confirmModalInfo.permCode === PermCode.bankWithdraw">
                    <v class="de0">
                        <text>确定给</text>
                        <j externalClass="gvc" :src="followerInfo.avatar"></j>
                        <text class="gvd">{{ followerInfo.nickName }}</text>
                        <text>开通资金权限</text>
                    </v>
                    <v class="epv">开通后管理员有权帮您提现余额到银行卡，无法查看提现进度和账单明细</v>
                </v>
                <v class="gvb" v-else-if="confirmModalInfo.permCode === PermCode.balancePayment">
                    <v class="de0">
                        <text>确定给</text>
                        <j externalClass="gvc" :src="followerInfo.avatar"></j>
                        <text class="gvd">{{ followerInfo.nickName }}</text>
                        <text>开通资金权限</text>
                    </v>
                    <v class="epv">开通后，管理员有权帮你余额支付多多商品库订单，需管理员输入支付密码</v>
                    <v class="gve">请谨慎开通权限并保管好支付密码，如出现资金问题，快团团不承担相关责任</v>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../c');
var i = require('../../c');
var s = require('../../$/ku');
(0, t.f_)({
    behaviors: [s.f, t.Z, t.cj],
    pageProperties: i.dQ,
    initProperties: {
        permCodeListTemp: '',
        verifyToken: '',
        updateSuccess: false
    },
    data: {
        PermCode: {
            bankWithdraw: 'bank_withdraw',
            balancePayment: 'balance_payment',
            smsNotification: 'sms_notification'
        },
        permissionIdList: [],
        permissionMap: {},
        needSave: false,
        showCancelModal: false,
        isAdminPermPage: true,
        isRealNameAuth: false,
        isDomestic: false,
        needLivenessPerms: {
            balance_payment: true,
            bank_withdraw: false,
            sms_notification: false
        },
        authLiveSuccess: false,
        confirmModalInfo: {
            permCode: null
        }
    },
    methods: {
        onSign() {
            var { user_no: e } = this.$query;
            this.initData(e);
            this.Yr();
        },
        setPermissionlistCallback(e) {
            if (void 0 === e) {
                e = [];
            }
            var t = [];
            var i = {};
            var s = '';
            var n = {};
            e.forEach((e) => {
                if (e.moduleName !== s) {
                    n = {
                        moduleName: e.moduleName,
                        selected: true,
                        idList: []
                    };
                    t.push(n);
                    s = e.moduleName;
                }
                n.selected = n.selected && e.selected;
                n.idList.push(e.permissionCode);
                i[e.permissionCode] = e;
            });
            this.s({
                permissionIdList: t,
                permissionMap: i
            });
            this.permCodeListTemp = JSON.stringify(
                e
                    .filter((e) => e.selected)
                    .map((e) => e.permissionCode)
                    .sort()
            );
        },
        back() {
            if (this.updateSuccess) {
                t.J.triggerOnce(186, {
                    permissionMap: this.permissionMap
                });
            }
            (0, t.dy)();
        },
        Yl: (0, t._)(function (e) {
            var that = this;
            return (0, t.f)(that.Ym(e), function (s) {
                return (
                    !!s &&
                    (0, t.f)(that.Yn(e), function (e) {
                        return !!e;
                    })
                );
            });
        }),
        Ym: (0, t._)(function (e) {
            if (void 0 === e) {
                e = '';
            }
            var i = false;
            var that = this;
            var { isRealNameAuth: n, isDomestic: a, needLivenessPerms: r, authLiveSuccess: o, permissionMap: c } = that;
            var { selected: d, permissionDesc: l = '' } = c[e] || {};
            return (
                !(!e || (!d && r[e])) ||
                (0, t.d)(
                    function () {
                        return n
                            ? a
                                ? (function () {
                                      if (!o) {
                                          return (0, t.f)(
                                              that
                                                  .$showModal({
                                                      content: '为确保是团长本人操作，需完成人脸识别认证',
                                                      cancelText: '再想想',
                                                      confirmText: '去认证'
                                                  })
                                                  .catch(t.e),
                                              function (t) {
                                                  if (t && t.confirm) {
                                                      that.Yo(e);
                                                  }
                                                  i = true;
                                                  return false;
                                              }
                                          );
                                      }
                                  })()
                                : (that.$showToast({
                                      title: '请联系客服～'
                                  }),
                                  (i = true),
                                  false)
                            : (0, t.f)(
                                  that
                                      .$showModal({
                                          content: '当前还未完成实名认证，完成后才可授权',
                                          cancelText: '暂不认证',
                                          confirmText: '去认证'
                                      })
                                      .catch(t.e),
                                  function (n) {
                                      if (n && n.confirm) {
                                          that.$addNextShowCallback(
                                              (0, t._)(function () {
                                                  return (0, t.f)(that.Yr().catch(t.e), function () {
                                                      that.isRealNameAuth
                                                          ? that.$showToast({
                                                                title: '实名认证成功'
                                                            })
                                                          : that.$showToast({
                                                                title: '未完成实名识别无法给管理员授权' + ('bank_withdraw' === e ? '提现' : l)
                                                            });
                                                  });
                                              })
                                          );
                                          (0, t.O)({
                                              url: t.L.finance
                                          });
                                      }
                                      i = true;
                                      return false;
                                  }
                              );
                    },
                    function (e) {
                        return !i || e;
                    }
                )
            );
        }),
        Yn: (0, t._)(function (e) {
            var i = false;
            var that = this;
            return (0, t.n)(
                (0, t.c3)(e, [
                    [
                        function () {
                            return 'bank_withdraw';
                        }
                    ],
                    [
                        function () {
                            return 'balance_payment';
                        },
                        function () {
                            that.s({
                                confirmModalInfo: {
                                    permCode: e
                                }
                            });
                            return (0, t.f)(
                                that.$showModal({
                                    id: 'wx_confirm_set_admin',
                                    cancelText: '再想想',
                                    confirmText: '确定开通'
                                }),
                                function (e) {
                                    if (!e.confirm) {
                                        i = true;
                                        return false;
                                    }
                                }
                            );
                        }
                    ],
                    []
                ]),
                function (e) {
                    return !i || e;
                }
            );
        }),
        Yo: (0, t._)(function (e) {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/api/user/mall/create_verification_token',
                        method: 'POST',
                        $c: true
                    })
                    .catch(t.e),
                function (s) {
                    var n = (0, t.k)((s = s || {}), 'result.token') || '';
                    that.verifyToken = n;
                    n
                        ? (that.$addNextShowCallback(
                              (0, t._)(function () {
                                  return (0, t.f)(
                                      that
                                          .$baseRequest({
                                              url: '/api/ktt_gateway/api/user/mall/query_verification_result',
                                              method: 'POST',
                                              $c: true,
                                              data: {
                                                  admin_user_no: that.$query.user_no,
                                                  verification_token: n
                                              }
                                          })
                                          .catch(t.e),
                                      function (t) {
                                          var { result: s } = t || {};
                                          if (s) {
                                              that.$showToast({
                                                  title: '人脸认证成功'
                                              });
                                              that.s({
                                                  authLiveSuccess: true
                                              });
                                          } else {
                                              var { permissionDesc: n = '' } = that.permissionMap[e] || {};
                                              that.$showToast({
                                                  title: '未完成人脸识别无法给管理员授权' + ('bank_withdraw' === e ? '提现' : n)
                                              });
                                          }
                                      }
                                  );
                              })
                          ),
                          (0, t.eC)({
                              path: t.aC.authDomain + '/living-validation/living-validation.html?token=' + n
                          }))
                        : s.result &&
                          that.$showToast({
                              title: '请稍后再试'
                          });
                }
            );
        }),
        handleModuleSwitchChange: (0, t._)(function (i) {
            var s = false;
            var that = this;
            var { moduleIndex: a } = (0, t.g)(i);
            var { permissionIdList: r, permissionMap: o } = that;
            var { selected: c, idList: d } = r[a];
            var l = (0, t.dB)(o);
            return (0, t.n)(
                (0, t.eO)(
                    d,
                    function (e) {
                        var i = d[e];
                        var a = !c && !o[i].selected;
                        return (0, t.f)(
                            a && that.Yl(i),
                            function (e) {
                                !a || e ? (l[i].selected = !c) : (s = true);
                            },
                            !a
                        );
                    },
                    function () {
                        return s;
                    }
                ),
                function (t) {
                    if (s) {
                        return t;
                    }
                    that.s(e({}, 'permissionIdList[' + a + '].selected', !c));
                    that.Yq(l);
                }
            );
        }),
        handleSwitchChange: (0, t._)(function (i) {
            var that = this;
            var { permCode: n } = (0, t.g)(i);
            var { permissionMap: a, permissionIdList: r } = that;
            var { selected: o } = a[n];
            return (0, t.f)(
                !o && that.Yl(n),
                function (t) {
                    if (o || t) {
                        switch (n) {
                            case 'order_management':
                                if (o && a.cancel_order_refund.selected) {
                                    that.$showToast({
                                        title: '需与取消订单/退款权限同时关闭',
                                        duration: 3000
                                    });
                                    a.cancel_order_refund.selected = false;
                                }
                                break;
                            case 'cancel_order_refund':
                                o ||
                                    a.order_management.selected ||
                                    (that.$showToast({
                                        title: '需与订单基础操作权限同时开启',
                                        duration: 3000
                                    }),
                                    (a.order_management.selected = true));
                                break;
                            case 'view_balance':
                                if (!o) {
                                    break;
                                }
                                var i = ['export_bill', 'bank_withdraw']
                                    .filter((e) => (a[e] || {}).selected)
                                    .map((e) => a[e].permissionDesc)
                                    .join('、');
                                if (i) {
                                    that.$showToast({
                                        title: '需与' + i + '权限同时关闭',
                                        duration: 3000
                                    });
                                    a.export_bill.selected = false;
                                    a.bank_withdraw.selected = false;
                                }
                                break;
                            case 'export_bill':
                            case 'bank_withdraw':
                                o ||
                                    a.view_balance.selected ||
                                    (that.$showToast({
                                        title: '需与查看余额权限同时开启',
                                        duration: 3000
                                    }),
                                    (a.view_balance.selected = true));
                                break;
                            case 'cancel_goods_verification':
                                o ||
                                    a.goods_verification.selected ||
                                    (that.$showToast({
                                        title: '需与商品核销权限同时打开',
                                        duration: 3000
                                    }),
                                    (a.goods_verification.selected = true));
                                break;
                            case 'goods_verification':
                                if (o && a.cancel_goods_verification.selected) {
                                    that.$showToast({
                                        title: '需与取消商品核销权限同时关闭',
                                        duration: 3000
                                    });
                                    a.cancel_goods_verification.selected = false;
                                }
                        }
                        a[n].selected = !a[n].selected;
                        that.Yq(a);
                        var c = r.findIndex((e) => e.idList.includes(n));
                        if (c >= 0) {
                            var d = r[c].idList.every((e) => a[e].selected);
                            that.s(e({}, 'permissionIdList[' + c + '].selected', d));
                        }
                    } else {
                        that.s(e({}, 'permissionMap.' + n + '.selected', false));
                    }
                },
                !!o
            );
        }),
        handleBack() {
            var { needSave: e } = this;
            e
                ? this.s({
                      showCancelModal: true
                  })
                : this.back();
        },
        handleCancel() {
            this.s({
                showCancelModal: false
            });
        },
        Yp: (0, t._)(function () {
            var that = this;
            var { needSave: s, permissionMap: n } = that;
            if (s) {
                if (!n.cancel_order_refund.selected || n.order_management.selected) {
                    if (!n.export_bill.selected || n.view_balance.selected) {
                        return (0, t.G)(
                            (0, t.o)(
                                function () {
                                    var s = (0, i.dR)(n);
                                    return (0, t.f)(
                                        (0, i.dS)({
                                            data: {
                                                followerUserNo: that.$query.user_no,
                                                permissionCodeList: s.concat(),
                                                verificationToken: that.verifyToken || ''
                                            }
                                        }),
                                        function () {
                                            that.updateSuccess = true;
                                            that.s({
                                                needSave: false
                                            });
                                            that.permCodeListTemp = JSON.stringify(s.sort());
                                            return (0, t.f)(
                                                (0, t.aj)({
                                                    title: '更新权限成功'
                                                }),
                                                function () {
                                                    that.initData(that.$query.user_no);
                                                }
                                            );
                                        }
                                    );
                                },
                                function (t) {
                                    var { errorMsg: i, errorCode: s } = t;
                                    35017 === s
                                        ? that.Ym().then((t) => {
                                              if (t) {
                                                  that.$showToast({
                                                      title: i || '更新权限失败'
                                                  });
                                              }
                                          })
                                        : that.$showToast({
                                              title: i || '更新权限失败'
                                          });
                                    that.s({
                                        needSave: true
                                    });
                                }
                            )
                        );
                    }
                    that.$showToast({
                        title: '导出账单权限需查看余额权限同时开启或关闭',
                        duration: 3000
                    });
                } else {
                    that.$showToast({
                        title: '取消订单/退款权限需与订单基础操作权限同时开启或关闭',
                        duration: 3000
                    });
                }
            } else {
                that.$showToast({
                    title: '更新权限成功'
                });
            }
        }),
        Yq(e) {
            var t = (0, i.dR)(e);
            this.s({
                permissionMap: e,
                needSave: JSON.stringify(t) !== this.permCodeListTemp
            });
            this.hQ(t.length);
        },
        Yr: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/api/user/mall/check_admin_withdraw',
                        method: 'POST',
                        $c: true,
                        $s: true,
                        $e: true,
                        data: {
                            admin_user_no: that.$query.user_no,
                            scene: [1, 2]
                        }
                    })
                    .catch(t.e),
                function (t) {
                    var { result: i } = t || {};
                    if (i) {
                        var { needLiveness: s, isRealNameAuth: n, isDomestic: a } = i;
                        that.s({
                            isRealNameAuth: n,
                            isDomestic: a,
                            'needLivenessPerms.bank_withdraw': !!s,
                            'needLivenessPerms.sms_notification': !!s
                        });
                    }
                }
            );
        })
    }
});
</script>
<style>
.abm {
    border-radius: 4rpx;
    font-size: 22rpx;
    height: 30rpx;
    line-height: 30rpx;
    margin-left: 4px;
    min-width: 30rpx;
    overflow: hidden;
    text-align: center;
}
.ado {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    width: 52rpx;
}
.bb5 {
    background-color: rgba(7, 193, 96, 0.16);
    color: var(--theme-color-green, #07c160);
}
.bb6 {
    background-color: rgba(255, 103, 34, 0.16);
}
.bb6,
.bb7 {
    color: #ff6722;
}
.bb7 {
    background: rgba(255, 103, 34, 0.16);
    flex-shrink: 0;
    padding: 0 4rpx;
}
.fo {
    background-color: #fff;
    overflow: hidden;
}
.fo .dy {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.fo .dy .bb8 {
    border-radius: 8rpx;
    height: 104rpx;
    margin-right: 18rpx;
    overflow: hidden;
    position: relative;
    width: 104rpx;
}
.fo .dy .bb8 .bb9 {
    align-items: center;
    background-color: #ff6722;
    bottom: 0;
    color: #ededed;
    display: flex;
    font-size: 20rpx;
    height: 28rpx;
    justify-content: center;
    left: 0;
    line-height: 20rpx;
    position: absolute;
    width: 100%;
}
.fo .dy .bb8 .bb9.bb_ {
    background-color: rgba(0, 0, 0, 0.4);
}
.fo .dy .right {
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
    justify-content: space-between;
}
.fo .dy .right .bb-,
.fo .dy .right .bca {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    justify-content: flex-start;
    width: 100%;
}
.fo .dy .right .bb- {
    height: 54rpx;
    line-height: 54rpx;
}
.fo .dy .right .bb- .j {
    font-size: 30rpx;
    font-weight: 700;
    max-width: 378rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bca {
    height: 52rpx;
    line-height: 52rpx;
}
.fo .dy .right .bca .bcb {
    color: #58595b;
    font-size: 28rpx;
    max-width: 524rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bca .bcb.v4 {
    color: #9c9c9c;
}
.fo .dy .right .bca .bcc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5d4c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.fo .dy .right .bcd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-top: 20rpx;
    max-width: 540rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bcd.bce {
    display: flex;
}
.fo .dy .right .bcd.bce .bcf {
    display: inline-block;
    max-width: 340rpx;
    overflow: hidden;
    text-decoration: underline;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bcg {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    margin-top: 20rpx;
}
.fo .dy .right .bcg .bch {
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fo .dy .right .bcg .a4u {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c728.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 16rpx;
    width: 20rpx;
}
.fo .dy .right .bca + .bcd {
    margin-top: 10rpx;
}
.fo .bci {
    display: flex;
    width: 100%;
}
.fo .bci .a4p {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-grow: 8;
    font-size: 30rpx;
    height: 96rpx;
    justify-content: center;
    line-height: 30rpx;
    position: relative;
}
.fo .bci .a4p::after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 50rpx;
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 1px;
}
.fo .bci .a4p.lz {
    color: #58595b;
}
.fo .bci .a4p.b {
    opacity: 0.5;
}
.fo .bci .bcj {
    flex-grow: 5;
}
.fo .bci .bcj::after {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/244a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: static;
    transform: none;
    width: 48rpx;
}
.fo .m0 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 72rpx;
    justify-content: space-between;
    line-height: 28rpx;
    margin: 0 32rpx 32rpx;
    padding: 0 32rpx;
    position: relative;
}
.fo .m0::before {
    border: 12rpx solid transparent;
    border-bottom-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 0;
    left: 117rpx;
    position: absolute;
    top: 0;
    transform: translate(-50%, -100%);
    width: 0;
}
.fo .m0.bck::before {
    left: 268rpx;
}
.fo .m0 .lk {
    align-items: center;
    display: flex;
    height: 32rpx;
    line-height: 32rpx;
}
.fo .m0 .lk .bcl {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/388b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.bcm {
    background-color: #fff;
    padding-bottom: 0;
    width: 100vw;
}
.bcm .item {
    color: #000;
    font-size: 34rpx;
    height: 112rpx;
    line-height: 102rpx;
    text-align: center;
}
.bcm .item.b {
    opacity: 0.5;
}
.bcm .item + .item {
    border-top: 1px solid #f4f4f4;
}
.bcm .bcn {
    background-color: #f7f7f7;
    height: 16rpx;
}
.bco {
    background: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    width: 580rpx;
}
.bco .fo {
    padding: 48rpx 32rpx 0;
}
.bco .fo .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    text-align: center;
}
.bco .aw2 {
    padding: 24rpx 32rpx 48rpx;
}
.bco .aw2 .dd {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    text-align: center;
}
.bco .ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.bco .ha .a4p {
    font-size: 34rpx;
    height: 112rpx;
    line-height: 112rpx;
    text-align: center;
    width: 50%;
}
.bco .ha .zx {
    color: #9c9c9c;
}
.bco .ha .bcp {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.bcv {
    background: #fff;
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    min-height: 440rpx;
    padding: 32rpx;
}
.sticky-area {
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 1;
}
.gk,
.sticky-area {
    background-color: #fff;
}
.gk {
    margin-top: 24rpx;
}
.gk .fo {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 114rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 24rpx;
}
.gk .fo text {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.gk .fo .x4 {
    border: 1px solid rgba(7, 193, 96, 0.6);
    border-radius: 6rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    padding: 16rpx;
}
.gk .bk6 {
    padding: 24rpx;
}
.gk .bk6 .ciu {
    background-color: #f7f7f7;
    border-radius: 8rpx;
    color: #151516;
    line-height: 1;
}
.gk .bk6 .ciu .t {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 116rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.gk .bk6 .ciu .t .d4 {
    font-size: 32rpx;
    font-weight: 700;
}
.gk .bk6 .ciu .t .gva {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #151516;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 56rpx;
    text-align: center;
    width: 144rpx;
}
.gk .bk6 .ciu .item {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    height: 136rpx;
    justify-content: space-between;
    margin: 0 24rpx;
}
.gk .bk6 .ciu .item:not(:last-child) {
    border-bottom: 1px solid #efefef;
}
.gk .bk6 .ciu .item .d5p {
    display: flex;
    flex-direction: column;
    line-height: 1;
}
.gk .bk6 .ciu .item .d5p .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.gk .bk6 .ciu switch {
    margin-right: -10rpx;
}
.gk .bk6 .ciu + .ciu {
    margin-top: 24rpx;
}
.den {
    border-radius: 16rpx;
    padding: 56rpx 0 !important;
}
.den .dl {
    color: #151516;
}
.den .dl,
.gvb .de0 {
    font-size: 34rpx;
    line-height: 46rpx;
}
.gvb .de0 {
    align-items: center;
    display: flex;
    font-weight: 700;
    justify-content: center;
    overflow: hidden;
    white-space: nowrap;
}
.gvb .de0 text {
    color: #151516;
}
.gvb .de0 .gvc {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 40rpx;
    margin: 0 8rpx;
    width: 40rpx;
}
.gvb .de0 .gvd {
    color: #ff6722;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gvb .epv {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
}
.gvb .gve {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-top: 24rpx;
    text-align: center;
}
</style>
