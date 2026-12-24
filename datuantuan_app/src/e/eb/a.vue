<template>
    <view>
        <v class="a1i tag-list-class">
            <block v-for="(item, index) in tagList" :key="index">
                <a
                    @tap.native="handleClick($event, { index })"
                    :data-index="index"
                    :externalStyle="item.style"
                    mode="heightFix"
                    :src="item.imgUrl"
                    :vClass="'a02 bwm ' + (isCard ? 'a1j' : '')"
                    v-if="item.labelType === 2"
                ></a>

                <v
                    @tap.native="handleClick($event, { index })"
                    :class="'a02 ' + (isV1 || item.labelType === 3 ? 'a1n' : 'a1o') + ' ' + (isCard ? 'a1j' : '')"
                    :data-index="index"
                    :style="item.style"
                    v-else-if="item.labelType === 3 || item.labelType === 1"
                >
                    <a :src="item.iconUrl" vClass="a1k" v-if="isV1 || item.labelType === 3"></a>
                    <a :src="item.iconV2Url" vClass="a1l" v-else></a>
                    <text>{{ item.text }}</text>
                    <v class="ev" v-if="item.jumpUrl && !isCard"></v>
                </v>

                <v :class="'a02 a1m ' + (isCard ? 'a1j' : '')" :style="item.style" v-else-if="item.labelType === 4">{{ item.text }}</v>
            </block>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../bv/e';
var a = require('../../c');
(0, a.p)({
    externalClasses: ['tag-list-class'],
    p: {
        tagList: [4, []],
        isCard: [2, false],
        isV1: [2, false]
    },
    d: {},
    lifetimes: {
        attached() {}
    },
    m: {
        handleClick(s) {
            var { index: t } = (0, a.g)(s);
            var { jumpUrl: i } = this.tagList[t] || {};
            if (i && !this.isCard) {
                (0, a.O)({
                    url: i
                });
            }
        }
    }
});
</script>
<style></style>
