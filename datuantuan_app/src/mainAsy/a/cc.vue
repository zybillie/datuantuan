<template>
    <view>
        <p slow @close="handleClose" :show="showGroupCatePanel" title="选择分类">
            <v class="a-3" slot="body">
                <v class="a-4">
                    <scroll-view scrollY class="a-5">
                        <v class="a-6">
                            <v
                                @tap.native="handleSelect($event, { id: item.categoryId, name: item.categoryName })"
                                :class="'a-7 ' + (activityCategory == item.categoryId ? 'lz' : '')"
                                :data-id="item.categoryId"
                                :data-name="item.categoryName"
                                v-for="(item, index) in activityCategoryStatList"
                                :key="index"
                            >
                                {{ item.categoryName }}

                                <text v-if="!noShowNum">({{ item.activityNum }})</text>
                            </v>
                        </v>
                    </scroll-view>
                </v>
                <v class="m2" v-if="isB">
                    <v>更多操作(排序、修改、删除等)，请前往</v>
                    <v @tap.native="handleJump2CategoryManage" class="a3-">分类管理</v>
                    <v class="asx"></v>
                </v>
                <t v-if="isB"></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import a from '../../e/bv/e';
var t = require('../../c');
(0, t.p)({
    p: {
        showGroupCatePanel: [2, false],
        noShowNum: [2, false],
        activityCategoryStatList: [4, []],
        activityCategory: [1, 0],
        isB: [2, true]
    },
    d: {
        categoryName: '全部分类'
    },
    m: {
        handleClose() {
            this.t('close');
        },
        handleSelect(e) {
            var { id: a, name: i } = (0, t.g)(e);
            this.s({
                activityCategory: a,
                categoryName: i
            });
            this.handleConfirm();
        },
        handleReset() {
            this.t('close');
            this.t('handleSelectCate', {
                id: -1,
                name: '全部分类'
            });
        },
        handleConfirm() {
            var { activityCategory: t, categoryName: e } = this;
            this.t('handleSelectCate', {
                id: t,
                name: e
            });
            this.t('close');
        },
        handleJump2CategoryManage() {
            (0, t.O)({
                url: t.L.groupCateShowSetting
            });
        }
    }
});
</script>
<style>
.a-3 {
    background-color: #fff;
}
.a-4 {
    padding: 0 32rpx;
}
.a-5 {
    background-color: #fff;
    max-height: 846rpx;
    min-height: 426rpx;
}
.a-5 .a-6 {
    display: flex;
    flex-wrap: wrap;
}
.a-5 .a-6 .a-7 {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 76rpx;
    justify-content: center;
    line-height: 28rpx;
    margin: 24rpx 24rpx 0 0;
    width: 331rpx;
}
.a-5 .a-6 .a-7.lz {
    background-color: rgba(7, 193, 96, 0.08);
    color: var(--theme-color-green, #07c160);
}
.a-5 .a-6 .a-7:nth-of-type(2n) {
    margin-right: 0;
}
.a-5 .a-6 .a-7:last-child {
    margin-bottom: 80rpx;
}
.m2 {
    align-items: center;
    background-color: #fff;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    line-height: 1;
    padding: 8rpx 0 24rpx;
    position: relative;
    text-align: center;
    z-index: 20;
}
.m2 .a3- {
    color: var(--theme-color-green, #07c160);
    margin-left: 8rpx;
}
.m2 .a3-,
.m2 .asx {
    display: inline-block;
}
.m2 .asx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/44ef.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 4rpx;
    position: relative;
    transform: translateY(1rpx);
    width: 20rpx;
}
</style>
