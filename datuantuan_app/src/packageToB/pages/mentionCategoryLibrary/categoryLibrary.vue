<template>
    <view>
        <r style="display: contents">
            <el usePlace title="自提点分类管理"></el>
            <v class="be5" v-if="categories.length > 0">
                <v class="dud">
                    <v class="category-item" v-if="!item.isSysDefault" v-for="(item, index) in categories" :key="index">
                        <v class="due">{{ item.categoryName }}</v>

                        <v class="duf">
                            <v @tap.native="handleDelete($event, { value: index })" class="dug b34" :data-value="index">删除</v>
                            <v @tap.native="handleEdit($event, { index })" class="dug ap2" :data-index="index">修改</v>
                            <v
                                @tap.native="handleSetTop($event, { index, value: item.categoryId })"
                                :class="'dug p0 ' + (index === 0 ? 'ab' : '')"
                                :data-index="index"
                                :data-value="item.categoryId"
                            >
                                置顶
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="tt" v-else>
                <bw hintText="暂未添加分类"></bw>
            </v>
            <t deltaHeight="138"></t>
            <v class="ha">
                <v class="jr">
                    <v class="ka">
                        已有分类 {{ categories.length }}
                        <text>/{{ max }}</text>
                    </v>
                    <v @tap.native="handleAdd" :class="'btn ' + (categories.length >= max ? 'b' : '')">
                        <g src="https://promotion.pddpic.com/promo/ktt/wx/1981.png.slim.png"></g>
                        添加分类
                    </v>
                </v>
                <t></t>
            </v>
            <la
                @add="handleCreate"
                @close="closeAddDialog"
                @edit="fetchEdit"
                :categoryId="editCategorie.categoryId"
                :categoryName="editCategorie.categoryName"
                :editCategorie="editCategorie"
                v-if="showAddCategory"
            ></la>
            <t_
                @close="closeDeleteDialog"
                @onDelete="handleOnDelete"
                :categoryId="deleteCategorie.categoryId"
                :categoryName="deleteCategorie.categoryName"
                title="确认删除此分类吗"
                v-if="showDeleteCategory"
            ></t_>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
require('../../../n/bh/a');
var a = require('../../$/a5');
var r = require('../../$/jy');
var o = require('../../c');
(0, a.p)({
    pageProperties: o.bo,
    data: {
        max: 50,
        categories: [],
        showDeleteCategory: false,
        showAddCategory: false,
        editCategorie: {},
        deleteCategorie: {}
    },
    onLoad: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that.$baseRequest(r.q).catch((e) => {}),
            function (t) {
                if ((t = t || {}).result) {
                    var {
                        result: { selfSiteCategoryList: a = [] }
                    } = t;
                    that.setData({
                        categories: a.map(that.formatCategory)
                    });
                }
            }
        );
    }),
    onUnload() {},
    formatCategory: (e) => {
        var { isSysDefault: t = false, categoryId: a, categoryName: r } = e;
        return {
            categoryId: a,
            categoryName: r,
            isSysDefault: t
        };
    },
    handleDelete(e) {
        var a = (0, t.g)(e, 'value');
        this.setData({
            showDeleteCategory: true,
            deleteCategorie: this.categories[a]
        });
    },
    handleOnDelete: (0, t._)(function (a) {
        var that = this;
        var i = (0, t.g)(a, 'value');
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, o.bp),
                    {},
                    {
                        data: {
                            category_id: i
                        }
                    }
                )
            ).catch((e) => {}),
            function (e) {
                e = e || {};
                that.closeDeleteDialog();
                if (e.success) {
                    (0, t.h)({
                        title: '分类已删除',
                        icon: 'none'
                    });
                    that.setData({
                        categories: that.categories.filter((e) => e.categoryId !== +i)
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
    handleEdit(e) {
        var a = (0, t.g)(e, 'index');
        var { categories: r } = this;
        this.setData(
            {
                editCategorie: r[a] || {}
            },
            () => {
                this.openAddDialog();
            }
        );
    },
    handleCreate: (0, t._)(function (a) {
        var that = this;
        var { value: i } = (0, t.g)(a);
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, o.bq),
                    {},
                    {
                        data: {
                            category_name: i
                        }
                    }
                )
            ).catch((e) => {}),
            function (e) {
                if ((e = e || {}).success) {
                    var {
                        result: { categoryId: a }
                    } = e;
                    var o = that.categories;
                    var s = o.length;
                    var c = that.formatCategory({
                        categoryId: a,
                        categoryName: i
                    });
                    o.splice(s - 1, 0, c);
                    that.setData({
                        categories: o
                    });
                    (0, t.h)({
                        title: '新分类添加成功',
                        icon: 'none'
                    });
                    that.closeAddDialog();
                }
            }
        );
    }),
    fetchEdit: (0, t._)(function (a) {
        var that = this;
        var { categoryId: i, categoryName: s } = a.detail;
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, o.br),
                    {},
                    {
                        data: {
                            category_name: s,
                            category_id: i
                        }
                    }
                )
            ).catch((e) => {}),
            function (e) {
                if ((e = e || {}).success) {
                    that.closeAddDialog();
                    (0, t.h)({
                        title: '分类修改成功',
                        icon: 'none'
                    });
                    var a = that.categories.map((e) => (e.categoryId === +i && (e.categoryName = s), e));
                    that.setData({
                        categories: a
                    });
                }
            }
        );
    }),
    handleSetTop: (0, t._)(function (a) {
        var that = this;
        var i = (0, t.g)(a, 'value');
        return (0, t.f)(
            (0, t.b)(
                e(
                    e({}, o.bs),
                    {},
                    {
                        data: {
                            category_id: i
                        }
                    }
                )
            ).catch((e) => {}),
            function (e) {
                if ((e = e || {}).success) {
                    var { categories: a } = that;
                    (0, t.h)({
                        title: '分类置顶成功',
                        icon: 'none'
                    });
                    that.setData({
                        categories: a.filter((e) => e.categoryId === +i).concat(a.filter((e) => e.categoryId !== +i))
                    });
                }
            }
        );
    }),
    handleAdd() {
        var { categories: e } = this;
        e.length >= 50 ||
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
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.dud,
page {
    background-color: #fff;
}
.dud {
    line-height: 1;
    text-align: left;
}
.category-item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.category-item .due {
    margin-right: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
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
    justify-content: center;
    margin-left: 48rpx;
}
.category-item .duf .dug.ab {
    opacity: 0.3;
}
.ha {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 99;
}
.ha .jr {
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
}
.ha .jr .ka {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.ha .jr .ka text {
    color: #9c9c9c;
}
.ha .jr .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 456rpx;
}
.ha .jr .btn.b {
    opacity: 0.5;
}
.ha .jr .btn image {
    height: 26rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
</style>
