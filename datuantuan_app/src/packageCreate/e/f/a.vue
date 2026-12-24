<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsTagsItem" v-if="false">
            <v :class="'dpk ' + ('edit-item' === 'item-small' ? 'dot' : 'edit-item' === 'item-main-line' ? 'd38' : 'edit-item' === 'edit-item' ? 'xe' : '')">
                <text class="b42">标签</text>
                <v @tap.native="gotoAddLabel" class="c2w" :data-edit-key="EditKey.label">
                    <v class="dpl" v-if="(goodsInfo.labels || []).length">
                        <v class="dpm" v-for="(item, index) in goodsInfo.labels || []" :key="index">{{ item }}</v>
                    </v>
                    <v class="c" v-else>添加标签会有效提升购买</v>
                    <v class="d"></v>
                </v>
            </v>
        </block>
    </view>
</template>

<style></style>
