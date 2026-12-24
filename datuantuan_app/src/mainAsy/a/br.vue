<template>
    <view>
        <c @close="handleClose" closeType="act">
            <v class="a43">
                <a src="wx/3f45" vClass="apx"></a>
                <v class="aw2" :style="list.length">
                    <text class="t">
                        <text class="ka" v-if="prizeCnt < 4">{{ prizeCnt }}</text>
                        <text class="d4">
                            <block v-if="prizeCnt >= 4">多</block>
                            个新的团长标签
                        </text>
                    </text>
                    <v :class="'dd __' + contentClass">
                        <v class="a77" v-for="(item, index) in prizeInfoList" :key="index">
                            <a src="wx/a261" vClass="left"></a>

                            <v class="a78">
                                <a :src="item.icon" vClass="a79"></a>
                                <text class="a7_">{{ item.title }}</text>
                            </v>

                            <a src="wx/ca20" vClass="left"></a>
                        </v>
                    </v>
                    <a @tap.native="handleConfirm" src="wx/b841" vClass="btn"></a>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
(0, t.p)({
    p: {
        bizToastData: [3, {}]
    },
    d: {
        prizeInfoList: [],
        contentClass: '',
        prizeCnt: ''
    },
    lifetimes: {
        attached() {
            var a = (0, t.k)(this, 'bizToastData.prizeInfoList') || [];
            var e = (0, t.k)(this, 'bizToastData.prizeCnt') || '';
            this.s({
                prizeCnt: e,
                prizeInfoList: a,
                contentClass: 'contentClass' + (a.length || 1)
            });
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        handleConfirm() {
            this.t('close');
            (0, t.O)({
                url: t.L.areaRankLabelSet
            });
        },
        handleClose() {
            this.t('close');
        }
    }
});
</script>
<style>
.a43 {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 580rpx;
}
.a43 .apx {
    height: 140rpx;
    width: 580rpx;
}
.a43 .aw2 {
    background: linear-gradient(#fff4d1, #fff);
    background-image: linear-gradient(180deg, #fff4d1, #fff 21%);
    border-radius: 48rpx;
    flex-direction: column;
    width: 580rpx;
}
.a43 .aw2,
.a43 .aw2 .t {
    align-items: center;
    display: flex;
}
.a43 .aw2 .t {
    margin-top: 40rpx;
}
.a43 .aw2 .t .d4 {
    color: #151516;
    font-size: 44rpx;
    font-weight: 600;
}
.a43 .aw2 .t .ka {
    color: #ff6722;
    display: inline-block;
    font-size: 52rpx;
    font-weight: 600;
    transform: translateY(2rpx);
}
.a43 .aw2 .dd {
    align-items: center;
    background-size: cover;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 40rpx;
    width: 502rpx;
}
.a43 .aw2 .dd.__contentClass1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6c1c.png.slim.png');
    height: 136rpx;
}
.a43 .aw2 .dd.__contentClass2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6deb.png.slim.png');
    height: 210rpx;
}
.a43 .aw2 .dd.__contentClass3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c248.png.slim.png');
    height: 280rpx;
}
.a43 .aw2 .dd .a77 {
    align-items: center;
    display: flex;
}
.a43 .aw2 .dd .a77:not(:last-of-type) {
    margin-bottom: 24rpx;
}
.a43 .aw2 .dd .a77 .left,
.a43 .aw2 .dd .a77 .right {
    height: 48rpx;
    width: 40rpx;
}
.a43 .aw2 .dd .a77 .a78 {
    align-items: center;
    display: flex;
    height: 48.9rpx;
}
.a43 .aw2 .dd .a77 .a78 .a79 {
    height: 48.9rpx;
    width: 48.9rpx;
}
.a43 .aw2 .dd .a77 .a78 .a7_ {
    border: 3rpx solid #ff9c2f;
    border-left: none;
    border-radius: 0 6rpx 6rpx 0;
    color: #ef9200;
    font-size: 36rpx;
    height: 48.9rpx;
    line-height: 48.9rpx;
    margin-left: -4rpx;
    padding-left: 8rpx;
    padding-right: 4rpx;
}
.a43 .aw2 .btn {
    height: 98rpx;
    margin-bottom: 40rpx;
    margin-top: 40rpx;
    width: 518rpx;
}
</style>
