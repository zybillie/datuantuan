<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="gm">
                <v class="t">{{ categoryId ? '编辑分类' : '添加新分类' }}</v>
                <v class="fd9">
                    <input
                        @blur="changeCategory"
                        @input="changeCategory"
                        class="j2"
                        cursorSpacing="100"
                        maxlength="30"
                        placeholder="请输入分类名称"
                        placeholderClass="c"
                        :value="categoryNameClone"
                    />
                    <v class="dl">{{ categoryNameClone.length }}/10</v>
                </v>
                <v @tap.native="addCategory" class="btn">确定</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
require('../../../../n/bh/a');
var t = require('../../../$/az');
export default {
    components: {
        c,
        a
    },
    data() {
        return {
            categoryNameClone: ''
        };
    },
    props: {
        categoryId: {
            type: String,
            default: ''
        },
        categoryName: {
            type: String,
            default: ''
        }
    },
    methods: {
        close() {
            this.$emit('close');
        },
        changeCategory(e) {
            for (var a = e.detail.value || ''; a.length > 10; ) {
                var r = (0, t.g)(a, 10);
                a = (0, t.g)(a, r.length - 1).join('');
            }
            this.setData({
                categoryNameClone: a
            });
        },
        addCategory() {
            setTimeout(() => {
                var { categoryNameClone: t, categoryId: a } = this;
                if (t) {
                    if (t.length > 10) {
                        (0, e.h)({
                            title: '分类名称不能大于10个字',
                            icon: 'none'
                        });
                    } else {
                        a
                            ? this.$emit('edit', {
                                  detail: {
                                      categoryId: a,
                                      categoryName: t
                                  }
                              })
                            : this.$emit('add', {
                                  detail: {
                                      value: t
                                  }
                              });
                    }
                } else {
                    (0, e.h)({
                        title: '请填写分类名称',
                        icon: 'none'
                    });
                }
            }, 300);
        }
    },
    created: function () {},
    watch: {
        categoryName: {
            handler: function (newVal, oldVal) {
                this.categoryNameClone = newVal;
            },

            immediate: true
        }
    }
};
</script>
<style>
.gm {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.gm .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.gm .fd9 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: space-between;
    margin-top: 40rpx;
    padding: 0 24rpx;
    width: 500rpx;
}
.gm .fd9 .j2 {
    color: #151516;
    font-size: 30rpx;
    height: 90rpx;
    line-height: 90rpx;
    width: 360rpx;
}
.gm .fd9 .c,
.gm .fd9 .dl {
    color: #9c9c9c;
}
.gm .fd9 .dl {
    font-size: 26rpx;
    line-height: 1;
}
.gm .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 500rpx;
}
</style>
