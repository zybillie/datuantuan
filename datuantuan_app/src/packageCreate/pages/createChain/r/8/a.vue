<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsControl" v-if="false">
            <v class="dyx">
                <v
                    @tap.native="appendGoods"
                    :class="'dyy akt ' + (canFreeSignUp ? 'b' : '')"
                    v-if="editControl[EDIT_CONFIG.canEditGoodsInfo] && editControl[EDIT_CONFIG.canAddGoodsByEdit] && tabsMap[tab].list.length < MAX_GOODS_LENGTH"
                >
                    <text id="append-goods-btn" style="font-size: 30rpx; line-height: 32rpx">添加{{ '商品' }}</text>
                </v>
            </v>
            <v
                @tap.native.stop.prevent="gotoDeleteList"
                class="d1r"
                v-if="editControl[EDIT_CONFIG.canEditGoodsInfo] && editControl[EDIT_CONFIG.canDeleteGoods] && backEndDeletedGoodsNumber"
            >
                已删除{{ '商品' }}({{ backEndDeletedGoodsNumber }})
            </v>
        </block>
    </view>
</template>

<style></style>
