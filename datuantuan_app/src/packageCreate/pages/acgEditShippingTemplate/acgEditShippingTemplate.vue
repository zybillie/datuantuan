<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="b69">
                <v class="af-" v-if="isCreateOrEdit">
                    <v class="t dpq">模板名称</v>
                    <input
                        @blur="handleStandardBlur"
                        @input="L"
                        class="dpt"
                        data-maxlength="40"
                        data-maxlength-message="最多可以输入40个字"
                        data-path="materialName"
                        placeholder="请输入模板名称"
                        placeholderClass="brc"
                        :value="materialName"
                    />
                </v>
                <block v-else>
                    <v class="gr">若已设置默认运费模板，将自动填充对应的运费规则</v>
                    <v @tap.native="FM" class="af-">
                        <v class="t">运费模板</v>
                        <v class="ev"></v>
                    </v>
                </block>
                <v class="ai1">
                    <v class="af-">
                        <v class="t dpq">运费规则</v>
                        <v @tap.native="handleDeliverRuleAdd" class="dpr">
                            <v class="ax3"></v>
                            添加规则
                        </v>
                    </v>
                    <v class="dpu" v-if="shippingCostRegions.length">
                        <v class="dpv" v-for="(item, index) in shippingCostRegions" :key="index">
                            <v class="ka">{{ index + 1 }}</v>

                            <v class="ai2">
                                <v></v>
                                <v @tap.native.stop.prevent="handleDeliverRuleRemove($event, { index })" class="b34" :data-index="index">删除</v>
                            </v>

                            <v
                                @tap.native="gotoChooseArea($event, { index, type: LOCATION_SELECT_TYPE.shippingCostArea })"
                                class="ai2"
                                :data-index="index"
                                :data-type="LOCATION_SELECT_TYPE.shippingCostArea"
                            >
                                <v class="ai3">选择省市</v>
                                <v class="f6">
                                    <v v-if="item.regionList.length">已选择{{ item.regionList.length }}个省市</v>
                                    <v class="cx0" v-else>去选择</v>
                                    <v class="ev"></v>
                                </v>
                            </v>

                            <v class="ai2 dpw">
                                <v class="ai3">运费</v>
                                <v class="ah4">
                                    <input
                                        @blur="handleStandardBlur"
                                        @input="L"
                                        class="dpx"
                                        :data-path="'shippingCostRegions[' + index + '].shippingCostYuan'"
                                        data-type="price"
                                        placeholder="请输入"
                                        placeholderClass="brc"
                                        type="digit"
                                        :value="item.shippingCostYuan"
                                    />
                                    <v class="azy">元</v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="gotoChooseArea($event, { type: LOCATION_SELECT_TYPE.noShippingArea })" class="af- dpp" :data-type="LOCATION_SELECT_TYPE.noShippingArea">
                        <v>
                            <v class="t">不配送地区</v>
                            <v class="ctq">团购发布后不可修改</v>
                        </v>
                        <v class="b0c">
                            <text v-if="noShippingRegions.length">已选择{{ noShippingRegions.length }}个省市</text>
                            <v class="dps" v-else>去选择</v>
                            <v class="ev"></v>
                        </v>
                    </v>
                    <v class="bm-" v-if="freeShippingRegions.length">未设置的{{ freeShippingRegions.length }}个省市（全部地区/部分地区）默认包邮</v>
                </v>
                <v @tap.native="FL" class="dph" v-if="isEdit">删除运费模版</v>
                <v class="ai1" v-else-if="!isCreateOrEdit">
                    <v @tap.native="FN($event, { path: 'isNeedSave' })" class="af- dpo" data-path="isNeedSave">
                        <v class="t">保存为新模板</v>
                        <switch :checked="isNeedSave" color="#07C160" style="scale: 0.88"></switch>
                    </v>
                    <v class="af- dpn" v-if="isNeedSave">
                        <v class="t">模板名称</v>
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="dpt"
                            data-maxlength="40"
                            data-maxlength-message="最多可以输入40个字"
                            data-path="materialName"
                            placeholder="请输入模板名称"
                            placeholderClass="brc"
                            :value="materialName"
                        />
                    </v>
                </v>
                <v class="dpy"></v>
                <hw @confirm="handleConfirm" :okText="isCreateOrEdit ? '保存' : '确定'" type="confirm"></hw>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var i = require('../../../c');
var e = require('../../$/hs');
var t = require('../../$/hq');
var a = require('../../c');
var s = {
    shippingCostArea: 1,
    noShippingArea: 2
};
var n = {
    regionList: [],
    shippingCostYuan: ''
};
(0, i.f_)({
    pageProperties: a.A,
    behaviors: [i.s, i.a],
    initProperties: {
        regions: e.R
    },
    data: {
        shippingCostRegions: [n],
        LOCATION_SELECT_TYPE: s,
        noShippingRegions: [],
        freeShippingRegions: [],
        isNeedSave: false,
        isCreateOrEdit: false,
        isEdit: false,
        materialId: '',
        materialName: '',
        $gray: {
            gangaotai: false
        },
        materialNum: 0,
        isModifyChain: false,
        title: '设置运费'
    },
    methods: {
        onSign() {
            var { material_id: i, is_create_new: a } = this.$query;
            this.$gray.gangaotai || (this.regions = e.R.filter((i) => !t.B.includes(i.regionId)));
            var s = !!i || !!a;
            this.s({
                isCreateOrEdit: s,
                isEdit: !!i,
                title: s ? (i ? '编辑运费模版' : '创建运费模版') : '设置运费'
            });
            s
                ? i && this.FI(i)
                : (this.$eventChannel.on(367, (i) => {
                      var { acgShippingCostTemplateInfo: e, isModify: t } = i;
                      this.s({
                          isModifyChain: t
                      });
                      (null == e ? void 0 : e.fixedCostShippingRegions) ? this.FK(e) : this.FJ();
                  }),
                  this.queryAcgTemplateList());
        },
        queryAcgTemplateList: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/cet/list',
                        $c: true
                    })
                    .catch(i.e),
                function (i) {
                    if (null == i ? void 0 : i.result) {
                        var { materialNum: t } = i.result;
                        that.s({
                            materialNum: t
                        });
                    }
                }
            );
        }),
        FI: (0, i._)(function (e) {
            var t;
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/cet/detail',
                        $c: true,
                        data: {
                            material_id: e
                        }
                    })
                    .catch(i.e),
                function (i) {
                    if (null === (t = null == i ? void 0 : i.result) || void 0 === t ? void 0 : t.material) {
                        that.FK(i.result.material);
                    }
                }
            );
        }),
        FJ: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/cet/default',
                        $c: true
                    })
                    .catch(i.e),
                function (i) {
                    if (null == i ? void 0 : i.result) {
                        that.FK(i.result.material);
                    }
                }
            );
        }),
        FK(e) {
            if (e) {
                var { materialId: t, materialName: a, freeShippingRegions: s, noShippingRegions: n, fixedCostShippingRegions: r, isDefault: o } = e;
                var p = (r || []).map((e) => {
                    var { shippingCost: t, regionIdList: a } = e;
                    var s = (a || []).map((i) => ({
                        provinceId: i,
                        allSelect: true
                    }));
                    return {
                        shippingCost: t,
                        shippingCostYuan: i.N.price(t, 100),
                        regionList: s
                    };
                });
                this.s({
                    materialId: t,
                    materialName: a,
                    isDefault: o,
                    freeShippingRegions: (s || []).map((i) => ({
                        provinceId: i,
                        allSelect: true
                    })),
                    noShippingRegions: (n || []).map((i) => ({
                        provinceId: i,
                        allSelect: true
                    })),
                    shippingCostRegions: p
                });
            }
        },
        gotoChooseArea(e) {
            var { type: t, index: a } = (0, i.g)(e);
            var { noShippingRegions: n, shippingCostRegions: r, isModifyChain: o } = this;
            var p = {
                selectedRegions: [],
                disabledRegions: [],
                noMultiFreight: true,
                disableModify: false
            };
            t === s.shippingCostArea
                ? ((p.selectedRegions = r[a].regionList),
                  (p.disabledRegions = r
                      .filter((i, e) => i && e !== a)
                      .reduce((i, e) => i.concat(e.regionList || []), [])
                      .concat(n)))
                : t === s.noShippingArea && ((p.selectedRegions = n), (p.disabledRegions = r.reduce((i, e) => i.concat(e.regionList || []), [])), (p.disableModify = o));
            i.J.cancel(77);
            i.J.trigger(77, p);
            i.J.cancel(78);
            i.J.listen(78, (i) => {
                var { selectedRegions: e } = i;
                t === s.shippingCostArea
                    ? ((r[a].regionList = e),
                      this.s({
                          shippingCostRegions: r
                      }))
                    : t === s.noShippingArea &&
                      this.s({
                          noShippingRegions: e
                      });
                this.updateFreeShippingRegions();
            });
            (0, i.O)({
                url: i.L.deliverManageLocation
            });
        },
        updateFreeShippingRegions() {
            var { shippingCostRegions: i, noShippingRegions: e } = this;
            var t = {};
            i.forEach((i) => {
                (i.regionList || []).forEach((i) => {
                    var { provinceId: e } = i;
                    t[e] = true;
                });
            });
            e.forEach((i) => {
                var { provinceId: e } = i;
                t[e] = true;
            });
            var a = this.regions
                .filter((i) => !t[i.regionId])
                .map((i) => ({
                    provinceId: i.regionId,
                    allSelect: true
                }));
            this.s({
                freeShippingRegions: a
            });
        },
        handleDeliverRuleAdd() {
            var { shippingCostRegions: e } = this;
            e.length >= 10
                ? this.$showToast({
                      title: '最多添加10条运费规则'
                  })
                : (e.push((0, i.dB)(n)),
                  this.s({
                      shippingCostRegions: e
                  }));
        },
        handleDeliverRuleRemove(e) {
            var { index: t } = (0, i.g)(e);
            var { shippingCostRegions: a } = this;
            a.splice(t, 1);
            this.s({
                shippingCostRegions: a
            });
            this.updateFreeShippingRegions();
        },
        FL: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                that.$showModal({
                    title: '确定删除该运费模版吗？'
                }),
                function (t) {
                    if (t.confirm) {
                        that.$baseRequest({
                            url: '/api/ktt_gateway/cet/delete',
                            $c: true,
                            data: {
                                material_id: that.materialId
                            }
                        })
                            .then(
                                (0, i._)(function () {
                                    return (0, i.f)(
                                        (0, i.aj)({
                                            title: '删除成功'
                                        }),
                                        function () {
                                            (0, i.dy)();
                                        }
                                    );
                                })
                            )
                            .catch(i.e);
                    }
                }
            );
        }),
        FM() {
            var { isModifyChain: e } = this;
            e
                ? this.$showToast({
                      title: '开团后不可更换运费模板'
                  })
                : (this.$eventChannel.cancel(73),
                  this.$addNextShowCallback(() => {
                      this.$eventChannel.once(73, (i) => {
                          var { materialId: e } = i;
                          this.FI(e);
                      });
                      this.queryAcgTemplateList();
                  }),
                  (0, i.O)({
                      url: i.L.deliverManage,
                      params: {
                          is_from_acg: 1
                      }
                  }));
        },
        FN() {
            var { isNeedSave: i, materialNum: e } = this;
            if (!i && e >= 10) {
                this.s({
                    isNeedSave: false
                });
                return void this.$showToast({
                    title: '模版数量已达上限，最多10个'
                });
            }
            this.s({
                isNeedSave: !i
            });
        },
        validateTemplate() {
            var { materialName: e = '', shippingCostRegions: t = [], isNeedSave: a, isCreateOrEdit: s } = this;
            var n = new i.bN();
            if (a || s) {
                n.add('required', e, '请输入模版名称');
                n.add('maxLength', e, 40, '模版名称最多不超过40字');
            }
            for (var r = 0, o = t.length; r < o; r++) {
                var { regionList: p, shippingCostYuan: g } = t[r] || {};
                n.add('required', p.length, '请选择第' + (r + 1) + '个规则的省市');
                n.add('required', g, '请输入第' + (r + 1) + '个规则的运费');
                n.add('shouldBePrice', g, '请第' + (r + 1) + '个规则运费设置不正确');
            }
            var l = n.validate();
            return (
                !l ||
                (this.$showToast({
                    title: l
                }),
                false)
            );
        },
        handleConfirm: (0, i.bM)(
            (0, i._)(function () {
                var e = false;
                var that = this;
                if (that.validateTemplate()) {
                    var {
                        materialName: a,
                        freeShippingRegions: s,
                        noShippingRegions: n,
                        shippingCostRegions: r,
                        materialId: o,
                        isCreateOrEdit: p,
                        isNeedSave: g,
                        isEdit: l
                    } = that;
                    var d = {
                        materialName: a,
                        freeShippingRegions: s.map((i) => i.provinceId),
                        noShippingRegions: n.map((i) => i.provinceId),
                        fixedCostShippingRegions: r.map((i) => {
                            var { shippingCostYuan: e, regionList: t } = i;
                            return {
                                shippingCost: Math.round(100 * parseFloat(e)),
                                regionIdList: t.map((i) => i.provinceId)
                            };
                        })
                    };
                    return (0, i.d)(
                        function () {
                            if (p || g) {
                                if (l) {
                                    Object.assign(d, {
                                        materialId: o
                                    });
                                }
                                var a = l ? '/api/ktt_gateway/cet/update' : '/api/ktt_gateway/cet/create';
                                return (0, i.f)(
                                    that
                                        .$baseRequest({
                                            url: a,
                                            convertToCamel: true,
                                            convertRequestToSnake: true,
                                            data: d
                                        })
                                        .catch(i.e),
                                    function (t) {
                                        if (null == t ? void 0 : t.result) {
                                            return (0, i.a8)(
                                                (0, i.aj)({
                                                    title: '保存成功'
                                                })
                                            );
                                        }
                                        e = true;
                                    }
                                );
                            }
                        },
                        function (a) {
                            if (e) {
                                return a;
                            }
                            p ||
                                that.$eventChannel.emitPromise(368, {
                                    templateInfo: d
                                });
                            (0, i.dy)();
                        }
                    );
                }
            })
        )
    }
});
</script>
<style>
.gr {
    align-items: center;
    background: #fff9e4;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    padding: 0 24rpx;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c668.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.ai1 {
    margin-top: 16rpx;
}
.af-,
.ai1 {
    background: #fff;
}
.af- {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.af-.dpn {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.af-.dpo {
    padding-right: 20rpx;
}
.af-.dpp {
    height: 136rpx;
}
.af- .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.af- .t.dpq {
    font-weight: 700;
}
.af- .ctq {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.af- .dpr {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 162rpx;
}
.af- .dpr .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d31b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-right: 4rpx;
    width: 22rpx;
}
.af- .b0c {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
}
.af- .b0c .dps {
    color: #9c9c9c;
}
.af- .dpt {
    color: #58595b;
    font-size: 30rpx;
    width: 526rpx;
}
.af- .dpt,
.bm- {
    align-items: center;
    display: flex;
    height: 80rpx;
    line-height: 1;
}
.bm- {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #ff6722;
    font-size: 24rpx;
    padding: 0 32rpx;
}
.brc {
    color: #9c9c9c;
}
.dpu {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 0;
}
.dpu .dpv {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    margin: 0 auto;
    position: relative;
    width: 686rpx;
}
.dpu .dpv:not(:first-child) {
    margin-top: 16rpx;
}
.dpu .dpv .ka {
    background: rgba(7, 193, 96, 0.08);
    border-radius: 16rpx 0 16rpx 0;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    height: 40rpx;
    justify-content: center;
    left: 0;
    position: absolute;
    top: 0;
    width: 56rpx;
    z-index: 9;
}
.dpu .dpv .ai2,
.dpu .dpv .ka {
    align-items: center;
    display: flex;
}
.dpu .dpv .ai2 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    justify-content: space-between;
    padding: 0 24rpx;
    width: 100%;
}
.dpu .dpv .ai2.dpw {
    border-bottom: none;
    height: 112rpx;
}
.dpu .dpv .ai2 .b34 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    width: 84rpx;
}
.dpu .dpv .ai2 .ai3 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.dpu .dpv .ai2 .f6 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
}
.dpu .dpv .ai2 .f6 .cx0 {
    color: #9c9c9c;
}
.dpu .dpv .ai2 .ah4 {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    color: #58595b;
    height: 66rpx;
    justify-content: space-between;
    padding: 0 16rpx;
    width: 208rpx;
}
.dpu .dpv .ai2 .ah4,
.dpu .dpv .ai2 .ah4 .dpx {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
}
.dpu .dpv .ai2 .ah4 .dpx {
    color: #ff6722;
    height: 60rpx;
    width: 120rpx;
}
.dph {
    align-items: center;
    background: #fff;
    color: #fa5151;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: center;
    margin-top: 16rpx;
}
.dph,
.dpy {
    width: 100%;
}
.dpy {
    height: 16rpx;
}
</style>
