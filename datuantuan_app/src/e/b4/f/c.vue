<template>
    <view>
        <v class="acb ex-cls-external-class">
            <v :style="'flex: ' + topMarginRatio + ';'"></v>
            <v class="bus">
                <a mode="widthFix" :src="url || iconUrlMap[type]" vClass="k1"></a>
                <v class="m2" v-if="hintText">{{ hintText }}</v>
                <block v-else-if="title">
                    <v class="t">{{ '个人主页' }}</v>
                    <v class="dd">{{ content }}</v>
                </block>
                <slot></slot>
            </v>
            <v :style="'flex: ' + bottomMarginRatio + ';'"></v>
        </v>
    </view>
</template>

<script>
import a from '../../bv/e';
Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.iconUrlMap = void 0;
var t = (exports.iconUrlMap = {
    default: 'https://promotion.pddpic.com/promo/ktt/wx/a24a.png.slim.png',
    network: 'https://promotion.pddpic.com/promo/ktt/wx/24d9.png.slim.png',
    search: 'https://promotion.pddpic.com/promo/ktt/wx/ff48.png.slim.png',
    order: 'https://promotion.pddpic.com/promo/ktt/wx/f94f.png.slim.png',
    shoppingCard: 'https://promotion.pddpic.com/promo/ktt/wx/e941.png.slim.png',
    goods: 'https://promotion.pddpic.com/promo/ktt/wx/c7ba.png.slim.png',
    message: 'https://promotion.pddpic.com/promo/ktt/wx/0e46.png.slim.png',
    remove: 'https://promotion.pddpic.com/promo/ktt/wx/5a3a.png.slim.png'
});
export default {
    components: {
        a
    },
    data() {
        return {
            iconUrlMap: t
        };
    },
    externalClasses: ['ex-cls-external-class'],
    props: {
        url: {
            type: String,
            default: ''
        },
        type: {
            type: String,
            default: 'default'
        },
        hintText: {
            type: String,
            default: ''
        },
        title: {
            type: String,
            default: ''
        },
        content: {
            type: String,
            default: ''
        },
        topMarginRatio: {
            type: Number,
            default: 1
        },
        bottomMarginRatio: {
            type: Number,
            default: 2
        }
    },
    methods: {},
    created: function () {}
};
</script>
<style></style>
