<template>
    <view>
        <movable-area @touchend="handleTouchEnd" :style="'width: 100%; height: ' + lineCount * itemHeight + 'rpx'">
            <movable-view
                @change="handleChange"
                :class="'movable-item-class eds ' + (dragTargetKey === data.key && draging ? 'p0' : '')"
                :damping="40"
                :data-index="index"
                :data-key="data.key"
                direction="all"
                :disabled="!enableDrag || data.disabled || !draging"
                :style="'width: 100%;height: ' + itemHeight + 'rpx'"
                :x="data.x"
                :y="data.y"
                v-for="(data, index) in sortList"
                :key="index"
            >
                <v class="item">
                    <v class="j2">{{ data.name }}({{ data.groupMemberCnt }})</v>
                    <v @touchstart.native="handleDragStart($event, { index, key: data.key })" class="cpe" :data-index="index" :data-key="data.key" v-if="enableDrag"></v>
                    <v @tap.native="handleModify($event, { index })" class="hro" :data-index="index" v-else>修改</v>
                </v>
            </movable-view>
        </movable-area>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var r = require('../../../../c');
var e = require('../../../$/q');
require('../../../../n/bh/a');
(0, r.p)({
    b: [e.m],
    p: {},
    d: {},
    m: {
        handleModify(e) {
            var { index: i } = (0, r.g)(e);
            var { sortList: t } = this;
            this.t('handleModify', {
                groupInfo: t[i]
            });
        }
    }
});
</script>
<style>
.item {
    align-items: center;
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 100%;
    justify-content: space-between;
    min-width: 0;
    padding: 0 32rpx;
}
.item .j2 {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.item .cpe {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c826.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    position: relative;
    width: 36rpx;
}
.item .cpe::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 40rpx 80rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.item .hro {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    flex-shrink: 0;
    justify-content: center;
}
.item .hro::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 24rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.eds {
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.p0 {
    z-index: 2;
}
</style>
