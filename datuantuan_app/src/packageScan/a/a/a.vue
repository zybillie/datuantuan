<template>
    <view>
        <v class="ekq">
            <v class="fou">
                <v class="fov" v-for="(item, index) in numberValue" :key="index">
                    <view @tap.stop.prevent="setValue" class="item" :data-value="num" hoverClass="fox" hoverStayTime="30" v-for="(num, idx) in item" :key="idx">{{ num }}</view>
                </v>
                <v class="fov">
                    <view @tap.stop.prevent="setValue" class="item fow" data-value="0" hoverClass="fox" hoverStayTime="30">0</view>
                    <view @tap.stop.prevent="setValue" class="item ly" data-value="." hoverClass="fox" hoverStayTime="30">.</view>
                </v>
            </v>
            <v class="foy">
                <view @tap.stop.prevent="clearValue" class="foz" hoverClass="fox" hoverStayTime="30">
                    <image class="gp" :src="imgUtil.getCDNImgURL('wx/8468')"></image>
                </view>
                <v @tap.native.stop.prevent="submit" :class="'eyx ' + (canClick ? '' : 'fo0')">{{ payContent }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var e = require('../../../c');
export default {
    components: {
        a
    },
    data() {
        return {
            numberValue: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9]
            ],
            num: 0
        };
    },
    props: {
        payContent: {
            type: String,
            default: '付款'
        },
        canClick: {
            type: Boolean,
            default: true
        }
    },
    methods: {
        setValue(t) {
            var { value: a } = (0, e.g)(t);
            this.$emit('setValue', {
                detail: {
                    value: a
                }
            });
        },
        clearValue() {
            this.$emit('clearValue');
        },
        submit() {
            if (this.canClick) {
                this.$emit('submit');
            }
        }
    },
    created: function () {}
};
</script>
<style>
.ekq {
    background: #f6f6f6;
    bottom: 0;
    justify-content: space-between;
    left: 0;
    padding: 0 16rpx calc(16rpx + env(safe-area-inset-bottom));
    position: fixed;
    z-index: 999;
}
.ekq,
.ekq .fou .fov {
    align-items: center;
    display: flex;
}
.ekq .fou .fov {
    margin-top: 16rpx;
}
.ekq .fou .fov .item {
    align-items: center;
    background: #fff;
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 44rpx;
    font-weight: 600;
    height: 96rpx;
    justify-content: center;
    margin-right: 16rpx;
    width: 168rpx;
}
.ekq .fou .fov .item.fow {
    width: 352rpx;
}
.ekq .fou .fov .item.fox {
    background: #e5e5e5;
}
.ekq .foy .foz {
    align-items: center;
    background: #fff;
    border-radius: 8rpx;
    display: flex;
    height: 96rpx;
    justify-content: center;
    margin-top: 16rpx;
    width: 168rpx;
}
.ekq .foy .foz .gp {
    height: 32rpx;
    width: 40rpx;
}
.ekq .foy .foz.fox {
    background: #e5e5e5;
}
.ekq .foy .eyx {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 32rpx;
    font-weight: 500;
    height: 320rpx;
    justify-content: center;
    margin-top: 16rpx;
    width: 168rpx;
}
.ekq .foy .eyx::after {
    border: none;
}
.ekq .foy .eyx.fo0 {
    background: rgba(7, 193, 96, 0.4);
}
</style>
