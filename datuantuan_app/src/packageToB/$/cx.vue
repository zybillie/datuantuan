<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="logisticsItem" v-if="false">
            <v class="zr">
                <v class="d1">
                    <v class="ly"></v>
                    <text userSelect style="margin-right: 16rpx; font-size: 30rpx; font-weight: 500" v-if="latestInfo.traceStatusName">{{ latestInfo.traceStatusName }}</text>
                    <text style="color: #9c9c9c" v-if="latestInfo.operationTime">{{ latestInfo.operationTime }}</text>
                </v>
                <v class="gn" :style="false ? 'max-height: 72rpx; overflow: hidden' : ''">{{ latestInfo.description }}</v>
            </v>
        </block>
        <v class="y_">
            <v class="y-">
                <v class="za" v-if="showQuantity">{{ index + 1 }}</v>
                <v class="zb" v-if="verifyCode || deliverAddress">
                    <v>
                        <v class="zc" v-if="verifyCode">
                            取件码
                            <text>{{ verifyCode }}</text>
                        </v>
                        <v class="zd" v-if="deliverAddress">{{ deliverAddress }}</v>
                    </v>
                    <v @tap.native="oZ" class="zl" v-if="verifyCode">复制</v>
                </v>
                <v class="ze">
                    <v class="zf">
                        <v class="zg">
                            <v class="zh">
                                <text>{{ item.shippingCompany }}：</text>
                            </v>
                            <v class="zi">
                                <text>{{ item.trackNo }}</text>
                            </v>
                            <v @tap.native.stop.prevent="handleModify" class="zj" v-if="canEdit"></v>
                        </v>
                        <v class="zk">{{ modifyTime }}</v>
                    </v>
                    <v @tap.native="copyTransportNum($event, { value: item.trackNo })" class="zl" :data-value="item.trackNo">复制</v>
                </v>
            </v>
            <v class="zm" v-if="courierMobile">
                <v class="zn">
                    <a src="wx/3245"></a>
                    快递员：{{ courier }}
                </v>
                <v @tap.native="callUp" class="zo">拨打电话</v>
            </v>
            <v :class="'zp ' + (traceList.length > 0 ? 'zq' : '')" :style="courierMobile ? '' : 'margin-top:24rpx'">
                <block v-if="selectedKey === item.randomKey || sampleExpand">
                    <!-- parse <template is="logisticsItem" :data="trace:trace,isFirst:index===0,needFoldFirst:false" v-for="(trace,index) in (traceList)" :key="index"></template> -->
                    <block name="logisticsItem" v-for="(trace, index) in traceList" :key="index">
                        <v class="zr">
                            <v class="d1">
                                <v class="ly"></v>
                                <text userSelect style="margin-right: 16rpx; font-size: 30rpx; font-weight: 500" v-if="trace.traceStatusName">
                                    {{ latestInfo.traceStatusName }}
                                </text>
                                <text style="color: #9c9c9c" v-if="trace.operationTime">{{ latestInfo.operationTime }}</text>
                            </v>
                            <v class="gn" :style="false ? 'max-height: 72rpx; overflow: hidden' : ''">{{ latestInfo.description }}</v>
                        </v>
                    </block>
                </block>
                <!-- parse <template is="logisticsItem" :data="{trace:latestInfo,isFirst:true,needFoldFirst:true}" v-else></template> -->
                <block name="logisticsItem" v-if="false" v-else>
                    <v class="zr">
                        <v class="d1">
                            <v class="ly"></v>
                            <text userSelect style="margin-right: 16rpx; font-size: 30rpx; font-weight: 500" v-if="latestInfo.traceStatusName">
                                {{ latestInfo.traceStatusName }}
                            </text>
                            <text style="color: #9c9c9c" v-if="latestInfo.operationTime">{{ latestInfo.operationTime }}</text>
                        </v>
                        <v class="gn" :style="false ? 'max-height: 72rpx; overflow: hidden' : ''">{{ latestInfo.description }}</v>
                    </v>
                </block>
            </v>
            <v @tap.native="oY" class="zs" v-if="showExpendBar && traceList.length > 0">
                <v class="expend-text">{{ selectedKey === item.randomKey || sampleExpand ? '收起' : '展开' }}</v>
                <v :class="'hy ' + (selectedKey === item.randomKey || sampleExpand ? 'zt' : '')"></v>
            </v>
            <v class="zu" v-else></v>
        </v>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import an from '../../e/ep/b';
import a from '../../e/bv/e';
var e = require('../../c');
require('../../n/bh/a');
(0, e.p)({
    p: {
        item: [
            3,
            {},
            function () {
                this.init();
            }
        ],
        canEdit: [2, false],
        showQuantity: [2, false],
        index: [1, 0],
        selectedKey: [0, ''],
        showExpendBar: Boolean,
        hideTrace: Boolean,
        orderType: [0, 'order']
    },
    d: {
        expended: false,
        traceList: [],
        latestInfo: {},
        modifyTime: '',
        sampleExpand: false,
        courierMobile: '',
        courier: '',
        verifyCode: '',
        deliverAddress: ''
    },
    m: {
        init() {
            var { hideTrace: i } = this;
            var { expressTraceList: t, time: r, expressUploadTime: a, courier: d = '', courierMobile: o = '', verifyCode: s = '', deliverAddress: l = '' } = this.item || {};
            var n = {
                description: i ? '包裹已签收，由于时间过长，无法为您提供此包裹的物流信息，详情请咨询物流公司。' : '暂无物流信息'
            };
            if (t && t[0]) {
                n = t[0];
            }
            this.s({
                traceList: t || [],
                latestInfo: n,
                modifyTime: e.N.formatTime((r || a) / 1000, 'YYYY/MM/dd hh:mm'),
                courier: d,
                courierMobile: o,
                verifyCode: s,
                deliverAddress: l
            });
        },
        oY() {
            if (this.traceList.length) {
                if ('sample' === this.orderType) {
                    this.s({
                        sampleExpand: !this.sampleExpand
                    });
                } else {
                    var { item: e } = this;
                    this.t('select', {
                        key: e.randomKey
                    });
                }
            }
        },
        handleModify() {
            this.t('modify', {
                item: this.item
            });
        },
        callUp: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that.$showModal({
                    title: '确定拨打电话：' + that.courierMobile + '吗？',
                    confirmText: '确认',
                    cancelText: '取消'
                }),
                function (e) {
                    if ((null == e ? void 0 : e.confirm) && that.courierMobile) {
                        uni.makePhoneCall({
                            phoneNumber: that.courierMobile
                        });
                    }
                }
            );
        }),
        copyTransportNum(i) {
            var { value: t } = (0, e.g)(i);
            (0, e.P)({
                data: t
            });
        },
        oZ() {
            var { verifyCode: i, deliverAddress: t } = this;
            var r = '取件码：' + i;
            if (t) {
                r += '\n' + t;
            }
            (0, e.P)({
                data: r
            });
        }
    }
});
</script>
<style>
.y_ {
    background-color: #fff;
    overflow: hidden;
    width: 100%;
}
.y_ .y- {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-left: 32rpx;
    margin-right: 32rpx;
    margin-top: 24rpx;
    padding: 32rpx 24rpx;
    position: relative;
}
.y_ .y- .za {
    background: rgba(0, 0, 0, 0.16);
    border-radius: 8rpx 0 16rpx 0;
    color: #fff;
    font-family: PingFangSC-Medium;
    font-size: 26rpx;
    font-weight: 500;
    height: 32rpx;
    justify-content: center;
    left: 0;
    line-height: 26rpx;
    position: absolute;
    top: 0;
    width: 32rpx;
}
.y_ .y- .za,
.y_ .y- .zb {
    align-items: center;
    display: flex;
}
.y_ .y- .zb {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding-bottom: 24rpx;
}
.y_ .y- .zb .zc {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 36rpx;
    margin-bottom: 8rpx;
}
.y_ .y- .zb .zc text {
    color: #07c160;
    font-family: ktt-number;
    margin-left: 8rpx;
}
.y_ .y- .zb .zd {
    color: #151516;
    font-size: 28rpx;
    line-height: 36rpx;
    width: 530rpx;
    word-break: break-all;
}
.y_ .y- .ze {
    align-items: center;
    display: flex;
    justify-content: space-between;
    position: relative;
    width: 100%;
}
.y_ .y- .ze .zf .zg {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
}
.y_ .y- .ze .zf .zg .zh {
    color: #151516;
}
.y_ .y- .ze .zf .zg .zi {
    color: #9c9c9c;
}
.y_ .y- .ze .zf .zg .zj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2ba3.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.y_ .y- .ze .zf .zk {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 8rpx;
}
.y_ .zl {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    position: relative;
    width: 84rpx;
}
.y_ .zl::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.y_ .zm {
    justify-content: space-between;
    padding: 24rpx 32rpx 25rpx 26rpx;
    position: relative;
    width: 100%;
}
.y_ .zm,
.y_ .zm .zn {
    align-items: center;
    display: flex;
}
.y_ .zm .zn {
    color: #151516;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    font-weight: 400;
}
.y_ .zm .zn image {
    height: 40rpx;
    width: 40rpx;
}
.y_ .zm .zo {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    font-weight: 400;
    height: 50rpx;
    justify-content: center;
    text-align: center;
    width: 136rpx;
}
.y_ .zp {
    padding-top: 32rpx;
    position: relative;
    width: 100%;
}
.y_ .zp:before {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: 24rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.y_ .zp.zq .zr:first-child:last-child:before {
    background-color: #d8d8d8;
    content: '';
    height: calc(100% - 21rpx - 5rpx);
    left: 50rpx;
    position: absolute;
    top: 18rpx;
    transform: translateX(-50%);
    width: 1px;
}
.y_ .zp.zq .zr:first-child .d1 {
    color: #07c160;
}
.y_ .zp.zq .zr:first-child .d1 .ly {
    background-color: #d8d8d8;
    background-color: #b4eccf;
    border-radius: 50%;
    height: 18rpx;
    height: 32rpx;
    left: 50rpx;
    padding: 8rpx;
    position: absolute;
    top: 18rpx;
    transform: translate(-50%, -50%);
    width: 18rpx;
    width: 32rpx;
    z-index: 10;
}
.y_ .zp.zq .zr:first-child .d1 .ly:after {
    background-color: #07c160;
    border-radius: 50%;
    content: '';
    display: block;
    height: 100%;
    width: 100%;
}
.y_ .zr {
    padding: 0 24rpx 0 0;
    position: relative;
    width: 100%;
}
.y_ .zr:not(:first-child) {
    margin-top: 32rpx;
}
.y_ .zr:not(:last-child):after {
    background-color: #d8d8d8;
    content: '';
    height: calc(100% + 32rpx);
    left: 50rpx;
    position: absolute;
    top: 18rpx;
    transform: translateX(-50%);
    width: 1px;
}
.y_ .zr .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 34rpx;
    margin-bottom: 4rpx;
    padding-left: 96rpx;
    position: relative;
}
.y_ .zr .d1 .ly {
    background-color: #d8d8d8;
    border-radius: 50%;
    height: 18rpx;
    left: 50rpx;
    position: absolute;
    top: 18rpx;
    transform: translate(-50%, -50%);
    width: 18rpx;
    z-index: 10;
}
.y_ .zr .gn {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 36rpx;
    padding-left: 96rpx;
    position: relative;
    word-break: break-all;
}
.y_ .zs {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: center;
    line-height: 1;
    padding: 16rpx 0 32rpx;
}
.y_ .zs .hy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 8rpx;
    transform: rotate(90deg);
    width: 24rpx;
}
.y_ .zs .hy.zt {
    transform: rotate(-90deg);
}
.y_ .zu {
    height: 32rpx;
    width: 100%;
}
@import '@/packageToB/$/cx.css';
</style>
