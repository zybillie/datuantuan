<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'添加' + (isFromLuckyWheel ? '奖品' : '赠品')"></el>
            <v class="dru">
                <v class="rr" v-if="!isFromLuckyWheel">
                    <v class="t">赠品</v>
                    <v @tap.native="handleGoodsImport" class="drw">从商品库导入</v>
                </v>
                <v class="dot">
                    <v class="bfw">
                        名称
                        <text class="dok">*</text>
                    </v>
                    <v class="right">
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="ash"
                            confirmType="next"
                            :data-maxlength="15"
                            data-path="goodsInfo.goodsName"
                            placeholder="请输入名称"
                            placeholderClass="c"
                            :value="goodsInfo.goodsName"
                        />
                    </v>
                </v>
                <li
                    @handleCheck="gw"
                    @select="changeShowSelectCategoryPanel"
                    :canPassQualification="canPassQualification"
                    :checkType="qualificationCheckType"
                    :missingQualificationAuditing="missingQualificationAuditing"
                    :qualificationMsg="qualificationMsg"
                    :showCategoryName="goodsInfo.showCategoryName"
                ></li>
                <v class="dot">
                    <v class="bfw">商品编码</v>
                    <v class="right">
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            class="ash"
                            confirmType="next"
                            :data-maxlength="30"
                            data-path="goodsInfo.externalSkuId"
                            placeholder="用于供应链订单统计和追踪"
                            placeholderClass="c"
                            :value="goodsInfo.externalSkuId"
                        />
                    </v>
                </v>
                <block v-if="isFromLuckyWheel">
                    <v class="dot">
                        <v class="bfw">
                            奖品数量
                            <text class="dok">*</text>
                        </v>
                        <v class="right">
                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                :class="'ash ' + (goodsInfo.prizeModelId && goodsInfo.totalQuantity ? 'dry' : '')"
                                confirmType="next"
                                data-path="goodsInfo.totalQuantity"
                                :maxlength="4"
                                placeholder="请输入奖品数量"
                                placeholderClass="c"
                                type="digit"
                                :value="goodsInfo.totalQuantity"
                            />
                            <text class="gn" v-if="goodsInfo.prizeModelId && goodsInfo.totalQuantity">
                                (已发{{ goodsInfo.wonQuantity }}件, 可发放{{ goodsInfo.totalQuantity - goodsInfo.wonQuantity || '0' }}件)
                            </text>
                        </v>
                    </v>
                    <v class="dot">
                        <v class="bfw">
                            中奖概率
                            <text class="drx">(%)</text>
                            <text class="dok">*</text>
                        </v>
                        <v class="right">
                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                class="ash"
                                confirmType="next"
                                data-path="goodsInfo.winRate"
                                data-type="price"
                                :maxlength="5"
                                placeholder="请输入获得概率百分比"
                                placeholderClass="c"
                                type="digit"
                                :value="goodsInfo.winRate"
                            />
                        </v>
                    </v>
                    <v class="dot">
                        <v class="bfw">
                            物流方式
                            <text class="dok">*</text>
                        </v>
                        <v @tap.native.stop.prevent="changeLogistics" class="right">
                            <text :class="expressText && expressText !== '未设置' ? 'cx0' : ''">{{ expressText || '请选择' }}</text>
                            <v class="drz"></v>
                        </v>
                    </v>
                </block>
                <block v-else>
                    <v class="dot">
                        <v class="bfw">商品数量</v>
                        <v class="c2x">
                            <input
                                @blur="handleQuantityChange"
                                @input="handleQuantityChange"
                                class="ash"
                                confirmType="next"
                                placeholder="不限"
                                placeholderClass="c"
                                type="number"
                                :value="goodsInfo.quantityType === 1 ? '' : goodsInfo.totalQuantity"
                            />
                            <lf :goodsInfo="goodsInfo" groupName="售"></lf>
                        </v>
                    </v>
                    <v class="dot">
                        <v class="bfw">
                            价格
                            <text class="drx">(¥)</text>
                        </v>
                        <v class="right">
                            <input
                                @blur="handleStandardBlur"
                                @input="L"
                                class="ash"
                                confirmType="next"
                                data-max="500000"
                                data-maxMessage="市场价最高500000"
                                data-path="goodsInfo.marketPriceYuan"
                                data-type="price"
                                placeholder="请输入真实市场价，提升下单转化"
                                placeholderClass="c"
                                type="digit"
                                :value="goodsInfo.marketPriceYuan"
                            />
                        </v>
                    </v>
                </block>
                <v class="dr0">
                    <v class="bfw">
                        商品图片
                        <text class="dl">
                            <text class="dp9">{{ goodsInfo.goodsImg.url ? 1 : 0 }}</text>
                            /1
                        </text>
                    </v>
                    <cr isRect @onImgChange="handleImgChange" :data="goodsInfo.goodsImg" :itemHeight="212" :itemWidth="212"></cr>
                </v>
            </v>
            <v class="drv" v-if="goodsPropTemplateList.length">
                <lg
                    @changeGoodsPropSelect="gt($event, { tagId: 'goods-property-list' })"
                    :categoryInfo="goodsInfo.categoryInfo"
                    :disabled="goodsInfo.isDroneRegulatedGoods"
                    :goodsPropDataMp="goodsPropDataMp"
                    :goodsPropTemplateList="goodsPropTemplateList"
                    id="goods-property-list"
                ></lg>
            </v>
            <t deltaHeight="152"></t>
            <v @tap.native="submit" class="ha">
                <v class="b4o">保存</v>
                <t></t>
            </v>
            <lh @close="gs" @select="gq" :categoryInfo="goodsInfo.categoryInfo" :categoryScene="categoryScene" :show="showSelectCategoryPanel"></lh>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/y');
var t = require('../../../@babel/runtime/w');
var o = require('../../$/a5');
var a = require('../../../c');
require('../../../n/bh/a');
var s = require('../../c');
var i = require('../../$/fw');
var r = ['goodsPropDataMp'];
var n = ['goodsPropDataMp'];
var d = {
    sourceType: 0,
    goodsName: '',
    foreignGoodsId: '',
    externalSkuId: '',
    goodsDesc: '',
    totalQuantity: '',
    goodsImg: {
        url: ''
    },
    marketPrice: 0,
    marketPriceYuan: '',
    quantityType: 1,
    soldQuantity: 0,
    reserveQuantity: 0,
    quantity: 0,
    winRate: '',
    categoryInfo: {},
    categoryScene: null
};
(0, o.p)({
    mixins: [a.hm, s.J],
    pageProperties: s.K,
    cancelSetLogisticsMethod: null,
    data: {
        goodsInfo: t({}, d),
        goodsPropDataMp: {},
        isFromLuckyWheel: false,
        expressList: []
    },
    onLoad() {
        var { is_from_lucky_wheel: o } = this.$query;
        this.setData({
            isFromLuckyWheel: !!o,
            categoryScene: o ? 3 : 4
        });
        this.$eventChannel.once(54, (o) => {
            var { goodsInfo: n = {}, expressList: g = [] } = o;
            var l = (0, s.M)(n);
            var { goodsPropDataMp: u } = l;
            var c = e(l, r);
            this.setData({
                goodsInfo: t(
                    t(t({}, d), (0, a.dB)(n)),
                    {},
                    {
                        goodsImg: {
                            url: n.goodsCover
                        }
                    },
                    c
                ),
                goodsPropDataMp: u,
                expressList: g,
                expressText: (0, i.g)(g)
            });
            this.gp(n.categoryInfo);
        });
    },
    handleQuantityChange(e) {
        var { value: o } = (0, a.g)(e);
        var { goodsInfo: i } = this;
        this.setData({
            goodsInfo: t(t({}, i), (0, s.u)(o))
        });
    },
    submit() {
        var {
            goodsInfo: {
                goodsName: e,
                marketPriceYuan: o,
                totalQuantity: s = 0,
                reserveQuantity: i = 0,
                soldQuantity: r = 0,
                quantityType: n,
                externalSkuId: d,
                categoryInfo: g,
                wonQuantity: l,
                winRate: u
            },
            goodsInfo: c,
            isFromLuckyWheel: h,
            expressList: y
        } = this;
        var p = s - i - r;
        var m = new a.bN();
        m.add('required', e, '请填写名称');
        m.add('required', null == g ? void 0 : g.catId, '请选择商品品类');
        this.gv(m);
        h
            ? (m.add('required', s, '请输入奖品数量'),
              m.add('onlyNumber', s, '奖品数量需为整数'),
              m.add('minValue', s, 1, '奖品数量不能小于1'),
              m.add('maxValue', s, 9999, '奖品数量不能大于9999'),
              l && m.add('minValue', s, l, '奖品数量不能少于已发出的奖品数量'),
              m.add('required', u, '请输入中奖概率'),
              m.add('strictPrice', u, '请输入正确的中奖概率'),
              m.add('moreThan', u, 0, '中奖概率不能小于0'),
              m.add('maxValue', u, 100, '中奖概率不能大于100%'),
              m.add('required', y.length, '请选择物流方式'))
            : 1 !== n && m.add('minValue', p, 0, '数量需大于等于0');
        var L = m.validate();
        if (L)
            this.$showToast({
                title: L
            });
        else if (this.validateQualification()) {
            var I = this.getSubmitGoodsPropertyList();
            this.$eventChannel.emitPromise(53, {
                goodsInfo: t(
                    t({}, c),
                    {},
                    {
                        totalQuantity: s || 0,
                        externalSkuId: d,
                        marketPrice: o ? Math.round(100 * o) : 0,
                        quantity: s - i - r,
                        goodsPropertyList: I
                    }
                ),
                expressList: y
            });
            (0, a.dy)();
        }
    },
    handleGoodsImport() {
        this.$eventChannel.cancel(118);
        this.$eventChannel.onceOnShow(118, (o) => {
            var { goodsLibraryList: i } = o;
            var {
                goodsName: r,
                description: g,
                quantity: l,
                goodsCover: u,
                minPriceYuan: c,
                skuList: h,
                materialId: y,
                quantityType: p,
                categoryInfo: m,
                goodsPropertyList: L
            } = i[0];
            var I = (0, s.M)({
                categoryInfo: m,
                goodsPropertyList: L
            });
            var { goodsPropDataMp: f } = I;
            var v = e(I, n);
            this.setData({
                goodsInfo: t(
                    t({}, d),
                    {},
                    {
                        sourceType: 1,
                        goodsName: (0, a.eK)(r, 15),
                        foreignGoodsId: y,
                        externalSkuId: h[0].externalSkuId || '',
                        goodsDesc: g,
                        totalQuantity: l,
                        goodsImg: {
                            url: u
                        },
                        marketPrice: Math.round(100 * c),
                        marketPriceYuan: c,
                        quantityType: p,
                        categoryInfo: m,
                        goodsPropertyList: L
                    },
                    v
                ),
                goodsPropDataMp: f
            });
            this.gp(m);
        });
        (0, a.O)({
            url: a.L.goodsLibrary,
            params: {
                back_import: 1,
                disable_synchronize_msg: '暂不支持导入库存同步商品',
                is_disable_mulSku: 1,
                single_import: 1
            }
        });
    },
    handleImgChange(e) {
        var { url: t } = (0, a.g)(e);
        this.setData({
            'goodsInfo.goodsImg': {
                url: t
            }
        });
    },
    changeShowSelectCategoryPanel() {
        var { goodsInfo: e } = this;
        e.isDroneRegulatedGoods
            ? this.$showToast({
                  title: '该商品发布后不支持修改品类与基本信息'
              })
            : this.setData({
                  showSelectCategoryPanel: true
              });
    },
    changeLogistics() {
        var { expressList: e } = this;
        e.length
            ? this.$showModal({
                  title: '确认要修改物流方式吗？',
                  content: '修改后，该转盘所有实物奖品均使用此物流方式',
                  cancelText: '再想想',
                  confirmText: '确认'
              }).then((e) => {
                  var { confirm: t } = e;
                  if (t) {
                      this.gotoModifyLogistics();
                  }
              })
            : this.gotoModifyLogistics();
    },
    gotoModifyLogistics() {
        a.J.cancelEvent(62);
        if (this.cancelSetLogisticsMethod) {
            this.cancelSetLogisticsMethod();
        }
        this.cancelSetLogisticsMethod = a.J.listenOnce(62, (e) => {
            var { expressList: t = [] } = e;
            this.setData({
                expressList: t,
                expressText: (0, i.g)(t)
            });
        });
        var { expressList: e } = this;
        a.J.trigger(63, {
            expressList: e,
            canSelectMultiLogistics: true,
            mentionManagerEnabled: false,
            cannotSetShipping: true
        });
        (0, a.O)({
            url: a.L.logisticsMethod
        });
    }
});
</script>
<style>
.dru {
    background-color: #fff;
}
.drv {
    background: #fff;
    margin-top: 24rpx;
}
.rr {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
}
.rr .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.rr .drw {
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    padding: 10rpx 8rpx;
}
.dot {
    align-items: flex-start;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 44rpx;
    min-height: 96rpx;
    padding: 26rpx 32rpx;
    position: relative;
}
.dot::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 0;
    margin-left: 32rpx;
    position: absolute;
    right: 0;
}
.dot .bfw {
    flex-shrink: 0;
    white-space: nowrap;
    width: 176rpx;
}
.dot .dp9 {
    color: #58595b;
}
.dot .drx {
    font-size: 24rpx;
    margin-bottom: -4px;
    margin-left: 2rpx;
    text-align: center;
}
.dot .dok {
    color: #ff6722;
    font-size: 30rpx;
    margin-left: 4rpx;
}
.dot .right {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
}
.dot .right .ash {
    color: #58595b;
    width: 100%;
}
.dot .right .ash.dry {
    width: 108rpx;
}
.dot .right .cx0 {
    color: #58595b;
}
.dot .right .drz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5de2.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.dot .right .gn {
    color: #9c9c9c;
    font-size: 24rpx;
    font-weight: 400;
}
.dot .c2x {
    color: #58595b;
    flex-grow: 1;
}
.dr0 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    padding: 34rpx 32rpx 32rpx;
}
.dr0 .bfw {
    margin-bottom: 24rpx;
}
.dr0 .bfw .dl {
    color: #9c9c9c;
    margin-left: 8rpx;
}
.dr0 .bfw .dp9 {
    color: #58595b;
}
.ha {
    background: #fff;
    bottom: 0;
    box-shadow: 0-1px 0 0 rgba(0, 0, 0, 0.03);
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 99;
}
.ha .b4o {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
