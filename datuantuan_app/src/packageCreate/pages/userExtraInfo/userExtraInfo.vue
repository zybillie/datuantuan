<template>
    <view>
        <r style="display: contents">
            <el usePlace title="需用户填写信息"></el>
            <v class="edv">
                <v class="ck- d24" v-if="subActivityType === SUB_ACTIVITY_TYPE.SIGN_UP">
                    <v class="eb8 d26">
                        <v class="eb9">
                            公开信息
                            <v class="dl">以下信息可自定义命名，该信息会公开展示在跟团记录中</v>
                        </v>
                    </v>
                    <v class="eb- ed1">
                        <v class="edy">
                            <v class="custom-info-item" v-for="(item, index) in signUpCustomInfoList" :key="index">
                                <v
                                    @tap.native="setDataBooleanChange($event, { path: 'signUpCustomInfoList[' + index + '].isSelected' })"
                                    class="a-m"
                                    :data-path="'signUpCustomInfoList[' + index + '].isSelected'"
                                >
                                    <v :class="item.isSelected ? 'ecf' : 'ece'"></v>
                                    <v class="dd">
                                        <v class="ed3">
                                            <v class="ic">{{ item.name }}</v>
                                            <v class="ecm" v-if="item.isCustom">
                                                <v @tap.native.stop.prevent="handleEditSignUpCustom($event, { index })" class="ed4" :data-index="index">修改</v>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="ck- d24">
                    <v class="eb8 d26 edx">
                        <v class="eb9">
                            <block v-if="subActivityType === SUB_ACTIVITY_TYPE.SIGN_UP">非公开信息</block>
                            <block v-else>可选信息</block>
                        </v>
                        <v @tap.native="showCustomPanel" class="eb_" v-if="!$isGroupAdmin">
                            <v class="d5s"></v>
                            <v>添加自定义项</v>
                        </v>
                    </v>
                    <v class="eb- ed1">
                        <v class="ed2" v-if="customLoading"></v>
                        <v class="edy" v-else>
                            <v class="custom-info-item" v-for="(item, index) in customInfoList" :key="index">
                                <v @tap.native="handleToggleCustom($event, { index })" class="a-m" :data-index="index">
                                    <v :class="item.isSelected ? 'ecf' : 'ece'"></v>
                                    <v class="dd">
                                        <v class="ed3">
                                            <v class="ic">{{ item.name }}</v>
                                            <v class="ecm" v-if="item.isCustom">
                                                <v
                                                    @tap.native.stop.prevent="handleMoveCustom($event, { index, up: 1 })"
                                                    :class="'ed4 ' + (index === specialCustomLength ? 'b' : '')"
                                                    :data-index="index"
                                                    :data-up="1"
                                                >
                                                    上移
                                                </v>
                                                <v class="ed5"></v>
                                                <v
                                                    @tap.native.stop.prevent="handleMoveCustom($event, { index, up: 0 })"
                                                    :class="'ed4 ' + (index === customInfoList.length - 1 ? 'b' : '')"
                                                    :data-index="index"
                                                    :data-up="0"
                                                >
                                                    下移
                                                </v>
                                                <block v-if="!$isGroupAdmin">
                                                    <v class="ed5"></v>
                                                    <v @tap.native.stop.prevent="handleDeleteCustom($event, { index })" class="ed4" :data-index="index">删除</v>
                                                    <v class="ed5"></v>
                                                    <v @tap.native.stop.prevent="handleEditCustom($event, { index })" class="ed4" :data-index="index">修改</v>
                                                </block>
                                            </v>
                                        </v>
                                        <block v-if="item.type === CUSTOM_TYPE.OPTION && item.optionList">
                                            <v class="ed6" v-for="(optionName, index1) in item.optionList" :key="index1">{{ optionName }}</v>
                                        </block>
                                        <v class="ed6" v-if="item.type === CUSTOM_TYPE.PICTURE">{{ item.isHidden ? '图片非公开，' : '' }}用户需上传1-3张图片</v>
                                    </v>
                                    <v class="d1k" v-if="!item.isSelected && item.required">(不选可能无法联系到跟团用户)</v>
                                </v>
                            </v>
                        </v>
                        <v class="ed7" v-if="!$isGroupAdmin">
                            <v @tap.native="showConfirmResetCustomDialog" class="ed8">重置</v>
                        </v>
                    </v>
                </v>
                <v class="ed9">请勿违法违规收集个人信息</v>
                <v class="c8j">
                    <button @tap="handleSubmitUserExtraInfo" class="lm">确定</button>
                </v>
            </v>
            <m4
                @close="setDataBooleanChange($event, { path: 'isShowSignUpAddCustomDialog' })"
                @submit="handleModifySignUpCustom($event, { path: 'isShowSignUpAddCustomDialog' })"
                :canEditType="false"
                data-path="isShowSignUpAddCustomDialog"
                :editingCustomIndex="editingSignUpCustomIndex"
                :editingCustomItem="editingSignUpCustomItem"
                v-if="isShowSignUpAddCustomDialog"
            ></m4>
            <m4
                @close="hideAddCustomDialog"
                @submit="handleAddCustom"
                :editingCustomIndex="editingCustomIndex"
                :editingCustomItem="editingCustomItem"
                v-if="isShowAddCustomDialog"
            ></m4>
            <m6
                @close="hideAddCustomDialog"
                @submit="handleAddCustom"
                :editingCustomIndex="editingCustomIndex"
                :editingCustomItem="editingCustomItem"
                v-if="isShowAddCustomOptionDialog"
            ></m6>
            <m7
                @close="hideAddCustomDialog"
                @submit="handleAddCustom"
                :editingCustomIndex="editingCustomIndex"
                :editingCustomItem="editingCustomItem"
                v-if="isShowAddCustomPictureDialog"
            ></m7>
            <m5 @close="hideConfirmResetCustomDialog" @confirm="handleResetCustom" v-if="isShowConfirmResetCustomDialog"></m5>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var s = require('../../$/a5');
var o = require('../../c');
var a = [
    {
        type: i.bF.SIGN_UP_NAME,
        name: '别名',
        required: false
    },
    {
        type: i.bF.SIGN_UP_CODE,
        name: '编号',
        required: false
    }
];
var n = a.map((t) => t.type);
var d = (0, i.b4)().windowWidth || 375;
var u = function (t) {
    if (void 0 === t) {
        t = 0;
    }
    return (d * t) / 750;
};
(0, s.p)({
    mixins: [i.gl],
    pageProperties: o.d_,
    mentionPending: false,
    supplyPending: false,
    mentionInfoMap: {},
    templateCustomList: [],
    templateCustomTextList: [],
    canEditCollectionSiteCommissionRate: false,
    data: {
        customLoading: false,
        customInfoList: [],
        signUpCustomInfoList: [],
        specialCustomLength: 0,
        isShowAddCustomDialog: false,
        isShowAddCustomOptionDialog: false,
        isShowAddCustomPictureDialog: false,
        editingCustomIndex: 0,
        editingCustomItem: {},
        isHelpSell: false,
        CUSTOM_TYPE: i.bF,
        SUB_ACTIVITY_TYPE: i.S,
        isNearbyGroup: false,
        subActivityType: i.S.NORMAL,
        isShowSignUpAddCustomDialog: false,
        $gray: {
            customPictureEntrance: false
        }
    },
    onLoad() {
        var { activity_type: t = 0, _x_sub_activity_type: e } = this.$query;
        var s = parseInt(t, 10);
        var a = parseInt(e, 10);
        this.setData({
            isHelpSell: s === i.cm.DISTRIBUTION_HELPER,
            subActivityType: a,
            isNearbyGroup: a === i.S.COMMUNITY_PUBLIC
        });
        this.templateCustomList = (0, o.bm)(a);
        this.templateCustomTextList = this.templateCustomList.map((t) => t.name);
        if (this.onCancelSetCustomList) {
            this.onCancelSetCustomList();
        }
        this.onCancelSetCustomList = i.J.listenOnce(65, this.onSetUserExtraInfo.bind(this));
        this.handleDeleteCustom = (0, i.t)(this.handleDeleteCustom);
    },
    onUnload() {
        if (this.onCancelSetCustomList) {
            this.onCancelSetCustomList();
        }
    },
    emptyFunction() {},
    showToast(t, e) {
        if (void 0 === t) {
            t = '';
        }
        if (void 0 === e) {
            e = 2000;
        }
        (0, i.h)({
            title: t,
            duration: e,
            icon: 'none'
        });
    },
    onSetUserExtraInfo(t) {
        var { userExtraInfoList: e, logisticsMethod: i } = t;
        this.setData({
            logisticsMethod: i
        });
        this.initCustomInfoList(e, i);
    },
    showAddCustomDialog(t) {
        if (!this.customLoading) {
            if (this.isHelpSell) this.showToast('帮卖团不允许修改自定义项');
            else if (this.customInfoList.length >= 30) {
                this.showToast('填写项已达30条上限，无法添加');
            } else {
                var s = {};
                if (t === i.bF.FILL_IN) {
                    s.isShowAddCustomDialog = true;
                } else {
                    if (t === i.bF.OPTION) {
                        s.isShowAddCustomOptionDialog = true;
                    } else {
                        if (t === i.bF.PICTURE) {
                            s.isShowAddCustomPictureDialog = true;
                        }
                    }
                }
                this.setData(
                    e(
                        e({}, s),
                        {},
                        {
                            editingCustomIndex: this.customInfoList.length,
                            editingCustomItem: {}
                        }
                    )
                );
            }
        }
    },
    hideAddCustomDialog(t, s) {
        var o = {};
        var { type: a } = (0, i.g)(t);
        Object.keys(t || {}).length
            ? a === i.bF.FILL_IN
                ? (o.isShowAddCustomDialog = false)
                : a === i.bF.OPTION
                ? (o.isShowAddCustomOptionDialog = false)
                : a === i.bF.PICTURE && (o.isShowAddCustomPictureDialog = false)
            : ((o.isShowAddCustomDialog = false), (o.isShowAddCustomOptionDialog = false), (o.isShowAddCustomPictureDialog = false));
        this.setData(
            e(
                e({}, o),
                {},
                {
                    editingCustomIndex: -1,
                    editingCustomItem: {}
                }
            ),
            () => {
                if ('function' == typeof s) {
                    s();
                }
            }
        );
    },
    handleEditSignUpCustom(t) {
        var { index: e } = (0, i.g)(t);
        var { signUpCustomInfoList: s } = this;
        this.setData({
            isShowSignUpAddCustomDialog: true,
            editingSignUpCustomIndex: e,
            editingSignUpCustomItem: s[e]
        });
    },
    handleModifySignUpCustom(e) {
        var { name: s } = (0, i.g)(e);
        var { editingSignUpCustomIndex: o } = this;
        this.setData(t(t({}, 'signUpCustomInfoList[' + o + '].name', s), 'isShowSignUpAddCustomDialog', false));
    },
    handleAddCustom: (0, i._)(function (t) {
        var s = false;
        var that = this;
        var { editingCustomItem: n, customInfoList: d } = that;
        var { index: u, name: l, type: m = i.bF.FILL_IN, optionList: r = [], isHidden: h } = (0, i.g)(t);
        var c = n && n.name;
        var g = m === i.bF.FILL_IN || m === i.bF.NUMBER_FILL_IN;
        var p = m === i.bF.OPTION;
        var C = m === i.bF.PICTURE;
        var f = (n.optionList || []).length !== r.length || (n.optionList || []).some((t) => !r.includes(t));
        var I = !!n.isHidden != !!h;
        return (0, i.o)(
            function () {
                return (0, i.d)(
                    function () {
                        if (!c || n.name !== l || !n.isSelected) {
                            return !c && d.find((t) => t.name === l)
                                ? (that.showToast('已有该自定义项'), void (s = true))
                                : (that.$showLoading({
                                      title: c ? '修改中' : '添加中'
                                  }),
                                  (0, i.d)(
                                      function () {
                                          if (c) {
                                              var t = {};
                                              if (p) {
                                                  t.optionList = r;
                                              }
                                              if (C) {
                                                  t.isHidden = !!h;
                                              }
                                              return (0, i.a8)(
                                                  (0, i.b)(
                                                      e(
                                                          e({}, o.d$),
                                                          {},
                                                          {
                                                              data: e(
                                                                  e({}, t),
                                                                  {},
                                                                  {
                                                                      oldName: n.name,
                                                                      newName: l
                                                                  }
                                                              )
                                                          }
                                                      )
                                                  )
                                              );
                                          }
                                          var s = {};
                                          s.name = l;
                                          s.type = m;
                                          if (p) {
                                              s.optionList = r;
                                          }
                                          if (C) {
                                              s.isHidden = !!h;
                                          }
                                          return (0, i.a8)(
                                              (0, i.b)(
                                                  e(
                                                      e({}, o.e0),
                                                      {},
                                                      {
                                                          data: s
                                                      }
                                                  )
                                              )
                                          );
                                      },
                                      function () {
                                          that.$hideLoading();
                                      }
                                  ));
                        }
                        if (g || (p && !f) || (C && !I)) {
                            that.hideAddCustomDialog();
                            s = true;
                        }
                    },
                    function (t) {
                        if (s) {
                            return t;
                        }
                        var e = [...d];
                        var o = true;
                        var g = false;
                        if (!c && C && d.filter((t) => t.type === i.bF.PICTURE && t.isSelected).length >= 10) {
                            o = false;
                        }
                        (c && n.isSelected) || !(e.filter((t) => t.isSelected).length >= 20) || ((o = false), (g = true));
                        e[u] = {
                            name: l,
                            type: m || i.bF.FILL_IN,
                            isSelected: o,
                            isCustom: true
                        };
                        if (p) {
                            e[u].optionList = r;
                        }
                        if (C) {
                            e[u].isHidden = !!h;
                        }
                        that.setData({
                            customInfoList: e
                        });
                        that.hideAddCustomDialog({}, () => {
                            if (!c) {
                                that.scrollToLastCustomItem();
                            }
                            g ? that.showToast('勾选项已达20条上限，无法勾选') : that.showToast(c ? '修改成功' : '添加成功');
                        });
                    }
                );
            },
            function (t) {
                that.$error({
                    msg: 'addOrEditACustom error',
                    e: t
                });
                that.$hideLoading();
                if (t.errorMsg) {
                    (0, i.h)({
                        title: t.errorMsg,
                        icon: 'none'
                    });
                }
            }
        );
    }),
    scrollToLastCustomItem() {
        uni.createSelectorQuery()
            .in(uni)
            .selectAll('.custom-info-item')
            .boundingClientRect()
            .exec((t) => {
                if (t && t.length > 0) {
                    uni.pageScrollTo({
                        scrollTop: t[t.length - 1].top + (this.scrollTop || 0) - u(this.height + 122 + 32),
                        duration: 300
                    });
                }
            });
    },
    isPermanentCustom(t) {
        return (0, i.hD)(t.type) || -1 !== this.templateCustomTextList.indexOf(t.name);
    },
    _initCustomInfoList(t, i) {
        var s = (t || []).filter((t) => this.isPermanentCustom(t) && false !== t.isSelected).map((t) => t.name);
        var o = [
            ...this.templateCustomList.map((t) =>
                e(
                    e({}, t),
                    {},
                    {
                        isSelected: s.indexOf(t.name) >= 0
                    }
                )
            ),
            ...(t || [])
                .filter((t) => !this.isPermanentCustom(t))
                .map((t) =>
                    e(
                        e({}, t),
                        {},
                        {
                            isSelected: false !== t.isSelected,
                            isCustom: true
                        }
                    )
                )
        ];
        return o.concat(
            i
                .filter((t) => !o.find((e) => e.name === t.name))
                .slice(0, 30 - o.length)
                .map((t) =>
                    e(
                        e({}, t),
                        {},
                        {
                            isSelected: false,
                            isCustom: true
                        }
                    )
                )
        );
    },
    initCustomInfoList: (0, i._)(function (t, s) {
        var that = this;
        var { subActivityType: u } = that;
        if (u === i.S.SIGN_UP) {
            var l = a.map((i) => {
                var s = t.findIndex((t) => t.type === i.type);
                return e(
                    e(e({}, i), t[s] || {}),
                    {},
                    {
                        isSelected: s >= 0,
                        isCustom: true
                    }
                );
            });
            t = t.filter((t) => -1 === n.indexOf(t.type));
            that.setData({
                signUpCustomInfoList: l
            });
        }
        that.setData({
            customLoading: true
        });
        return (0, i.f)((0, i.b)(o.e1).catch(i.e), function (e) {
            var o = (0, i.k)(e, 'result.customList') || [];
            var a = that
                ._initCustomInfoList(t, o)
                .map(
                    (t) => (
                        s === i.bE.express && (0, i.hD)(t.type) && (t.isSelected = true),
                        s === i.bE.local && t.type === i.bF.USER_NAME && (t.required = true),
                        (s !== i.bE.mention && s !== i.bE.noLogistics) || (t.type === i.bF.ADDRESS && (t.required = false)),
                        (0, i.hE)(t.type) || (t.type = i.bF.FILL_IN),
                        t
                    )
                );
            that.setData({
                customInfoList: a,
                customLoading: false,
                specialCustomLength: a.filter((t) => that.isPermanentCustom(t)).length
            });
        });
    }),
    handleToggleCustom(t) {
        if (this.isHelpSell) {
            this.showToast('帮卖团不允许修改自定义项');
        } else {
            var { logisticsMethod: e = i.bE.express, $gray: s } = this;
            var { index: o } = t.currentTarget.dataset;
            var a = [...this.customInfoList];
            var n = (0, i.hD)(a[o].type);
            e === i.bE.express && n && a[o].isSelected
                ? this.showToast('快递团不可取消该信息')
                : !a[o].isSelected && a.filter((t) => t.isSelected).length >= 20
                ? this.showToast('勾选项已达20条上限，无法勾选')
                : a[o].isSelected || a[o].type !== i.bF.PICTURE || s.customPictureEntrance
                ? !a[o].isSelected && a[o].type === i.bF.PICTURE && a.filter((t) => t.isSelected).filter((t) => t.type === i.bF.PICTURE).length >= 10
                    ? this.showToast('图片类型的自定义项只能有10个')
                    : ((a[o].isSelected = !a[o].isSelected),
                      1 === a[o].type
                          ? (0, i.y)({
                                page_el_sn: 2805876,
                                extParams: {
                                    is_selected_after_click: a[o].isSelected
                                }
                            })
                          : 2 === a[o].type
                          ? (0, i.y)({
                                page_el_sn: 2805875,
                                extParams: {
                                    is_selected_after_click: a[o].isSelected
                                }
                            })
                          : 3 === a[o].type &&
                            (0, i.y)({
                                page_el_sn: 2805874,
                                extParams: {
                                    is_selected_after_click: a[o].isSelected
                                }
                            }),
                      this.setData({
                          customInfoList: a
                      }))
                : this.showToast('暂时不能选择图片类型的自定义项');
        }
    },
    handleMoveCustom(t) {
        if (this.isHelpSell) {
            this.showToast('帮卖团不允许修改自定义项');
        } else {
            var { index: e, up: i } = t.currentTarget.dataset;
            var { customInfoList: s, specialCustomLength: o } = this;
            if (i) {
                if (e <= o) {
                    return;
                }
                s.splice(e - 1, 0, s.splice(e, 1)[0]);
            } else {
                if (e >= s.length - 1) {
                    return;
                }
                s.splice(e + 1, 0, s.splice(e, 1)[0]);
            }
            this.setData({
                customInfoList: s
            });
        }
    },
    handleDeleteCustom: (0, i._)(function (t) {
        var that = this;
        if (!that.isHelpSell) {
            var { index: a } = t.currentTarget.dataset;
            var n = [...that.customInfoList];
            return (0, i.G)(
                (0, i.o)(
                    function () {
                        that.$showLoading({
                            title: '删除中'
                        });
                        return (0, i.f)(
                            (0, i.b)(
                                e(
                                    e({}, o.e2),
                                    {},
                                    {
                                        data: {
                                            name: n[a].name
                                        }
                                    }
                                )
                            ).catch(i.e),
                            function () {
                                that.$hideLoading();
                                n.splice(a, 1);
                                that.setData({
                                    customInfoList: n
                                });
                                that.showToast('填写项已被删除');
                            }
                        );
                    },
                    function () {
                        that.$hideLoading();
                    }
                )
            );
        }
        that.showToast('帮卖团不允许修改自定义项');
    }),
    handleEditCustom(t) {
        if (this.isHelpSell) {
            this.showToast('帮卖团不允许修改自定义项');
        } else {
            var { index: s } = t.currentTarget.dataset;
            var { type: o } = this.customInfoList[s];
            var a = {};
            o === i.bF.FILL_IN || o === i.bF.NUMBER_FILL_IN
                ? (a.isShowAddCustomDialog = true)
                : o === i.bF.OPTION
                ? (a.isShowAddCustomOptionDialog = true)
                : o === i.bF.PICTURE && (a.isShowAddCustomPictureDialog = true);
            this.setData(
                e(
                    e({}, a),
                    {},
                    {
                        editingCustomIndex: s,
                        editingCustomItem: this.customInfoList[s]
                    }
                )
            );
        }
    },
    showConfirmResetCustomDialog() {
        this.customLoading ||
            (this.isHelpSell
                ? this.showToast('帮卖团不允许修改自定义项')
                : this.setData({
                      isShowConfirmResetCustomDialog: true
                  }));
    },
    hideConfirmResetCustomDialog() {
        this.setData({
            isShowConfirmResetCustomDialog: false
        });
    },
    handleResetCustom() {
        this.setData({
            customInfoList: this.customInfoList.map((t) =>
                e(
                    e({}, t),
                    {},
                    {
                        isSelected: false
                    }
                )
            )
        });
        this.hideConfirmResetCustomDialog();
    },
    handleSubmitUserExtraInfo: (0, i._)(function () {
        var that = this;
        var { customInfoList: e, signUpCustomInfoList: s, logisticsMethod: o } = that;
        if (o === i.bE.local) {
            var a = true;
            e.forEach((e) => {
                if (e.required && !e.isSelected && e.type !== i.bF.ADDRESS) {
                    that.showToast('同城配送必须勾选联系人、联系电话');
                    a = false;
                }
            });
            if (!a) {
                return;
            }
        }
        if (o === i.bE.express) {
            var n = true;
            e.forEach((e) => {
                if ((0, i.hD)(e.type) && !e.isSelected) {
                    that.showToast('快递团必须勾选联系人、联系电话、收货地址');
                    n = false;
                }
            });
            if (!n) {
                return;
            }
        }
        return (0, i.f)(that.saveCustomListOrder(), function () {
            i.J.triggerOnce(64, {
                userExtraInfoList: e.concat(s).filter((t) => t.isSelected)
            });
            (0, i.dy)();
        });
    }),
    saveCustomListOrder: (0, i._)(function () {
        var that = this;
        var { customInfoList: s } = that;
        return (0, i.G)(
            (0, i.o)(
                function () {
                    that.$showLoading({
                        title: '处理中'
                    });
                    return (0, i.f)(
                        (0, i.b)(
                            e(
                                e({}, o.e3),
                                {},
                                {
                                    data: {
                                        nameList: s.filter((e) => !(0, i.hD)(e.type) && -1 === that.templateCustomTextList.indexOf(e.name)).map((t) => t.name)
                                    }
                                }
                            )
                        ).catch(i.e),
                        function () {
                            that.$hideLoading();
                        }
                    );
                },
                function () {
                    that.$hideLoading();
                }
            )
        );
    }),
    showCustomPanel() {
        var { $gray: t } = this;
        var e = ['添加填写项', '添加选择项'];
        if (t.customPictureEntrance) {
            e.push('添加上传图片项');
        }
        uni.showActionSheet({
            itemList: e,
            success: (t) => {
                t && 0 === t.tapIndex
                    ? this.showAddCustomDialog(i.bF.FILL_IN)
                    : t && 1 === t.tapIndex
                    ? this.showAddCustomDialog(i.bF.OPTION)
                    : t && 2 === t.tapIndex && this.showAddCustomDialog(i.bF.PICTURE);
            },
            fail: (t) => {}
        });
    }
});
</script>
<style>
@keyframes rotate-animation {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(1turn);
    }
}
button,
button::after {
    border: none;
    border-radius: 0;
}
.edv {
    overflow: hidden;
    padding-bottom: calc(162rpx + env(safe-area-inset-bottom));
}
.edv .ck- {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.edv .ck- .eb8 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 32rpx 40rpx 26rpx;
}
.edv .ck- .eb8:last-child {
    padding-bottom: 40rpx;
}
.edv .ck- .eb8 .eb9 {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
}
.edv .ck- .eb8 .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
}
.edv .ck- .eb8 .eb_ {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    height: 50rpx;
    justify-content: flex-end;
    padding: 0 12rpx;
}
.edv .ck- .eb8 .eb_ .d5s {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8bc6.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.edv .ck- .edx {
    height: 112rpx;
}
.edv .ck- .edy {
    padding-bottom: 36rpx;
}
.edv .ck- .eb- {
    border-top: 2rpx solid #f4f4f4;
    padding: 30rpx 32rpx 0;
}
.edv .d24 {
    position: relative;
}
.edv .d24 .d26 {
    background-color: #fff;
    border-bottom: 1px solid #f4f4f4;
    z-index: 1;
}
.edv .d24 .ed1 {
    border: none;
}
.edv .d24 .ed2 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 128rpx;
    justify-content: center;
}
.edv .d24 .ed2::before {
    animation: rotate-animation 1s linear infinite;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/694a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    display: inline-block;
    height: 48rpx;
    padding-right: 12rpx;
    width: 48rpx;
}
.edv .d24 .edy .custom-info-item {
    display: flex;
    justify-content: space-between;
    margin-top: 32rpx;
}
.edv .d24 .edy .custom-info-item:first-child {
    margin-top: 0;
}
.edv .d24 .edy .custom-info-item .a-m {
    display: flex;
    flex-grow: 1;
    justify-content: flex-start;
}
.edv .d24 .edy .custom-info-item .a-m .ece,
.edv .d24 .edy .custom-info-item .a-m .ecf {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin: 4rpx 12rpx 0 0;
    width: 32rpx;
}
.edv .d24 .edy .custom-info-item .a-m .ece {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9477.png.slim.png');
}
.edv .d24 .edy .custom-info-item .a-m .ecf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
}
.edv .d24 .edy .custom-info-item .a-m .dd {
    flex-grow: 1;
}
.edv .d24 .edy .custom-info-item .a-m .dd .ed3 {
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
}
.edv .d24 .edy .custom-info-item .a-m .dd .ed3 .ic {
    color: #58595b;
    font-size: 30rpx;
    max-width: 270rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.edv .d24 .edy .custom-info-item .a-m .dd .ed3 .ecm {
    align-items: center;
    display: flex;
    height: 40rpx;
    justify-content: flex-end;
}
.edv .d24 .edy .custom-info-item .a-m .dd .ed3 .ecm .ed4 {
    color: #9c9c9c;
    font-size: 26rpx;
}
.edv .d24 .edy .custom-info-item .a-m .dd .ed3 .ecm .ed4.b {
    color: #ededed;
}
.edv .d24 .edy .custom-info-item .a-m .dd .ed3 .ecm .ed5 {
    background-color: #f4f4f4;
    height: 22rpx;
    margin: 0 20rpx;
    width: 2rpx;
}
.edv .d24 .edy .custom-info-item .a-m .dd .ed6 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 40rpx;
    max-width: 470rpx;
    overflow: hidden;
    padding-top: 8rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.edv .d24 .edy .custom-info-item .a-m .dd .ed6:first-child {
    padding-top: 14rpx;
}
.edv .d24 .edy .custom-info-item .a-m .d1k {
    color: #ff6722;
    font-size: 28rpx;
    padding-left: 20rpx;
    white-space: nowrap;
}
.edv .d24 .ed7 {
    align-items: center;
    border-top: 1px solid #f4f4f4;
    display: flex;
    height: 96rpx;
    justify-content: flex-end;
}
.edv .d24 .ed7 .ed8 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 100rpx;
}
.edv .c8j {
    background-color: #fff;
    bottom: 0;
    padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
    padding-top: 24rpx;
    position: fixed;
    right: 0;
    width: 100%;
}
.edv .c8j .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    width: 702rpx;
}
.ed9 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: flex-start;
    line-height: 34rpx;
    margin-bottom: 24rpx;
    padding-left: 40rpx;
}
.ed9::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c8c1.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 24rpx;
    margin-right: 8rpx;
    width: 24rpx;
}
</style>
