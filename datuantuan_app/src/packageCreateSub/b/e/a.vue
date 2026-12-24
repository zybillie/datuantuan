<template>
    <view>
        <text class="eeh" data-log="6691912" v-if="readonly">{{ SCENE_TAG_MAP[item] }}</text>
        <v
            @tap.native.stop.prevent="Hj($event, { log: '6691912' })"
            class="writable-external-class eeh"
            data-log="6691912"
            :style="'width: ' + widthUtil.calcSceneTagSelectWidth(item) + 'rpx'"
            v-if="!readonly"
        >
            {{ SCENE_TAG_MAP[item] }}
            <a src="wx/1392" :vClass="'d ' + (showSceneTagSelectDialog ? 'c_s' : '')"></a>
            <bq bgClickable :arrowClass="upArrow ? 'eej' : 'oe'" @bgClick.stop.prevent="ru" :popoverClass="upArrow ? 'eek' : 'eei'" v-if="showSceneTagSelectDialog">
                <v
                    @tap.native.stop.prevent="handleSelect($event, { item: scene })"
                    :class="'eel ' + (scene.value === item ? 'lz' : '')"
                    :data-item="scene"
                    v-for="(scene, index) in SCENE_TAG_DATASOURCE"
                    :key="index"
                >
                    {{ scene.label }}
                </v>
            </bq>
        </v>
    </view>
</template>

<script>
import bq from '../../../e/c6/a';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
var t = require('../../$/hd');
var a = require('../../c');
(0, e.p)({
    externalClasses: ['writable-external-class'],
    b: [e.cd],
    p: {
        readonly: [2, false],
        item: [1, 0],
        materialId: [0, ''],
        activityNo: [0, ''],
        index: [1, 0],
        upArrow: [2, false],
        unfold: [2, false]
    },
    d: {
        showSceneTagSelectDialog: false,
        SCENE_TAG_DATASOURCE: [
            {
                label: '种草',
                value: 1
            },
            {
                label: '实拍',
                value: 2
            },
            {
                label: '好评',
                value: 3
            },
            {
                label: '比价',
                value: 4
            },
            {
                label: '暂不选择',
                value: 0
            }
        ],
        SCENE_TAG_MAP: t.S
    },
    lifetimes: {
        attached() {
            if (this.unfold && 0 === this.item) {
                this.s({
                    showSceneTagSelectDialog: true
                });
            }
        }
    },
    m: {
        Hj(e) {
            this.standardLogClick(e);
            this.s({
                showSceneTagSelectDialog: true
            });
        },
        handleSelect(t) {
            var { item: i } = (0, e.g)(t);
            (0, a.u)([i.value], {
                data: {
                    activityNo: this.activityNo,
                    momentsIdList: [this.materialId]
                }
            })
                .then(() => {
                    this.t('sceneTagChange', {
                        tag: i.value,
                        index: this.index
                    });
                    this.$showToast({
                        title: '设置场景标签成功'
                    });
                    this.s({
                        showSceneTagSelectDialog: false,
                        item: i.value
                    });
                })
                .catch((e) => {
                    var { errMsg: t } = e;
                    this.$showToast({
                        title: t || '设置场景标签失败'
                    });
                });
        },
        ru() {
            this.s({
                showSceneTagSelectDialog: false
            });
        }
    }
});
</script>
<style>
.eeh {
    border: 1rpx solid #07c160;
    border-radius: 8rpx;
    color: #07c160;
    display: inline;
    font-size: 24rpx;
    height: 40rpx;
    margin-right: 16rpx;
    padding: 2rpx 16rpx;
    position: relative;
}
.eeh .eei {
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.2);
    left: 50%;
    top: 60rpx;
    transform: translateX(-50%);
    z-index: 13;
}
.eeh .eej {
    border-left: none;
    border-top: none;
}
.eeh .eek {
    left: -50%;
    top: -285rpx;
    z-index: 13;
}
.eeh .oe {
    border: none;
    top: -8rpx;
    transform: rotate(-45deg);
}
.eeh .eel {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 66rpx;
    justify-content: center;
    width: 186rpx;
    z-index: 10;
}
.eeh .eel:not(:last-child) {
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.03);
}
.eeh .lz {
    color: #07c160;
}
.d {
    height: 12rpx;
    margin-bottom: 4rpx;
    position: absolute;
    right: 8rpx;
    top: 40%;
    width: 20rpx;
}
.d.c_s {
    margin-bottom: 10rpx;
    transform: rotate(180deg);
}
</style>
