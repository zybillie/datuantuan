<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="MultiInputs" v-if="false">
            <v class="d6n">
                <v class="d6o">
                    <text>订单低于</text>
                    <mi
                        @blur="handleInput($event, { key: 'pieceData' + '.basicShippingStandard' })"
                        @input="handleInput($event, { key: 'pieceData' + '.basicShippingStandard' })"
                        class="v5 ah0"
                        :data-key="'pieceData' + '.basicShippingStandard'"
                        :suffixText="'件'"
                        :type="'number'"
                        :value="basicShippingStandard"
                    ></mi>
                </v>
                <v class="d6o">
                    <text>配送运费</text>
                    <mi
                        @blur="handleInput($event, { key: 'pieceData' + '.basicShippingCost' })"
                        @input="handleInput($event, { key: 'pieceData' + '.basicShippingCost' })"
                        class="v5 ah0"
                        :data-key="'pieceData' + '.basicShippingCost'"
                        inputClass="an6"
                        suffixText="元"
                        type="digit"
                        :value="basicShippingCost"
                    ></mi>
                </v>
            </v>
            <v class="d6n">
                <v class="d6o">
                    <text>每次增加</text>
                    <mi
                        @blur="handleInput($event, { key: 'pieceData' + '.addShippingStandard' })"
                        @input="handleInput($event, { key: 'pieceData' + '.addShippingStandard' })"
                        class="v5 ah0"
                        :data-key="'pieceData' + '.addShippingStandard'"
                        :suffixText="'件'"
                        :type="'number'"
                        :value="addShippingStandard"
                    ></mi>
                </v>
                <v class="d6o">
                    <text>运费增加</text>
                    <mi
                        @blur="handleInput($event, { key: 'pieceData' + '.addShippingCost' })"
                        @input="handleInput($event, { key: 'pieceData' + '.addShippingCost' })"
                        class="v5 ah0"
                        :data-key="'pieceData' + '.addShippingCost'"
                        inputClass="an6"
                        suffixText="元"
                        type="digit"
                        :value="addShippingCost"
                    ></mi>
                </v>
            </v>
        </block>
        <r style="display: contents">
            <el usePlace title="运费规则"></el>
            <v class="b6p">
                <v class="aiy">
                    <v class="baf">
                        <v class="bkl">运费设置</v>
                    </v>
                    <v class="ctr">
                        <v class="b50">
                            <mh
                                @disabled="handleDeliverTypeDisabled"
                                @select="handleDeliverTypeSelect"
                                :disableItem="disabledType"
                                :items="deliverTypeList"
                                radioClass="d6l"
                                :value="deliverType"
                            ></mh>
                        </v>
                        <v class="dd">
                            <v class="d6n" v-if="deliverType === DELIVER_FIXED_CHARGE.value">
                                <v class="d6o">
                                    <text>设置固定运费金额</text>
                                    <mi
                                        @blur="handleInput($event, { key: 'fixedCost' })"
                                        @input="handleInput($event, { key: 'fixedCost' })"
                                        class="v5 a47"
                                        data-key="fixedCost"
                                        inputClass="an6"
                                        suffixText="元"
                                        type="digit"
                                        :value="fixedCost"
                                    ></mi>
                                </v>
                            </v>
                            <!-- parse <template is="MultiInputs" :data="...pieceData,prePath:'pieceData',inputType:'number',suffixText:'件'" v-else-if="deliverType===DELIVER_PIECE_CHARGE.value"></template> -->
                            <block name="MultiInputs" v-else-if="deliverType === DELIVER_PIECE_CHARGE.value">
                                <v class="d6n">
                                    <v class="d6o">
                                        <text>订单低于</text>
                                        <mi
                                            @blur="handleInput($event, { key: 'pieceData' + '.basicShippingStandard' })"
                                            @input="handleInput($event, { key: 'pieceData' + '.basicShippingStandard' })"
                                            class="v5 ah0"
                                            :data-key="'pieceData' + '.basicShippingStandard'"
                                            :suffixText="'件'"
                                            :type="'number'"
                                            :value="basicShippingStandard"
                                        ></mi>
                                    </v>
                                    <v class="d6o">
                                        <text>配送运费</text>
                                        <mi
                                            @blur="handleInput($event, { key: 'pieceData' + '.basicShippingCost' })"
                                            @input="handleInput($event, { key: 'pieceData' + '.basicShippingCost' })"
                                            class="v5 ah0"
                                            :data-key="'pieceData' + '.basicShippingCost'"
                                            inputClass="an6"
                                            suffixText="元"
                                            type="digit"
                                            :value="basicShippingCost"
                                        ></mi>
                                    </v>
                                </v>
                                <v class="d6n">
                                    <v class="d6o">
                                        <text>每次增加</text>
                                        <mi
                                            @blur="handleInput($event, { key: 'pieceData' + '.addShippingStandard' })"
                                            @input="handleInput($event, { key: 'pieceData' + '.addShippingStandard' })"
                                            class="v5 ah0"
                                            :data-key="'pieceData' + '.addShippingStandard'"
                                            :suffixText="'件'"
                                            :type="'number'"
                                            :value="addShippingStandard"
                                        ></mi>
                                    </v>
                                    <v class="d6o">
                                        <text>运费增加</text>
                                        <mi
                                            @blur="handleInput($event, { key: 'pieceData' + '.addShippingCost' })"
                                            @input="handleInput($event, { key: 'pieceData' + '.addShippingCost' })"
                                            class="v5 ah0"
                                            :data-key="'pieceData' + '.addShippingCost'"
                                            inputClass="an6"
                                            suffixText="元"
                                            type="digit"
                                            :value="addShippingCost"
                                        ></mi>
                                    </v>
                                </v>
                            </block>
                            <!-- parse <template is="MultiInputs" :data="...weightData,prePath:'weightData',inputType:'digit',suffixText:'kg'" v-else-if="deliverType===DELIVER_WEIGHT_CHARGE.value"></template> -->
                            <block name="MultiInputs" v-if="false" v-else-if="deliverType === DELIVER_WEIGHT_CHARGE.value">
                                <v class="d6n">
                                    <v class="d6o">
                                        <text>订单低于</text>
                                        <mi
                                            @blur="handleInput($event, { key: 'pieceData' + '.basicShippingStandard' })"
                                            @input="handleInput($event, { key: 'pieceData' + '.basicShippingStandard' })"
                                            class="v5 ah0"
                                            :data-key="'pieceData' + '.basicShippingStandard'"
                                            :suffixText="'件'"
                                            :type="'number'"
                                            :value="basicShippingStandard"
                                        ></mi>
                                    </v>
                                    <v class="d6o">
                                        <text>配送运费</text>
                                        <mi
                                            @blur="handleInput($event, { key: 'pieceData' + '.basicShippingCost' })"
                                            @input="handleInput($event, { key: 'pieceData' + '.basicShippingCost' })"
                                            class="v5 ah0"
                                            :data-key="'pieceData' + '.basicShippingCost'"
                                            inputClass="an6"
                                            suffixText="元"
                                            type="digit"
                                            :value="basicShippingCost"
                                        ></mi>
                                    </v>
                                </v>
                                <v class="d6n">
                                    <v class="d6o">
                                        <text>每次增加</text>
                                        <mi
                                            @blur="handleInput($event, { key: 'pieceData' + '.addShippingStandard' })"
                                            @input="handleInput($event, { key: 'pieceData' + '.addShippingStandard' })"
                                            class="v5 ah0"
                                            :data-key="'pieceData' + '.addShippingStandard'"
                                            :suffixText="'件'"
                                            :type="'number'"
                                            :value="addShippingStandard"
                                        ></mi>
                                    </v>
                                    <v class="d6o">
                                        <text>运费增加</text>
                                        <mi
                                            @blur="handleInput($event, { key: 'pieceData' + '.addShippingCost' })"
                                            @input="handleInput($event, { key: 'pieceData' + '.addShippingCost' })"
                                            class="v5 ah0"
                                            :data-key="'pieceData' + '.addShippingCost'"
                                            inputClass="an6"
                                            suffixText="元"
                                            type="digit"
                                            :value="addShippingCost"
                                        ></mi>
                                    </v>
                                </v>
                            </block>
                        </v>
                    </v>
                </v>
                <v class="aiy">
                    <v class="baf">
                        <v class="bkl">指定条件包邮</v>
                        <v class="d6q">
                            <switch @change="handleFreeSwitchChange" :checked="enableFree" color="#07C160"></switch>
                        </v>
                    </v>
                    <v class="ctr" v-if="enableFree">
                        <v class="b50" v-if="deliverType !== DELIVER_WEIGHT_CHARGE.value">
                            <mh @select="handleFreeTypeSelect" :items="freeTypeList" radioClass="d6l" :value="freeType"></mh>
                        </v>
                        <v :class="'dd ' + (deliverType === DELIVER_WEIGHT_CHARGE.value ? 'd6m' : '')">
                            <v class="d6n">
                                <v class="d6o">
                                    <text>订单满</text>
                                    <mi
                                        @blur="handleInput($event, { key: 'freeShippingGoodsNumStandard' })"
                                        @input="handleInput($event, { key: 'freeShippingGoodsNumStandard' })"
                                        class="v5 ah0"
                                        data-key="freeShippingGoodsNumStandard"
                                        suffixText="件"
                                        type="number"
                                        :value="freeShippingGoodsNumStandard"
                                        v-if="freeType === DELIVER_FREE_COUNT.value"
                                    ></mi>
                                    <mi
                                        @blur="handleInput($event, { key: 'freeShippingPriceStandard' })"
                                        @input="handleInput($event, { key: 'freeShippingPriceStandard' })"
                                        class="v5 ah0"
                                        data-key="freeShippingPriceStandard"
                                        inputClass="an6"
                                        suffixText="元"
                                        type="digit"
                                        :value="freeShippingPriceStandard"
                                        v-else
                                    ></mi>
                                    <text>可包邮</text>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <t></t>
            </v>
            <v class="dt1">
                <v class="dt2">
                    <v @tap.native="handleSubmitTap" class="bcp">确定</v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var i = require('../../../c');
var a = require('../../$/a5');
require('../../../n/bh/a');
var p = require('../../$/ai');
var n = require('../../c');
var d = {
    value: 0,
    label: '固定运费'
};
var t = {
    value: 1,
    label: '按件计费',
    shippingCostType: p.S.PIECE_CHARGE
};
var r = {
    value: 2,
    label: '按重量计费',
    shippingCostType: p.S.WEIGHT_CHARGE
};
var l = {
    value: 0,
    label: '满足件数'
};
var s = {
    value: 1,
    label: '满足金额'
};
(0, a.p)({
    pageProperties: n.cn,
    index: -1,
    data: {
        DELIVER_FIXED_CHARGE: d,
        DELIVER_PIECE_CHARGE: t,
        DELIVER_WEIGHT_CHARGE: r,
        DELIVER_FREE_COUNT: l,
        DELIVER_FREE_AMOUNT: s,
        deliverTypeList: [d, t, r],
        deliverType: d.value,
        disabledType: null,
        fixedCost: null,
        pieceData: {
            basicShippingStandard: null,
            basicShippingCost: null,
            addShippingStandard: null,
            addShippingCost: null
        },
        weightData: {
            basicShippingStandard: null,
            basicShippingCost: null,
            addShippingStandard: null,
            addShippingCost: null
        },
        enableFree: false,
        freeTypeList: [l, s],
        freeType: l.value,
        freeShippingGoodsNumStandard: null,
        freeShippingPriceStandard: null
    },
    onLoad: (0, i._)(function () {
        var that = this;
        i.J.listen(83, (i) => {
            var { index: a, shippingCostType: p = null, shippingRule: n = {}, freeShippingConditionRule: S = {}, canSelectPieceOrWeight: h = false } = i;
            var { isFixCost: g, basicShippingStandard: u = null, basicShippingCost: o = null, addShippingStandard: c = null, addShippingCost: v = null } = n || {};
            var { freeShippingGoodsNumStandard: C = null, freeShippingPriceStandard: b = null } = S || {};
            that.index = a;
            var f = {
                disabledType: h ? null : p === r.shippingCostType ? t : p === t.shippingCostType ? r : null
            };
            if (o) {
                if (g)
                    Object.assign(f, {
                        deliverType: d.value,
                        fixedCost: o
                    });
                else if (u) {
                    var T = {
                        isFixCost: g,
                        basicShippingStandard: u,
                        basicShippingCost: o,
                        addShippingStandard: c,
                        addShippingCost: v
                    };
                    p === r.shippingCostType
                        ? Object.assign(f, {
                              deliverType: r.value,
                              weightData: T
                          })
                        : Object.assign(f, {
                              deliverType: t.value,
                              pieceData: T
                          });
                }
                C
                    ? Object.assign(f, {
                          enableFree: true,
                          freeType: l.value,
                          freeShippingGoodsNumStandard: C
                      })
                    : b &&
                      Object.assign(f, {
                          enableFree: true,
                          freeType: s.value,
                          freeShippingPriceStandard: b
                      });
            }
            that.setData(f);
        });
        return (0, i.f)();
    }),
    onUnload() {
        i.J.cancel(83);
    },
    handleDeliverTypeDisabled(e) {
        var { value: a } = (0, i.g)(e);
        var p = ['按重量计费', '按件计费'];
        if (a === r.value) {
            p.reverse();
        }
        (0, i.h)({
            title: '当前模板已添加' + p[0] + '规则，不支持继续' + p[1],
            icon: 'none'
        });
    },
    handleDeliverTypeSelect(e) {
        var { value: a } = (0, i.g)(e);
        var p = {
            deliverType: a
        };
        if (a === r.value) {
            p.freeType = s.value;
        }
        this.setData(p);
    },
    handleFreeSwitchChange() {
        var { deliverType: e } = this;
        this.setData({
            enableFree: !this.enableFree,
            freeType: e === r.value ? s.value : l.value
        });
    },
    handleFreeTypeSelect(e) {
        var { value: a } = (0, i.g)(e);
        this.setData({
            freeType: a
        });
    },
    handleInput(a) {
        var { key: p, value: n } = (0, i.g)(a);
        this.setData(e({}, p, n));
    },
    handleSubmitTap() {
        if (this.validate()) {
            var {
                deliverType: e,
                fixedCost: a,
                pieceData: p = {},
                weightData: S = {},
                enableFree: h,
                freeType: g,
                freeShippingGoodsNumStandard: u,
                freeShippingPriceStandard: o
            } = this;
            var c = {
                index: this.index,
                isFixCost: false,
                shippingCostType: null,
                basicShippingStandard: null,
                basicShippingCost: null,
                addShippingStandard: null,
                addShippingCost: null,
                freeShippingGoodsNumStandard: null,
                freeShippingPriceStandard: null
            };
            if (e === d.value) {
                c.basicShippingCost = (0, n.cr)(a, 100);
                c.isFixCost = true;
            } else {
                var [v, C, b] = e === r.value ? [r.shippingCostType, 1000, S] : [t.shippingCostType, 1, p];
                var { basicShippingStandard: f, basicShippingCost: T, addShippingStandard: y, addShippingCost: E } = b;
                c.shippingCostType = v;
                c.basicShippingStandard = (0, n.cr)(f, C);
                c.basicShippingCost = (0, n.cr)(T, 100);
                c.addShippingStandard = (0, n.cr)(y, C);
                c.addShippingCost = (0, n.cr)(E, 100);
            }
            if (h) {
                g === l.value && u ? (c.freeShippingGoodsNumStandard = (0, n.cr)(u)) : g === s.value && o && (c.freeShippingPriceStandard = (0, n.cr)(o, 100));
            }
            var D = {
                index: c.index,
                shippingCostType: c.shippingCostType,
                freeShippingConditionRule:
                    c.freeShippingPriceStandard || c.freeShippingGoodsNumStandard
                        ? {
                              freeShippingPriceStandard: c.freeShippingPriceStandard,
                              freeShippingGoodsNumStandard: c.freeShippingGoodsNumStandard
                          }
                        : null,
                shippingRule: {
                    isFixCost: c.isFixCost,
                    basicShippingCost: c.basicShippingCost,
                    basicShippingStandard: c.basicShippingStandard,
                    addShippingCost: c.addShippingCost,
                    addShippingStandard: c.addShippingStandard
                }
            };
            i.J.trigger(84, D);
            (0, i.dy)();
        }
    },
    validate() {
        var {
            deliverType: e,
            fixedCost: a,
            pieceData: p = {},
            weightData: S = {},
            enableFree: h,
            freeType: g,
            freeShippingGoodsNumStandard: u,
            freeShippingPriceStandard: o
        } = this;
        var c = new i.bN();
        e === d.value
            ? (0, n.co)(c, a, '固定运费')
            : e === t.value
            ? ((0, n.cp)(c, p.basicShippingStandard, '订单件数'),
              (0, n.co)(c, p.basicShippingCost, '配送运费'),
              (0, n.cp)(c, p.addShippingStandard, '增加件数'),
              (0, n.co)(c, p.addShippingCost, '增加运费'))
            : e === r.value &&
              ((0, n.cq)({
                  validator: c,
                  value: S.basicShippingStandard,
                  text: '订单重量'
              }),
              (0, n.co)(c, S.basicShippingCost, '配送运费'),
              (0, n.cq)({
                  validator: c,
                  value: S.addShippingStandard,
                  text: '增加重量'
              }),
              (0, n.co)(c, S.addShippingCost, '增加运费'));
        if (h) {
            g === l.value && u ? (0, n.cp)(c, u, '包邮订单件数') : g === s.value && o && (0, n.co)(c, o, '包邮订单金额', 10000, 1, true);
        }
        var v = c.validate();
        if (v) {
            (0, i.h)({
                title: v,
                icon: 'none'
            });
        }
        return !v;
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
    justify-content: center;
    padding: 24rpx;
    width: 100vw;
}
.dt1 .dt2 .bcp {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 100%;
}
.aiy {
    background-color: #fff;
}
.aiy + .aiy {
    margin-top: 24rpx;
}
.aiy .baf,
.aiy .ctr .b50 {
    padding: 0 32rpx;
    width: 100vw;
}
.aiy .baf {
    align-items: center;
    border-bottom: 1px solid #f7f7f7;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
}
.aiy .baf .bkl {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.aiy .ctr .b50 {
    align-items: center;
    display: flex;
    height: 98rpx;
    justify-content: flex-start;
}
.aiy .ctr .b50 .d6l + .d6l {
    margin-left: 58rpx;
}
.aiy .ctr .dd {
    border-top: 1px solid #f7f7f7;
    margin-left: 84rpx;
    padding: 24rpx 32rpx 24rpx 0;
}
.aiy .ctr .dd.d6m {
    border-top: none;
    margin-left: 32rpx;
}
.aiy .ctr .dd .d6n {
    align-items: center;
    display: flex;
    width: 100%;
}
.aiy .ctr .dd .d6n .d6o + .d6o {
    margin-left: 12rpx;
}
.aiy .ctr .dd .d6n + .d6n {
    margin-top: 24rpx;
}
.aiy .d6o {
    align-items: center;
    display: flex;
}
.aiy .d6o text {
    color: #636466;
    font-size: 30rpx;
}
.aiy .d6o .an6 {
    color: #ff6722;
}
.aiy .d6o .v5.a47 {
    margin-left: 12rpx;
}
.aiy .d6o .v5.ah0,
.aiy .d6o .v5.ah0 + text {
    margin-left: 8rpx;
}
@import '@/packageCreate/pages/deliverRuleManage/deliverRuleManage.css';
</style>
