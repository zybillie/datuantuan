<template>
    <view>
        <r style="display: contents">
            <el usePlace title="设置配送运费"></el>
            <v class="be5">
                <v class="d9q">
                    <v
                        @tap.native="handleChangeTabType($event, { tabType: item.freeType })"
                        class="cgw"
                        :data-tab-type="item.freeType"
                        v-for="(item, index) in distributionTabList"
                        :key="index"
                    >
                        <v :class="'wp ' + (item.isSelected ? 'lz' : '')">{{ item.value }}</v>
                    </v>
                </v>
                <v class="aiy de-">
                    <v class="b4s">
                        <v class="t">运费设置</v>
                    </v>
                    <v class="d9r">
                        <mh
                            @select="handleChargeTypeSelect"
                            :items="distributionTabMap[currentTabType].chargeTypeList"
                            radioClass="d6l"
                            :value="distributionTabMap[currentTabType].onlyFirstCharge ? 1 : 0"
                        ></mh>
                    </v>
                </v>
                <v class="aiy money-box">
                    <v class="b4s">
                        <v class="t">金额设置</v>
                    </v>
                    <v class="ctr">
                        <block v-if="currentTabType === distributionFreeType.NOT_FREE">
                            <v class="d9r" v-if="!distributionTabMap[currentTabType].onlyFirstCharge">
                                <mh
                                    @select="handleSetDefault"
                                    :items="[
                                        { value: 0, label: '固定运费' },
                                        { value: 1, label: '按件计费' }
                                    ]"
                                    radioClass="d6l"
                                    :value="switchStatus ? 1 : 0"
                                ></mh>
                            </v>
                            <v class="dd" v-if="switchStatus && !distributionTabMap[currentTabType].onlyFirstCharge">
                                <v class="d6n">
                                    <v class="d6o">
                                        <text>订单低于</text>
                                        <mi
                                            @input="handleInput($event, { key: 'distributionTabMap.' + currentTabType + '.startStand' })"
                                            class="v5 ah0"
                                            :data-key="'distributionTabMap.' + currentTabType + '.startStand'"
                                            inputClass="an6"
                                            suffixText="件"
                                            type="number"
                                            :value="distributionTabMap[currentTabType].startStand"
                                        ></mi>
                                    </v>
                                    <v class="d6o">
                                        <text>配送运费</text>
                                        <mi
                                            @input="handleInput($event, { key: 'distributionTabMap.' + currentTabType + '.startFeeYuan' })"
                                            class="v5 ah0"
                                            :data-key="'distributionTabMap.' + currentTabType + '.startFeeYuan'"
                                            inputClass="an6"
                                            suffixText="元"
                                            type="digit"
                                            :value="distributionTabMap[currentTabType].startFeeYuan"
                                        ></mi>
                                    </v>
                                </v>
                                <v class="d6n">
                                    <v class="d6o">
                                        <text>每次增加</text>
                                        <mi
                                            @input="handleInput($event, { key: 'distributionTabMap.' + currentTabType + '..addStand' })"
                                            class="v5 ah0"
                                            :data-key="'distributionTabMap.' + currentTabType + '..addStand'"
                                            inputClass="an6"
                                            suffixText="件"
                                            type="number"
                                            :value="distributionTabMap[currentTabType].addStand"
                                        ></mi>
                                    </v>
                                    <v class="d6o">
                                        <text>运费增加</text>
                                        <mi
                                            @input="handleInput($event, { key: 'distributionTabMap.' + currentTabType + '.addFeeYuan' })"
                                            class="v5 ah0"
                                            :data-key="'distributionTabMap.' + currentTabType + '.addFeeYuan'"
                                            inputClass="an6"
                                            suffixText="元"
                                            type="digit"
                                            :value="distributionTabMap[currentTabType].addFeeYuan"
                                        ></mi>
                                    </v>
                                </v>
                            </v>
                            <v :class="'dd ' + (distributionTabMap[currentTabType].onlyFirstCharge ? 'ctp' : '')" v-else>
                                <v class="d6n">
                                    <v class="d6o">
                                        <text>设置固定运费金额</text>
                                        <mi
                                            @input="handleInputBaseCost($event, { freeType: currentTabType })"
                                            class="v5"
                                            :data-free-type="currentTabType"
                                            inputClass="an6"
                                            suffixText="元"
                                            type="digit"
                                            :value="distributionTabMap[currentTabType].baseCostYuan"
                                        ></mi>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <v class="dd ctp" v-else-if="currentTabType === distributionFreeType.AMOUNT">
                            <v class="d6n">
                                <v class="d6o">
                                    <text>订单总价满</text>
                                    <mi
                                        @input="handleInputFreeStandard($event, { freeType: currentTabType })"
                                        class="v5"
                                        :data-free-type="currentTabType"
                                        inputClass="an6"
                                        suffixText="元"
                                        type="number"
                                        :value="distributionTabMap[currentTabType].freeStandardYuan"
                                    ></mi>
                                    <text>包配送</text>
                                </v>
                            </v>
                            <v class="d6n">
                                <v class="d6o">
                                    <text>不满足需补</text>
                                    <mi
                                        @input="handleInputBaseCost($event, { freeType: currentTabType })"
                                        class="v5"
                                        :data-free-type="currentTabType"
                                        inputClass="an6"
                                        suffixText="元"
                                        type="digit"
                                        :value="distributionTabMap[currentTabType].baseCostYuan"
                                    ></mi>
                                    <text>配送费</text>
                                </v>
                            </v>
                        </v>
                        <v class="dd ctp" v-else-if="currentTabType === distributionFreeType.NUM">
                            <v class="d6n">
                                <v class="d6o">
                                    <text>订单件数满</text>
                                    <mi
                                        @input="handleInputFreeStandard($event, { freeType: currentTabType })"
                                        class="v5"
                                        :data-free-type="currentTabType"
                                        inputClass="an6"
                                        suffixText="件"
                                        type="number"
                                        :value="distributionTabMap[currentTabType].freeStandard"
                                    ></mi>
                                    <text>包配送</text>
                                </v>
                            </v>
                            <v class="d6n">
                                <v class="d6o">
                                    <text>不满足需补</text>
                                    <mi
                                        @input="handleInputBaseCost($event, { freeType: currentTabType })"
                                        class="v5"
                                        :data-free-type="currentTabType"
                                        inputClass="an6"
                                        suffixText="元"
                                        type="digit"
                                        :value="distributionTabMap[currentTabType].baseCostYuan"
                                    ></mi>
                                    <text>配送费</text>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="aiy d9s">
                    <v class="t">配送说明</v>
                    <v class="ctr">
                        <textarea
                            @input="handleInputDesc"
                            maxlength="50"
                            placeholder="请输入配送说明，告诉团员您可配送范围"
                            placeholderClass="aam"
                            :value="distributionTabMap[currentTabType].intraCityTemplateDesc"
                        ></textarea>
                        <v class="d9t">
                            <text class="g5">{{ distributionTabMap[currentTabType].intraCityTemplateDesc.length || 0 }}</text>
                            <text>/50</text>
                        </v>
                    </v>
                </v>
                <t></t>
            </v>
            <v class="dt1">
                <v class="dt2">
                    <v @tap.native="handleSubmit" class="lm">确定</v>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var e = require('../../$/a5');
var i = require('../../../c');
var s = require('../../c');
require('../../../n/bh/a');
var r = [
    {
        value: 0,
        label: '每笔订单均需满足'
    },
    {
        value: 1,
        label: '仅首笔订单需满足'
    }
];
var d = a(
    a(
        a({}, s.cZ.NOT_FREE, {
            isSelected: true,
            freeType: s.cZ.NOT_FREE,
            value: '基础运费',
            order: 0,
            onlyFirstCharge: false,
            chargeTypeList: [
                {
                    value: 0,
                    label: '每笔订单均需支付'
                },
                {
                    value: 1,
                    label: '仅首笔订单需支付'
                }
            ],
            intraCityTemplateDesc: '',
            baseCost: '',
            baseCostYuan: '',
            valuation: 0,
            startStand: '',
            startFeeYuan: '',
            addStand: '',
            addFeeYuan: ''
        }),
        s.cZ.AMOUNT,
        {
            isSelected: false,
            freeType: s.cZ.AMOUNT,
            value: '满额包配送',
            order: 1,
            onlyFirstCharge: false,
            chargeTypeList: r,
            intraCityTemplateDesc: '',
            baseCost: '',
            baseCostYuan: '',
            freeStandard: '',
            freeStandardYuan: ''
        }
    ),
    s.cZ.NUM,
    {
        isSelected: false,
        freeType: s.cZ.NUM,
        value: '满多件包配送',
        order: 2,
        onlyFirstCharge: false,
        chargeTypeList: r,
        intraCityTemplateDesc: '',
        baseCost: '',
        baseCostYuan: '',
        freeStandard: ''
    }
);
(0, e.p)({
    pageProperties: s.cY,
    data: {
        distributionFreeType: t({}, s.cZ),
        distributionTabList: [],
        distributionTabMap: t({}, d),
        currentTabType: s.cZ.NOT_FREE,
        LOCAL_BILL_PIECE: s.c_,
        switchStatus: false
    },
    staticData: {},
    onLoad() {
        if (this.cancelSetLocalDistributionInfo) {
            this.cancelSetLocalDistributionInfo();
        }
        this.cancelSetLocalDistributionInfo = i.J.listenOnce(75, (a) => {
            var { intraCityCostInfo: e = {} } = a;
            var { freeType: i, valuation: r } = e;
            if (void 0 !== i) {
                var { distributionTabMap: n } = this;
                Object.values(n).forEach((t) => {
                    t.isSelected = false;
                });
                n[i] = t(
                    t(t({}, d[i]), e),
                    {},
                    {
                        isSelected: true
                    }
                );
                this.setData({
                    distributionTabMap: n,
                    switchStatus: i === s.cZ.NOT_FREE && r === s.c_.BILL
                });
            }
        });
        this.updateTabData();
    },
    onUnload() {
        if (this.cancelSetLocalDistributionInfo) {
            this.cancelSetLocalDistributionInfo();
        }
    },
    showToast(t) {
        var { title: a = '', icon: e = 'none', duration: s = 2000 } = t;
        (0, i.h)({
            title: a,
            icon: e,
            duration: s
        });
    },
    handleChangeTabType(t) {
        var { tabType: a } = (0, i.g)(t);
        var { distributionTabMap: e } = this;
        Object.values(e).forEach((t) => {
            t.isSelected = false;
        });
        e[a].isSelected = true;
        this.setData({
            distributionTabMap: e
        });
        this.updateTabData();
    },
    updateTabData() {
        var { distributionTabMap: t } = this;
        var { currentTabType: a } = this;
        var e = [];
        Object.values(t)
            .sort((t, a) => t.order - a.order)
            .forEach((t) => {
                var { freeType: i, isSelected: s, value: r } = t;
                if (true === s) {
                    a = i;
                }
                e.push({
                    freeType: i,
                    isSelected: s,
                    value: r
                });
            });
        this.setData({
            distributionTabList: e,
            currentTabType: a
        });
    },
    handleChargeTypeSelect(t) {
        var { value: e } = (0, i.g)(t);
        var { currentTabType: s } = this;
        this.setData(a({}, 'distributionTabMap.' + s + '.onlyFirstCharge', !!e));
    },
    handleInputDesc(t) {
        var { value: e = '' } = (0, i.g)(t);
        var { currentTabType: s } = this;
        this.setData(a({}, 'distributionTabMap.' + s + '.intraCityTemplateDesc', e.trim()));
    },
    handleInputBaseCost(t) {
        var { value: e, freeType: s } = (0, i.g)(t);
        this.setData(a(a({}, 'distributionTabMap.' + s + '.baseCostYuan', e), 'distributionTabMap.' + s + '.baseCost', Math.round(100 * parseFloat(e))));
    },
    handleInput(t) {
        var { value: e, key: s } = (0, i.g)(t);
        this.setData(a({}, s, e));
    },
    handleInputFreeStandard(t) {
        var { value: e, freeType: s } = (0, i.g)(t);
        var { distributionFreeType: r } = this;
        if (s === r.AMOUNT) {
            this.setData(a(a({}, 'distributionTabMap.' + s + '.freeStandardYuan', e), 'distributionTabMap.' + s + '.freeStandard', Math.round(100 * parseFloat(e))));
        } else {
            if (s === r.NUM) {
                this.setData(a({}, 'distributionTabMap.' + s + '.freeStandard', e));
            }
        }
    },
    validateIntraCityCostInfo() {
        var { distributionTabMap: t, currentTabType: a, distributionFreeType: e, switchStatus: s } = this;
        var r = t[a];
        var { baseCost: d, baseCostYuan: n, freeStandard: o, freeStandardYuan: u, startFeeYuan: l = '', addFeeYuan: h = '', startStand: T, addStand: b } = r;
        var c = /^(([1-9][0-9]*))$/;
        if (a === e.NOT_FREE && s && !t[a].onlyFirstCharge) {
            var p = new i.bN();
            p.add('strictRequired', T, '订单件数不能为空');
            p.add('onlyNumber', T, '订单件数必须为整数');
            p.add('maxValue', T, 1000, '订单件数不能大于1000件');
            p.add('moreThan', T, 0, '订单件数需大于0');
            p.add('strictRequired', l, '配送运费不能为空');
            p.add('strictPrice', l, '配送运费输入不对');
            p.add('maxValue', l, 1000, '配送运费不能大于1000元');
            p.add('moreThan', l, 0, '配送运费需大于0元');
            p.add('strictRequired', b, '订单增加件数不能为空');
            p.add('onlyNumber', b, '订单增加件数必须为整数');
            p.add('maxValue', b, 1000, '订单增加件数不能大于1000件');
            p.add('strictRequired', h, '增加运费不能为空');
            p.add('strictPrice', h, '增加运费输入不对');
            p.add('maxValue', h, 1000, '增加运费不能大于1000元');
            var y = p.validate();
            return (
                !y ||
                (this.showToast({
                    title: y
                }),
                false)
            );
        }
        return (a === e.AMOUNT && !u) || (a === e.NUM && !o)
            ? (this.showToast({
                  title: '包配送门槛不得为空'
              }),
              false)
            : n
            ? /^(0|([1-9][0-9]*)|(([0]\.\d{1,2}|[1-9][0-9]*\.\d{1,2})))$/.test(n)
                ? d > 100000
                    ? (this.showToast({
                          title: '运费不得大于1000元'
                      }),
                      false)
                    : a !== e.AMOUNT || c.test(u)
                    ? a === e.AMOUNT && parseInt(u, 10) > 10000
                        ? (this.showToast({
                              title: '满额包配送时金额必须在1-10000元内'
                          }),
                          false)
                        : a !== e.NUM || c.test(o)
                        ? !(
                              a === e.NUM &&
                              parseInt(o, 10) > 1000 &&
                              (this.showToast({
                                  title: '满多件包配送时件数必须在1-1000件内'
                              }),
                              1)
                          )
                        : (this.showToast({
                              title: '数量需为正整数'
                          }),
                          false)
                    : (this.showToast({
                          title: '包配送门槛需为正整数'
                      }),
                      false)
                : (this.showToast({
                      title: '运费最多只能为两位小数'
                  }),
                  false)
            : (this.showToast({
                  title: '配送费不得为空'
              }),
              false);
    },
    handleSubmit() {
        var { distributionTabMap: a, currentTabType: e, switchStatus: r, distributionFreeType: d } = this;
        if (this.validateIntraCityCostInfo()) {
            var n = a[e];
            if (e === d.NOT_FREE) {
                var {
                    isSelected: o,
                    freeType: u,
                    value: l,
                    order: h,
                    onlyFirstCharge: T,
                    intraCityTemplateDesc: b,
                    baseCost: c,
                    baseCostYuan: p,
                    startStand: y,
                    startFeeYuan: v,
                    addStand: C,
                    addFeeYuan: S
                } = n;
                var f = {
                    isSelected: o,
                    freeType: u,
                    value: l,
                    order: h,
                    onlyFirstCharge: T,
                    intraCityTemplateDesc: b
                };
                n = f =
                    r && !a[d.NOT_FREE].onlyFirstCharge
                        ? t(
                              t({}, f),
                              {},
                              {
                                  startFee: Math.round(100 * parseFloat(v)),
                                  addFee: Math.round(100 * parseFloat(S)),
                                  valuation: s.c_.BILL,
                                  baseCost: 0,
                                  startStand: y,
                                  startFeeYuan: v,
                                  addStand: C,
                                  addFeeYuan: S
                              }
                          )
                        : t(
                              t({}, f),
                              {},
                              {
                                  valuation: s.c_.NORMAL,
                                  baseCost: c,
                                  baseCostYuan: p
                              }
                          );
            }
            i.J.triggerOnce(74, {
                intraCityCostInfo: n
            });
            (0, i.dy)().then(() => {
                this.showToast({
                    title: '配送运费已设置'
                });
            });
        }
    },
    handleSetDefault() {
        this.setData({
            switchStatus: !this.switchStatus
        });
    }
});
</script>
<style>
.be5 {
    padding-bottom: 162rpx;
}
.be5 .d9q {
    background-color: #fff;
    border-bottom: 2rpx solid #f4f4f4;
    display: flex;
    height: 98rpx;
}
.be5 .d9q .cgw {
    display: flex;
    flex: 1;
    justify-content: center;
}
.be5 .d9q .cgw .wp {
    color: #58595b;
    font-size: 30rpx;
    height: 100%;
    line-height: 98rpx;
}
.be5 .d9q .cgw .wp.lz {
    border-bottom: 4rpx solid var(--theme-color-green, #07c160);
    border-radius: 2rpx;
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.be5 .aiy,
.be5 .aiy .b4s {
    background-color: #fff;
}
.be5 .aiy .b4s {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 40rpx 32rpx;
}
.be5 .aiy .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.be5 .aiy .d9r {
    padding: 30rpx 32rpx;
}
.be5 .aiy .d9r .d6l + .d6l {
    margin-left: 48rpx;
}
.be5 .aiy .dd {
    margin-left: 32rpx;
    padding: 24rpx 0;
}
.be5 .aiy .dd:not(.ctp) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-left: 80rpx;
}
.be5 .aiy .d6n {
    align-items: center;
    display: flex;
}
.be5 .aiy .d6n .d6o + .d6o {
    margin-left: 12rpx;
}
.be5 .aiy .d6n + .d6n {
    margin-top: 24rpx;
}
.be5 .aiy .d6o {
    align-items: center;
    display: flex;
}
.be5 .aiy .d6o text {
    color: #636466;
    font-size: 30rpx;
}
.be5 .aiy .d6o .v5,
.be5 .aiy .d6o .v5 + text {
    margin-left: 12rpx;
}
.be5 .aiy .d6o .v5.ah0 {
    margin-left: 8rpx;
}
.be5 .aiy + .aiy {
    margin-top: 24rpx;
}
.be5 .d9s {
    padding: 32rpx;
}
.be5 .d9s .ctr {
    position: relative;
}
.be5 .d9s .ctr textarea {
    background-color: #f7f7f7;
    border-radius: 8rpx;
    color: #151516;
    font-size: 30rpx;
    height: 216rpx;
    margin-top: 32rpx;
    padding: 24rpx;
    width: 100%;
}
.be5 .d9s .ctr .d9t {
    bottom: 24rpx;
    color: #9c9c9c;
    font-size: 26rpx;
    position: absolute;
    right: 24rpx;
}
.be5 .d9s .ctr .d9t .g5 {
    color: #58595b;
}
.be5 .an6 {
    color: #ff6722;
    font-weight: 700;
}
.be5 .aam {
    color: #9c9c9c;
    font-size: 30rpx;
}
.dt1 {
    background-color: #fff;
    border-top: 1px solid #f7f7f7;
    bottom: 0;
    left: 0;
    position: fixed;
}
.dt1 .dt2 {
    padding: 24rpx;
    width: 100vw;
}
.dt1 .dt2 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
