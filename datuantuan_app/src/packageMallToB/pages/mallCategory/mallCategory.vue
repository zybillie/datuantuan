<template>
    <view>
        <r style="display: contents">
            <el usePlace title="分类管理"></el>
            <v class="be5">
                <v class="dud">
                    <v class="category-item" v-for="(item, index) in categories" :key="index">
                        <v class="due">{{ item.value }}</v>

                        <v class="duf">
                            <v @tap.native="handleEdit($event, { index })" class="dug ap2" :data-index="index">修改</v>
                            <v
                                @tap.native="positionMoveUp($event, { index, path: 'categories' })"
                                :class="'dug feg ' + (index === 0 ? 'ab' : '')"
                                :data-index="index"
                                data-path="categories"
                            >
                                上移
                            </v>
                            <v
                                @tap.native="positionMoveDown($event, { index, path: 'categories' })"
                                :class="'dug fef ' + (index === categories.length - 1 ? 'ab' : '')"
                                :data-index="index"
                                data-path="categories"
                            >
                                下移
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <t></t>
            <la
                @close="closeAddDialog"
                @edit="fetchEdit"
                :categoryId="editCategories.tabKey"
                :categoryName="editCategories.value"
                :editCategories="editCategories"
                v-if="showAddCategory"
            ></la>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../c');
var i = require('../../$/aa');
(0, a.f_)({
    behaviors: [i.s],
    pageProperties: t.M,
    data: {
        categories: [],
        showAddCategory: false,
        editCategories: {}
    },
    methods: {
        onLoad() {
            a.J.listen(49, (a) => {
                this.s({
                    categories: a.map((a) =>
                        e(
                            e({}, a),
                            {},
                            {
                                oldCategory: a.value
                            }
                        )
                    )
                });
            });
        },
        onUnload() {
            a.J.trigger(48, this.categories);
        },
        handleEdit(e) {
            var t = (0, a.g)(e, 'index');
            var { categories: i } = this;
            this.s(
                {
                    editCategories: i[t] || {}
                },
                () => {
                    this.openAddDialog();
                }
            );
        },
        fetchEdit(e) {
            var { categoryId: a, categoryName: t } = e.detail;
            var i = this.categories.map((e) => ((null == e ? void 0 : e.tabKey) === a && (e.value = t), e));
            this.s({
                categories: i,
                showAddCategory: false
            });
        },
        handleAdd() {
            this.s(
                {
                    editCategories: {}
                },
                () => {
                    this.openAddDialog();
                }
            );
        },
        openAddDialog() {
            this.s({
                showAddCategory: true
            });
        },
        closeAddDialog() {
            this.s({
                showAddCategory: false
            });
        }
    }
});
</script>
<style>
page {
    background-color: #f5f5f5;
}
.be5 {
    background-color: #fff;
    overflow: hidden;
    position: relative;
    text-align: center;
}
.dud {
    line-height: 1;
    padding-left: 40rpx;
    text-align: left;
}
.category-item {
    align-items: center;
    border-bottom: 1px solid #f4f4f4;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 110rpx;
    justify-content: space-between;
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
    color: rgba(0, 0, 0, 0.5);
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    margin-right: 32rpx;
}
.category-item .duf .dug::before {
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 36rpx;
    margin-right: 2rpx;
    width: 36rpx;
}
.category-item .duf .dug.ab {
    opacity: 0.5;
}
.category-item .duf .ap2::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b407.png.slim.png');
}
.category-item .duf .fef::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bda2.png.slim.png');
}
.category-item .duf .feg::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6810.png.slim.png');
}
</style>
