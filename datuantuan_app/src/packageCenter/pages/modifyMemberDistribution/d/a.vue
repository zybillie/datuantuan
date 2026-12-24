<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="levelItem" v-if="false">
            <v
                @tap.native="El($event, { vipLevel: NOT_VIP_INFO.vipLevel })"
                :class="'hnj ' + (levelSelectMap[NOT_VIP_INFO.vipLevel] ? 'lz' : '')"
                :data-vip-level="NOT_VIP_INFO.vipLevel"
            >
                <block v-if="NOT_VIP_INFO.vipLevel === 0">非VIP</block>
                <block v-else-if="NOT_VIP_INFO.vipLevel === -1">黑名单</block>
                <block v-else>VIP{{ NOT_VIP_INFO.vipLevel }}</block>
            </v>
        </block>
        <p slow @close="close" :show="show" title="筛选">
            <v class="afo" slot="body">
                <scroll-view scrollY class="arz" :scrollTop="scrollTop">
                    <v class="hni">
                        <!-- parse <template is="levelItem" :data="{item:NOT_VIP_INFO,levelSelectMap:levelSelectMap}"></template> -->
                        <block name="levelItem">
                            <v
                                @tap.native="El($event, { vipLevel: NOT_VIP_INFO.vipLevel })"
                                :class="'hnj ' + (levelSelectMap[NOT_VIP_INFO.vipLevel] ? 'lz' : '')"
                                :data-vip-level="NOT_VIP_INFO.vipLevel"
                            >
                                <block v-if="NOT_VIP_INFO.vipLevel === 0">非VIP</block>
                                <block v-else-if="NOT_VIP_INFO.vipLevel === -1">黑名单</block>
                                <block v-else>VIP{{ NOT_VIP_INFO.vipLevel }}</block>
                            </v>
                        </block>
                        <!-- parse <template is="levelItem" :data="{item:item,levelSelectMap:levelSelectMap}" v-for="(item,index) in (vipLevelInfoList)" :key="index"></template> -->
                        <block name="levelItem" v-if="false" v-for="(item, index) in vipLevelInfoList" :key="index">
                            <v
                                @tap.native="El($event, { vipLevel: NOT_VIP_INFO.vipLevel })"
                                :class="'hnj ' + (levelSelectMap[NOT_VIP_INFO.vipLevel] ? 'lz' : '')"
                                :data-vip-level="NOT_VIP_INFO.vipLevel"
                            >
                                <block v-if="NOT_VIP_INFO.vipLevel === 0">非VIP</block>
                                <block v-else-if="NOT_VIP_INFO.vipLevel === -1">黑名单</block>
                                <block v-else>VIP{{ NOT_VIP_INFO.vipLevel }}</block>
                            </v>
                        </block>
                        <!-- parse <template is="levelItem" :data="{item:BLACKLIST_INFO,levelSelectMap:levelSelectMap}"></template> -->
                        <block name="levelItem" v-if="false">
                            <v
                                @tap.native="El($event, { vipLevel: NOT_VIP_INFO.vipLevel })"
                                :class="'hnj ' + (levelSelectMap[NOT_VIP_INFO.vipLevel] ? 'lz' : '')"
                                :data-vip-level="NOT_VIP_INFO.vipLevel"
                            >
                                <block v-if="NOT_VIP_INFO.vipLevel === 0">非VIP</block>
                                <block v-else-if="NOT_VIP_INFO.vipLevel === -1">黑名单</block>
                                <block v-else>VIP{{ NOT_VIP_INFO.vipLevel }}</block>
                            </v>
                        </block>
                    </v>
                </scroll-view>
                <v class="hnk">
                    <v @tap.native="handleReset" class="ed8">重置</v>
                    <v @tap.native="handleConfirm" class="lm">确定</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import __wtu_imp_t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var t = require('../../../c');
var l = require('../../../../c');
(0, l.p)({
    p: {
        show: [
            2,
            false,
            function (e) {
                if (e) {
                    this.init();
                }
            }
        ],
        vipLevelInfoList: [4, []],
        selectedFilterLevels: [4, []]
    },
    d: {
        NOT_VIP_INFO: t.bW,
        BLACKLIST_INFO: t.bX,
        levelSelectMap: {}
    },
    m: {
        close() {
            this.t('close');
        },
        init() {
            var { selectedFilterLevels: e } = this;
            this.s({
                levelSelectMap: e.reduce((e, t) => ((e[t] = true), e), {})
            });
        },
        El(t) {
            var { vipLevel: s } = (0, l.g)(t);
            this.s(e({}, 'levelSelectMap.' + s, !this.levelSelectMap[s]));
        },
        handleReset() {
            this.s({
                levelSelectMap: {}
            });
        },
        handleConfirm() {
            var { levelSelectMap: e } = this;
            this.t('confirm', {
                selectedFilterLevels: Object.keys(e).reduce((t, l) => (e[l] ? t.concat(parseInt(l, 10)) : t), [])
            });
            this.close();
        }
    }
});
</script>
<style>
.afo {
    background-color: #fff;
}
.afo .arz {
    height: calc(50vh - 108rpx);
    width: 100%;
}
.afo .arz .hni {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    padding: 32rpx 23rpx;
}
.afo .arz .hni .hnj {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 4rpx;
    color: #9c9c9c;
    display: flex;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    margin: 0 8rpx 16rpx;
    width: 160rpx;
}
.afo .arz .hni .hnj.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.afo .hnk {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
.afo .hnk .ed8,
.afo .hnk .lm {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.afo .hnk .ed8 {
    background-color: #fff;
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.afo .hnk .lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
@import '@/packageCenter/pages/modifyMemberDistribution/d/a.css';
</style>
