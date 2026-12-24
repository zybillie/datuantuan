<template>
    <view>
        <r style="display: contents">
            <el usePlace title="商品库分类管理"></el>
            <v class="be5">
                <v class="fo" v-if="!isSorting">
                    <v class="l4">已有分类</v>
                    <v @tap.native="handleChangeSort" class="a1a" v-if="categories.length > 1">调整顺序</v>
                </v>
                <v class="fo" v-else>
                    <v class="l4">调整顺序</v>
                    <v @tap.native="handleSortSubmit" class="a1a hk">完成</v>
                </v>
                <movable-area @touchend="handleTouchEnd" class="dud" :style="'height: ' + categories.length * itemHeight + 'px;'" v-if="categories.length">
                    <movable-view
                        @change="handleChange"
                        :class="'category-item ' + (targetId === item.tabKey && dragging ? 'p0' : '')"
                        :damping="40"
                        direction="vertical"
                        :disabled="!isSorting || !dragging"
                        :style="'height: ' + itemHeight + 'px;'"
                        :y="item.y"
                        v-for="(item, index) in categories"
                        :key="index"
                    >
                        <v class="a-4">
                            <v class="due">{{ item.value }}</v>
                            ({{ item.goodsMaterialCount }})
                        </v>

                        <v @touchstart.native="handleDragStart($event, { id: item.tabKey, index })" class="dlh" :data-id="item.tabKey" :data-index="index" v-if="isSorting">
                            <v class="cpe"></v>
                        </v>

                        <v class="duf" v-else-if="!item.isSysDefault">
                            <v @tap.native="handleDelete($event, { value: index })" class="dug b34" :data-value="index">删除</v>
                            <v class="h9"></v>
                            <v @tap.native="handleEdit($event, { index })" class="dug ap2" :data-index="index">修改</v>
                        </v>
                    </movable-view>
                </movable-area>
                <v class="dui" v-else-if="!isLoading">您还没有添加任何分类</v>
            </v>
            <v class="duh" v-if="!isSorting">
                <lp @onRecommendChoose="handleRecommendChoose" :categories="categories" :recommend="recommend"></lp>
            </v>
            <hw @cancel="handleAdd" :cancelText="'添加分类(' + (categories.length > 0 ? categories.length : 0) + '/' + max + ')'" type="cancel" v-if="!isSorting"></hw>
            <t v-else></t>
            <la
                @add="handleRecommendChoose"
                @close="closeAddDialog"
                @edit="fetchEdit"
                :categoryId="editCategorie.tabKey"
                :categoryName="editCategorie.value"
                :editCategorie="editCategorie"
                v-if="showAddCategory"
            ></la>
            <i @cancel="closeDeleteDialog" @confirm="handleOnDelete" cancelText="取消" confirmText="确定" contentClass="lt" v-if="showDeleteCategory">
                <v class="dl">
                    确定删除
                    <text>“{{ deleteCategorie.value }}”</text>
                    这个分类吗
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../$/a5');
var i = require('../../c');
require('../../../n/bh/a');
(0, a.p)({
    pageProperties: i.au,
    data: {
        max: 0,
        categories: [],
        hasRecommend: true,
        recommend: [],
        showDeleteCategory: false,
        showAddCategory: false,
        editCategorie: {},
        deleteCategorie: {},
        itemHeight: (0, e.I)(96),
        isSorting: false,
        isLoading: true
    },
    onLoad: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, e.b)(
                t(
                    t({}, i.I),
                    {},
                    {
                        data: {
                            is_show_goods_count: true
                        }
                    }
                )
            ).catch(() => {
                that.setData({
                    isLoading: false
                });
            }),
            function (t) {
                if ((t = t || {}).success) {
                    var {
                        result: { list: e, predefinedCategoryNames: i, upperLimit: s }
                    } = t;
                    that.dataAvaliable = true;
                    var r = that.formatCateList(e);
                    that.setData({
                        categories: r,
                        recommend: i,
                        max: s,
                        isLoading: false
                    });
                }
            }
        );
    }),
    onUnload() {
        if (this.dataAvaliable) {
            (0, e.b5)(
                (0, e.hp)({
                    tabBarList: this.categories
                })
            );
            e.J.triggerOnce(112, this.categories);
        }
    },
    formatCategory: (t) => {
        var { isSysDefault: e = false, categoryId: a, categoryName: i, goodsMaterialCount: s = 0 } = t;
        return {
            value: i,
            tabKey: '' + a,
            isSysDefault: e,
            goodsMaterialCount: s
        };
    },
    formatCateList(e) {
        return e.map((e, a) =>
            t(
                t(t({}, this.formatCategory(e)), e),
                {},
                {
                    y: a * this.itemHeight
                }
            )
        );
    },
    handleRecommendChoose: (0, e._)(function (a) {
        var that = this;
        var { value: r, isEnd: o } = (0, e.g)(a);
        return (0, e.f)(
            (0, e.b)(
                t(
                    t({}, i.a),
                    {},
                    {
                        data: {
                            categoryName: r
                        }
                    }
                )
            ).catch((t) => {}),
            function (t) {
                if ((t = t || {}).success) {
                    var {
                        result: { categoryId: a }
                    } = t;
                    var i = that.categories;
                    var d = i.length;
                    var g = that.formatCategory({
                        categoryId: a,
                        categoryName: r
                    });
                    i.splice(d, 0, g);
                    that.setData({
                        categories: that.formatCateList(i),
                        hasRecommend: !o
                    });
                    (0, e.h)({
                        title: '添加成功',
                        icon: 'none'
                    });
                    that.closeAddDialog();
                }
            }
        );
    }),
    handleDelete(t) {
        var a = (0, e.g)(t, 'value');
        this.setData({
            showDeleteCategory: true,
            deleteCategorie: this.categories[a]
        });
    },
    handleOnDelete: (0, e._)(function () {
        var that = this;
        var { deleteCategorie: s } = that;
        var r = (0, e.k)(s, 'tabKey');
        return (0, e.f)(
            (0, e.b)(
                t(
                    t({}, i.av),
                    {},
                    {
                        data: {
                            categoryId: r
                        }
                    }
                )
            ).catch((t) => {}),
            function (t) {
                t = t || {};
                that.closeDeleteDialog();
                if (t.success) {
                    (0, e.h)({
                        title: '分类已删除',
                        icon: 'none'
                    });
                    var i = that.categories.filter((t) => t.tabKey !== r);
                    that.setData({
                        categories: that.formatCateList(i)
                    });
                }
            }
        );
    }),
    closeDeleteDialog() {
        this.setData({
            showDeleteCategory: false
        });
    },
    handleEdit(t) {
        var a = (0, e.g)(t, 'index');
        var { categories: i } = this;
        this.setData(
            {
                editCategorie: i[a] || {}
            },
            () => {
                this.openAddDialog();
            }
        );
    },
    fetchEdit: (0, e._)(function (a) {
        var that = this;
        var { categoryId: r, categoryName: o } = a.detail;
        return (0, e.f)(
            (0, e.b)(
                t(
                    t({}, i.aw),
                    {},
                    {
                        data: {
                            categoryName: o,
                            categoryId: r
                        }
                    }
                )
            ).catch((t) => {}),
            function (t) {
                if ((t = t || {}).success) {
                    that.closeAddDialog();
                    (0, e.h)({
                        title: '修改成功',
                        icon: 'none'
                    });
                    var a = that.categories.map((t) => ((null == t ? void 0 : t.tabKey) === r && (t.value = o), t));
                    that.setData({
                        categories: a
                    });
                }
            }
        );
    }),
    handleAdd() {
        this.setData(
            {
                editCategorie: {}
            },
            () => {
                this.openAddDialog();
            }
        );
    },
    openAddDialog() {
        this.setData({
            showAddCategory: true
        });
    },
    closeAddDialog() {
        this.setData({
            showAddCategory: false
        });
    },
    handleChangeSort() {
        this.$click({
            page_el_sn: 6430334
        });
        this.originList = (0, e.dB)(this.categories);
        this.setData({
            isSorting: true
        });
    },
    handleSortSubmit: (0, e._)(function () {
        var that = this;
        var { categories: s } = that;
        that.$baseRequest(
            t(
                t({}, i.ax),
                {},
                {
                    data: {
                        category_id_list: s.map((t) => t.tabKey)
                    }
                }
            )
        ).then(() => {
            that.$showToast({
                title: '顺序调整成功'
            });
            that.setData({
                isSorting: false
            });
        });
        return (0, e.f)();
    }),
    handleDragStart(t) {
        if (this.isSorting) {
            var { index: a, id: i } = (0, e.g)(t);
            this.dragging ||
                this.setData({
                    targetId: i,
                    targetIndex: a,
                    lastIndex: a,
                    dragging: true
                });
        }
    },
    handleChange(a) {
        var { y: i, source: s } = (0, e.g)(a);
        var { dragging: r, targetIndex: o, lastIndex: d, itemHeight: g } = this;
        if ('touch' === s && r) {
            var n = Math.floor((i + g / 2) / g);
            if (n !== d) {
                var c = (0, e.dB)(this.originList);
                if (n !== o) {
                    var h = c.splice(o, 1)[0];
                    c.splice(n, 0, h);
                }
                var l = this.formatCateList(c);
                this.setData(
                    t(
                        {
                            lastIndex: n
                        },
                        l.reduce(
                            (t, e, a) =>
                                a !== n
                                    ? ((t['categories[' + a + ']'] = e), t)
                                    : (Object.keys(e).forEach((i) => {
                                          ['y'].includes(i) || (t['categories[' + a + '].' + i] = e[i]);
                                      }),
                                      t),
                            {}
                        )
                    )
                );
            }
        }
    },
    handleTouchEnd() {
        if (this.dragging) {
            var t = this.formatCateList(this.categories);
            this.originList = t;
            this.setData({
                dragging: false,
                categories: (0, e.dB)(t)
            });
        }
    }
});
</script>
<style>
.be5 {
    background-color: #fff;
}
.fo {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.fo .l4 {
    font-weight: 700;
}
.fo .a1a {
    align-items: center;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    padding: 0 12rpx;
}
.fo .a1a.hk {
    padding: 0 24rpx;
}
.dud {
    width: 100%;
}
.category-item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: space-between;
    line-height: 36rpx;
    margin-left: 32rpx;
    width: 718rpx;
}
.category-item:last-child {
    border-bottom: none;
}
.category-item.p0 {
    box-shadow: 0 4rpx 12rpx 0#f4f4f4;
    z-index: 2;
}
.category-item .a-4 {
    align-items: center;
    display: flex;
}
.category-item .due {
    max-width: 450rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.category-item .dlh {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx 0 64rpx;
}
.category-item .cpe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/13db.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.category-item .duf {
    align-items: center;
    display: flex;
    flex-shrink: 0;
}
.category-item .duf .dug {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    justify-content: center;
    padding: 0 24rpx;
}
.category-item .duf .dug.ap2 {
    padding-right: 32rpx;
}
.category-item .duf .h9 {
    background: rgba(0, 0, 0, 0.12);
    height: 28rpx;
    width: 2rpx;
}
.duh {
    background: #fff;
    margin: 24rpx 0;
}
.dui {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    padding: 40rpx 0;
    text-align: center;
}
.lt {
    padding: 48rpx 56rpx !important;
}
.lt .dl {
    color: #151516;
    font-size: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    text-align: center;
}
.lt .dl text {
    color: #ff6722;
}
</style>
