<template>
    <view>
        <c @close="close" closeType="inner">
            <v class="v2">
                <v class="cj">匹配到以下快递，请选择</v>
                <scroll-view scrollY class="list-container">
                    <v @tap.native="confirm($event, { item })" class="gh6" :data-item="item" v-for="(item, index) in companyList" :key="index">{{ item.company }}</v>
                </scroll-view>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
export default {
    components: {
        c,
        a
    },
    data() {
        return {};
    },
    props: {
        companyList: {
            type: Array,
            default: () => []
        }
    },
    methods: {
        close() {
            this.$emit('close');
        },
        move() {},
        confirm(r, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(r, _dataset);
            /* ---处理dataset end--- */
            var { item: t } = (0, e.g)(r);
            this.$emit('confirm', {
                detail: {
                    company: t
                }
            });
        }
    },
    created: function () {}
};
</script>
<style>
.v2 {
    background: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    width: 580rpx;
}
.cj {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    height: 112rpx;
    justify-content: center;
}
.list-container {
    color: #151516;
    font-size: 34rpx;
    max-height: 514rpx;
}
.list-container::-webkit-scrollbar {
    color: initial;
    display: initial;
    height: auto;
    width: auto;
}
.list-container .gh6 {
    align-items: center;
    border-top: 1px solid #f7f7f7;
    display: flex;
    height: 114rpx;
    justify-content: center;
}
</style>
