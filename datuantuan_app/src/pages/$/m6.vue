<template>
    <view>
        <c @close="close" :canBgClose="false" closeType="inner">
            <v class="ak3">
                <v class="cj">
                    <v class="hcq"></v>
                    <v>恭喜你，跟团成功</v>
                </v>
                <v class="bah">
                    <v class="tr" v-for="(item, index) in activityList" :key="index">
                        <j class="eg" mode="aspectFill" :src="item.thumbnailUrl"></j>

                        <v class="cln">{{ item.title }}</v>

                        <e useNew :log="tracking && tracking.PAY_SUCCESS_POP_SHARE_BTN">
                            <button @tap="l7" class="b-" :data-activity-no="item.activityNo" data-share-position="paysuccess" openType="share">分享到群聊</button>
                        </e>
                    </v>
                </v>
                <e useNew :log="tracking && tracking.PAY_SUCCESS_POP_ORDER_ENTRY">
                    <v @tap.native="l6" class="hcr">
                        查看订单
                        <v class="st"></v>
                    </v>
                </e>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import e from '../../e/b1/b';
import j from '../../e/b6/b';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        activityList: [4, []],
        tracking: [3, {}]
    },
    d: {},
    attached() {
        var { tracking: _ } = this;
        if (null == _ ? void 0 : _.PAY_SUCCESS_POP) {
            this.$impr({
                page_el_sn: _.PAY_SUCCESS_POP
            });
        }
    },
    m: {
        l6() {
            var { tracking: _ } = this;
            if (null == _ ? void 0 : _.PAY_SUCCESS_POP_ORDER_ENTRY) {
                this.$click({
                    page_el_sn: _.PAY_SUCCESS_POP_ORDER_ENTRY
                });
            }
            this.close();
        },
        close() {
            this.t('close');
        },
        l7() {
            var { tracking: _ } = this;
            if (null == _ ? void 0 : _.PAY_SUCCESS_POP_SHARE_BTN) {
                this.$click({
                    page_el_sn: _.PAY_SUCCESS_POP_SHARE_BTN
                });
            }
        }
    }
});
</script>
<style>
.ak3 {
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    padding-top: 48rpx;
    width: 580rpx;
}
.ak3 .cj {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 46rpx;
}
.ak3 .cj .hcq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    margin-right: 8rpx;
    width: 38rpx;
}
.ak3 .bah .tr {
    align-items: center;
    display: flex;
    overflow: hidden;
    padding: 32rpx;
    position: relative;
}
.ak3 .bah .tr:after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 32rpx;
}
.ak3 .bah .tr .eg {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 100rpx;
    margin-right: 16rpx;
    width: 100rpx;
}
.ak3 .bah .tr .cln {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-right: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.ak3 .bah .tr .b- {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border: none;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    padding: 0;
    width: 154rpx;
}
.ak3 .bah .tr .b-::after {
    border: none;
}
.ak3 .hcr {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.ak3 .hcr .st {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
</style>
