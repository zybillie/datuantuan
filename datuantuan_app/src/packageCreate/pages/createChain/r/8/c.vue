<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsDesc" v-if="false">
            <v @tap.native="handleToDesc" class="dot" :data-edit-key="EDIT_CONFIG.canEditGoodsInfo" :data-message="goodsMap[item].disableEditGoodsMsg" :data-unique="item">
                <v class="bfw j2">{{ '名称' }}</v>
                <v class="c2x">
                    <v :class="'d0b ' + (showSelectCheckBox ? 'd0c' : '')" v-if="goodsMap[item].goodsDesc">{{ goodsMap[item].goodsDesc }}</v>
                    <v class="c" v-else>添加图片、视频和描述</v>
                </v>
                <v class="don d0d">
                    <v class="d0e">
                        <image
                            class="d0f"
                            mode="aspectFill"
                            :src="
                                (goodsMap[item].galleryUrl[0] && goodsMap[item].galleryUrl[0].url) ||
                                (goodsMap[item].videoList[0] && (goodsMap[item].videoList[0].cover || goodsMap[item].videoList[0].localCover))
                            "
                            v-if="
                                (goodsMap[item].galleryUrl[0] && goodsMap[item].galleryUrl[0].url) ||
                                (goodsMap[item].videoList[0] && (goodsMap[item].videoList[0].cover || goodsMap[item].videoList[0].localCover))
                            "
                        ></image>
                        <v class="asx"></v>
                    </v>
                </v>
            </v>
        </block>
    </view>
</template>

<style></style>
