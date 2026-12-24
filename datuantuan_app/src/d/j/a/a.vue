<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="item" v-if="false">
            <v class="bsi">
                <v class="bsj" :style="followerInfo.participateNo > 9999 ? 'font-size: 20rpx' : ''">{{ followerInfo.participateNo }}</v>
                <j externalClass="bsk" :src="followerInfo.avatar" v-if="followerInfo.avatar"></j>
                <text class="amt" v-if="followerInfo.nickName">{{ followerInfo.nickName }}</text>
                <text class="bsl">{{ followerInfo.timeSpan }}</text>
            </v>
            <v class="bsm" v-if="followerInfo.isCancelFromB && (isAdmin || isOwner)">
                <text class="bsn">已取消跟团</text>
            </v>
            <v class="bsm" v-else>
                <v class="bsn">{{ followerInfo.goodsName || '' }}{{ followerInfo.goodsSpecification ? '(' + followerInfo.goodsSpecification + ')' : '' }}</v>
                <v class="g5">+{{ followerInfo.goodsNumber || 0 }}</v>
            </v>
        </block>
        <v :class="'gk bp3 ' + (isOver ? 'bsg' : '')">
            <swiper
                circular
                vertical
                :autoplay="enableSwiper"
                class="o1"
                displayMultipleItems="3"
                duration="1600"
                easingFunction="easeInOutCubic"
                :interval="2330"
                v-if="followerList.length > 3"
            >
                <swiper-item class="bsh" v-for="(followerInfo, index) in followerList" :key="index">
                    <!-- parse <template is="item" :data="{followerInfo:followerInfo,isAdmin:isAdmin,isOwner:isOwner}"></template> -->
                    <block name="item">
                        <v class="bsi">
                            <v class="bsj" :style="followerInfo.participateNo > 9999 ? 'font-size: 20rpx' : ''">{{ followerInfo.participateNo }}</v>
                            <j externalClass="bsk" :src="followerInfo.avatar" v-if="followerInfo.avatar"></j>
                            <text class="amt" v-if="followerInfo.nickName">{{ followerInfo.nickName }}</text>
                            <text class="bsl">{{ followerInfo.timeSpan }}</text>
                        </v>
                        <v class="bsm" v-if="followerInfo.isCancelFromB && (isAdmin || isOwner)">
                            <text class="bsn">已取消跟团</text>
                        </v>
                        <v class="bsm" v-else>
                            <v class="bsn">{{ followerInfo.goodsName || '' }}{{ followerInfo.goodsSpecification ? '(' + followerInfo.goodsSpecification + ')' : '' }}</v>
                            <v class="g5">+{{ followerInfo.goodsNumber || 0 }}</v>
                        </v>
                    </block>
                </swiper-item>
            </swiper>
            <v class="bsf" v-else>
                <v class="bsh" v-for="(followerInfo, index) in followerList" :key="index">
                    <!-- parse <template is="item" :data="{followerInfo:followerInfo,isAdmin:isAdmin,isOwner:isOwner}"></template> -->
                    <block name="item" v-if="false">
                        <v class="bsi">
                            <v class="bsj" :style="followerInfo.participateNo > 9999 ? 'font-size: 20rpx' : ''">{{ followerInfo.participateNo }}</v>
                            <j externalClass="bsk" :src="followerInfo.avatar" v-if="followerInfo.avatar"></j>
                            <text class="amt" v-if="followerInfo.nickName">{{ followerInfo.nickName }}</text>
                            <text class="bsl">{{ followerInfo.timeSpan }}</text>
                        </v>
                        <v class="bsm" v-if="followerInfo.isCancelFromB && (isAdmin || isOwner)">
                            <text class="bsn">已取消跟团</text>
                        </v>
                        <v class="bsm" v-else>
                            <v class="bsn">{{ followerInfo.goodsName || '' }}{{ followerInfo.goodsSpecification ? '(' + followerInfo.goodsSpecification + ')' : '' }}</v>
                            <v class="g5">+{{ followerInfo.goodsNumber || 0 }}</v>
                        </v>
                    </block>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import a from '../../../e/bv/e';
var e = require('../../../c');
(0, e.p)({
    p: {
        followerList: [4, []],
        isAdmin: [1, 0],
        ownerUserNo: [0, ''],
        enableSwiper: [2, false],
        isOver: [2, false]
    },
    lifetimes: {
        attached() {
            if ((0, e.cf)(this.ownerUserNo)) {
                this.s({
                    isOwner: true
                });
            }
        }
    },
    d: {
        isOwner: false
    },
    m: {}
});
</script>
<style>
@import '@/d/j/a/a.css';
</style>
