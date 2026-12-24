<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="(isEdit ? '编辑' : '创建') + '运费模板'"></el>
            <v class="b6p">
                <v class="aiy">
                    <v class="baf d6p">
                        <v class="bkl">模板名称</v>
                        <v class="template-name-input">
                            <textarea
                                autoHeight
                                disableDefaultPadding
                                :adjustPosition="false"
                                @blur="handleInput"
                                @input="handleInput"
                                class="cx1"
                                cursorSpacing="40"
                                data-key="materialName"
                                maxlength="-1"
                                placeholder="如：生鲜专用模板"
                                placeholderStyle="color: #9C9C9C"
                                :value="materialName"
                            ></textarea>
                        </v>
                    </v>
                </v>
                <v class="aiy">
                    <v class="baf">
                        <v class="bkl">运费规则</v>
                        <v @tap.native="handleDeliverRuleAdd" class="d6q">
                            <v class="d6r"></v>
                            添加规则
                        </v>
                    </v>
                    <v class="d6s d6t" v-if="shippingCostRegions.length">
                        <v class="d6u" v-for="(item, index) in shippingCostRegions" :key="index">
                            <v class="d6v">
                                <v class="ky">{{ index + 1 }}</v>
                                <v @tap.native.stop.prevent="handleDeliverRuleRemove($event, { index })" class="b34" :data-index="index">删除</v>
                            </v>

                            <v
                                @tap.native="gotoChooseArea($event, { index, type: LOCATION_SELECT_TYPE.shippingCostArea })"
                                class="rt rule-area"
                                :data-index="index"
                                :data-type="LOCATION_SELECT_TYPE.shippingCostArea"
                            >
                                <text class="row-left lj">选择省市</text>
                                <v class="ru">
                                    <text class="lk" v-if="item.regionList.length">已选{{ item.regionList.length }}个省市</text>
                                    <text class="v4" v-else>去选择</text>
                                    <v class="c6"></v>
                                </v>
                            </v>

                            <v @tap.native="gotoManageDeliverRule($event, { index })" class="rt rule-charge" :data-index="index">
                                <text class="row-left lj">对应运费规则</text>
                                <v class="ru">
                                    <text class="lk" v-if="item.rule">{{ item.rule }}</text>
                                    <text class="v4" v-else>去设置</text>
                                    <v class="c6"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="gotoChooseArea($event, { type: LOCATION_SELECT_TYPE.noShippingArea })" class="d6s d6w" :data-type="LOCATION_SELECT_TYPE.noShippingArea">
                        <text class="row-left lj">不配送地区</text>
                        <v class="ru">
                            <text class="lk" v-if="noShippingRegions.length">已选择{{ noShippingRegions.length }}个省市</text>
                            <text class="v4" v-else>去选择</text>
                            <v class="c6"></v>
                        </v>
                    </v>
                    <v class="d6s d6x dnd" v-if="freeShippingRegionsCount">
                        <text>未设置的{{ freeShippingRegionsCount }}个省市（全部地区/部分地区）默认包邮</text>
                    </v>
                </v>
                <v class="aiy" v-if="isEdit">
                    <v @tap.native="setDataBooleanChange($event, { path: 'showDeleteConfirmDialog' })" class="d6y" data-path="showDeleteConfirmDialog">删除运费模板</v>
                </v>
                <t></t>
            </v>
            <v class="dt1">
                <v class="dt2">
                    <v @tap.native="handleSubmitTap" class="a4p bcp">保存</v>
                </v>
                <t></t>
            </v>
            <mj
                @cancel="setDataBooleanChange($event, { path: 'showDeleteConfirmDialog' })"
                @close="setDataBooleanChange($event, { path: 'showDeleteConfirmDialog' })"
                @confirm="handleDeleteConfirmDialogConfirm($event, { path: 'showDeleteConfirmDialog' })"
                :content="goodsCount ? '该模板已用于' + goodsCount + '个商品；删除后，这些商品将默认包邮' : ''"
                data-path="showDeleteConfirmDialog"
                title="确定删除该运费模版吗？"
                v-if="showDeleteConfirmDialog"
            ></mj>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var i = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/y');
var n = require('../../../c');
var a = require('../../$/a5');
var s = require('../../c');
var o = require('../../$/hs');
var r = require('../../$/hq');
var g = require('../../$/ai');
var p = ['index', 'shippingCostRegions'];
var l = ['index', 'shippingCostType'];
var d = {
    regionList: [],
    freeShippingConditionRule: {
        freeShippingGoodsNumStandard: null,
        freeShippingPriceStandard: null
    },
    shippingRule: {
        isFixCost: true,
        basicShippingStandard: null,
        basicShippingCost: null,
        addShippingStandard: null,
        addShippingCost: null
    },
    rule: ''
};
var h = {
    shippingCostArea: 0,
    noShippingArea: 1,
    freeShippingArea: 2
};
(0, a.p)({
    mixins: [n.gl],
    pageProperties: s.cs,
    regions: [],
    regionMap: {},
    index: -1,
    locking: false,
    createMallTemplate: false,
    data: {
        LOCATION_SELECT_TYPE: h,
        $gray: {
            gangaotai: false
        },
        isEdit: false,
        materialId: '',
        materialName: '',
        shippingCostType: null,
        shippingCostRegions: [(0, n.dB)(d)],
        noShippingRegions: [],
        freeShippingRegions: [],
        showDeleteConfirmDialog: false,
        goodsCount: ''
    },
    onLoad() {
        var { create_mall_template: e } = this.$query;
        this.createMallTemplate = !!e;
        this.regions = o.R;
        this.$gray.gangaotai || (this.regions = o.R.filter((e) => !r.B.includes(e.regionId)));
        this.initRegionMap();
        n.J.listen(81, (e) => {
            var { index: n, shippingCostRegions: a = [] } = e;
            var o = t(e, p);
            this.index = n;
            this.setData(
                i(
                    i({}, o),
                    {},
                    {
                        shippingCostRegions: a.map((e) =>
                            i(
                                i({}, e),
                                {},
                                {
                                    rule: (0, s.ci)(e, o.shippingCostType)
                                }
                            )
                        ),
                        isEdit: true
                    }
                ),
                this.updateFreeShippingRegions
            );
        });
        n.J.listen(84, (e) => {
            var { index: n, shippingCostType: a } = e;
            var o = t(e, l);
            var { shippingCostRegions: r } = this;
            r[n] = i(i({}, r[n]), o);
            (0, s.ci)(r[n], a);
            var g = {
                shippingCostRegions: r
            };
            if (null !== a) {
                g.shippingCostType = a;
            }
            this.setData(g);
        });
        n.J.listen(78, (e) => {
            var { mode: i, modeIndex: t, selectedRegions: n } = e;
            var { shippingCostRegions: a } = this;
            if (i === h.shippingCostArea) {
                a[t].regionList = n;
                this.setData(
                    {
                        shippingCostRegions: a
                    },
                    this.updateFreeShippingRegions
                );
            } else {
                if (i === h.noShippingArea) {
                    this.setData(
                        {
                            noShippingRegions: n
                        },
                        this.updateFreeShippingRegions
                    );
                }
            }
        });
    },
    onUnload() {
        n.J.cancel(81);
        n.J.cancel(84);
        n.J.cancel(78);
    },
    initRegionMap: (0, n._)(function () {
        var that = this;
        var { gangaotai: i } = that.$gray;
        var t = {};
        return (0, n.o)(function () {
            return (0, n.f)(n.dH.getRegionsData().catch(n.e), function () {
                var a = n.dH.getRegions();
                if (!a) {
                    that.$showToast({
                        title: '获取地址失败，请稍后重试'
                    });
                    return void (0, n.dy)();
                }
                i || (a = a.filter((e) => !r.B.includes(e.id)));
                a.forEach((e) => {
                    t[e.id] = e;
                });
                that.regionMap = t;
                var { shippingCostRegions: s = [], noShippingRegions: o = [] } = that;
                if (o.length || s.some((e) => e && (e.regionList || []).length)) {
                    that.updateFreeShippingRegions();
                }
            });
        }, n.q);
    }),
    handleInput(i) {
        var { key: t, value: a = '' } = (0, n.g)(i);
        this.setData(e({}, t, a.trim()));
    },
    handleDeliverRuleAdd() {
        var { shippingCostRegions: e } = this;
        if (e.length >= 10) {
            this.$showToast({
                title: '最多添加10条运费规则'
            });
        } else {
            e.push((0, n.dB)(d)),
                this.setData({
                    shippingCostRegions: e
                });
        }
    },
    handleDeliverRuleRemove(e) {
        var { index: i } = (0, n.g)(e);
        var { shippingCostRegions: t } = this;
        t.splice(i, 1);
        this.setData(
            {
                shippingCostRegions: t
            },
            this.updateFreeShippingRegions
        );
    },
    handleSubmitTap: (0, n._)(function () {
        var that = this;
        if (!that.locking && that.validate()) {
            if (Object.keys(that.regionMap).length) {
                that.locking = true;
                var { isEdit: t, materialId: a, materialName: o, shippingCostRegions: r = [], noShippingRegions: g, freeShippingRegions: p, shippingCostType: l } = that;
                var d = {
                    materialName: o,
                    shippingCostRegions: r.map((e) => i(i({}, e), (0, s.cg)(e, l, true))),
                    noShippingRegions: g,
                    freeShippingRegions: p,
                    shippingCostType: l,
                    materialId: ''
                };
                if (t) {
                    d.materialId = a;
                }
                return (0, n.f)(that.saveMaterial(d), function (a) {
                    a
                        ? (n.J.trigger(
                              82,
                              i(
                                  i({}, d),
                                  {},
                                  {
                                      isEdit: t,
                                      index: that.index
                                  }
                              )
                          ),
                          setTimeout(() => {
                              that.locking = false;
                              (0, n.dy)();
                          }, 1500))
                        : (that.locking = false);
                });
            }
            that.$showToast({
                title: '省市区数据未加载完成，请稍后重试',
                icon: 'none'
            });
        }
    }),
    handleDeleteConfirmDialogConfirm: (0, n._)(function (e) {
        var that = this;
        if (!that.locking) {
            that.locking = true;
            var { materialId: t } = that;
            return (0, n.f)(that.deleteMaterial(t), function (a) {
                a
                    ? (n.J.trigger(82, {
                          isDelete: true,
                          materialId: t,
                          index: that.index
                      }),
                      that.setDataBooleanChange(e),
                      setTimeout(() => {
                          that.locking = false;
                          (0, n.dy)();
                      }, 1500))
                    : (that.locking = false);
            });
        }
    }),
    gotoManageDeliverRule(e) {
        var { index: t } = (0, n.g)(e);
        var { shippingCostType: a, shippingCostRegions: s, isEdit: o } = this;
        var r = i(
            i(
                {
                    index: t
                },
                s[t]
            ),
            {},
            {
                shippingCostType: a,
                canSelectPieceOrWeight: false
            }
        );
        (this.createMallTemplate && o) || s.some((e, i) => !(0, n.k)(e, 'shippingRule.isFixCost') && i !== t) || (r.canSelectPieceOrWeight = true);
        n.J.trigger(83, r);
        (0, n.O)({
            url: n.L.deliverRuleManage
        });
    },
    gotoChooseArea(e) {
        var { type: i, index: t } = (0, n.g)(e);
        var { noShippingRegions: a, shippingCostRegions: s } = this;
        var o = {
            mode: i,
            modeIndex: -1,
            selectedRegions: [],
            disabledRegions: []
        };
        i === h.shippingCostArea
            ? ((o.selectedRegions = s[t].regionList),
              (o.disabledRegions = s
                  .filter((e, i) => e && i !== t)
                  .reduce((e, i) => e.concat(i.regionList || []), [])
                  .concat(a)),
              (o.modeIndex = t))
            : i === h.noShippingArea && ((o.selectedRegions = a), (o.disabledRegions = s.reduce((e, i) => e.concat(i.regionList || []), [])));
        n.J.trigger(77, o);
        (0, n.O)({
            url: n.L.deliverManageLocation
        });
    },
    saveMaterial: (0, n._)(function (e) {
        var t;
        var a = false;
        var that = this;
        var { isEdit: r } = that;
        return (0, n.n)(
            (0, n.o)(function () {
                var p = (r ? '修改' : '创建') + '运费模板成功';
                return (0, n.d)(
                    function () {
                        if (that.createMallTemplate) {
                            var a = r ? s.ct : s.cu;
                            var { materialName: l, shippingCostRegions: d, noShippingRegions: h, freeShippingRegions: c, shippingCostType: u, materialId: R } = e;
                            var f = {
                                shippingCostRegions: d,
                                noShippingRegions: h,
                                freeShippingRegions: c,
                                shippingCostType: u || g.S.PIECE_CHARGE,
                                templateId: R,
                                templateName: l
                            };
                            return (0, n.f)(
                                that
                                    .$baseRequest(
                                        i(
                                            i({}, a),
                                            {},
                                            {
                                                data: f
                                            }
                                        )
                                    )
                                    .catch(n.e),
                                function (e) {
                                    t = (e = e || {}).result;
                                    if (r) {
                                        p = '修改成功，关联商品已同步更新';
                                    }
                                }
                            );
                        }
                        var v = r ? s.cv : s.cw;
                        return (0, n.f)(
                            that
                                .$baseRequest(
                                    i(
                                        i({}, v),
                                        {},
                                        {
                                            data: e
                                        }
                                    )
                                )
                                .catch(n.e),
                            function (e) {
                                var { result: i = {} } = e || {};
                                t = i.materialOperateResult;
                            }
                        );
                    },
                    function () {
                        if (t) {
                            that.$showToast({
                                title: p
                            });
                        }
                        a = true;
                        return t;
                    }
                );
            }, n.q),
            function (e) {
                return !!a && e;
            }
        );
    }),
    deleteMaterial: (0, n._)(function (e) {
        var t = false;
        var that = this;
        return (0, n.n)(
            (0, n.o)(function () {
                var o;
                return (0, n.d)(
                    function () {
                        return that.createMallTemplate
                            ? (0, n.f)(
                                  that.$baseRequest(
                                      i(
                                          i({}, s.cx),
                                          {},
                                          {
                                              data: {
                                                  template_id: e
                                              }
                                          }
                                      )
                                  ),
                                  function (e) {
                                      var { result: i = {} } = e || {};
                                      o = i.success;
                                      that.$showToast({
                                          title: o ? '删除成功' : '删除失败，部分商品已置为默认包邮，请重新删除该运费模版'
                                      });
                                  }
                              )
                            : (0, n.f)(
                                  that.$baseRequest(
                                      i(
                                          i({}, s.cy),
                                          {},
                                          {
                                              data: {
                                                  material_id: e
                                              }
                                          }
                                      )
                                  ),
                                  function (e) {
                                      var { result: i = {} } = e || {};
                                      if ((o = i.materialOperateResult)) {
                                          that.$showToast({
                                              title: '删除成功'
                                          });
                                      }
                                  }
                              );
                    },
                    function () {
                        t = true;
                        return o;
                    }
                );
            }, n.q),
            function (e) {
                return !!t && e;
            }
        );
    }),
    updateFreeShippingRegions() {
        var { shippingCostRegions: e, noShippingRegions: i } = this;
        var t = e.reduce(
            (e, i) =>
                i && i.regionList.length
                    ? ((e, i) => {
                          var t = (0, n.dB)([...e, ...i]).reduce((e, i) => {
                              if (e[i.provinceId]) {
                                  e[i.provinceId].allSelect = e[i.provinceId].allSelect || i.allSelect;
                                  var t = (e[i.provinceId].cityIds || []).concat(i.cityIds || []);
                                  e[i.provinceId].cityIds = Array.from(new Set(t));
                              } else {
                                  e[i.provinceId] = i;
                              }
                              return e;
                          }, {});
                          return Object.values(t);
                      })(e, i.regionList)
                    : e,
            (0, n.dB)(i)
        );
        var a = this.regions
            .filter((e) => !t.find((i) => e.regionId === i.provinceId))
            .map((e) => ({
                provinceId: e.regionId,
                allSelect: true
            }));
        var s = t
            .filter((e) => !e.allSelect)
            .map((e) => {
                var i = this.regionMap[e.provinceId];
                var t = (null == i ? void 0 : i.children) || [];
                return {
                    provinceId: e.provinceId,
                    allSelect: false,
                    cityIds: t.map((e) => e.id).filter((i) => !e.cityIds.includes(i))
                };
            })
            .filter((e) => e.cityIds.length > 0);
        var o = a.concat(s);
        this.setData({
            freeShippingRegions: o,
            freeShippingRegionsCount: a.length
        });
    },
    validate() {
        var { materialName: e = '', shippingCostRegions: i = [] } = this;
        if (!e.trim()) {
            this.$showToast({
                title: '请输入模版名称',
                icon: 'none'
            });
            return false;
        }
        if (e.trim().length > 40) {
            this.$showToast({
                title: '模版名称最多不超过40字',
                icon: 'none'
            });
            return false;
        }
        for (var t = 0, n = i.length; t < n; t++) {
            var { regionList: a = [], rule: s = '' } = i[t] || {};
            if (!s) {
                this.$showToast({
                    title: '请设置运费规则',
                    icon: 'none'
                });
                return false;
            }
            if (!a.length) {
                this.$showToast({
                    title: '运费规则对应的省市不能为空',
                    icon: 'none'
                });
                return false;
            }
        }
        return true;
    }
});
</script>
<style>
.b6p {
    padding-bottom: 138rpx;
}
.b6p::after {
    content: '';
    display: block;
    height: 24rpx;
}
.dt1 {
    background-color: #fff;
    border-top: 1px solid #f7f7f7;
    bottom: 0;
    left: 0;
    position: fixed;
}
.dt1 .dt2 {
    align-items: center;
    display: flex;
    height: 138rpx;
    justify-content: space-between;
    padding: 0 24rpx;
    width: 100vw;
}
.dt1 .dt2 .a4p {
    border-radius: 8rpx;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.dt1 .dt2 .bcp {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.aiy {
    background-color: #fff;
}
.aiy + .aiy {
    margin-top: 24rpx;
}
.aiy .baf {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100vw;
}
.aiy .baf.d6p {
    align-items: flex-start;
    height: auto;
    padding: 30rpx 32rpx;
}
.aiy .baf.d6p .bkl {
    line-height: 38rpx;
}
.aiy .baf .bkl {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.aiy .baf .cx1 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 38rpx;
    white-space: pre-wrap;
    width: 526rpx;
    word-break: break-all;
}
.aiy .baf .d6q {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #00c867;
    display: flex;
    font-size: 26rpx;
    height: 46rpx;
    justify-content: center;
    line-height: 1;
    width: 162rpx;
}
.aiy .baf .d6q .d6r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb44.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    width: 30rpx;
}
.aiy .d6s {
    border-top: 1px solid #f7f7f7;
    font-size: 30rpx;
    padding: 0 32rpx;
    width: 100vw;
}
.aiy .d6s .lj {
    color: #151516;
}
.aiy .d6s .v4 {
    color: #9c9c9c;
}
.aiy .d6s .lk {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    color: #58595b;
    display: -webkit-box;
    line-height: 44rpx;
    max-height: 88rpx;
    max-width: 380rpx;
    overflow: hidden;
    text-overflow: ellipsis;
}
.aiy .d6s .c6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/41f9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    margin-left: 10rpx;
    width: 22rpx;
}
.aiy .d6t {
    padding: 24rpx 32rpx;
}
.aiy .d6t .d6u {
    background-color: rgba(0, 0, 0, 0.02);
    border-radius: 16rpx;
    overflow: hidden;
    position: relative;
    width: 100%;
}
.aiy .d6t .d6u .d6v {
    align-items: center;
    display: flex;
    height: 90rpx;
    justify-content: flex-end;
    padding: 0 24rpx;
    position: relative;
}
.aiy .d6t .d6u .d6v .b34 {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    height: 42rpx;
    width: 84rpx;
}
.aiy .d6t .d6u .d6v .b34,
.aiy .d6t .d6u .d6v .ky {
    align-items: center;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
}
.aiy .d6t .d6u .d6v .ky {
    background: rgba(7, 193, 96, 0.12);
    border-radius: 16rpx 0 16rpx 0;
    color: var(--theme-color-green, #07c160);
    height: 40rpx;
    left: 0;
    position: absolute;
    top: 0;
    width: 56rpx;
}
.aiy .d6t .d6u .rt {
    border-top: 1px solid #f4f4f4;
    display: flex;
    justify-content: space-between;
    padding: 32rpx 30rpx 32rpx 24rpx;
}
.aiy .d6t .d6u .rt .ru {
    align-items: center;
    display: flex;
}
.aiy .d6t .d6u + .d6u {
    margin-top: 24rpx;
}
.aiy .d6w {
    height: 96rpx;
    justify-content: space-between;
}
.aiy .d6w,
.aiy .d6w .ru,
.aiy .d6x {
    align-items: center;
    display: flex;
}
.aiy .d6x {
    font-size: 26rpx;
    height: 84rpx;
}
.aiy .d6x.dnd {
    color: #ff6722;
}
.aiy .d6y {
    color: #fa5151;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 96rpx;
    text-align: center;
}
</style>
