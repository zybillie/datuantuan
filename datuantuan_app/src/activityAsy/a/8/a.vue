<template>
    <view>
        <c @close="closeDialog" closeType="act" :showClose="isExperSuccess">
            <g @tap.native="lM" externalClass="bl5" src="https://promotion.pddpic.com/promo/ktt/wx/fd8e.png.slim.png" v-if="isExperSuccess"></g>
            <v class="mv" v-else>
                <v @tap.native="closeDialog" class="bq"></v>
                <v class="j2">{{ shareGoodsInfo.isModify ? '修改团购成功！' : waitCopyMaterialNum ? '开团成功，快去邀请下单吧' : '开团成功！' }}</v>
                <v class="dl">
                    <block v-if="copyMaterialNum">复制晒单到我的团 (已复制{{ copyMaterialNum }}条)</block>
                    <block v-else-if="waitCopyMaterialNum">
                        复制晒单更能提高下单哦
                        <text @tap="lN" class="bl7">去复制</text>
                    </block>
                    <block v-else-if="SUB_ACTIVITY_TYPE.TEST === subActivityType">赶快邀请你的帮卖参团测评吧</block>
                    <block v-else-if="isReOpen">立即分享告知帮卖和团员吧</block>
                    <block v-else>赶快邀请团员下单购买吧</block>
                </v>
                <v class="bl-" v-if="displayType === SHARE_DISPLAY_TYPE.PER_IMAGE || displayType === SHARE_DISPLAY_TYPE.MUL_IMAGE">
                    <v class="bma" v-if="displayType === SHARE_DISPLAY_TYPE.PER_IMAGE">
                        <v class="bmb">
                            <g externalClass="e_" :lazyLoad="false" mode="aspectFill" :resizeWidth="498" :src="imageList[0]"></g>
                        </v>
                        <v class="ek">{{ shareGoodsInfo.title }}</v>
                    </v>
                    <v class="bmc" v-else>
                        <v class="bmd"></v>
                        <v class="bme">
                            <g
                                class="bmf"
                                externalClass="bmg"
                                :lazyLoad="false"
                                mode="aspectFill"
                                :resizeWidth="255"
                                :src="item"
                                v-for="(item, index) in imageList"
                                :key="index"
                            ></g>
                        </v>
                        <v class="ek">{{ shareGoodsInfo.title }}</v>
                    </v>
                </v>
                <v class="dd" v-else>
                    <g externalClass="e_" :lazyLoad="false" mode="aspectFit" :resizeWidth="195" :src="imageList[0]" v-if="imageList[0]"></g>
                    <v class="right">
                        <v class="ai0">{{ shareGoodsInfo.title }}</v>
                        <v class="ep">
                            <text class="azy">￥</text>
                            <text class="ka">{{ shareGoodsInfo.minYuan }}</text>
                            <block v-if="shareGoodsInfo.minYuan !== shareGoodsInfo.maxYuan">
                                <text class="ka">-</text>
                                <text class="azy">￥</text>
                                <text class="ka">{{ shareGoodsInfo.maxYuan }}</text>
                            </block>
                        </v>
                        <v class="bl_">{{ shareGoodsInfo.endTime }}</v>
                    </v>
                </v>
                <button @tap="lK" class="btn" :data-share-position="SHARE_POSITION.CREATE_ACTIVITY_SUCCESS" openType="share">
                    {{ SUB_ACTIVITY_TYPE.TEST === subActivityType ? '立即分享，邀请帮卖测评' : isReOpen ? '立即分享' : '立即分享，邀请好友参团' }}
                    <v class="bmi" v-if="maxActivitySubsidyAmount > 0">大促补贴直降{{ maxActivitySubsidyAmount }}元</v>
                </button>
                <v class="bmj" v-if="showTransMomentsRemind">
                    已转存供货团长的素材
                    <text @tap="lL">去使用</text>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../c');
var i = require('../../$/h3');
var t = {
    DEFAULT: 0,
    NO_IMAGE: 1,
    MUL_IMAGE: 2,
    PER_IMAGE: 3
};
(0, e.p)({
    p: {
        activityNo: [0, ''],
        subActivityType: [1, 0],
        shareGoodsInfo: [
            3,
            {},
            function (e) {
                this.formatGoodsInfo(e);
            }
        ],
        maxActivitySubsidyAmount: [0, ''],
        isReOpen: [0, ''],
        showTransMomentsRemind: [2, false],
        menuShareInfo: [3, {}],
        isExperSuccess: [2, false],
        waitCopyMaterialNum: [1, 0]
    },
    d: {
        SHARE_DISPLAY_TYPE: t,
        SUB_ACTIVITY_TYPE: e.S,
        SHARE_POSITION: i.S,
        displayType: t.DEFAULT,
        imageList: [],
        copyMaterialNum: 0
    },
    attached() {
        var { shareGoodsInfo: i, showTransMomentsRemind: t } = this;
        (0, e.aq)({
            page_el_sn: i.isModify ? e.a1.modifySuccssDialogEle : e.a1.createSuccssDialogEle,
            extParams: {
                activity_type: 1,
                redpacket_id: 0
            }
        });
        if (t) {
            this.$impr({
                page_el_sn: e.a1.transMomentsLink
            });
        }
    },
    m: {
        formatGoodsInfo(i) {
            var a = t.DEFAULT;
            var s = [];
            i.goodsList.length > 5 || i.imageList.length > 5
                ? ((s = i.imageList.length > 5 ? i.imageList : i.goodsList), (a = t.MUL_IMAGE))
                : i.imageList.length || i.goodsList.length
                ? ((s = i.imageList.length ? i.imageList : i.goodsList), (a = t.PER_IMAGE))
                : ((a = t.NO_IMAGE), (s = e.ar));
            this.s({
                displayType: a,
                imageList: s.slice(0, 6)
            });
        },
        lK() {
            var { shareGoodsInfo: i } = this;
            var t = {
                activity_no: this.activityNo,
                activity_type: 1
            };
            i.isModify || (t.redpacket_id = 0);
            (0, e.y)({
                page_el_sn: i.isModify ? e.a1.modifySuccssDialogShareEle : e.a1.createSuccssDialogShareEle,
                extParams: t
            });
        },
        closeDialog() {
            this.t('close');
        },
        lL() {
            this.$click({
                page_el_sn: e.a1.transMomentsLink
            });
            this.t('showShareMoments');
        },
        lM() {
            this.closeDialog();
            (0, e.O)({
                url: e.L.newcomerStrategyNewVersion
            });
        },
        lN() {
            var i;
            var t;
            null === (i = this.$currentPage) || void 0 === i || i.$eventChannel.cancel(363);
            null === (t = this.$currentPage) ||
                void 0 === t ||
                t.$eventChannel.once(363, (e) => {
                    var { num: i } = e;
                    this.s({
                        copyMaterialNum: i
                    });
                });
            (0, e.O)({
                url: e.L.postList,
                params: {
                    collection_activity_no: this.activityNo,
                    tab_key: 'material',
                    from: 'helpSellCopy'
                }
            });
        }
    }
});
</script>
<style>
.bl5 {
    height: 696rpx;
}
.bl5,
.mv {
    width: 580rpx;
}
.mv {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 40rpx 32rpx;
}
.mv .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/464d.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: fixed;
    right: 16rpx;
    top: 16rpx;
    width: 48rpx;
}
.mv .j2 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
}
.mv .dl {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 42rpx;
    margin-top: 16rpx;
    text-align: center;
}
.mv .bl7 {
    color: var(--theme-color-green, #07c160);
    margin-left: 10rpx;
}
.mv .dd {
    background: #f6f6f6;
    border-radius: 10rpx;
    display: flex;
    margin-bottom: 50rpx;
    margin-top: 32rpx;
    padding: 16rpx;
    width: 526rpx;
}
.mv .dd .e_ {
    border-radius: 4rpx;
    display: block;
    height: 130rpx;
    overflow: hidden;
    width: 130rpx;
}
.mv .dd .right {
    margin-left: 20rpx;
    overflow: hidden;
}
.mv .dd .right .ai0 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 32rpx;
    margin-top: 8rpx;
    max-width: 280rpx;
    overflow: hidden;
}
.mv .dd .right .bl_ {
    border-radius: 4rpx;
    color: #ff6722;
    display: inline-block;
    font-size: 24rpx;
    font-weight: 400;
    margin-top: 18rpx;
    padding: 0 4rpx;
}
.mv .dd .right .ep {
    align-items: baseline;
    color: #151516;
    display: flex;
    font-weight: 600;
    height: 26rpx;
    margin-top: 16rpx;
}
.mv .dd .right .ep .azy {
    font-size: 18rpx;
}
.mv .dd .right .ep .ka {
    font-size: 28rpx;
    line-height: 28rpx;
}
.mv .bl- .bma {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-bottom: 32rpx;
    margin-top: 32rpx;
}
.mv .bl- .bma .bmb {
    border-radius: 4rpx;
    height: 332rpx;
    overflow: hidden;
    position: relative;
    width: 332rpx;
}
.mv .bl- .bma .bmb::before {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    display: block;
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.mv .bl- .bma .bmb .e_ {
    border-radius: 4rpx;
    display: block;
    height: 100%;
    overflow: hidden;
    width: 100%;
}
.mv .bl- .bma .ek {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 16rpx;
    max-height: 72rpx;
    overflow: hidden;
    text-align: center;
    width: 516rpx;
}
.mv .bl- .bmc {
    display: flex;
    flex-direction: column;
    margin-bottom: 32rpx;
    margin-top: 40rpx;
    width: 526rpx;
}
.mv .bl- .bmc .bmd {
    background-color: rgba(0, 0, 0, 0.03);
    height: 348rpx;
    pointer-events: none;
    position: fixed;
    width: 526rpx;
}
.mv .bl- .bmc .bme {
    align-content: space-between;
    align-items: center;
    border-radius: 6rpx;
    display: flex;
    flex-wrap: wrap;
    height: 348rpx;
    justify-content: space-between;
    width: 526rpx;
}
.mv .bl- .bmc .bme .bmf,
.mv .bl- .bmc .bme .bmf .bmg {
    height: 170rpx;
    width: 170rpx;
}
.mv .bl- .bmc .bme .bmf:nth-child(1) .bmg {
    border-top-left-radius: 6rpx;
}
.mv .bl- .bmc .bme .bmf:nth-child(3) .bmg {
    border-top-right-radius: 6rpx;
}
.mv .bl- .bmc .bme .bmf:nth-child(4) .bmg {
    border-bottom-left-radius: 6rpx;
}
.mv .bl- .bmc .bme .bmf:nth-child(6) .bmg {
    border-bottom-right-radius: 6rpx;
}
.mv .bl- .bmc .ek {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 16rpx;
    max-height: 72rpx;
    overflow: hidden;
    text-align: center;
}
.mv .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    overflow: visible;
    width: 516rpx;
}
.mv .btn .bmi {
    background-image: linear-gradient(270deg, #ff4e00, #fe7411);
    border-radius: 20rpx 20rpx 20rpx 0;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 40rpx;
    padding: 0 16rpx;
    position: absolute;
    right: 32rpx;
    top: -26rpx;
}
.mv .bmj {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 40rpx;
}
.mv .bmj text {
    color: var(--theme-color-green, #07c160);
    margin-left: 10rpx;
}
</style>
