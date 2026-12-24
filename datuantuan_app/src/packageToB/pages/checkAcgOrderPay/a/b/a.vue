<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="chatBtn" v-if="false">
            <g @tap.native.stop.prevent="n7" externalClass="e5" :src="imgUtil.getCDNImgURL('wx/130b')" v-if="showChatBtn"></g>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="orderStatusAtRight" v-if="false">
            <v class="h-a">
                <c0 :externalClass="'ics __' + labelInfo[item.aggregateStatus].key" :status="item.aggregateStatus"></c0>
                <b4 pureText :content="item.supplyAndPurchaseStatus" externalClass="aoq"></b4>
            </v>
        </block>
        <v class="gm">
            <v class="apx">
                <v class="dy">
                    <bv :avatarUrl="item.avatar || ''" externalClass="h" :userNo="item.userNo || ''"></bv>
                    <v class="ahj">
                        <v class="g4">{{ displayNickName }}</v>
                    </v>
                    <!-- parse <template is="chatBtn" :data="{showChatBtn:showChatBtn}"></template> -->
                    <block name="chatBtn">
                        <g @tap.native.stop.prevent="n7" externalClass="e5" :src="imgUtil.getCDNImgURL('wx/130b')" v-if="showChatBtn"></g>
                    </block>
                </v>
                <v class="left">
                    <v class="f4c">跟团号：{{ item.participateNo }}</v>
                </v>
                <!-- parse <template is="orderStatusAtRight" :data="{item:item,labelInfo:labelInfo}"></template> -->
                <block name="orderStatusAtRight">
                    <v class="h-a">
                        <c0 :externalClass="'ics __' + labelInfo[item.aggregateStatus].key" :status="item.aggregateStatus"></c0>
                        <b4 pureText :content="item.supplyAndPurchaseStatus" externalClass="aoq"></b4>
                    </v>
                </block>
            </v>
        </v>
    </view>
</template>

<script>
import b4 from '../../../../../e/p/a';
import c0 from '../../../../../e/c0/a';
import bv from '../../../../../e/n/a';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var t = require('../../../../../c');
(0, t.p)({
    b: [t.dc],
    p: {
        item: [
            3,
            {},
            function () {
                if (this.hasAttached) {
                    this.update();
                }
            }
        ]
    },
    d: {
        showChatBtn: false,
        displayNickName: '',
        labelInfo: t.ez
    },
    hasAttached: false,
    lifetimes: {
        attached() {
            this.hasAttached = true;
            this.update();
        }
    },
    m: {
        n7() {
            this.eK();
        },
        update() {
            var { item: a } = this;
            if (null == a ? void 0 : a.parentOrderSn) {
                var i = Object.assign(this.n_(), this.n9());
                (0, t.d2)(i, this) || this.s(i);
            }
        },
        n9() {
            var { nickName: a } = this.item || {};
            return {
                displayNickName: (0, t.da)(a)
            };
        },
        n_() {
            var { item: a } = this;
            return {
                showChatBtn: (0, t.de)(a)
            };
        }
    }
});
</script>
<style>
.h-a {
    flex-shrink: 0;
    position: relative;
}
.h-a .aoq {
    position: absolute;
    right: 42rpx;
    top: 0;
}
.e5 {
    flex-shrink: 0;
    height: 40rpx;
    width: 40rpx;
}
.gm {
    position: relative;
}
.gm::after {
    background-color: #f7f7f7;
    bottom: 0;
    content: '';
    display: block;
    height: 1px;
    left: 0;
    position: absolute;
    width: 678rpx;
}
.gm .apx {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-bottom: 24rpx;
    position: relative;
}
.gm .apx::after {
    background-color: #f7f7f7;
    bottom: 0;
    content: '';
    display: block;
    height: 1px;
    left: -24rpx;
    position: absolute;
    width: 702rpx;
}
.gm .apx .left {
    align-items: center;
    display: flex;
    flex: 1;
}
.gm .apx .left .f4c {
    color: #151516;
    display: flex;
    flex-shrink: 0;
    font-size: 28rpx;
    line-height: 1;
}
.gm .apx .ics {
    background-color: initial;
    min-width: unset;
    padding: 0;
}
.gm .apx .ics.__pay {
    color: #07c160;
}
.gm .dy {
    align-items: center;
    display: flex;
    width: 312rpx;
}
.gm .dy .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.gm .dy .ahj {
    align-items: flex-end;
    display: flex;
}
.gm .dy .ahj,
.gm .dy .ahj .g4 {
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
}
.gm .dy .ahj .g4 {
    color: #151516;
    font-size: 28rpx;
    margin-left: 10rpx;
    max-width: 168rpx;
    text-overflow: ellipsis;
}
.gm .dy .e5 {
    margin-left: 8rpx;
}
@import '@/packageToB/pages/checkAcgOrderPay/a/b/a.css';
</style>
