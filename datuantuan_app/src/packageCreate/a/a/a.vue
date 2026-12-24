<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="gm">
                <v class="j2">{{ categoryId ? '修改分类' : '添加分类' }}</v>
                <v class="dd">
                    <input @input="changeCategory" class="y4" cursorSpacing="120" :focus="focus" placeholder="请输入分类名称" placeholderClass="c" :value="categoryName" />
                    <v class="dl">
                        {{ categoryName.length }}
                        <text class="gn">/10</text>
                    </v>
                </v>
                <v @tap.native="addCategory" class="btn">确认{{ categoryId ? '修改' : '添加' }}</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
var e = require('../../$/az');
var t = require('../../../c');
require('../../../n/bh/a');
(0, t.p)({
    p: {
        categoryId: [0, ''],
        categoryName: [0, '']
    },
    d: {
        focus: true
    },
    m: {
        close() {
            this.t('close');
        },
        changeCategory(t) {
            for (var a = (t.detail.value || '').trim(); a.length > 10; ) {
                var r = (0, e.g)(a, 11);
                a = (0, e.g)(a, r.length - 1).join('');
            }
            this.s({
                categoryName: a
            });
        },
        addCategory() {
            var { categoryName: e, categoryId: a } = this;
            if (e) {
                if (e.length > 10) {
                    (0, t.h)({
                        title: '分类名称不能大于10个字',
                        icon: 'none'
                    });
                } else {
                    a
                        ? this.t('edit', {
                              categoryId: a,
                              categoryName: e
                          })
                        : this.t('add', {
                              value: e
                          });
                }
            } else {
                (0, t.h)({
                    title: '请输入分类名称',
                    icon: 'none'
                });
            }
        },
        handleInputClear() {
            this.s({
                categoryName: '',
                focus: false
            });
        }
    }
});
</script>
<style>
.gm {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 32rpx;
}
.gm .j2 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    text-align: center;
}
.gm .dd {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    justify-content: space-between;
    margin-top: 48rpx;
    padding: 0 24rpx;
    width: 516rpx;
}
.gm .dd .y4 {
    color: #151516;
    font-size: 30rpx;
    line-height: 90rpx;
    width: 360rpx;
}
.gm .dd .c,
.gm .dd .dl {
    color: #9c9c9c;
}
.gm .dd .dl {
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
    margin-top: 48rpx;
    width: 516rpx;
}
</style>
