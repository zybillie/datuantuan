<template>
    <view>
        <p :show="show">
            <v class="gg8" slot="body">
                <v class="t">
                    选择商品
                    <v @tap.native="onClose" class="bq"></v>
                </v>
                <eg doesLiveSearch @onSearch="handleSearch" :cursorSpacing="0" placeholder="搜索商品" placeholderStyle="color: #9C9C9C"></eg>
                <scroll-view scrollY class="ux">
                    <v @tap.native="handleTapSelectAllShowGoods" class="abe" v-if="goodsSearchInput && showGoodsIdMap !== null">
                        <v :class="'vr ' + (selectAllShowGoods ? 'lz' : '')"></v>
                        <v class="d0">全选以下商品</v>
                    </v>
                    <v
                        @tap.native="handleSelect($event, { index, skuId: item.skuId })"
                        class="abe"
                        :data-index="index"
                        :data-sku-id="item.skuId"
                        v-if="showGoodsIdMap[item.skuId]"
                        v-for="(item, index) in selectedGoodsList"
                        :key="index"
                    >
                        <v :class="'vr ' + (item.isGoodsSelected ? 'lz' : '')"></v>

                        <v class="d0">{{ item.goodsName }}{{ item.goodsSpec ? '(' + item.goodsSpec + ')' : '' }}</v>
                    </v>
                </scroll-view>
                <v class="btn">
                    <v @tap.native="handleSelectAll" class="c3w">
                        <v :class="'vr ' + (selectAllGoods ? 'lz' : '')"></v>
                        <text>全选</text>
                    </v>
                    <v @tap.native="onConfirm" class="aa">确定({{ selectAllGoods ? '已全选' : '已选' + selectedCount + '个' }})</v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import eg from '../../../e/b4/k/b';
import a from '../../../e/bv/e';
var e = require('../../../c');
export default {
    components: {
        p,
        eg,
        a
    },
    data() {
        return {
            selectedCount: 0
        };
    },
    props: {
        selectedGoodsList: {
            default: () => [],
            type: Array
        },
        show: {
            default: false,
            type: Boolean
        },
        selectAllGoods: {
            default: false,
            type: Boolean
        },
        selectAllShowGoods: {
            default: true,
            type: Boolean
        },
        showGoodsIdMap: {
            type: Object
        },
        goodsSearchInput: {
            default: '',
            type: String
        }
    },
    methods: {
        handleSelect(t, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(t, _dataset);
            /* ---处理dataset end--- */
            var { index: o, skuId: l } = (0, e.g)(t);
            this.$emit('handleSelect', {
                detail: {
                    goodsIndex: o,
                    skuId: l
                }
            });
        },
        onConfirm() {
            this.$emit('handleSubmit');
        },
        onClose() {
            this.$emit('close');
        },
        handleSelectAll() {
            this.$emit('handleSelectAllGoods');
        },
        handleTapSelectAllShowGoods() {
            this.$emit('handleTapSelectAllShowGoods');
        },
        handleSearch(e) {
            this.$emit('handleSearchGoods', {
                detail: e.detail
            });
        },
        updateSelectedCount() {
            var { selectedGoodsList: e } = this;
            var t = 0;
            e.forEach((e) => {
                if (e.isGoodsSelected) {
                    t++;
                }
            });
            this.setData({
                selectedCount: t
            });
        }
    },
    created: function () {},
    watch: {
        selectedGoodsList: {
            handler: function (e) {
                this.updateSelectedCount();
            },

            immediate: true,
            deep: true
        }
    }
};
</script>
<style>
.gg8 {
    background: #fff;
}
.gg8,
.gg8 .t {
    position: relative;
    width: 100%;
}
.gg8 .t {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 36rpx;
    font-weight: 700;
    height: 108rpx;
    line-height: 36rpx;
    padding: 0 32rpx;
}
.gg8 .t .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx;
    height: 108rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 108rpx;
    z-index: 10;
}
.gg8 .abe {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    padding: 0 32rpx;
}
.gg8 .abe .d0 {
    color: #58595b;
    font-size: 30rpx;
    height: 30rpx;
    line-height: 30rpx;
    margin-left: 16rpx;
    max-width: 600rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.gg8 .ux {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 448rpx;
}
.gg8 .btn {
    background: #fff;
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.gg8 .btn,
.gg8 .btn .c3w {
    align-items: center;
    display: flex;
}
.gg8 .btn .c3w {
    color: #58595b;
    font-size: 28rpx;
    height: 90rpx;
    justify-content: center;
}
.gg8 .btn .c3w text {
    margin-left: 16rpx;
}
.gg8 .btn .aa {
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
.gg8 .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d38b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.gg8 .lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ed48.png.slim.png');
}
@media only screen and (min-device-height: 812px) {
    .gg8 {
        padding-bottom: 64rpx !important;
    }
}
</style>
