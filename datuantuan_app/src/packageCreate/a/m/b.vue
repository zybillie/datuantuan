<template>
    <view>
        <block v-for="(item, index) in goodsPropTemplateList" :key="index">
            <v @tap.native.stop.prevent="handleEditItemClick" class="xe" v-if="item.displayType === GOODS_PROP_TYPE.INPUT">
                <v class="boe doj">
                    {{ item.desc }}
                    <text class="dok" v-if="goodsPropRequire.checkGoodsPropRequire(item, goodsPropDataMp)">*</text>
                </v>
                <v class="a-m">
                    <input
                        @blur="Fw"
                        @input="L"
                        class="a_e"
                        data-maxlength="100"
                        :data-maxlength-message="item.desc + '最多100个字符'"
                        :data-path="'goodsPropDataMp.' + item.name"
                        :data-prop-name="item.name"
                        :disabled="disabled"
                        :placeholder="item.name === 'food_sc_license_no' ? '请输入以SC或QS开头的许可证号' : '请输入' + item.desc"
                        placeholderClass="c"
                        :value="goodsPropDataMp[item.name]"
                    />
                    <v class="a4o" v-if="item.unit">{{ item.unit }}</v>
                </v>
            </v>

            <v @tap.native="handleEditItemClick" class="xe doc" v-else-if="item.displayType === GOODS_PROP_TYPE.IMAGE">
                <v class="dog">
                    <v class="doh">
                        <v class="doi">
                            <v class="boe">
                                {{ item.desc }}
                                <text class="dok" v-if="item.isRequired">*</text>
                            </v>
                            <g
                                @tap.native="Fp"
                                externalClass="cqr"
                                src="https://promotion.pddpic.com/promo/ktt/wx/b1cb44.png.slim.png"
                                v-if="item.name === 'pesticide_label_images'"
                            ></g>
                        </v>
                        <v class="dol">
                            <text>{{ goodsPropDataMp[item.name].length || 0 }}</text>
                            /10 (长按拖拽可调整顺序)
                        </v>
                    </v>
                    <v @tap.native="Fq($event, { list: item.exampleImageList })" class="don" :data-list="item.exampleImageList" v-if="item.exampleImageList.length">查看示例</v>
                </v>
                <v class="dof">
                    <ee
                        useDefaultUpload
                        useOriginal
                        @onGalleryUrlChange="Fr($event, { path: 'goodsPropDataMp.' + item.name })"
                        :canEdit="!disabled"
                        :countOneLine="5"
                        :data-path="'goodsPropDataMp.' + item.name"
                        :galleryUrl="goodsPropDataMp[item.name]"
                        :grap="24"
                        imgClass="doe"
                        :isRect="false"
                        itemClass="dod"
                        :itemBorderRadius="6"
                        :itemHeight="118"
                        :itemWidth="118"
                        :length="10"
                    ></ee>
                </v>
            </v>

            <v @tap.native.stop.prevent="Fu($event, { index })" class="xe" :data-index="index" v-else-if="item.displayType === GOODS_PROP_TYPE.SELECT">
                <v class="boe doj">
                    {{ item.desc }}
                    <text class="dok" v-if="item.isRequired">*</text>
                </v>
                <v class="a-m">{{ goodsPropDataMp[item.name] || '请选择' + item.desc }}</v>
                <v class="dom"></v>
            </v>

            <v @tap.native="Fs" class="xe" v-else-if="item.displayType === GOODS_PROP_TYPE.DATE">
                <v class="boe doj">
                    {{ item.desc }}
                    <text class="dok" v-if="goodsPropRequire.checkGoodsPropRequire(item, goodsPropDataMp)">*</text>
                </v>
                <g3
                    @change="handleDateChange($event, { name: item.name })"
                    class="dob"
                    :columnIndex="DATE_PICKER_COLUMNS"
                    :customTextColor="goodsPropDataMp[item.name] ? '#58595b' : '#9c9c9c'"
                    :data-name="item.name"
                    :disabled="disabled"
                    :showText="goodsPropDataMp[item.name] || '请选择' + item.desc"
                    :value="goodsPropDataMp[item.name]"
                ></g3>
                <v class="dom"></v>
            </v>
        </block>
        <d2
            show
            showGrayBottomLine
            showSelectIcon
            @cancel="setDataBooleanChange($event, { path: 'showOperatePanel' })"
            @onValueChange="gt($event, { path: 'showOperatePanel' })"
            data-path="showOperatePanel"
            :options="operateSelectInfo.optionList"
            :showCancel="false"
            :title="operateSelectInfo.desc"
            :value="goodsPropDataMp[operateSelectInfo.name]"
            v-if="showOperatePanel"
        ></d2>
    </view>
</template>

<script>
import d2 from '../../../e/cs/a';
import g from '../../../e/bz/d';
import ee from '../../../e/bx/a';
import g3 from '../../$/ct';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/a');
var t = require('../../../c');
var a = require('../../c');
(0, t.p)({
    b: [t.s, t.a],
    prefillState: null,
    p: {
        goodsPropTemplateList: [
            4,
            [],
            function () {
                var e = this.getPrefillState();
                e.seq += 1;
                e.lastKey = '';
                if (this.prefillLoading) {
                    this.s({
                        prefillLoading: false
                    });
                }
            }
        ],
        goodsPropDataMp: [3, {}],
        categoryInfo: [3, {}],
        disableEditGoodsMsg: [0, ''],
        disabled: [2, false]
    },
    d: {
        GOODS_PROP_TYPE: a.G,
        DATE_PICKER_COLUMNS: [0, 1, 2],
        operateSelectInfo: {},
        prefillLoading: false
    },
    m: {
        handleEditItemClick() {
            var { disableEditGoodsMsg: e, disabled: t } = this;
            return (
                !t ||
                (this.$showToast({
                    title: e || '商品信息不可修改～'
                }),
                false)
            );
        },
        Fp() {
            this.$showModal({
                content:
                    '请上传完整且清晰的标签图片。图中应包含农药的名称、剂型、有效成分及其含量、毒性及其标识、使用范围、使用方法和剂量、使用技术要求和注意事项等。标签信息不完整的可同时提供说明书。',
                showCancel: false,
                confirmText: '我知道了'
            });
        },
        Fq(e) {
            var { list: a } = (0, t.g)(e);
            uni.previewImage({
                current: a[0],
                urls: a
            });
        },
        Fr(a) {
            var { galleryUrl: i, path: r } = (0, t.g)(a);
            this.s(e({}, r, i));
        },
        handleDateChange(a) {
            var { value: i, name: r } = (0, t.g)(a);
            if (r) {
                this.s(e({}, 'goodsPropDataMp.' + r, (i || '').split(' ')[0]));
                this.resetSelectProp();
            }
        },
        Fs() {
            if (this.disabled) {
                this.handleEditItemClick();
            }
        },
        Ft(e) {
            var { conditionsOptionList: t, optionList: a } = e || {};
            var { goodsPropDataMp: i } = this;
            var r = [];
            if (t) {
                var { dependOn: s, valueOptionMap: o, defaultOptions: l } = t;
                var d = i[s];
                r = d && o[d] ? o[d] : l;
            } else {
                r = a;
            }
            return r;
        },
        Fu(e) {
            var { index: a } = (0, t.g)(e);
            var { goodsPropTemplateList: i } = this;
            if (this.handleEditItemClick()) {
                var { desc: r, name: s } = i[a] || {};
                var o = {
                    name: s,
                    desc: r,
                    optionList: []
                };
                var l = this.Ft(i[a]);
                o.optionList = (l || []).map((e) => ({
                    title: e,
                    key: e,
                    justifyContent: 'space-between',
                    paddingLeft: 32
                }));
                this.s({
                    showOperatePanel: true,
                    operateSelectInfo: o
                });
            }
        },
        gt(i) {
            var { value: r } = (0, t.g)(i);
            var { operateSelectInfo: s } = this;
            if (s.name === a.c.foodScPackagingType) {
                this.t('changeGoodsPropSelect', {
                    name: s.name,
                    value: r
                });
            }
            this.s(e(e({}, 'goodsPropDataMp.' + s.name, r), 'showOperatePanel', false));
            this.resetSelectProp();
            this.Fx(s.name);
        },
        resetSelectProp() {
            var { goodsPropTemplateList: e, goodsPropDataMp: t } = this;
            var i = new Set();
            (e || []).forEach((e) => {
                var { name: r, displayType: s } = e;
                if (s === a.G.SELECT) {
                    var o = t[r];
                    var l = this.Ft(e);
                    if (o && -1 === l.indexOf(o)) {
                        t[r] = '';
                        i.add(r);
                    }
                }
            });
            this.s({
                goodsPropDataMp: t
            });
            return i;
        },
        Fv(e) {
            var { goodsPropTemplateList: t } = this;
            return (t || []).find((t) => (null == t ? void 0 : t.name) === e);
        },
        Fw(e) {
            this.handleStandardBlur(e);
            var { propName: a } = (0, t.g)(e);
            this.Fx(a);
        },
        getPrefillState() {
            this.prefillState ||
                (this.prefillState = {
                    seq: 0,
                    lastKey: ''
                });
            return this.prefillState;
        },
        Fx(e) {
            var { disabled: t, goodsPropDataMp: i } = this;
            var r = this.Fv(e);
            if (!t && (null == r ? void 0 : r.prefillTrigger)) {
                var s = null == i ? void 0 : i[e];
                if (!(0, a.i)(s)) {
                    var o = e + '|' + s;
                    var l = this.getPrefillState();
                    if (o !== l.lastKey) {
                        l.lastKey = o;
                        this.Fy(r, s, o);
                    }
                }
            }
        },
        Fy: (0, t._)(function (e, i, r) {
            var s;
            var that = this;
            var { name: l } = e;
            var d = that.getPrefillState();
            var n = (d.seq += 1);
            that.s({
                prefillLoading: true
            });
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/group_query/category/query_category_property_prefill',
                        $c: true,
                        $e: true,
                        data: {
                            cat_id: (0, a.d)(that.categoryInfo) || void 0,
                            property: {
                                name: l,
                                values: (0, a.e)(e, i)
                            }
                        }
                    })
                    .catch(t.e),
                function (e) {
                    if (n === d.seq) {
                        that.s({
                            prefillLoading: false
                        });
                        (e && that.Fz(null === (s = null == e ? void 0 : e.result) || void 0 === s ? void 0 : s.prefillPropertyList)) || d.lastKey !== r || (d.lastKey = '');
                    }
                }
            );
        }),
        Fz(e) {
            if (!(null == e ? void 0 : e.length)) {
                return false;
            }
            var { goodsPropDataMp: t } = this;
            var i = 0;
            var r = '';
            e.forEach((e) => {
                var { name: s, values: o } = e;
                var l = this.Fv(s);
                if (l && (0, a.i)(t[s])) {
                    var d = (0, a.f)(l, o);
                    (0, a.i)(d) || ((t[s] = d), (i += 1), s === a.c.foodScPackagingType && (r = d));
                }
            });
            if (!i) {
                return false;
            }
            this.s({
                goodsPropDataMp: t
            });
            var s = this.resetSelectProp();
            if (r && !s.has(a.c.foodScPackagingType)) {
                this.t('changeGoodsPropSelect', {
                    name: a.c.foodScPackagingType,
                    value: r
                });
            }
            return true;
        },
        isPrefilling() {
            return !!this.prefillLoading;
        },
        getPropertyData() {
            return this.goodsPropDataMp || {};
        }
    }
});
</script>
<style>
.dob {
    flex: 1;
    line-height: 42rpx;
    min-width: 0;
}
.dob,
.xe {
    font-size: 30rpx;
}
.xe {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    line-height: 1;
    min-height: 96rpx;
    padding: 24rpx 32rpx;
    position: relative;
}
.xe.doc {
    display: block;
    padding: 32rpx;
}
.xe.doc .dod,
.xe.doc .doe {
    height: 118rpx;
    width: 118rpx;
}
.xe.doc .dof {
    margin-top: 24rpx;
}
.xe .dog {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.xe .doh,
.xe .doh .boe {
    max-width: 520rpx;
}
.xe .doh .boe {
    width: auto;
}
.xe .doh .doi {
    align-items: flex-start;
    display: flex;
}
.xe .cqr {
    flex-shrink: 0;
    height: 30rpx;
    transform: translateY(2px);
    width: 30rpx;
}
.xe .boe {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 42rpx;
    width: 176rpx;
}
.xe .boe.doj {
    display: block;
    padding-right: 24rpx;
}
.xe .boe .dok {
    color: #ff6722;
}
.xe .dol {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 10rpx;
}
.xe .dol text {
    color: #58595b;
}
.xe .c {
    color: #9c9c9c;
}
.xe .a-m {
    flex-grow: 1;
    justify-content: space-between;
    min-height: 42rpx;
    position: relative;
}
.xe .a-m,
.xe .a-m .a_e {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
}
.xe .a-m .a_e {
    height: 44rpx;
    line-height: 1;
    width: 100%;
}
.xe .a-m .a4o {
    flex-shrink: 0;
    margin-left: 8rpx;
}
.xe .dom {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0e4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.xe .dom,
.xe .don {
    flex-shrink: 0;
    margin-left: 16rpx;
}
.xe .don {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    position: relative;
    white-space: nowrap;
}
</style>
