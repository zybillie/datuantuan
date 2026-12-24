<template>
    <view>
        <v class="h7-">
            <v @tap.native="ahW">
                <ip
                    showChatEntry
                    showMoreTip
                    showReplyInfo
                    showState
                    @onSelect="handleSelect"
                    :canPreviewMedia="false"
                    :isSelected="isSelected"
                    :item="item"
                    :mediaGapRpx="8"
                    :mediaWidthRpx="212"
                    :replyUseBubbleTheme="false"
                    :showCheckbox="showCheckbox"
                ></ip>
            </v>
            <v
                @tap.native="navToActivity($event, { activityNo: item.activityNo, displayType: item.displayType })"
                class="h8a"
                :data-activity-no="item.activityNo"
                :data-display-type="item.displayType"
            >
                <g externalClass="h8b" mode="aspectFill" :src="item.hdImgUrl"></g>
                <v class="h8c">{{ item.activityName }}</v>
                <v class="h8d"></v>
            </v>
            <v class="h8e" v-if="item.operationBtns && item.operationBtns.length">
                <button
                    @tap="handleDealOrderComments"
                    :class="'cly ' + (operation.useGreenTheme ? 'chz' : '')"
                    :data-activity-no="item.activityNo"
                    :data-id="item.commentsInfo.commentsId"
                    :data-parent-order-sn="item.parentOrderSn"
                    :data-reply-info="item.replyInfo"
                    :data-share-type="SHARE_TYPE.SHARE"
                    :data-type="operation.type"
                    :openType="operation.isShare ? 'share' : ''"
                    v-for="(operation, index) in item.operationBtns"
                    :key="index"
                >
                    {{ operation.value }}
                </button>
            </v>
        </v>
    </view>
</template>

<script>
import ip from '../../../../activityAsy/a/o';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
var t = require('../../../c');
(0, e.p)({
    p: {
        item: [3, {}],
        canForwardDetail: [2, false],
        showCheckbox: [2, false],
        isSelected: [2, false]
    },
    d: {
        ELEMENTS_INFO_TYPE: e.d4,
        COMMENTS_OPERATION_TYPE: t.eo,
        SHARE_TYPE: t.ep,
        DEFAULT_VIDEO_COVER: e.X
    },
    m: {
        ahW() {
            var { parentOrderSn: a } = this.item;
            if (this.canForwardDetail && a) {
                this.$click({
                    page_el_sn: t.eq.NAV_TO_SHARE_ORDER_DETAIL
                });
                (0, e.O)({
                    url: e.L.postOrder,
                    params: {
                        show_type: e.a3.SINGLE,
                        order_sn: a
                    }
                });
            }
        },
        navToActivity: (0, e._)(function (a) {
            var { activityNo: i, displayType: r } = (0, e.g)(a);
            this.$click({
                page_el_sn: t.eq.NAV_TO_ACTIVITY
            });
            return (0, e.f)(
                (0, e.ek)(i, {
                    displayType: r
                }).catch(e.e),
                function (t) {
                    if (t) {
                        (0, e.bK)(t, {
                            isSelf: true,
                            displayType: r
                        });
                    }
                }
            );
        }),
        handleDealOrderComments(e) {
            this.t('operation', e.currentTarget.dataset);
        },
        handleSelect() {
            this.t('onSelect', {
                item: this.item
            });
        }
    }
});
</script>
<style>
button,
button::after {
    background-color: initial;
    border: none;
    margin: 0;
    padding: 0;
}
.h7- {
    background-color: #fff;
    border-radius: 16rpx;
    margin: 24rpx 24rpx 0;
    padding: 32rpx 24rpx 24rpx;
}
.h7- .h8a,
.h7-:not(:first-child) {
    margin-top: 24rpx;
}
.h7- .h8a {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 4rpx;
    display: flex;
    height: 72rpx;
    position: relative;
}
.h7- .h8b {
    border-radius: 4rpx;
    display: block;
    height: 56rpx;
    margin-left: 8rpx;
    width: 56rpx;
}
.h7- .h8c {
    color: #58595b;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-left: 12rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 420rpx;
}
.h7- .h8d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    position: absolute;
    right: 18rpx;
    top: 50%;
    transform: translateY(-50%);
    width: 22rpx;
}
.h7- .h8e {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    padding-top: 24rpx;
}
.h7- .cly {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 6rpx;
    color: #151516;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    min-width: 136rpx;
    padding: 0 14rpx;
    text-align: center;
}
.h7- .cly:not(:first-child) {
    margin-left: 24rpx;
}
.h7- .cly.chz {
    background-color: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
}
</style>
