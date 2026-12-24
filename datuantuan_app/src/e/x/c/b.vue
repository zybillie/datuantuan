<template>
    <view>
        <v class="btw" v-if="tagPositionType === TAG_POSITION_TYPE.NameLeft">
            <a mode="heightFix" :src="item.imgUrl" vClass="btx" v-if="item.imgUrl" v-for="(item, index) in tagList" :key="index"></a>
        </v>
        <v :class="'bty ' + (isScrollX ? 'bt3' : 'bt4')" v-else-if="tagPositionType === TAG_POSITION_TYPE.NameBottom">
            <v :class="'btx ' + (tagScene === TAG_SCENE.GroupDetail ? 'btz' : '')" v-for="(item, index) in tagList" :key="index">
                <v class="bt1" :style="item.style || ''" v-if="item.labelType === 1">
                    <a mode="heightFix" :src="item.iconUrl" vClass="bt2" v-if="item.iconUrl"></a>
                    <text>{{ item.text }}</text>
                </v>

                <a mode="heightFix" :src="item.imgUrl" vClass="bt0" v-if="item.labelType === 2"></a>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../bv/e';
var t = {
    NameBottom: 'nameBottom',
    NameLeft: 'nameLeft'
};
var e = {
    GroupDetail: 'groupDetail',
    Goods: 'goods'
};
(0, require('../../../c').p)({
    p: {
        tagList: [3, []],
        tagPositionType: [0, t.NameBottom],
        tagScene: [0, e.GroupDetail],
        isScrollX: [2, false]
    },
    d: {
        TAG_POSITION_TYPE: t,
        TAG_SCENE: e
    }
});
</script>
<style></style>
