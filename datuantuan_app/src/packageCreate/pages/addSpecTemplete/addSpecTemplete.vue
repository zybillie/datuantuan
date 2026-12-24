<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" :title="(isEdit ? '修改' : '新增') + '常用' + showSpecName"></el>
            <v class="dsx">
                <v class="aga">
                    <v class="j2 aiz">{{ showSpecName }}组名称</v>
                    <textarea
                        autoHeight
                        disableDefaultPadding
                        @blur="handleStandardBlur"
                        @input="L"
                        class="a_e"
                        :data-maxlength="MAX_NAME_LENGTH"
                        :data-maxlength-message="'不能超过' + MAX_NAME_LENGTH + '个字'"
                        data-path="parentName"
                        placeholder="请输入"
                        placeholderStyle="color: #9c9c9c;"
                        :value="parentName"
                    ></textarea>
                </v>
                <v class="dua">
                    <v class="aga" v-for="(item, index) in specList" :key="index">
                        <v class="j2">{{ showSpecName }}{{ index + 1 }}</v>

                        <textarea
                            autoHeight
                            disableDefaultPadding
                            @blur="handleStandardBlur"
                            @input="L"
                            class="a_e"
                            :data-maxlength="MAX_NAME_LENGTH"
                            :data-maxlength-message="'不能超过' + MAX_NAME_LENGTH + '字'"
                            :data-path="'specList[' + index + '].name'"
                            placeholder="请输入"
                            placeholderStyle="color: #9c9c9c;"
                            :value="item.name"
                        ></textarea>

                        <v @tap.native="handleDelete($event, { index })" class="b34" :data-index="index" v-if="specList.length > 1">删除</v>
                    </v>
                    <v class="jr">
                        <v @tap.native="handleAddSpecAttr" class="a1a">
                            <v class="ax3"></v>
                            {{ isFromAcg ? '添加角色' : '添加具体规格' }}
                        </v>
                    </v>
                </v>
                <hw @confirm="handleConfirm" okText="保存" type="confirm"></hw>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var a = require('../../$/a5');
var t = require('../../c');
(0, a.p)({
    pageProperties: t.aq,
    behaviors: [e.s],
    data: {
        $gray: {
            skuLimit: t.ar
        },
        parentId: void 0,
        parentName: '',
        specList: [
            {
                name: ''
            }
        ],
        MAX_NAME_LENGTH: 30,
        isEdit: false,
        showSpecName: '规格',
        isFromAcg: false
    },
    onLoad() {
        var { is_from_acg: e } = this.$query;
        this.setData({
            isFromAcg: !!e,
            showSpecName: e ? '角色' : '规格'
        });
        this.$eventChannel.once(67, (e) => {
            var { customizeSpecId: a, specName: t, specAttrs: i = [] } = e;
            this.setData({
                isEdit: !!t,
                parentId: a,
                parentName: t,
                specList: i.map((e) => ({
                    name: e
                }))
            });
        });
    },
    onUnload() {
        this.$eventChannel.cancel(67);
    },
    handleAddSpecAttr() {
        var { specList: e, parentId: a, parentName: i, isFromAcg: s } = this;
        var r = [
            {
                parentId: a,
                parentName: i,
                specList: e
            }
        ];
        if (s) {
            if (e.length >= 150) {
                return void this.$showToast({
                    title: '角色数量不能大于150个'
                });
            }
        } else if (
            !(0, t.as)({
                skuInfoList: r,
                index: 0
            })
        ) {
            return;
        }
        this.setData({
            specList: (e || []).concat([
                {
                    name: ''
                }
            ])
        });
    },
    handleDelete(a) {
        var { index: t } = (0, e.g)(a);
        var { specList: i } = this;
        i.splice(t, 1);
        this.setData({
            specList: i
        });
    },
    validateSpec() {
        var {
            specList: a,
            parentName: t,
            $gray: { skuLimit: i },
            showSpecName: s,
            isFromAcg: r
        } = this;
        var n = new e.bN();
        n.add('maxLength', t, 30, s + '名称最多30个字');
        r
            ? n.add('maxValue', a.length, 150, '角色不能超过150个')
            : n.add('maxValue', a.length, i.singleSpec.subSpecNum, '单个规格类目下，具体规格不能超过' + i.singleSpec.subSpecNum + '个');
        n.add('required', t, '请填写' + s + '组名称');
        n.add('required', a.length, '每个' + s + '组下至少填写一个' + s);
        for (var o = {}, d = 0; d < a.length; d++) {
            var { name: c = '' } = a[d];
            n.add('required', c, '请填写第' + (d + 1) + '个' + s + '名称');
            n.add('maxLength', c, 30, s + '不能大于30个字');
            n.add('required', !o[c], '' + s + (d + 1) + '与' + s + o[c] + '名称相同');
            o[c] = d + 1;
        }
        var p = n.validate();
        if (p) {
            this.$showToast({
                title: p
            });
        }
        return !p;
    },
    handleConfirm() {
        if (this.validateSpec()) {
            var { parentId: a, isEdit: t, parentName: i, specList: s, isFromAcg: r } = this;
            if (r) {
                this.handleSaveRoleGroup();
            } else {
                var n = {
                    customizeSpecId: a,
                    specName: i,
                    specAttrs: s.map((e) => e.name)
                };
                var o = t ? '/api/ktt_group/goods_library/customize_spec/modify' : '/api/ktt_group/goods_library/customize_spec/save';
                (0, e.i)();
                this.$baseRequest({
                    url: o,
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: n
                })
                    .then(() => {
                        (0, e.j)();
                        (0, e.dy)();
                    })
                    .catch(() => (0, e.j)(true));
            }
        }
    },
    handleSaveRoleGroup: (0, e._)(function () {
        var that = this;
        var { parentId: t, isEdit: i, parentName: s, specList: r } = that;
        that.$showLoading();
        var n = r.map((e) => e.name);
        return (0, e.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/acg/group/role_group/save',
                    $c: true,
                    data: {
                        role_group_sn: i ? t : null,
                        role_group_name: s,
                        role_name_list: n
                    }
                })
                .catch(e.e),
            function (t) {
                that.$hideLoading();
                return (0, e.D)(function () {
                    if (null == t ? void 0 : t.success) {
                        return (0, e.f)(
                            (0, e.aj)({
                                title: '保存成功'
                            }),
                            function () {
                                if (i) {
                                    that.$eventChannel.emitPromise(68, {
                                        roleGroupName: s,
                                        roleNameList: n
                                    });
                                }
                                (0, e.dy)();
                            }
                        );
                    }
                });
            }
        );
    }),
    handleBack: (0, e._)(function () {
        var that = this;
        var { parentName: t, specList: i, showSpecName: s, isEdit: r } = that;
        var n = !r && (t || i.some((e) => e.name));
        return (0, e.D)(function () {
            if (n) {
                return (0, e.f)(
                    that.$showModal({
                        title: '是否保存编辑的' + s + '?',
                        cancelText: '不保存',
                        confirmText: '保存'
                    }),
                    function (t) {
                        t.confirm ? that.handleConfirm() : (0, e.dy)();
                    }
                );
            }
            (0, e.dy)();
        });
    })
});
</script>
<style>
.aga {
    align-items: flex-start;
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    min-height: 96rpx;
    padding: 28rpx 32rpx;
}
.aga .j2 {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 40rpx;
    width: 120rpx;
}
.aga .j2.aiz {
    font-weight: 700;
    width: 190rpx;
}
.aga .a_e {
    color: #58595b;
    flex-grow: 1;
    font-size: 30rpx;
    line-height: 40rpx;
    max-height: 210rpx;
}
.aga .b34 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 32rpx;
    width: 84rpx;
}
.dua {
    background: #fff;
    margin: 16rpx auto;
}
.dua .jr {
    padding: 24rpx;
}
.dua .a1a {
    align-items: center;
    border: 1px solid #07c160;
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 702rpx;
}
.dua .a1a .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/db4b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin-right: 8rpx;
    width: 30rpx;
}
</style>
