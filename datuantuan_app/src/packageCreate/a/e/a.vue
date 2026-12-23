<template>
    <view>
        <p slow @close="close" :show="show" title="更换分类">
            <v class="dnl" slot="body">
                <v class="dnr" v-if="isPromotion">当前商品分类为「活动」，更换分类后活动自动失效</v>
                <scroll-view scrollY class="dnm">
                    <v @tap.native="agL" class="dnn dno">
                        <v class="ax3"></v>
                        <v>添加分类</v>
                    </v>
                    <v
                        @tap.native="changeType($event, { index })"
                        :class="'dnn ' + (selectCategoryName === item.categoryName ? 'h7' : '')"
                        :data-index="index"
                        v-for="(item, index) in categoryList"
                        :key="index"
                    >
                        {{ item.categoryName }}
                    </v>
                </scroll-view>
                <v class="lf">
                    <e useNew :log="trackingData.batchBtn" v-if="showBatchBtn">
                        <v @tap.native="IT" class="btn dnp">批量分类</v>
                    </e>
                    <v @tap.native="submit" :class="'btn ' + (showBatchBtn ? '' : 'dnq')">确认</v>
                </v>
                <t></t>
            </v>
        </p>
        <i overDialog wxModal id="promotionCatChangeModal">
            <v>
                本商品为{{ catChangePromotionName }}商品，更换普通商品分类后{{ catChangePromotionName }}
                <text>自动失效</text>
            </v>
        </i>
        <la @add="handleCreateNewCate" @close="agL" v-if="showAddCategory"></la>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import __wtu_imp_t from '../../../e/b4/a/a';
import __wtu_imp_i from '../../../e/cl/b';
import __wtu_imp_e from '../../../e/b1/b';
import la from '../a/a';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../c');
var s = {
    batchBtn: 6422256
};
(0, e.p)({
    p: {
        showChangeCategory: [
            2,
            false,
            function (t) {
                if (t) {
                    this.initData();
                }
            }
        ],
        categoryList: [4, []],
        goods: [3, {}],
        showBatchBtn: [2, false]
    },
    d: {
        show: false,
        hasSelected: false,
        isPromotion: false,
        selectCategoryName: '',
        selectOriginCategoryName: '',
        showAddCategory: false,
        trackingData: s
    },
    lifetimes: {
        created() {
            this.handleCreateNewCate = (0, e.bM)(this.handleCreateNewCate);
        }
    },
    m: {
        initData: (0, e._)(function () {
            var that = this;
            var { goods: s } = that;
            var { categoryName: o } = that.goods || {};
            var i = (0, a.g)(s);
            var r = !!i;
            var c = true;
            return (0, e.d)(
                function () {
                    if (r) {
                        that.s({
                            catChangePromotionName: i
                        });
                        return (0, e.f)(
                            that.$showModal({
                                title: '确定更换商品分类吗？',
                                id: 'promotionCatChangeModal'
                            }),
                            function (t) {
                                c = (t || {}).confirm;
                            }
                        );
                    }
                },
                function () {
                    if (c) {
                        that.s({
                            show: true,
                            selectOriginCategoryName: o,
                            selectCategoryName: r ? '' : o,
                            isPromotion: r
                        });
                    } else {
                        that.t('close');
                    }
                }
            );
        }),
        changeType(t) {
            var { index: a } = (0, e.g)(t);
            this.s({
                selectCategoryName: this.categoryList[a].categoryName,
                hasSelected: true
            });
        },
        submit() {
            var { selectCategoryName: t } = this;
            t
                ? (this.close(),
                  this.t('submit', {
                      categoryName: t
                  }))
                : (0, e.h)({
                      title: '请选择分类'
                  });
        },
        close() {
            this.s({
                show: false,
                hasSelected: false
            });
            this.t('close');
        },
        agL() {
            this.s({
                showAddCategory: !this.showAddCategory
            });
        },
        handleCreateNewCate: (0, e._)(function (s) {
            var that = this;
            var { value: i } = (0, e.g)(s);
            return (0, e.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, a.a),
                            {},
                            {
                                data: {
                                    categoryName: i
                                }
                            }
                        )
                    )
                    .catch(e.e),
                function (t) {
                    if ((t = t || {}).result) {
                        that.$showToast({
                            title: '添加成功',
                            icon: 'none'
                        });
                        that.agL();
                        that.t('update');
                    }
                }
            );
        }),
        IT() {
            this.$click({
                page_el_sn: s.batchBtn
            });
            this.t('batch', {
                isBatch: true
            });
        }
    }
});
</script>
<style>
.dnl {
    background: #fff;
    width: 100%;
}
.dnl .dnm {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    max-height: 60vh;
    min-height: 30vh;
    padding-left: 32rpx;
}
.dnl .dnm .dnn {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: inline-flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    margin: 0 24rpx 24rpx 0;
    width: 330rpx;
}
.dnl .dnm .dnn:first-child {
    margin-top: 40rpx;
}
.dnl .dnm .dnn.dno {
    background: #fff;
    border: 2rpx dashed var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    margin-top: 40rpx;
}
.dnl .dnm .dnn.dno .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8b09.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    margin-right: 4rpx;
    width: 24rpx;
}
.dnl .dnm .dnn.h7 {
    background: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.dnl .lf {
    justify-content: space-between;
    padding: 24rpx;
}
.dnl .lf,
.dnl .lf .btn {
    align-items: center;
    display: flex;
}
.dnl .lf .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    width: 340rpx;
}
.dnl .lf .btn.dnp {
    background: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.dnl .lf .btn.dnq {
    width: 702rpx;
}
.dnl .dnr {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 32rpx;
}
</style>
