<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isCreate ? '创建店铺' : '店铺信息'"></el>
            <v class="ff0">
                <v class="ffg">
                    <v class="wz">
                        <v @tap.native="Pb" class="dum">
                            <v class="j2">店铺名称</v>
                            <v class="ffh">
                                <v class="ffi" v-if="shopLogo">
                                    {{ shopName }}
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="wz">
                        <v @tap.native="Pa" class="dum">
                            <v class="j2">店铺头像</v>
                            <v class="ffh">
                                <v class="ffi" v-if="shopLogo">
                                    <g externalClass="ais" mode="aspectFill" :src="shopLogo"></g>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="ffg">
                    <v @tap.native="Pf" class="wz">
                        <v class="dum">
                            <v class="j2">店铺简介</v>
                            <v class="ffh">
                                <v class="ffi">
                                    修改简介
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="wz" v-if="!isCreate">
                        <v @tap.native="Pe" class="dum">
                            <v class="j2">店铺背景</v>
                            <v class="ffh">
                                <v class="ffi">
                                    <g externalClass="ff1" mode="aspectFill" :src="bgUrl" v-if="bgUrl"></g>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="wz" v-if="!isCreate">
                        <v @tap.native="Pi" class="dum">
                            <v class="j2">店铺分享设置</v>
                            <v class="ffh">
                                <v class="ffi">
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="wz">
                        <v @tap.native="handleChangeLogistics" class="dum">
                            <v class="j2">店铺物流</v>
                            <v class="ffh">
                                <v class="ffi">
                                    <v class="cyy">{{ expressText }}</v>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="wz">
                        <v @tap.native="OZ" class="dum">
                            <v class="j2">帮卖分销</v>
                            <v class="ffh">
                                <v class="ffi">
                                    <v class="ffk ffl">{{ enableHelpSell ? '已开启' : '未开启' }}</v>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="ffg" v-if="!isCreate">
                    <v class="wz ff4">
                        <v class="dum">
                            <v class="left">
                                <v class="j2">店铺地址展示</v>
                                <v class="dl">开启后，将在店铺首页显示店铺地址</v>
                            </v>
                            <v class="right">
                                <switch @change="O8" :checked="showPosition" color="#07C160"></switch>
                            </v>
                        </v>
                        <v class="ff5" v-if="showPosition">
                            <v class="ff6">
                                <v class="lj">店铺地址</v>
                                <input @blur="Pj" @input="Pj" class="y4" placeholder="请填写位置信息" placeholderClass="c" :value="addressText" />
                                <v @tap.native="vx" class="aoi"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <t></t>
                <v class="ha">
                    <v @tap.native="handleConfirm" class="lm">{{ isCreate ? '一键开店' : '保存修改' }}</v>
                    <t></t>
                </v>
            </v>
            <c @close="Pc" :showClose="false" v-if="showShopNameEdit">
                <v class="ff7">
                    <v class="t">店铺名称</v>
                    <v class="dd">
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="ash"
                            :data-maxlength="15"
                            data-path="shopNameValue"
                            placeholder="请输入你的店铺名称"
                            placeholderClass="c"
                            :value="shopNameValue"
                        />
                    </v>
                    <v @tap.native="Pd" class="lm">确认</v>
                    <v @tap.native="Pc" class="a37"></v>
                </v>
            </c>
            <c @close="Pg" :showClose="false" v-if="showMallIntrEdit">
                <v class="ff8" :style="'top: ' + -cursorSpacing + 'rpx;'">
                    <v class="t">店铺简介</v>
                    <v class="dd">
                        <textarea
                            fixed
                            @blur="handelBlur"
                            @focus="Pk"
                            @input="handleStandardBlur"
                            class="ff9"
                            data-path="shopIntrValue"
                            :maxlength="maxlength"
                            placeholder="输入店铺简介，跟大家介绍一下你的店铺~~"
                            placeholderStyle="color: #9C9C9C;font-size: 30rpx;"
                            :value="shopIntrValue"
                        ></textarea>
                        <v class="ff_">{{ shopIntrValue.length }}/{{ maxlength }}</v>
                    </v>
                    <v @tap.native="Ph" class="lm">确认</v>
                    <v @tap.native="Pg" class="a37"></v>
                </v>
            </c>
            <an id="_wxModal"></an>
            <a1 @close="Z" @success="_" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <aa @close="hideAuthPhoneDialog" @success="bn" :isHelpSell="false" :showAuthPhoneInfo="showAuthPhoneInfo" v-if="showAuthPhoneDialog"></aa>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var s = require('../../../c');
var i = require('../../$/e9');
var o = require('../../$/e7');
var a = require('../../$/fs');
var r = require('../../$/fw');
var n = require('../../$/aw');
var c = require('../../c');
var l = require('../../$/p');
(0, s.f_)({
    behaviors: [
        (0, s.bI)({
            mapState: {
                userInfo: s.bL
            }
        }),
        s.s,
        s.f$,
        l.m
    ],
    pageProperties: c.f,
    initProperties: {
        needUpdateExpressList: false
    },
    data: {
        isCreate: false,
        maxlength: 200,
        shopIntroduction: '',
        shopName: '',
        shopLogo: '',
        bgUrl: '',
        expressText: '',
        expressList: [],
        showPosition: false,
        position: {},
        addressText: '',
        cursorSpacing: 0,
        enableHelpSell: false,
        expressEnable: false,
        shopIntrValue: '',
        shopNameValue: ''
    },
    methods: {
        onSign: (0, s._)(function () {
            var that = this;
            var { collection_activity_no: a } = that.$query;
            var { nick_name: n, avatar: l } = that.$query;
            var h = !a;
            return (0, s.D)(function () {
                return h
                    ? (that.s({
                          isCreate: h,
                          shopIntroduction: '这是我的店铺，欢迎大家来逛逛~',
                          expressText: i.E[s.bE.express],
                          expressList: [
                              {
                                  expressType: s.bE.express,
                                  expressStatus: 1,
                                  customList: [...o.D],
                                  isNew: true,
                                  isCustomEmpty: 0
                              }
                          ],
                          expressEnable: true,
                          enableHelpSell: true
                      }),
                      (that.needUpdateExpressList = true),
                      (0, s.d)(
                          function () {
                              if (!n || !l) {
                                  (0, s.i)({
                                      mask: true
                                  });
                                  return (0, s.f)(
                                      that
                                          .$baseRequest(
                                              t(
                                                  t({}, s.fW),
                                                  {},
                                                  {
                                                      noErrorToast: true
                                                  }
                                              )
                                          )
                                          .catch(s.e),
                                      function (e) {
                                          var { result: t } = e || {};
                                          (0, s.j)();
                                          if (t) {
                                              n = t.nickName;
                                              l = t.avatar;
                                          }
                                      }
                                  );
                              }
                          },
                          function () {
                              that.s({
                                  shopName: n ? (0, s.eK)(n, 12) + '的小店' : '',
                                  shopLogo: l || ''
                              });
                          }
                      ))
                    : (that.$showLoading({
                          title: ''
                      }),
                      (0, s.a8)(
                          Promise.all([
                              that
                                  .$baseRequest({
                                      url: '/api/ktt_shop/shop_query/query_shop_for_business',
                                      $c: true,
                                      $s: true,
                                      $e: true,
                                      data: {
                                          activityNo: a
                                      }
                                  })
                                  .then((t) => {
                                      var {
                                          result: {
                                              shopName: s,
                                              shopLogo: i,
                                              shopIntroduction: o,
                                              expressList: a,
                                              bgUrl: n,
                                              showPosition: l = 0,
                                              shopAddress: u = {},
                                              enableHelpSell: p
                                          }
                                      } = t;
                                      that.$hideLoading();
                                      that.s({
                                          isCreate: h,
                                          shopName: s,
                                          shopLogo: i,
                                          bgUrl: n,
                                          shopIntroduction: o,
                                          expressText: (0, r.g)(a),
                                          expressList: a,
                                          showPosition: !!l,
                                          position: {
                                              latitude: +u.lat || void 0,
                                              longitude: +u.lng || void 0,
                                              name: u.address || ''
                                          },
                                          addressText: u.address || '',
                                          enableHelpSell: p,
                                          expressEnable: (0, c.i)(a)
                                      });
                                  })
                                  .catch((t) => {
                                      that.$hideLoading();
                                      (0, c.h)(t);
                                  })
                          ])
                      ));
            });
        }),
        onShow: function () {
            if (this.cancelSetLogisticsMethod) {
                this.cancelSetLogisticsMethod();
            }
        },
        O7: (0, s.bX)(
            function (e) {
                this.handleMallDescBlur(e);
            },
            300,
            {
                trailing: true
            }
        ),
        handleMallDescBlur(t) {
            var { value: i, target: o } = (0, s.g)(t);
            this.s(e({}, '' + o, i));
        },
        handleChangeLogistics() {
            var { expressList: e } = this;
            s.J.trigger(63, {
                expressList: e,
                canSelectMultiLogistics: true,
                mentionManagerEnabled: false
            });
            s.J.cancelEvent(62);
            if (this.cancelSetLogisticsMethod) {
                this.cancelSetLogisticsMethod();
            }
            this.cancelSetLogisticsMethod = s.J.listenOnce(62, (e) => {
                var { expressList: t } = e;
                this.needUpdateExpressList = true;
                var i = (0, c.i)(t);
                this.s({
                    expressList: t,
                    expressText: (0, r.g)(t),
                    expressEnable: i
                });
                if ((0, a.g)(t)) {
                    this.$showModal({
                        title: '请填写各商品物流重量',
                        content: '您设置了按重量计费运费模板，需要填写各商品重量，若未填写则默认重量为0，保存运费模板后立即生效',
                        confirmText: '去填写',
                        cancelText: '我已填写'
                    }).then((e) => {
                        if (e && e.confirm) {
                            (0, s.O)({
                                url: s.L.mallGoods,
                                params: {
                                    is_charge_by_weight: '1',
                                    collection_activity_no: this.$query.collection_activity_no
                                }
                            });
                        }
                    });
                }
            });
            (0, s.O)({
                url: s.L.logisticsMethod,
                params: {
                    can_edit_shipping_template: 1,
                    can_edit_express: 1,
                    create_mall_template: 1
                }
            });
        },
        handleConfirm: (0, s.bX)(
            (0, s._)(function () {
                var that = this;
                var { enableHelpSell: t, isCreate: i, shopLogo: o, shopIntroduction: a, expressList: r, shopName: l, bgUrl: h } = that;
                if (o) {
                    if (l.trim()) {
                        if (a.trim()) {
                            return (0, s.f)(that.checkProtocolAndPhone(), function (u) {
                                if (u) {
                                    return (0, s.f)(that.checkAuthPhone(), function (u) {
                                        if (u) {
                                            (0, s.i)({
                                                mask: true
                                            });
                                            return (function () {
                                                if (i) {
                                                    var u = (0, n.f)(r);
                                                    return !(0, c.i)(r) && t
                                                        ? void that.$showToast({
                                                              title: '目前仅支持物流方式仅为快递时，可开启帮卖分销'
                                                          })
                                                        : (0, s.f)(
                                                              that
                                                                  .$baseRequest({
                                                                      url: '/api/ktt_shop/shop_operate/create_shop',
                                                                      $c: true,
                                                                      $s: true,
                                                                      data: {
                                                                          shopLogo: o,
                                                                          shopIntroduction: a,
                                                                          shopName: l,
                                                                          expressList: u,
                                                                          enableHelpSell: t
                                                                      }
                                                                  })
                                                                  .catch(s.e),
                                                              function (t) {
                                                                  s.J.trigger('editChainDetail', {});
                                                                  var i = (0, s.k)(t || {}, 'result.activityNo');
                                                                  (0, s.j)(!i);
                                                                  var { no_nv_reload: o } = that.$query;
                                                                  !o && i
                                                                      ? (0, s.dz)({
                                                                            url: s.L.mallHome,
                                                                            params: {
                                                                                collection_activity_no: i,
                                                                                need_guide: 1
                                                                            }
                                                                        })
                                                                      : o &&
                                                                        i &&
                                                                        (s.J.trigger(5, {
                                                                            activityNo: i
                                                                        }),
                                                                        (0, s.dy)());
                                                              }
                                                          );
                                                }
                                                var p = that.needUpdateExpressList ? (0, n.f)(r) : void 0;
                                                var d = (0, c.i)(p);
                                                return (0, s.d)(
                                                    function () {
                                                        if (!d && !t) {
                                                            return (0, s.a8)(that.updateHelpSellStatus(that.$query.collection_activity_no, !!t));
                                                        }
                                                    },
                                                    function () {
                                                        Promise.all([
                                                            that
                                                                .$baseRequest({
                                                                    url: '/api/ktt_shop/shop_operate/update_shop',
                                                                    $c: true,
                                                                    $s: true,
                                                                    data: {
                                                                        activityNo: that.$query.collection_activity_no,
                                                                        shopLogo: o,
                                                                        shopIntroduction: a,
                                                                        bgUrl: h,
                                                                        shopName: l,
                                                                        expressList: p,
                                                                        enableHelpSell: t
                                                                    }
                                                                })
                                                                .catch(s.e),
                                                            that.savePosition()
                                                        ])
                                                            .then(
                                                                (0, s._)(function (i) {
                                                                    var [o] = i;
                                                                    var a = false;
                                                                    return (function () {
                                                                        if (o && o.success) {
                                                                            return (0, s.d)(
                                                                                function () {
                                                                                    if ((0, s.k)(o, 'result.isCallback')) {
                                                                                        return (0, s.f)(that.checkReady().catch(s.e), function (e) {
                                                                                            (0, s.j)();
                                                                                            e || (a = true);
                                                                                        });
                                                                                    }
                                                                                },
                                                                                function (i) {
                                                                                    return a
                                                                                        ? i
                                                                                        : (0, s.D)(function () {
                                                                                              return t || d
                                                                                                  ? (0, s.f)(
                                                                                                        that.updateHelpSellStatus(that.$query.collection_activity_no, !!t),
                                                                                                        function (e) {
                                                                                                            return (0, s.D)(function () {
                                                                                                                if (null == e ? void 0 : e.success) {
                                                                                                                    return (0, s.f)(
                                                                                                                        (0, s.aj)({
                                                                                                                            title: '修改成功'
                                                                                                                        }),
                                                                                                                        function () {
                                                                                                                            (0, s.dy)();
                                                                                                                        }
                                                                                                                    );
                                                                                                                }
                                                                                                            });
                                                                                                        }
                                                                                                    )
                                                                                                  : (0, s.f)(
                                                                                                        (0, s.aj)({
                                                                                                            title: '修改成功'
                                                                                                        }),
                                                                                                        function () {
                                                                                                            (0, s.dy)();
                                                                                                        }
                                                                                                    );
                                                                                          });
                                                                                }
                                                                            );
                                                                        }
                                                                        (0, s.j)(true);
                                                                    })();
                                                                })
                                                            )
                                                            .catch(() => {
                                                                (0, s.j)(true);
                                                            });
                                                    }
                                                );
                                            })();
                                        }
                                    });
                                }
                            });
                        }
                        that.$showToast({
                            title: '请填写店铺简介'
                        });
                    } else {
                        (0, s.h)({
                            title: '店铺名称不可为空'
                        });
                    }
                } else {
                    (0, s.h)({
                        title: '店铺头像不可为空'
                    });
                }
            }),
            500
        ),
        bn() {
            this.hideAuthPhoneDialog();
            this.handleConfirm();
        },
        O8() {
            this.s({
                showPosition: !this.showPosition
            });
        },
        checkReady(e) {
            if (void 0 === e) {
                e = 1;
            }
            return new Promise((t, i) => {
                var that = this;
                try {
                    if (e > 50) {
                        this.$showToast({
                            title: '修改失败，请稍后再试'
                        });
                        return i();
                    }
                    setTimeout(
                        (0, s._)(function () {
                            return (0, s.f)(
                                that
                                    .$baseRequest({
                                        url: '/api/ktt_shop/shop_operate/callback_express',
                                        $c: true,
                                        $s: true,
                                        data: {
                                            activity_no: that.$query.collection_activity_no
                                        }
                                    })
                                    .catch(s.e),
                                function (a) {
                                    var r = (0, s.k)(a || {}, 'result.expressModifyStatus');
                                    return 1 === r
                                        ? t(that.checkReady(e + 1))
                                        : 2 === r
                                        ? t(true)
                                        : (that.$showToast({
                                              title: '修改失败，请稍后再试'
                                          }),
                                          i());
                                }
                            );
                        }),
                        1000
                    );
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                    this.$showToast({
                        title: '修改失败，请稍后再试'
                    });
                    i(e);
                }
            });
        },
        O9(e) {
            var { value: t, target: i } = (0, s.g)(e);
            (0, s.c5)(this, '' + i, t);
        },
        O_(t) {
            var { value: i, target: o } = (0, s.g)(t);
            this.s(e({}, '' + o, '' === i ? '' : i));
        },
        Pa: (0, s._)(function () {
            var that = this;
            return (0, s.f)(
                (0, s.as)({
                    count: 1,
                    sizeType: ['original', 'compressed'],
                    sourceType: ['album', 'camera']
                }).catch(s.e),
                function (t) {
                    return (0, s.D)(function () {
                        if (t) {
                            var i = t.tempFilePaths[0];
                            that.$showLoading({
                                title: '上传中'
                            });
                            return (0, s.f)(
                                (0, s.hn)({
                                    path: i
                                }).catch(s.e),
                                function (t) {
                                    var { url: s } = t || {};
                                    that.$hideLoading();
                                    if (s) {
                                        that.s({
                                            shopLogo: s
                                        });
                                    }
                                }
                            );
                        }
                    });
                }
            );
        }),
        Pb() {
            this.s({
                showShopNameEdit: true,
                shopNameValue: this.shopName
            });
        },
        Pc() {
            this.s({
                showShopNameEdit: false
            });
        },
        Pd() {
            setTimeout(() => {
                this.s({
                    showShopNameEdit: false,
                    shopName: this.shopNameValue
                });
            }, 100);
        },
        Pe: (0, s._)(function () {
            var that = this;
            return (0, s.f)(
                (0, s.as)({
                    count: 1,
                    sizeType: ['original', 'compressed'],
                    sourceType: ['album', 'camera']
                }).catch(s.e),
                function (t) {
                    return (0, s.D)(function () {
                        if (t) {
                            var i = t.tempFilePaths[0];
                            that.$showLoading({
                                title: '上传中'
                            });
                            return (0, s.f)(
                                (0, s.at)({
                                    filePath: i
                                }).catch(s.e),
                                function (t) {
                                    var { url: s } = t || {};
                                    that.$hideLoading();
                                    if (s) {
                                        that.s({
                                            bgUrl: s
                                        });
                                    }
                                }
                            );
                        }
                    });
                }
            );
        }),
        Pf() {
            this.s({
                showMallIntrEdit: true,
                shopIntrValue: this.shopIntroduction
            });
        },
        Pg() {
            this.s({
                showMallIntrEdit: false
            });
        },
        Ph() {
            this.s({
                showMallIntrEdit: false,
                shopIntroduction: this.shopIntrValue
            });
        },
        Pi() {
            (0, s.O)({
                url: s.L.mallShare,
                params: {
                    collection_activity_no: this.$query.collection_activity_no
                }
            });
        },
        Pj(e) {
            var { value: t } = (0, s.g)(e);
            this.s({
                addressText: (t || '').trim(),
                position: {}
            });
        },
        vx: (0, s._)(function () {
            var that = this;
            return (0, s.f)(s.w.chooseLocation(), function (t) {
                t = t || {};
                that.s({
                    position: t,
                    addressText: t.name || ''
                });
            });
        }),
        savePosition: (0, s._)(function () {
            var that = this;
            var { position: t, addressText: i = '', showPosition: o } = that;
            var { collection_activity_no: a } = that.$query;
            return (function () {
                if (o) {
                    var r = {};
                    if (t && t.name) {
                        r = {
                            lat: '' + t.latitude,
                            lng: '' + t.longitude,
                            address: t.name
                        };
                    } else {
                        if (!i.trim()) {
                            throw (
                                ((0, s.h)({
                                    title: '您还未填写地址'
                                }),
                                new Error())
                            );
                        }
                        r.address = i.trim();
                    }
                    return (0, s.a8)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_shop/shop_address/edit_address',
                                $s: true,
                                data: {
                                    activityNo: a,
                                    shopAddress: r
                                }
                            })
                            .catch(() => {
                                throw (
                                    ((0, s.h)({
                                        title: '地址保存失败，请稍后重试'
                                    }),
                                    new Error())
                                );
                            })
                    );
                }
                return (0, s.a8)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_shop/shop_address/hide_address',
                            $s: true,
                            data: {
                                activityNo: a
                            }
                        })
                        .catch(() => {
                            throw (
                                ((0, s.h)({
                                    title: '地址隐藏失败，请稍后重试'
                                }),
                                new Error())
                            );
                        })
                );
            })();
        }),
        Pk() {
            this.s({
                cursorSpacing: 220
            });
        },
        cancelSetLogisticsMethod() {},
        OZ() {
            s.J.cancelEvent(10);
            s.J.listen(10, (e) => {
                var { on: t } = e;
                this.s({
                    enableHelpSell: t
                });
            });
            var { expressList: e } = this;
            s.J.trigger(63, {
                expressList: e,
                canSelectMultiLogistics: true,
                mentionManagerEnabled: false
            });
            s.J.cancelEvent(62);
            if (this.cancelSetLogisticsMethod) {
                this.cancelSetLogisticsMethod();
            }
            this.cancelSetLogisticsMethod = s.J.listen(62, (e) => {
                var { expressList: t } = e;
                this.needUpdateExpressList = true;
                var i = (0, c.i)(t);
                this.s({
                    expressList: t,
                    expressText: (0, r.g)(t),
                    expressEnable: i
                });
                if ((0, a.g)(t)) {
                    this.$showModal({
                        title: '请填写各商品物流重量',
                        content: '您设置了按重量计费运费模板，需要填写各商品重量，若未填写则默认重量为0，保存运费模板后立即生效',
                        confirmText: '去填写',
                        cancelText: '我已填写'
                    }).then((e) => {
                        if (e && e.confirm) {
                            (0, s.O)({
                                url: s.L.mallGoods,
                                params: {
                                    is_charge_by_weight: '1',
                                    collection_activity_no: this.$query.collection_activity_no
                                }
                            });
                        }
                    });
                }
            });
            var { enableHelpSell: t, expressEnable: i } = this;
            var { collection_activity_no: o } = this.$query;
            (0, s.O)({
                url: s.L.distributionSetting,
                params: {
                    express_enable: i,
                    init_value: t,
                    collection_activity_no: o,
                    no_request: 1
                }
            });
        }
    }
});
</script>
<style>
.ff0 {
    margin-bottom: 138rpx;
}
.ff0 .ffg {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding-left: 32rpx;
}
.ff0 .wz {
    padding: 32rpx 32rpx 32rpx 0;
}
.ff0 .wz:not(:last-child) {
    border-bottom: 1px solid #f5f5f5;
}
.ff0 .dum {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
}
.ff0 .dum .j2 {
    margin-right: 32rpx;
    min-width: 128rpx;
}
.ff0 .dum .ffh {
    flex-grow: 1;
    font-size: 30rpx;
    height: 32rpx;
    justify-content: flex-end;
    text-align: right;
    white-space: nowrap;
}
.ff0 .dum .ffh,
.ff0 .dum .ffi {
    align-items: center;
    color: #9c9c9c;
    display: flex;
}
.ff0 .dum .ffi .ffk {
    font-size: 30rpx;
}
.ff0 .dum .ffi .ffl {
    margin-bottom: -2rpx;
}
.ff0 .dum .ais,
.ff0 .dum .ff1 {
    border-radius: 4rpx;
    height: 64rpx;
    width: 64rpx;
}
.ff0 .dum .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png');
    background-position: 50% 50%;
    background-size: cover;
    height: 48rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
.ff0 .ff4 .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 12rpx;
}
.ff0 .ff4 .ff5 {
    margin-top: 32rpx;
}
.ff0 .ff4 .ff5,
.ff0 .ff4 .ff5 .ff6 {
    align-items: center;
    display: flex;
    height: 90rpx;
    width: 100%;
}
.ff0 .ff4 .ff5 .ff6 {
    background-color: #f7f7f7;
    font-size: 30rpx;
    padding: 0 24rpx;
}
.ff0 .ff4 .ff5 .ff6 .lj {
    flex-shrink: 0;
    line-height: 30rpx;
    margin-right: 24rpx;
}
.ff0 .ff4 .ff5 .ff6 input {
    flex-grow: 1;
    height: 48rpx;
    text-align: right;
}
.ff0 .ff4 .ff5 .ff6 .c {
    color: #9c9c9c;
}
.ff0 .ff4 .ff5 .ff6 .aoi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5de4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 36rpx 36rpx;
    height: 68rpx;
    margin-right: -16rpx;
    width: 68rpx;
}
.ff0 .ha {
    background-color: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx 32rpx;
    position: fixed;
    right: 0;
}
.ff0 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 1;
    padding: 28rpx;
    text-align: center;
}
.ff7,
.ff8 {
    background-color: #fff;
    border-radius: 16rpx;
    line-height: 1;
    padding: 48rpx 44rpx;
    position: relative;
    top: 0;
    transition: all 0.4s ease-in-out;
    width: 590rpx;
}
.ff7 .t,
.ff8 .t {
    font-size: 34rpx;
    font-weight: 700;
    text-align: center;
}
.ff7 .lm,
.ff8 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    margin-top: 32rpx;
    padding: 28rpx;
    text-align: center;
}
.ff7 .a37,
.ff8 .a37 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4754.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.ff7 .dd {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    height: 94rpx;
    margin-top: 24rpx;
}
.ff7 .dd .ash {
    color: #9c9c9c;
    width: 100%;
}
.ff8 .dd {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    font-size: 30rpx;
    height: 312rpx;
    margin-top: 32rpx;
    padding: 24rpx;
    position: relative;
}
.ff8 .dd .ff9 {
    height: 242rpx;
    width: 100%;
}
.ff8 .dd .ff_ {
    bottom: 16rpx;
    color: #9c9c9c;
    line-height: 1;
    position: absolute;
    right: 16rpx;
}
</style>
