<template>
    <view>
        <v :class="'abd ' + (visible ? '' : 'ae2')" v-if="isInit">
            <s @loadMore="loadData" exClsNoMoreClass="bux" :hasMore="hasMore" :loading="visible && loading" noMoreBgColor="#ffffff">
                <pw
                    @onCopy="handleCopyGoods"
                    @onGoodsChoose="handleGoodsChoose"
                    @onGoodsDelete="handleGoodsDelete"
                    @onGoodsEdit="handleGoodsEdit"
                    :choosedGoodsListMap="choosedGoodsListMap"
                    :highLight="highLightTarget === goodsMap[item].materialId"
                    :index="index"
                    :info="goodsMap[item]"
                    :noEditBtns="noEditBtns"
                    v-for="(item, index) in list"
                    :key="index"
                ></pw>
            </s>
        </v>
    </view>
</template>

<script>
import pw from '../b/a';
import s from '../../../../e/b4/h/b';
import a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var o = require('../../../../c');
(0, o.p)({
    p: {
        list: [4, []],
        visible: [2, false],
        tabKey: [0, ''],
        hasMore: [2, false],
        choosedGoodsListMap: [3, {}],
        goodsMap: [3, {}],
        loading: [2, false],
        noEditBtns: [2, false],
        highLightTarget: [1, 0]
    },
    d: {
        isInit: false
    },
    lifetimes: {
        attached() {
            this.s({
                isInit: true
            });
        }
    },
    m: {
        loadData() {
            this.t('onLoadData', {
                tab: this.tabKey
            });
        },
        handleGoodsChoose(t) {
            this.t('onGoodsChoose', (0, o.g)(t));
        },
        handleGoodsDelete(s) {
            this.t(
                'onGoodsDelete',
                t(
                    t({}, (0, o.g)(s)),
                    {},
                    {
                        tabKey: this.tabKey
                    }
                )
            );
        },
        handleGoodsEdit(t) {
            this.t('onGoodsEdit', (0, o.g)(t));
        },
        handleCopyGoods(t) {
            this.t('onCopy', (0, o.g)(t));
        }
    }
});
</script>
<style>
.abd {
    height: 100%;
    overflow-y: auto;
    padding-bottom: calc(104rpx + env(safe-area-inset-bottom));
}
.abd .bux {
    padding-top: 40rpx;
}
.ae2 {
    display: none;
}
</style>
