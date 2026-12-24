<template>
    <view>
        <r style="display: contents">
            <el usePlace title="效果预览"></el>
            <block v-if="informChat">
                <v class="b1m">
                    <v class="ewy">
                        <j externalClass="h" :src="avatar"></j>
                        <v class="ewz">
                            <v class="ew0">{{ nickName }}</v>
                            <v class="ew1">{{ customMsgContent }}</v>
                        </v>
                    </v>
                </v>
                <v class="ew2">
                    <v class="ew3">
                        <j externalClass="h" :src="avatar"></j>
                        <v class="ew4">
                            <v class="j2">{{ nickName }}</v>
                            <v class="ba4">{{ customMsgContent }}</v>
                        </v>
                    </v>
                    <v class="ew3">
                        <j externalClass="h" :src="avatar"></j>
                        <v class="ew4">
                            <v class="j2">{{ nickName }}</v>
                            <v class="nd">
                                <j externalClass="h" :src="avatar"></j>
                                <v class="ew5">
                                    <v class="ew6">{{ nickName }}</v>
                                    <v class="ew7">加入我的团,享受品质好货</v>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </block>
            <v class="ew8" v-if="informNotice"></v>
            <t></t>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var a = require('../../c');
(0, t.f_)({
    pageProperties: a.b9,
    data: {
        informNotice: false,
        informChat: false,
        customMsgContent: '',
        nickName: '',
        avatar: ''
    },
    methods: {
        onLoad() {
            this.$eventChannel.on(343, (t) => {
                var { informNotice: a, informChat: e, customMsgContent: n, nickName: o, avatar: i } = t;
                this.s({
                    informNotice: a,
                    informChat: e,
                    customMsgContent: n,
                    nickName: o,
                    avatar: i
                });
            });
        }
    }
});
</script>
<style>
page {
    background: #fff;
}
.b1m {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/107d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 766rpx;
    padding-top: 516rpx;
    width: 750rpx;
}
.b1m .ewy {
    align-items: center;
    background: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 16rpx;
    box-shadow: 0 12rpx 24rpx 0 rgba(0, 0, 0, 0.12);
    display: flex;
    height: 128rpx;
    margin: 0 auto;
    padding: 0 24rpx;
    width: 610rpx;
}
.b1m .ewy .h {
    border-radius: 12rpx;
    height: 82rpx;
    width: 82rpx;
}
.b1m .ewy .ewz {
    margin-left: 16rpx;
}
.b1m .ewy .ewz .ew0 {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 30rpx;
}
.b1m .ewy .ewz .ew0,
.b1m .ewy .ewz .ew1 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 460rpx;
}
.b1m .ewy .ewz .ew1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-top: 12rpx;
}
.ew2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7449.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 794rpx;
    padding: 120rpx 88rpx 0;
    width: 750rpx;
}
.ew2 .h {
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.ew2 .ew3 {
    align-items: flex-start;
    display: flex;
    margin-top: 8rpx;
}
.ew2 .ew3:first-child {
    margin-top: 0;
}
.ew2 .ew3 .ew4 {
    margin-left: 4rpx;
}
.ew2 .ew3 .ew4 .j2 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    overflow: hidden;
    padding-left: 12rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 400rpx;
}
.ew2 .ew3 .ew4 .ba4 {
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/77e5.png.slim.png');
    color: #58595b;
    display: -webkit-box;
    font-size: 24rpx;
    height: 160rpx;
    line-height: 34rpx;
    overflow: hidden;
    padding: 24rpx 20rpx 0 28rpx;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.ew2 .ew3 .ew4 .ba4,
.ew2 .ew3 .ew4 .nd {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    width: 418rpx;
}
.ew2 .ew3 .ew4 .nd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/da89.png.slim.png');
    display: flex;
    height: 370rpx;
    padding: 82rpx 44rpx;
}
.ew2 .ew3 .ew4 .nd .ew5 {
    margin-left: 12rpx;
    padding-top: 4rpx;
}
.ew2 .ew3 .ew4 .nd .ew6 {
    color: #151516;
    font-size: 24rpx;
    line-height: 32rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 236rpx;
}
.ew2 .ew3 .ew4 .nd .ew7 {
    color: #58595b;
    font-size: 20rpx;
    line-height: 1;
    margin-top: 6rpx;
}
.ew8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3046.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 874rpx;
    width: 750rpx;
}
</style>
