<template>
    <view>
        <v @touchmove.native.stop.prevent="move" class="h3g">
            <v class="h3i" :style="'margin-top: ' + marginTop + 'px;'">
                <mt contentClass="h3h" :curUserNo="curUserNo" :item="item"></mt>
            </v>
            <v class="h3j">
                <a :src="imgUtil.getCDNImgURL('wx/87f6')" vClass="h3k"></a>
                <text>点击可设置帮卖团团长</text>
            </v>
            <v @tap.native="close" class="h3l">我知道了</v>
        </v>
    </view>
</template>

<script>
import mt from '../../../a/m/a';
import a from '../../../../e/bv/e';
export default {
    components: {
        mt,
        a
    },
    data() {
        return {
            marginTop: 0
        };
    },
    props: {
        item: {
            type: Object,
            default: () => ({})
        },
        curUserNo: {
            type: String,
            default: ''
        },
        targetClass: {
            type: String,
            default: ''
        }
    },
    mounted() {
        // 处理小程序 attached 生命周期
        this.attached();
    },
    methods: {
        attached() {
            var { targetClass: e } = this;
            uni.createSelectorQuery()
                .in(uni)
                .select('.__' + e)
                .boundingClientRect((e) => {
                    var { top: t = 0 } = e || {};
                    this.setData({
                        marginTop: t
                    });
                })
                .exec();
        },

        move() {},

        close() {
            this.$emit('close');
        }
    },
    created: function () {}
};
</script>
<style>
.h3g {
    background: rgba(0, 0, 0, 0.7);
    bottom: 0;
    height: 100%;
    left: 0;
    position: fixed;
    right: 0;
    top: 0;
    width: 100%;
    z-index: 99;
}
.h3g .h3h {
    background: #fff;
    margin-top: 200rpx;
    padding-bottom: 24rpx;
    padding-top: 24rpx;
}
.h3g .h3i {
    background: #fff;
    border-radius: 8rpx;
    margin: 0 18rpx;
    overflow: hidden;
}
.h3g .h3j {
    align-items: flex-end;
    display: flex;
    justify-content: center;
    margin-top: 18rpx;
}
.h3g .h3j .h3k {
    height: 58rpx;
    width: 50rpx;
}
.h3g .h3j text {
    color: #fff;
    font-size: 36rpx;
    font-weight: 400;
    height: 50rpx;
    line-height: 50rpx;
    margin-left: 16rpx;
}
.h3g .h3l {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 6rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 28rpx;
    font-weight: 400;
    height: 56rpx;
    line-height: 56rpx;
    margin-left: 304rpx;
    margin-top: 26rpx;
    padding: 0 16rpx;
}
</style>
