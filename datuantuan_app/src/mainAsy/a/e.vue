<template>
    <view>
        <p slow @close="close" :show="show" title="团购分类">
            <v class="a3_" slot="body">
                <v class="acj">
                    <v
                        @tap.native="handleChangeGroupCategory($event, { index })"
                        :class="'item ' + (item.categoryId === activityCategory ? 'h7' : '')"
                        :data-index="index"
                        v-for="(item, index) in categoryList"
                        :key="index"
                    >
                        <v class="ax3" v-if="item.isAddBtn"></v>

                        {{ item.categoryName }}
                    </v>
                </v>
                <v class="m2">
                    <v>更多操作(排序、修改、删除等)，请前往</v>
                    <v @tap.native="handleJump2CategoryManage" class="a3-">分类管理</v>
                    <v class="asx"></v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/w');
var e = require('../../c');
var a = {
    url: '/api/ktt_group/activity_operate/change_activity_category',
    $c: true,
    $s: true
};
(0, e.p)({
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.tL();
                }
            }
        ],
        activityInfo: [
            3,
            {},
            function (t) {
                if (t) {
                    var { activityCategory: e } = t;
                    this.s({
                        activityCategory: e
                    });
                }
            }
        ]
    },
    d: {
        activityCategory: 0,
        categoryList: []
    },
    lifetimes: {
        attached() {
            this.tK();
            this.tL();
        },
        detached() {
            this.removeChangeCustomCategoryListener();
        }
    },
    m: {
        removeChangeCustomCategoryListener() {},
        tK() {
            this.removeChangeCustomCategoryListener = e.J.listen(275, (t) => {
                var { type: e, activityCategory: a = {} } = t;
                if (['add', 'delete', 'modify', 'sort'].includes(e)) {
                    this.tL().then(() => {
                        var t = a.activityCategoryId === this.activityCategory;
                        if ('delete' === e && t) {
                            this.s({
                                activityCategory: 0
                            });
                        }
                    });
                }
            });
        },
        tL: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_category/query_category_list',
                        $e: true,
                        $c: true,
                        $s: true
                    })
                    .catch(() => {}),
                function (e) {
                    if (e && e.result) {
                        var { activityCategoryVolist: a = [] } = e.result || {};
                        that.s({
                            categoryList: a.map((t) => ({
                                categoryId: t.activityCategoryId,
                                categoryName: t.activityCategoryName,
                                activityCount: t.activityCount
                            }))
                        });
                    }
                }
            );
        }),
        handleChangeGroupCategory: (0, e._)(function (i) {
            var that = this;
            var { index: o } = (0, e.g)(i);
            var { categoryList: c, activityInfo: y } = that;
            var { categoryId: s, categoryName: g } = c[o];
            return (0, e.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, a),
                            {},
                            {
                                data: {
                                    collectionActivityNo: y.activityNo,
                                    activityCategoryId: s
                                }
                            }
                        )
                    )
                    .catch(() => {}),
                function (t) {
                    if (t && t.success) {
                        that.$showToast({
                            title: '已移动至' + g + '分类'
                        });
                        that.t('afterChangeCategory', {
                            categoryId: s
                        });
                    }
                }
            );
        }),
        handleJump2CategoryManage() {
            (0, e.O)({
                url: e.L.groupCateShowSetting
            });
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.a3_ {
    background-color: #fff;
    padding: 32rpx 0 32rpx 32rpx;
}
.a3_ .acj {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
}
.a3_ .acj .item {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 68rpx;
    line-height: 68rpx;
    margin-bottom: 24rpx;
    margin-right: 24rpx;
    text-align: center;
    vertical-align: middle;
    width: 212rpx;
}
.a3_ .acj .item.h7 {
    background-color: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
}
.a3_ .m2 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    line-height: 1;
    margin: 8rpx 0;
    text-align: center;
}
.a3_ .m2 .a3- {
    color: #07c160;
}
.a3_ .m2 .a3-,
.a3_ .m2 .asx {
    display: inline-block;
    margin-left: 8rpx;
}
.a3_ .m2 .asx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: relative;
    width: 24rpx;
}
</style>
