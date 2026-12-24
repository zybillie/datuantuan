<template>
    <view>
        <p @close="hidePanel" :show="showPanel" :title="'已选' + selectList.length + '个团购'" titleClass="b0k">
            <scroll-view scrollY class="scroll-container" slot="body">
                <block v-if="selectList.length">
                    <v class="abe" v-for="(item, index) in selectList" :key="index">
                        <gx
                            isSelected
                            @handleMove="handleMove"
                            @handleSelectGoods="handleSelectGoods"
                            :index="index"
                            :isFirst="index === 0"
                            :isLast="index === selectList.length - 1"
                            :isOnlyShow="isOnlyShow"
                            :item="goodsMap[item]"
                        ></gx>
                    </v>
                </block>
                <v class="tt" v-else>
                    <bw hintText="暂无团购"></bw>
                </v>
                <t></t>
            </scroll-view>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import gx from '../b/a';
import t from '../../../e/b4/a/a';
import bw from '../../../e/b4/f/c';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        showPanel: [2, false],
        selectList: [4, []],
        goodsMap: [3, {}],
        isOnlyShow: [2, false]
    },
    m: {
        handleSelectGoods(e) {
            this.t('handleSelectGoods', e.detail);
        },
        handleMove(e) {
            this.t('handleMove', e.detail);
        },
        hidePanel() {
            this.t('hidePanel');
        }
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
.b0k {
    align-items: center;
    display: flex;
    justify-content: center;
}
.scroll-container {
    background: #fff;
    max-height: calc(70vh - 108rpx);
    min-height: 450rpx;
}
.abe {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.abe:first-child {
    border-top: none;
}
</style>
