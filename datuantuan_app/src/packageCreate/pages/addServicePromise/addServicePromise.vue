<template>
    <view>
        <r style="display: contents">
            <el title="创建团购服务承诺"></el>
            <v class="dt3" :style="'margin-top: ' + kttHeader.navBarHeight + 'px;'">
                <form @reset="handleReset" @submit="handleSubmit">
                    <v class="aiy" v-if="!entity">
                        <v class="bq3 dt7">
                            <v class="bq4">标题</v>
                            <input name="promiseTemplateName" placeholder="请输入所需填写信息" placeholderClass="dt6" :value="promiseTemplateName" />
                        </v>
                    </v>
                    <v class="aiy">
                        <v class="baf">
                            <v class="left">
                                <v class="t">物流配送</v>
                                <v class="dl">填写物流信息可减少客服咨询</v>
                            </v>
                        </v>
                        <v @tap.native="handleCheckValid($event, { path: 'deliveryTimeType' })" class="bq3" data-path="deliveryTimeType">
                            <v class="bq4">
                                <v class="o5">
                                    发货时间
                                    <v @tap.native="handleShowIntro" class="b0w"></v>
                                </v>
                                <v class="dt5" v-if="expressTimeUnSelected && (!deliveryTimeType || deliveryTimeType === 100000)">用户下单后在对应时间内上传物流单号</v>
                            </v>
                            <picker
                                @change="bindExpressTimeChange"
                                :disabled="disableControl.deliveryTimeType"
                                mode="selector"
                                name="deliveryTimeType"
                                :range="timeRange"
                                rangeKey="name"
                                :value="deliveryTimeTypePickerValue"
                            >
                                <v :class="expressTimeUnSelected && (!deliveryTimeType || deliveryTimeType === 100000) ? 'dt-' : 'cus'">
                                    {{ deliveryTimeTypeShowText }}
                                    <v class="d"></v>
                                </v>
                            </picker>
                        </v>
                        <v @tap.native="handleCheckValid($event, { path: 'deliveryAddress' })" class="bq3 s_" data-path="deliveryAddress">
                            <v class="bq4">发货地区</v>
                            <hu @change="bindRegionChange" :disabled="disableControl.deliveryAddress" name="deliveryAddress" :value="deliveryAddress">
                                <v :class="deliveryAddressUnSelected && !deliveryAddress.provinceId ? 'dt-' : 'cus'">
                                    {{ deliveryAddressUnSelected && !deliveryAddress.provinceId ? '未选择' : deliveryAddressFormatValue }}
                                    <v class="d"></v>
                                </v>
                            </hu>
                        </v>
                        <v @tap.native="handleCheckValid($event, { path: 'deliveryExpress' })" class="bq3" data-path="deliveryExpress">
                            <v class="bq4">发货快递</v>
                            <textarea
                                autoHeight
                                disableDefaultPadding
                                class="a1x"
                                :disabled="disableControl.deliveryExpress"
                                name="deliveryExpress"
                                placeholder="请输入所需填写信息"
                                placeholderClass="dt6"
                                :value="deliveryExpress"
                            ></textarea>
                        </v>
                    </v>
                    <v class="aiy">
                        <v class="baf">
                            <v class="left">
                                <v class="t">售后标准</v>
                            </v>
                            <v @tap.native="handleShowTemplate" class="st">导入模版</v>
                        </v>
                        <v class="bq3 dt4">
                            <v class="bt7">
                                <textarea
                                    autoHeight
                                    disableDefaultPadding
                                    @blur="handleSetAfterSaleService"
                                    @input="handleSetAfterSaleService"
                                    class="bt5"
                                    :maxlength="500"
                                    name="afterSaleService"
                                    placeholder="请输入所需填写信息"
                                    placeholderClass="dt6"
                                    :value="afterSaleService"
                                ></textarea>
                                <v class="bt8">
                                    <v class="bt9">{{ delayAfterSaleService.length }}</v>
                                    /{{ 500 }}
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="aiy">
                        <v class="baf">
                            <v class="left">
                                <v class="t">服务详情</v>
                            </v>
                        </v>
                        <v class="bq3 dt4">
                            <lo
                                richTextAble
                                @change="handleOtherInfoChange"
                                class="dt8"
                                :maxLength="1000"
                                name="otherInfo"
                                placeholder="请输入所需填写信息"
                                placeholderClass="form-input-placeholder"
                                :value="otherInfo"
                            ></lo>
                        </v>
                    </v>
                    <t :deltaHeight="162"></t>
                    <v class="as5">
                        <button class="hk" formType="submit">保存</button>
                        <t></t>
                    </v>
                </form>
            </v>
            <p @close="setDataBooleanChange($event, { path: 'showTemplatePanel' })" data-path="showTemplatePanel" :show="showTemplatePanel" title="售后标准模版库">
                <scroll-view scrollY class="dt9" slot="body">
                    <v @tap.native="handleSwitchChoose($event, { index })" class="dt_" :data-index="index" v-for="(item, index) in templateList" :key="index">
                        <v class="t">
                            {{ item.title }}
                            <m :select="selectMap[index]"></m>
                        </v>

                        <v class="dl">{{ item.desc }}</v>
                    </v>
                    <hw @confirm="handleTemplateConfirm"></hw>
                </scroll-view>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var i = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
var l = require('../../c');
var r = require('../../$/ht');
var n = require('../../$/hu');
var d = require('../../$/hv');
var o = [
    {
        id: r.E.None,
        name: n.E[r.E.None]
    },
    {
        id: r.E.Day15,
        name: n.E[r.E.Day15]
    },
    {
        id: r.E.Day18,
        name: n.E[r.E.Day18]
    },
    {
        id: r.E.Day20,
        name: n.E[r.E.Day20]
    },
    {
        id: r.E.Day25,
        name: n.E[r.E.Day25]
    },
    {
        id: r.E.Day30,
        name: n.E[r.E.Day30]
    },
    {
        id: r.E.Day35,
        name: n.E[r.E.Day35]
    },
    {
        id: r.E.Day40,
        name: n.E[r.E.Day40]
    },
    {
        id: r.E.Day45,
        name: n.E[r.E.Day45]
    },
    {
        id: r.E.Day50,
        name: n.E[r.E.Day50]
    },
    {
        id: r.E.Day60,
        name: n.E[r.E.Day60]
    },
    {
        id: r.E.Day70,
        name: n.E[r.E.Day70]
    },
    {
        id: r.E.Day90,
        name: n.E[r.E.Day90]
    }
];
function s(e, i) {
    var a;
    if (void 0 === i) {
        i = l.an;
    }
    return e < 0 || (null === (a = i[e]) || void 0 === a ? void 0 : a.id) === r.E.None ? '未选择' : '下单后' + i[e].name + '内';
}
function v(e) {
    return e ? [e.provinceName, e.cityName, e.districtName].join('') : '';
}
function y(e) {
    var i;
    return !(
        (null == e ? void 0 : e.afterSaleService) ||
        (null === (i = null == e ? void 0 : e.deliveryAddress) || void 0 === i ? void 0 : i.provinceName) ||
        (null == e ? void 0 : e.deliveryExpress) ||
        ((null == e ? void 0 : e.deliveryTimeType) && (null == e ? void 0 : e.deliveryTimeType) !== r.E.None) ||
        e.otherInfo
    );
}
(0, t.p)({
    pageProperties: l.am,
    mixins: [a.gf, a.gl],
    data: {
        index: 1,
        timeRange: l.an,
        disableControl: {},
        promiseTemplateName: '',
        deliveryAddress: {},
        deliveryAddressUnSelected: true,
        deliveryTimeTypeShowText: '未选择',
        expressTimeUnSelected: true,
        templateList: [
            {
                title: '7天无理由退换',
                desc: '签收7日内，在不影响二次销售、包装完好的前提下可申请无理由退换。'
            },
            {
                title: '质量问题退换',
                desc: '商品存在非人为损坏的质量问题可申请退换。非食品类商品如有质量问题，请于签收24小时之内拍照联系客服处理。零食/生鲜/乳制品等食品类商品如有质量问题，请于签收12小时内拍照联系客服处理。'
            },
            {
                title: '错发/漏发/破损退换',
                desc: '签收时需当场验货，如错发、漏发、破损等异常情况请于签收12小时内提供面单＋产品＋包装照片或视频联系客服处理，超时或未能提供相关凭证的无法售后。'
            },
            {
                title: '过敏不支持退换',
                desc: '美妆类/食品类过敏不支持退换，请根据个人实际情况下单。'
            },
            {
                title: '退货运费补偿',
                desc: '补偿因质量问题产生的退货运费。非质量问题退换货运费自理。'
            },
            {
                title: '支持发票',
                desc: '如需开具发票，请联系客服'
            }
        ],
        showTemplatePanel: false,
        afterSaleService: '',
        delayAfterSaleService: '',
        selectMap: {},
        isCreate: true,
        showLocationType: d.S.Bottom,
        isPreSale: false
    },
    onLoad: function () {
        var { index: e = 1, id: t, entity: r, both: n, is_pre_sale: d } = this.$query;
        var y = !!n || (!t && !r);
        var u = d ? o : l.an;
        y
            ? this.setData({
                  promiseTemplateName: '服务承诺' + e,
                  isCreate: y,
                  entity: r,
                  isPreSale: !!d,
                  timeRange: u
              })
            : a.J.listenOnce(6, (e) => {
                  var { promiseTemplate: a, disableControl: t = {} } = e;
                  var n = (function (e, i) {
                      if (void 0 === i) {
                          i = l.an;
                      }
                      var a = i.findIndex((i) => (null == i ? void 0 : i.id) === e);
                      return -1 === a ? 0 : a;
                  })(null == a ? void 0 : a.deliveryTimeType, u);
                  this.setData(
                      i(
                          i({}, a),
                          {},
                          {
                              delayAfterSaleService: a.afterSaleService,
                              disableControl: t,
                              deliveryAddressFormatValue: v(null == a ? void 0 : a.deliveryAddress),
                              deliveryTimeTypePickerValue: n,
                              deliveryTimeTypeShowText: s(n, d ? o : l.an),
                              isCreate: y,
                              entity: r,
                              isPreSale: d,
                              timeRange: u
                          }
                      )
                  );
              });
    },
    handleCheckValid(e) {
        var { path: i } = (0, a.g)(e);
        if (this.disableControl[i]) {
            this.$showToast({
                title: '发货相关承诺仅支持同步大团设置'
            });
        }
    },
    handleSubmit: (0, a._)(function (e) {
        var t;
        var n;
        var that = this;
        var { detail: s } = e;
        var { id: v, both: u, entity: h } = that.$query;
        var { promiseTemplateName: m, isCreate: c, showLocationType: p, isPreSale: T } = that;
        var E = (function (e, i) {
            var a;
            if (void 0 === i) {
                i = l.an;
            }
            return (null === (a = i[e]) || void 0 === a ? void 0 : a.id) || r.E.None;
        })(null === (t = null == s ? void 0 : s.value) || void 0 === t ? void 0 : t.deliveryTimeType, T ? o : l.an);
        var f = i(
            i(
                i(
                    {
                        promiseTemplateName: m
                    },
                    (null == s ? void 0 : s.value) || {}
                ),
                {},
                {
                    deliveryTimeType: E
                },
                c
                    ? {}
                    : {
                          promiseTemplateId: v
                      }
            ),
            {},
            {
                showLocationType: p
            }
        );
        if (!T || (E && E !== r.E.None)) {
            if ((null == f ? void 0 : f.deliveryAddress) && !(null === (n = null == f ? void 0 : f.deliveryAddress) || void 0 === n ? void 0 : n.provinceName)) {
                delete f.deliveryAddress;
            }
            return (0, a.D)(function () {
                return (0, a.D)(
                    c
                        ? function () {
                              if (!y(f)) {
                                  return (0, a.D)(function () {
                                      if (!h) {
                                          that.$showLoading();
                                          return (0, a.f)((0, l.ao)(f), function (e) {
                                              e
                                                  ? (that.$hideLoading(),
                                                    that.$showToast({
                                                        title: '创建成功'
                                                    }),
                                                    u && a.J.trigger(7, f),
                                                    (0, a.dy)())
                                                  : (that.$hideLoading(),
                                                    that.$showToast({
                                                        title: '创建失败'
                                                    }));
                                          });
                                      }
                                      a.J.trigger(7, f);
                                      (0, a.dy)();
                                  });
                              }
                              (0, a.dy)();
                          }
                        : function () {
                              if (!y(f)) {
                                  return (0, a.D)(function () {
                                      if (!h) {
                                          that.$showLoading();
                                          return (0, a.f)((0, l.ap)(f), function (e) {
                                              e
                                                  ? (that.$hideLoading(),
                                                    that.$showToast({
                                                        title: '修改成功'
                                                    }),
                                                    (0, a.dy)())
                                                  : (that.$hideLoading(),
                                                    that.$showToast({
                                                        title: '修改失败'
                                                    }));
                                          });
                                      }
                                      a.J.trigger(7, f);
                                      (0, a.dy)();
                                  });
                              }
                              that.$showToast({
                                  title: '修改内容不能为空'
                              });
                          }
                );
            });
        }
        that.$showToast({
            title: '请选择发货时间'
        });
    }),
    bindRegionChange(e) {
        var { detail: i } = e;
        this.setData({
            deliveryAddressUnSelected: false,
            deliveryAddressFormatValue: v(i.value),
            deliveryAddress: i.value
        });
    },
    bindExpressTimeChange(e) {
        var { detail: i } = e;
        var { isPreSale: a } = this;
        this.setData({
            expressTimeUnSelected: false,
            deliveryTimeTypeShowText: s(i.value, a ? o : l.an),
            deliveryTimeType: parseInt(null == i ? void 0 : i.value, 10),
            deliveryTimeTypePickerValue: null == i ? void 0 : i.value
        });
    },
    handleOtherInfoChange(e) {
        var { detail: i } = e;
        this.setData({
            otherInfo: null == i ? void 0 : i.value
        });
    },
    handleShowIntro() {
        this.$showModal({
            content: '快递订单发货时间大于72h， 团员订单将展示承诺发货时间',
            confirmText: '我知道了',
            showCancel: false
        });
    },
    handleShowTemplate() {
        this.setData({
            showTemplatePanel: true,
            selectMap: {}
        });
    },
    handleSwitchChoose(i) {
        var { index: t } = (0, a.g)(i);
        this.setData(e({}, 'selectMap.' + t, !this.selectMap[t]));
    },
    handleTemplateConfirm() {
        var { templateList: e, afterSaleService: i, selectMap: a } = this;
        if (Object.keys(a || {}).filter((e) => a[e]).length) {
            var t =
                (i ? i + '\n' : '') +
                e
                    .filter((e, i) => a[i])
                    .map((e) => {
                        var { title: i, desc: a } = e;
                        return '【' + i + '】' + a;
                    })
                    .join('\n');
            if (t.length > 500) {
                t = t.substring(0, 500);
            }
            this.setData({
                showTemplatePanel: false,
                afterSaleService: t,
                delayAfterSaleService: t
            });
        } else {
            this.setData({
                showTemplatePanel: false
            });
        }
    },
    handleSetAfterSaleService: (0, a.bV)(function (e) {
        var { detail: i } = e;
        this.setData({
            delayAfterSaleService: null == i ? void 0 : i.value
        });
    }, 200)
});
</script>
<style>
.o5 {
    align-items: center;
    display: flex;
}
.as5 {
    background: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 10;
}
.as5 .hk {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    text-align: center;
    width: 702rpx;
}
.dt3 button {
    font-size: 34rpx;
    opacity: 1;
    position: static;
    z-index: 2;
}
.dt3,
.dt3 .aiy {
    overflow: hidden;
}
.dt3 .aiy {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 24rpx;
}
.dt3 .aiy .baf {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.dt3 .aiy .baf .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 48rpx;
}
.dt3 .aiy .baf .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 40rpx;
}
.dt3 .aiy .baf .st {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    font-size: 26rpx;
    line-height: 1;
    padding: 12rpx 16rpx;
}
.dt3 .aiy .bq3 {
    align-items: flex-start;
    background: #fff;
    display: flex;
    justify-content: space-between;
    padding: 32rpx 24rpx;
    position: relative;
}
.dt3 .aiy .bq3:not(:last-child)::after {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    left: 23rpx;
    position: absolute;
    right: 23rpx;
}
.dt3 .aiy .bq3.s_ {
    align-items: center;
    height: 100rpx;
}
.dt3 .aiy .bq3.dt4 {
    border-radius: 16rpx;
    overflow: hidden;
    padding-bottom: 20rpx;
    padding-top: 30rpx;
}
.dt3 .aiy .bq4 {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 36rpx;
    margin-right: 32rpx;
    min-width: 110rpx;
    word-break: keep-all;
}
.dt3 .aiy .bq4 .b0w {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/96b4.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-left: 8rpx;
    width: 30rpx;
}
.dt3 .aiy .dt5 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-bottom: 4rpx;
    margin-top: 12rpx;
}
.dt3 .aiy .dt6 {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 46rpx;
    text-align: right;
}
.dt3 .aiy .bt7 {
    color: #58595b;
    padding-bottom: 54rpx;
    position: relative;
    width: 100%;
}
.dt3 .aiy .bt7 .bt5 {
    line-height: 46rpx;
    min-height: 282rpx;
    width: 100%;
}
.dt3 .aiy .bt7 .bt8 {
    align-items: center;
    bottom: 0;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 46rpx;
    position: absolute;
    right: 0;
}
.dt3 .aiy .bt7 .bt9 {
    color: #58595b;
    font-size: 26rpx;
}
.dt3 .aiy .a1x {
    align-self: center;
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    height: 46rpx;
    line-height: 46rpx;
    text-align: right;
}
.dt3 .aiy .dt7 {
    align-items: center;
    height: 94rpx;
    padding: 24rpx;
}
.dt3 picker {
    align-self: center;
}
.dt3 input {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 38rpx;
    text-align: right;
}
.dt3 .dt8 {
    width: 100%;
}
.dt9 {
    background-color: #fff;
    max-height: 70vh;
}
.dt9 .dt_ {
    border: 1px dashed rgba(0, 0, 0, 0.08);
    border-radius: 16rpx;
    margin: 24rpx;
    padding: 24rpx;
}
.dt9 .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    justify-content: space-between;
}
.dt9 .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 42rpx;
    margin-top: 13rpx;
    padding-right: 56rpx;
}
.cus {
    color: #58595b;
}
.cus,
.dt- {
    align-items: center;
    align-self: center;
    display: flex;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 30rpx;
    text-align: right;
}
.dt- {
    color: #9c9c9c;
}
.d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f0d4.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    position: relative;
    width: 24rpx;
}
button,
button:after {
    border: none;
}
</style>
