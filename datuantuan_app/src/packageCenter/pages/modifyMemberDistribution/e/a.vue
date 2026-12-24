<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="levelItem" v-if="false">
            <v @tap.native="agG($event, { vipLevel: NOT_VIP_INFO.vipLevel })" class="c9g" :data-vip-level="NOT_VIP_INFO.vipLevel">
                <v class="left">
                    <a mode="heightFix" :src="imgUtil.getCDNImgURL(NOT_VIP_INFO.vipTagImg)" vClass="ado"></a>
                    <v class="hnn">{{ NOT_VIP_INFO.fmtDiscount }}</v>
                </v>
                <v class="right">
                    <m :select="vipLevel === NOT_VIP_INFO.vipLevel"></m>
                </v>
            </v>
        </block>
        <p slow @close="close" :show="show" title="请选择分组">
            <v class="hnl" slot="body">
                <scroll-view scrollY class="hnm" :scrollTop="scrollTop">
                    <v class="gjh">
                        <!-- parse <template is="levelItem" :data="{item:item,vipLevel:vipLevel}" v-for="(item,index) in (vipLevelInfoList)" :key="index"></template> -->
                        <block name="levelItem" v-for="(item, index) in vipLevelInfoList" :key="index">
                            <v @tap.native="agG($event, { vipLevel: item.vipLevel })" class="c9g" :data-vip-level="item.vipLevel">
                                <v class="left">
                                    <a mode="heightFix" :src="imgUtil.getCDNImgURL(item.vipTagImg)" vClass="ado"></a>
                                    <v class="hnn">{{ NOT_VIP_INFO.fmtDiscount }}</v>
                                </v>
                                <v class="right">
                                    <m :select="vipLevel === item.vipLevel"></m>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="levelItem" :data="{item:NOT_VIP_INFO,vipLevel:vipLevel}"></template> -->
                        <block name="levelItem" v-if="false">
                            <v @tap.native="agG($event, { vipLevel: NOT_VIP_INFO.vipLevel })" class="c9g" :data-vip-level="NOT_VIP_INFO.vipLevel">
                                <v class="left">
                                    <a mode="heightFix" :src="imgUtil.getCDNImgURL(NOT_VIP_INFO.vipTagImg)" vClass="ado"></a>
                                    <v class="hnn">{{ NOT_VIP_INFO.fmtDiscount }}</v>
                                </v>
                                <v class="right">
                                    <m :select="vipLevel === NOT_VIP_INFO.vipLevel"></m>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="levelItem" :data="{item:BLACKLIST_INFO,vipLevel:vipLevel}"></template> -->
                        <block name="levelItem" v-if="false">
                            <v @tap.native="agG($event, { vipLevel: NOT_VIP_INFO.vipLevel })" class="c9g" :data-vip-level="NOT_VIP_INFO.vipLevel">
                                <v class="left">
                                    <a mode="heightFix" :src="imgUtil.getCDNImgURL(NOT_VIP_INFO.vipTagImg)" vClass="ado"></a>
                                    <v class="hnn">{{ NOT_VIP_INFO.fmtDiscount }}</v>
                                </v>
                                <v class="right">
                                    <m :select="vipLevel === NOT_VIP_INFO.vipLevel"></m>
                                </v>
                            </v>
                        </block>
                    </v>
                </scroll-view>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import m from '../../../../e/b4/c/a';
import t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var i = require('../../../c');
(0, e.p)({
    options: {
        multipleSlots: true
    },
    p: {
        show: [2, false],
        vipLevelInfoList: [4, []],
        targetVipLevel: [
            1,
            0,
            function (e) {
                this.s({
                    vipLevel: e
                });
            }
        ]
    },
    d: {
        NOT_VIP_INFO: i.bW,
        BLACKLIST_INFO: i.bX,
        vipLevel: null
    },
    m: {
        close() {
            var { vipLevel: e } = this;
            this.t('close', {
                vipLevel: e
            });
        },
        agG(i) {
            var { vipLevel: v } = (0, e.g)(i);
            this.s(
                {
                    vipLevel: v
                },
                () => {
                    this.close();
                }
            );
        }
    }
});
</script>
<style>
.hnl {
    background-color: #fff;
}
.hnl .hnm {
    max-height: 50vh;
}
.hnl .c9g {
    border-bottom: 1px solid #f4f4f4;
    height: 90rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.hnl .c9g,
.hnl .c9g .left {
    align-items: center;
    display: flex;
}
.hnl .c9g .hnn {
    color: #333;
    font-size: 32rpx;
}
.hnl .c9g .ado {
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-right: 22rpx;
    width: 64rpx;
}
@import '@/packageCenter/pages/modifyMemberDistribution/e/a.css';
</style>
