<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="(isModify ? '编辑' : '新增') + '实物奖品'"></el>
            <v class="b11">
                <v class="t">填写奖品信息</v>
                <v @tap.native="handleGoToGoodsLibrary" class="ea9" v-if="!isModify">从商品库选择</v>
            </v>
            <v class="d6z">
                <v class="xe">
                    <v class="boe">
                        <text>名称</text>
                        <text class="dok">*</text>
                    </v>
                    <v class="c2w">
                        <input
                            @blur="handleEditBlurByKey"
                            @input="handleEditInputByKey"
                            class="a_e"
                            data-edit-key="goodsName"
                            :disabled="confirmDialogConfig.visible"
                            placeholder="请输入商品名称"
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
                <v class="xe">
                    <v class="boe">商品描述</v>
                    <v class="c2w">
                        <textarea
                            autoHeight
                            disableDefaultPadding
                            @blur="handleEditBlurByKey"
                            @input="handleEditInputByKey"
                            class="c2y"
                            cursorSpacing="10"
                            data-edit-key="goodsDesc"
                            :maxlength="maxlength"
                            placeholder="请输入商品描述"
                            placeholderStyle="color: #9c9c9c"
                            :value="goodsInfo.goodsDesc"
                        ></textarea>
                    </v>
                </v>
                <v class="xe dp5">
                    <v class="c_a">
                        <v class="a9s">
                            商品图片
                            <text class="dp9">{{ goodsInfo.galleryUrl.length }}</text>
                            <text class="dp8">/9</text>
                        </v>
                    </v>
                    <ee
                        @addImage="handleAddImage"
                        @changeImage="handleChangeImage"
                        @deleteGallery="handleDeleteGallery"
                        @onGalleryUrlChange="handleGalleryUrlChange"
                        :countOneLine="5"
                        :galleryUrl="goodsInfo.galleryUrl"
                        :grap="24"
                        imgClass="doe"
                        itemClass="dod"
                        :itemBorderRadius="6"
                        :itemHeight="118"
                        :itemWidth="118"
                        :length="9"
                    ></ee>
                </v>
                <v class="xe dp5">
                    <v class="c_a">
                        <v class="a9s">
                            商品视频
                            <text class="dp9">{{ goodsInfo.videoList.length }}</text>
                            <text class="dp8">/1</text>
                        </v>
                    </v>
                    <hv
                        :addHeight="118"
                        :addWidth="118"
                        @add="appendVideoByUnique"
                        @onDelete="handleDeleteVideo"
                        :isPlaying="isPlaying"
                        :itemContent="goodsInfo.videoList[0]"
                        :videoType="2"
                    ></hv>
                </v>
                <v class="xe">
                    <v class="boe">
                        <text>原价</text>
                        <text class="dz8">(¥)</text>
                        <text class="dok">*</text>
                    </v>
                    <v class="c2w">
                        <f3
                            data-need-preview
                            focus
                            @blur="handleEditBlurByKey($event, { editKey: 'priceInYuan' })"
                            @input="handleEditInputByKey($event, { editKey: 'priceInYuan' })"
                            :cursorSpacing="10"
                            data-edit-key="priceInYuan"
                            :initValue="goodsInfo.priceInYuan"
                            inputType="input"
                            inputareaClass="a_e"
                            placeholder="请输入原价"
                            placeholderStyle="color: #9c9c9c"
                            style="width: 100%"
                            switchType="typing"
                            type="digit"
                        ></f3>
                    </v>
                </v>
                <v class="xe ea_">
                    <v class="boe">
                        <text>兑换优惠</text>
                        <text class="dok">*</text>
                    </v>
                    <v class="c2w">
                        <v class="ea-">
                            <v class="bvw">
                                <text>用</text>
                                <v class="ckq">
                                    <f3
                                        data-need-preview
                                        focus
                                        @blur="handleEditBlurByKey($event, { editKey: 'costPoints' })"
                                        @input="handleEditInputByKey($event, { editKey: 'costPoints' })"
                                        :cursorSpacing="10"
                                        data-edit-key="costPoints"
                                        :initValue="goodsInfo.costPoints"
                                        inputType="input"
                                        inputareaClass="a_e"
                                        placeholder="请输入"
                                        placeholderStyle="color: #9c9c9c"
                                        style="width: 100%"
                                        switchType="typing"
                                        type="number"
                                    ></f3>
                                </v>
                                <text>积分</text>
                            </v>
                            <v @tap.native="handleCouponAmountYuanClick" :class="'bvw ' + (isModify ? 'b' : '')">
                                <text>抵扣</text>
                                <v class="ckq">
                                    <text v-if="isModify">{{ goodsInfo.couponAmountYuan }}</text>
                                    <f3
                                        data-need-preview
                                        focus
                                        @blur="handleEditBlurByKey($event, { editKey: 'couponAmountYuan' })"
                                        @input="handleEditInputByKey($event, { editKey: 'couponAmountYuan' })"
                                        :cursorSpacing="10"
                                        data-edit-key="couponAmountYuan"
                                        :disabled="isModify"
                                        :initValue="goodsInfo.couponAmountYuan"
                                        inputType="input"
                                        inputareaClass="a_e"
                                        placeholder="请输入"
                                        placeholderStyle="color: #9c9c9c"
                                        style="width: 100%"
                                        switchType="typing"
                                        type="digit"
                                        v-else
                                    ></f3>
                                </v>
                                <text>元</text>
                            </v>
                        </v>
                        <v class="eba" v-if="pointGoodsEditUtil.getRuleDesc(rulePreview)">
                            团员可使用
                            <text>{{ pointGoodsEditUtil.getRuleDesc(rulePreview) }}</text>
                            兑换
                        </v>
                    </v>
                </v>
                <v class="xe ebb">
                    <v class="boe">
                        <text>库存</text>
                        <text class="dok">*</text>
                    </v>
                    <v class="c2w">
                        <v class="ebc">
                            <f3
                                data-force-render
                                focus
                                @blur="handleEditBlurByKey($event, { editKey: 'prizeQuantity' })"
                                @input="handleEditInputByKey($event, { editKey: 'prizeQuantity' })"
                                :cursorSpacing="10"
                                data-edit-key="prizeQuantity"
                                :initValue="goodsInfo.prizeQuantity"
                                inputType="input"
                                inputareaClass="a_e"
                                placeholder="请输入库存"
                                placeholderStyle="color: #9c9c9c"
                                style="width: 100%"
                                switchType="typing"
                                type="number"
                            ></f3>
                        </v>
                        <v class="ebd" v-if="isModify">已兑换{{ goodsInfo.exchangedQuantity }}件，可发放{{ goodsInfo.prizeQuantity - goodsInfo.exchangedQuantity || 0 }}件</v>
                    </v>
                </v>
                <v class="xe" v-if="isChargeByWeight">
                    <v class="boe">
                        <text>重量</text>
                        <text class="dz8">(kg)</text>
                    </v>
                    <v class="c2w">
                        <f3
                            data-need-preview
                            focus
                            @blur="handleEditBlurByKey($event, { editKey: 'weightInKg' })"
                            @input="handleEditInputByKey($event, { editKey: 'weightInKg' })"
                            :cursorSpacing="10"
                            data-edit-key="weightInKg"
                            :initValue="goodsInfo.weightInKg"
                            inputType="input"
                            inputareaClass="a_e"
                            placeholder="含包装，不填默认为0"
                            placeholderStyle="color: #9c9c9c"
                            style="width: 100%"
                            switchType="typing"
                            type="digit"
                        ></f3>
                    </v>
                </v>
                <v class="xe">
                    <v class="boe">
                        <text>使用期限</text>
                        <text class="dok">*</text>
                    </v>
                    <v @tap.native="handleEditPhysicalAvailablePeriod" :class="'c2w ' + (isModify ? 'b' : '')">
                        <text v-if="isModify">{{ goodsInfo.physicalAvailablePeriod }}</text>
                        <f3
                            data-need-preview
                            focus
                            @blur="handleEditBlurByKey($event, { editKey: 'physicalAvailablePeriod' })"
                            @input="handleEditInputByKey($event, { editKey: 'physicalAvailablePeriod' })"
                            :cursorSpacing="10"
                            data-edit-key="physicalAvailablePeriod"
                            :disabled="isModify"
                            :initValue="goodsInfo.physicalAvailablePeriod"
                            inputType="input"
                            inputareaClass="a_e"
                            placeholder="请输入期限"
                            placeholderStyle="color: #9c9c9c"
                            switchType="typing"
                            type="digit"
                            v-else
                        ></f3>
                        <text>天内</text>
                    </v>
                </v>
                <v class="xe">
                    <v class="boe">
                        <text>上架时间</text>
                        <text class="dok">*</text>
                    </v>
                    <v class="c2w">
                        <v class="dd" v-if="goodsInfo.prizeStartTime">
                            <g3
                                @change="onPrizeStartTimeChange($event, { path: 'goodsInfo.prizeStartTime' })"
                                customTextColor="#58595b"
                                data-path="goodsInfo.prizeStartTime"
                                :startTime="defaultStartTime"
                                :value="goodsInfo.prizeStartTime"
                            ></g3>
                        </v>
                        <v class="c" v-else>请输入上架时间</v>
                        <v class="d"></v>
                    </v>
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
            <v class="tl">
                <v @tap.native="handleSubmit" class="btn">{{ isModify ? '保存' : '确认添加' }}</v>
                <t></t>
            </v>
            <lh
                @close="gs"
                @select="gq"
                :categoryInfo="goodsInfo.categoryInfo"
                :categoryScene="categoryScene"
                :show="showSelectCategoryPanel"
                :subActivityType="subActivityType"
            ></lh>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.EditType = void 0;
var e;
var t = require('../../../@babel/runtime/w');
var i = require('../../../@babel/runtime/y');
var a = require('../../../@babel/runtime/a');
var o = require('../../../c');
var r = require('../../$/a5');
var n = require('../../c');
var s = ['goodsPropDataMp'];
var d = ['goodsPropDataMp'];
var l = (exports.EditType = {
    string: 1,
    price: 2,
    int: 3,
    array: 4,
    weight: 4
});
var u =
    (a(
        a(
            a(
                a(
                    a(
                        a(
                            a(
                                a(
                                    a(
                                        a((e = {}), 'goodsName', {
                                            type: l.string,
                                            required: true
                                        }),
                                        'goodsDesc',
                                        {
                                            type: l.string
                                        }
                                    ),
                                    'priceInYuan',
                                    {
                                        type: l.price,
                                        required: true
                                    }
                                ),
                                'galleryUrl',
                                {
                                    type: l.array
                                }
                            ),
                            'videoList',
                            {
                                type: l.array
                            }
                        ),
                        'costPoints',
                        {
                            type: l.int,
                            required: true
                        }
                    ),
                    'couponAmountYuan',
                    {
                        type: l.price,
                        required: true
                    }
                ),
                'prizeQuantity',
                {
                    type: l.int,
                    required: true
                }
            ),
            'weightInKg',
            {
                type: l.weight
            }
        ),
        'physicalAvailablePeriod',
        {
            type: l.int,
            required: true
        }
    ),
    a(e, 'prizeStartTime', {
        type: l.int,
        required: true
    }));
(0, r.p)({
    mixins: [n.J],
    pageProperties: n.dG,
    data: {
        POINT_GOODS_CONFIG: u,
        isModify: false,
        prizeNo: '',
        goodsInfo: {
            goodsId: null,
            sourceType: 0,
            prePriceYuan: 0,
            exchangedQuantity: 0,
            skuId: null,
            goodsName: '',
            goodsDesc: '',
            priceInYuan: '',
            galleryUrl: [],
            videoList: [],
            costPoints: '',
            couponAmountYuan: '',
            prizeQuantity: '',
            physicalAvailablePeriod: '',
            prizeStartTime: o.N.formatTime(Date.now(), 'YYYY/MM/dd hh:mm'),
            showCategoryName: ''
        },
        goodsPropDataMp: {},
        rulePreview: {
            costPoints: '',
            couponAmountYuan: '',
            priceInYuan: ''
        },
        confirmDialogConfig: {
            visible: false,
            config: {},
            handleConfirm: ''
        },
        isChargeByWeight: false,
        defaultStartTime: o.N.formatTime(Date.now(), 'YYYY/MM/dd hh:mm'),
        categoryScene: 2
    },
    onLoad() {
        var { prize_no: e, is_charge_by_weight: t } = this.$query;
        this.setData({
            isModify: !!e,
            prizeNo: e || '',
            isChargeByWeight: '1' === t
        });
        if (e) {
            this.loadGoodsInfo();
        }
    },
    loadGoodsInfo: (0, o._)(function () {
        var that = this;
        var { prizeNo: a } = that;
        if (a) {
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_vip/point_mall/business/query_goods_info',
                        $c: true,
                        $s: true,
                        data: {
                            prizeNo: a,
                            requestChannel: 1
                        }
                    })
                    .catch(o.h5),
                function (a) {
                    var {
                        prizeQuantity: r = 0,
                        costPoints: d = '',
                        couponAmount: l = '',
                        pointGoodsInfoWithSkuVo: u = {},
                        remainQuantity: c = 0,
                        physicalAvailablePeriod: p,
                        prizeStartTime: g
                    } = (a && a.result) || {};
                    var h = (0, n.M)(u);
                    var { goodsPropDataMp: y } = h;
                    var m = i(h, s);
                    that.setData({
                        goodsInfo: t(
                            t({}, u),
                            {},
                            {
                                goodsId: u.goodsId || null,
                                goodsName: u.goodsName || '',
                                goodsDesc: u.goodsDesc || '',
                                priceInYuan: u.price ? o.N.price(u.price, 100) : '',
                                prePriceYuan: u.price ? o.N.price(u.price, 100) : '',
                                galleryUrl: (u.picUrlList || []).map((e) => ({
                                    url: e
                                })),
                                videoList: u.videoList || [],
                                costPoints: d,
                                couponAmountYuan: l ? o.N.price(l, 100) : '',
                                prizeQuantity: r,
                                originPrizeQuantity: r,
                                exchangedQuantity: r - c,
                                skuId: u.skuList && u.skuList.length > 0 ? u.skuList[0].skuId : null,
                                sourceType: u.sourceType,
                                weight: u.weight || 0,
                                weightInKg: (0, n.dH)(u.weight) || '',
                                physicalAvailablePeriod: p || '',
                                prizeStartTime: o.N.formatTime(g, 'YYYY/MM/dd hh:mm')
                            },
                            m
                        ),
                        goodsPropDataMp: y,
                        rulePreview: {
                            costPoints: d,
                            couponAmountYuan: l ? o.N.price(l, 100) : '',
                            priceInYuan: u.price ? o.N.price(u.price, 100) : ''
                        }
                    });
                    that.gp(null == u ? void 0 : u.categoryInfo);
                    that.checkStartTime(g);
                }
            );
        }
    }),
    checkStartTime(e) {
        var t = Date.now();
        if (e < t) {
            t = e;
        }
        this.setData({
            defaultStartTime: o.N.formatTime(t, 'YYYY/MM/dd hh:mm')
        });
    },
    handleGoToGoodsLibrary() {
        o.J.cancel(118);
        this.$addNextShowCallback(() => {
            o.J.listen(118, (e) => {
                var { goodsLibraryList: t = [] } = e;
                o.J.cancel(118);
                if (t && 1 === t.length) {
                    this.loadGoodsInfoFromLibrary(t[0]);
                }
            });
        });
        (0, o.O)({
            url: o.L.goodsLibrary,
            params: {
                display_type: o.bG.pointMall
            }
        });
    },
    loadGoodsInfoFromLibrary(e) {
        if (e) {
            var { skuList: a } = e;
            var r = 0;
            if (a && a.length > 0) {
                r = a[0].price;
                if (a.length > 1) {
                    this.$showToast({
                        title: '多规格商品取第一个规格的价格'
                    });
                }
            }
            var s = (0, n.M)(e);
            var { goodsPropDataMp: l } = s;
            var u = i(s, d);
            this.setData({
                goodsInfo: t(
                    t({}, e),
                    {},
                    {
                        goodsId: null,
                        goodsName: e.goodsName || '',
                        goodsDesc: e.description || '',
                        prePriceYuan: 0,
                        priceInYuan: r ? o.N.price(r || 0, 100) : '',
                        galleryUrl: (e.imageUrls || []).map((e) => ({
                            url: e
                        })),
                        videoList: e.videoList || [],
                        costPoints: '',
                        couponAmountYuan: '',
                        prizeQuantity: '',
                        sourceType: 1,
                        originPrizeQuantity: 0,
                        exchangedQuantity: 0,
                        skuId: null,
                        prizeStartTime: o.N.formatTime(Date.now(), 'YYYY/MM/dd hh:mm')
                    },
                    u
                ),
                goodsPropDataMp: l,
                rulePreview: {
                    costPoints: '',
                    couponAmountYuan: '',
                    priceInYuan: r ? o.N.price(r || 0, 100) : ''
                }
            });
            this.gp(null == e ? void 0 : e.categoryInfo);
        }
    },
    handleEditInputByKey: (0, o.bV)(function (e) {
        var { editKey: t, value: i, forceRender: a, needPreview: r } = (0, o.g)(e);
        a ? this.handleEditBlurByKey(e) : (0, o.c5)(this, 'goodsInfo.' + t, i);
        if (r) {
            this.updateRulePreview(e);
        }
    }, 30),
    handleEditBlurByKey(e) {
        var { editKey: t } = (0, o.g)(e);
        var i = this._getEditValue(e);
        this.setData(a({}, 'goodsInfo.' + t, i));
    },
    updateRulePreview(e) {
        var { editKey: t } = (0, o.g)(e);
        var i = this._getEditValue(e);
        this.setData(a({}, 'rulePreview.' + t, i));
    },
    handleAddImage: (0, o._)(function () {
        var that = this;
        var {
            goodsInfo: { galleryUrl: t }
        } = that;
        return (0, o.a8)(
            (0, o.bH)(9 - t.length, {
                anti: true,
                area: 1048576,
                onSizeChange: (i) => {
                    var a = {
                        'goodsInfo.galleryUrl': [...t, ...i]
                    };
                    that.setData(a);
                }
            }).catch(o.e)
        );
    }),
    handleChangeImage: (0, o._)(function (e) {
        var that = this;
        var { index: i } = (0, o.g)(e);
        var {
            goodsInfo: { galleryUrl: a }
        } = that;
        return (0, o.f)(
            (0, o.bH)(1, {
                area: 1048576,
                anti: true
            }).catch(o.e),
            function (e) {
                if ((e = e || []) && e[0]) {
                    a.splice(i, 1, e[0]);
                    that.setData({
                        'goodsInfo.galleryUrl': a
                    });
                }
            }
        );
    }),
    handleDeleteGallery(e) {
        var { index: t } = (0, o.g)(e);
        var {
            goodsInfo: { galleryUrl: i }
        } = this;
        var a = [...i];
        a.splice(t, 1);
        this.setData({
            'goodsInfo.galleryUrl': a
        });
    },
    handleGalleryUrlChange(e) {
        var { galleryUrl: t } = (0, o.g)(e);
        this.setData({
            'goodsInfo.galleryUrl': t
        });
    },
    appendVideoByUnique(e) {
        var { url: t, localCover: i, tmpFilePath: a } = (0, o.g)(e);
        this.setData({
            'goodsInfo.videoList': [
                {
                    videoUrl: t,
                    localCover: i,
                    tmpFilePath: a
                }
            ]
        });
    },
    handleDeleteVideo() {
        this.setData({
            'goodsInfo.videoList': [],
            isPlaying: false
        });
    },
    handleCouponAmountYuanClick() {
        var { isModify: e } = this;
        if (e) {
            this.$showToast({
                title: '抵扣金额不可修改'
            });
        }
    },
    handleEditPhysicalAvailablePeriod() {
        var { isModify: e } = this;
        if (e) {
            this.$showToast({
                title: '使用期限不可修改'
            });
        }
    },
    onPrizeStartTimeChange(e) {
        var t = o.N.formatTime(Date.now(), 'YYYY/MM/dd hh:mm');
        var { value: i = t } = (0, o.g)(e);
        this.setData({
            'goodsInfo.prizeStartTime': i.replace(/-/g, '/')
        });
    },
    _getEditValue(e) {
        var { editKey: t, value: i } = (0, o.g)(e);
        var { type: a } = u[t];
        var r = i;
        a === l.price ? (r = '' === r ? '' : o.N.price(100 * i, 100)) : a === l.int && (r = '' === r ? '' : parseInt(r, 10));
        if (a === l.weight) {
            r = '' === r ? '' : parseFloat(r);
        }
        return r;
    },
    validateGoodsSuccess() {
        var {
            isModify: e,
            isChargeByWeight: t,
            goodsInfo: {
                goodsName: i,
                goodsDesc: a,
                galleryUrl: r,
                priceInYuan: s,
                costPoints: d,
                couponAmountYuan: l,
                prizeQuantity: u,
                exchangedQuantity: c,
                weightInKg: p,
                physicalAvailablePeriod: g,
                prizeStartTime: h,
                categoryInfo: y
            }
        } = this;
        var m = new o.bN();
        m.add('required', i, '请填写商品名称');
        m.add('required', null == y ? void 0 : y.catId, '请选择商品品类');
        this.gv(m);
        if (a) {
            m.add('maxLength', a, n.P, '商品描述最大不能超过' + n.P + '个字符');
        }
        m.add('maxLength', r, 9, '商品图片最多上传9张');
        m.add('required', s, '请填写原价');
        m.add('shouldBePrice', s, '请输入正确原价');
        m.add('minValue', s, 0.5, '商品原价不能低于0.5元');
        m.add('maxValue', s, 500000, '原价过高');
        m.add('minValue', d, 1, '积分需大于0');
        m.add('onlyNumber', d, '积分输入不正确');
        m.add('required', l, '请填写抵扣金额');
        m.add('shouldBePrice', l, '请输入正确抵扣金额');
        m.add('maxValue', Math.round(100 * l), Math.round(100 * s) - 1, e ? '原价需大于抵扣金额' : '抵扣金额需小于原价');
        m.add('numberRange', l, 0.01, 10000, '抵扣金额需在0.01-10000元之间');
        m.add('required', u, '请填写库存');
        m.add('onlyNumber', u, '库存输入不正确');
        m.add('minValue', u, 1, '库存需大于0');
        if (e) {
            m.add('minValue', u, c, '库存不能小于已兑换数量');
        }
        m.add('maxValue', u, 99999, '库存需在100000内');
        if (t) {
            (0, n.cq)({
                validator: m,
                value: p,
                text: '商品重量',
                canBeEmpty: true
            });
        }
        m.add('required', g, '请输入使用期限');
        m.add('required', h, '请输入上架时间');
        var v = m.validate();
        return (
            !v ||
            (this.$showToast({
                title: v
            }),
            false)
        );
    },
    handleSubmit() {
        var { isModify: e } = this;
        if (this.validateGoodsSuccess() && this.validateQualification()) {
            this.$showModal({
                title: e ? '确认修改实物商品设置吗？' : '确认新增实物商品吗？',
                content: e ? '点击确认后，新设置将会立即生效' : '点击确认后，实物奖品将会立即上架',
                confirmText: '确认',
                cancelText: '再想想'
            }).then((e) => {
                var { confirm: t } = e;
                if (t) {
                    this.handleSubmitConfirm();
                }
            });
        }
    },
    handleSubmitConfirm: (0, o._)(function () {
        var that = this;
        var { isModify: t, prizeNo: i, goodsInfo: a, isChargeByWeight: r } = that;
        var { categoryInfo: s } = a || {};
        that.$showLoading({
            title: '提交中',
            mask: true
        });
        var d = that.getSubmitGoodsPropertyList();
        var l = {
            costPoints: a.costPoints,
            physicalAvailablePeriod: a.physicalAvailablePeriod,
            commitInfoVo: {
                goodsName: a.goodsName,
                goodsDesc: a.goodsDesc,
                goodsImageUrlList: a.galleryUrl.map((e) => e.url).filter((e) => !!e),
                videoList: a.videoList.filter((e) => e.videoUrl),
                quantityType: 1,
                skuList: [
                    {
                        skuId: t ? a.skuId : null,
                        price: Math.round(100 * a.priceInYuan) || 0,
                        priceInYuan: a.priceInYuan,
                        specIdList: [],
                        specList: null,
                        isOnSale: 1,
                        quantityType: 1
                    }
                ],
                sourceType: a.sourceType,
                goodsActivityType: o.cm.NORMAL,
                categoryName: '更多好货',
                goodsStatus: 1,
                catId: null == s ? void 0 : s.catId,
                goodsPropertyList: d
            }
        };
        if (r) {
            Object.assign(l.commitInfoVo, {
                weight: (0, n.dI)(a.weightInKg) || 0
            });
        }
        if (a.prizeStartTime) {
            l.prizeStartTime = (0, o.bW)(a.prizeStartTime).getTime();
        }
        t
            ? ((l.prizeNo = i),
              (l.quantityDelta = a.prizeQuantity - a.originPrizeQuantity),
              (l.commitInfoVo.goodsId = a.goodsId),
              l.commitInfoVo.skuList.forEach((e) => {
                  e.quantityDelta = 0;
              }))
            : ((l.prizeType = 3), (l.couponAmount = Math.round(100 * a.couponAmountYuan) || 0), (l.prizeQuantity = a.prizeQuantity));
        return (0, o.f)(
            that
                .$baseRequest({
                    url: t ? '/api/ktt_vip/point_mall/business/modify_prize' : '/api/ktt_vip/point_mall/business/create_prize',
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: l
                })
                .catch(o.e),
            function (i) {
                that.$hideLoading();
                if (i) {
                    that.$showToast({
                        title: (t ? '修改' : '创建') + '成功'
                    });
                    o.J.cancelEvent(211);
                    o.J.triggerOnce(211, {
                        prizeInfo: i.result && i.result.pointMallPrize
                    });
                    (0, o.dy)();
                }
            }
        );
    }),
    changeShowSelectCategoryPanel() {
        var { goodsInfo: e } = this;
        e.isDroneRegulatedGoods
            ? this.$showToast({
                  title: '该商品发布后不支持修改品类与基本信息'
              })
            : this.setData({
                  showSelectCategoryPanel: true
              });
    }
});
</script>
<style>
.b11 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 94rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.b11 .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
}
.b11 .ea9 {
    align-items: center;
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    width: 172rpx;
}
.drv {
    background: #fff;
    margin-top: 24rpx;
}
.d6z {
    background-color: #fff;
    width: 100%;
}
.d6z .xe {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 30rpx;
    justify-content: flex-start;
    line-height: 44rpx;
    min-height: 92rpx;
    padding: 24rpx 32rpx;
    position: relative;
}
.d6z .xe .boe {
    color: #151516;
    flex-shrink: 0;
    width: 176rpx;
}
.d6z .xe .boe .dz8 {
    font-size: 24rpx;
}
.d6z .xe .boe .dok {
    color: #ff6722;
    font-size: 28rpx;
    margin-left: 4rpx;
}
.d6z .xe .c2w {
    align-items: center;
    color: #58595b;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
    position: relative;
}
.d6z .xe .c2w .dd {
    flex-grow: 1;
}
.d6z .xe .c2w .c {
    color: #9c9c9c;
}
.d6z .xe .c2w .a_e {
    width: 100%;
}
.d6z .xe .c2w .c2y {
    max-height: 450rpx;
    width: 100%;
}
.d6z .xe .c2w.b {
    color: #9c9c9c;
}
.d6z .dp5 {
    display: block;
    padding-bottom: 34rpx;
}
.d6z .dp5 .a9s,
.d6z .dp5 .c_a {
    align-items: center;
    display: flex;
}
.d6z .dp5 .c_a {
    justify-content: space-between;
    margin-bottom: 24rpx;
}
.d6z .dp5 .c_a .dp8 {
    color: #9c9c9c;
    font-size: 30rpx;
}
.d6z .dp5 .c_a .dp9 {
    color: #58595b;
    margin-left: 8rpx;
}
.d6z .dp5 .dod,
.d6z .dp5 .doe {
    height: 118rpx;
    width: 118rpx;
}
.d6z .ea_ {
    align-items: flex-start;
}
.d6z .ea_ .boe {
    line-height: 66rpx;
}
.d6z .ea_ .c2w {
    align-items: flex-start;
    flex-direction: column;
    width: 100%;
}
.d6z .ea_ .c2w .ea- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
}
.d6z .ea_ .c2w .ea- .bvw {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 66rpx;
    overflow: hidden;
    padding: 0 16rpx;
    width: 248rpx;
}
.d6z .ea_ .c2w .ea- .bvw text {
    flex-shrink: 0;
}
.d6z .ea_ .c2w .ea- .bvw .ckq {
    flex-grow: 1;
    margin: 0 8rpx;
    overflow: hidden;
}
.d6z .ea_ .c2w .ea- .bvw.b {
    color: #9c9c9c;
}
.d6z .ea_ .c2w .eba {
    line-height: 1;
    margin-top: 20rpx;
}
.d6z .ea_ .c2w .eba text {
    color: #ff6722;
}
.d6z .ebb {
    align-items: flex-start;
}
.d6z .ebb .boe {
    line-height: 46rpx;
}
.d6z .ebb .c2w {
    align-items: flex-start;
    flex-direction: column;
    width: 100%;
}
.d6z .ebb .c2w .ebc {
    line-height: 46rpx;
    width: 100%;
}
.d6z .ebb .c2w .ebd {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 4rpx;
}
.tl {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 99;
}
.tl .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
</style>
