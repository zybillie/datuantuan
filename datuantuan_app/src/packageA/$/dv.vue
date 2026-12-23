<template>
    <view>
        <v :class="'fo ' + (hideBottomBorder ? 'noBorder' : '')">
            <v class="ao8" v-if="barrageListData.length > 0">
                <swiper autoplay circular vertical class="ao9" :indicatorDots="false" :interval="3000">
                    <swiper-item @touchmove.stop.prevent="empty" v-for="(item, index) in barrageListData" :key="index">
                        <v class="ao_ yw" v-if="item.type === 'promise'">
                            <a src="wx/3e49"></a>
                            <text class="apb">团长承诺：</text>
                            <text class="ik">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}内发货</text>
                        </v>

                        <v class="ao- a04" v-if="item.type === 'buy' || item.type === 'text'">
                            <v class="apc" v-for="(avatar, index1) in item.avatarList" :key="index1">
                                <a :src="avatar"></a>
                            </v>
                            <v v-if="item.type === 'buy'">
                                <text class="apd a04">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                                人跟团
                            </v>
                            <text class="d4 a04" v-if="item.type === 'text'">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                        </v>

                        <v class="apa" v-if="item.type === 'other'">
                            <text class="il">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                        </v>
                    </swiper-item>
                </swiper>
            </v>
            <v class="ao8" v-else>
                <slot></slot>
            </v>
            <v @tap.native="rs" class="bq">
                <a src="wx/33ea"></a>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        defaultBarrage: [
            0,
            '',
            function (t) {
                var { barrageListData: a } = this;
                !t ||
                    (a && 0 !== a.length && 'other' !== a[0].type) ||
                    this.s({
                        barrageListData: [
                            {
                                type: 'other',
                                content: this.defaultBarrage
                            }
                        ]
                    });
            }
        ],
        barrageList: [
            4,
            [],
            function (t) {
                var { defaultBarrage: a, barrageListData: e } = this;
                if (t && t.length > 0) {
                    var r = ['promise', 'buy', 'text'];
                    var i = t.filter((t) => r.includes(t.type));
                    if (i.length > 0) {
                        this.s({
                            barrageListData: i,
                            hideBottomBorder: true
                        });
                    }
                } else {
                    if (a && 0 === e.length) {
                        this.s({
                            barrageListData: [
                                {
                                    type: 'other',
                                    content: a
                                }
                            ]
                        });
                    }
                }
            }
        ]
    },
    d: {
        barrageListData: [],
        hideBottomBorder: false
    },
    m: {
        empty() {},
        rs() {
            this.t('onClose');
        }
    }
});
</script>
<style>
.ao8 {
    width: 100vw;
}
.ao8 .ao9 {
    background-color: #fff;
    height: 80rpx;
    width: 100%;
}
.ao8 .ao9 .ao-,
.ao8 .ao9 .ao_ {
    align-items: center;
    display: flex;
    height: 80rpx;
    justify-content: center;
}
.ao8 .ao9 .apa {
    align-items: center;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 80rpx;
    padding-left: 32rpx;
}
.ao8 .ao9 .ao_ image {
    height: 32rpx;
    margin-right: 10rpx;
    width: 32rpx;
}
.ao8 .ao9 .ao_ .apb {
    color: #151516;
}
.ao8 .ao9 .ao_ .apb,
.ao8 .ao9 .ao_ .ik {
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
}
.ao8 .ao9 .ao_ .ik {
    color: #07c160;
    font-weight: 500;
}
.ao8 .ao9 .ao- .apc {
    align-items: center;
    display: flex;
    margin-right: 8rpx;
}
.ao8 .ao9 .ao- .apc image {
    border-radius: 50%;
    height: 44rpx;
    margin-left: -22rpx;
    width: 44rpx;
}
.ao8 .ao9 .ao- .d4 {
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ao8 .ao9 .ao- .d4,
.ao8 .ao9 .apd {
    font-size: calc(28rpx * var(--ktt-font-scale, 1));
}
.ao8 .ao9 .apd {
    color: #ff6722;
    font-weight: 600;
}
.fo {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 24rpx 24rpx 0 0;
    overflow: hidden;
    padding-right: 32rpx;
    position: relative;
    width: 100vw;
}
.fo,
.fo .bq {
    align-items: center;
    display: flex;
    height: 80rpx;
}
.fo .bq {
    margin-right: 24rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.fo .bq image {
    height: 32rpx;
    width: 32rpx;
}
</style>
