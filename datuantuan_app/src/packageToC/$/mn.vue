<template>
    <view>
        <v class="h-">
            <!-- parse <template is="title-label" :data="{item:item,line:2,fontSize:32,lineHeight:44,showTimeSpan:true,titleBottomBg:titleBottomBg,backgroundColor:backgroundColor}"></template> -->
            <block name="title-label" v-if="false">
                <v
                    class="on"
                    :style="
                        'font-size: ' +
                        (32 || 32) +
                        'rpx;font-weight: ' +
                        (fontWeight || bold) +
                        ';line-height: ' +
                        (44 || 36) +
                        'rpx; max-height: ' +
                        (2 || 1) * (44 || 36) +
                        'rpx; overflow: hidden;'
                    "
                >
                    <v class="op" :style="'height: ' + 32 + 'rpx;top: ' + ((44 || 36) + 1 - (32 || 32)) / 2 + 'rpx'" v-if="item.showLabelVo.beforeTitleLabelList.length">
                        <v class="oq">
                            <!-- parse <template is="label-base" :data="{label:label}" v-for="(label,index) in (item.showLabelVo.beforeTitleLabelList)" :key="index"></template> -->
                            <block name="label-base" v-if="false" v-for="(label, index) in item.showLabelVo.beforeTitleLabelList" :key="index">
                                <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                                <block v-else-if="label.labelType === 2">
                                    <a
                                        legalcatchtap
                                        @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                        :data-event-data="label.eventData"
                                        :data-event-name="label.eventName"
                                        :data-log="label.log"
                                        :externalStyle="label.style"
                                        :src="label.imgUrl"
                                        :vClass="'ns ' + (__imgClass ? __imgClass : '')"
                                        v-if="label.eventName"
                                    ></a>
                                    <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + (__imgClass ? __imgClass : '')" v-else></a>
                                </block>
                                <v
                                    :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                    :style="(style || '') + label.style"
                                    v-else-if="label.labelType === 1"
                                >
                                    {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                                </v>
                            </block>
                        </v>
                    </v>
                    {{ item.title }}
                    <v
                        class="or"
                        :style="
                            'line-height: ' +
                            (44 || 36) +
                            'rpx;' +
                            (backgroundColor ? 'background: linear-gradient(90deg, ' + backgroundColor + ' 0%, ' + backgroundColor + ' 23%)' : '')
                        "
                        v-if="true"
                    >
                        {{ item.timeSpan }}发布
                        <block v-if="canDelete">
                            <v class="fl"></v>
                            <a @tap.native.stop.prevent="_overWriteHandleDelete" src="wx/a24e" vClass="os"></a>
                        </block>
                    </v>
                    <v class="oo" :style="'background: ' + '#fff' + '; height: ' + (44 - 32) / 3 + 'rpx'" v-if="'#fff'"></v>
                </v>
            </block>
        </v>
        <v class="q1" v-if="item.starTagServicePromiseVolist.length">
            <v class="q2">
                <v class="q3"></v>
                <v class="d4">服务承诺</v>
            </v>
            <v class="q4">
                <block v-for="(promiseItem, index) in item.starTagServicePromiseVolist" :key="index">
                    <block v-if="index > 0">·</block>

                    {{ promiseItem.guaranteeName }}
                </block>
            </v>
        </v>
        <v class="r9">
            <!-- parse <template is="prom-tags" :data="{item:item}"></template> -->
            <block name="prom-tags" v-if="false">
                <v class="ow" v-if="item.showLabelVo.overPriceLabelList.length">
                    <v class="ox">
                        <!-- parse <template is="label-base" :data="{label:label,__preClass:'__feeds-card-prom-tags-item'}" v-for="(label,index) in (item.showLabelVo.overPriceLabelList)" :key="index"></template> -->
                        <block name="label-base" v-for="(label, index) in item.showLabelVo.overPriceLabelList" :key="index">
                            <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                            <block v-else-if="label.labelType === 2">
                                <a
                                    legalcatchtap
                                    @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                    :data-event-data="label.eventData"
                                    :data-event-name="label.eventName"
                                    :data-log="label.log"
                                    :externalStyle="label.style"
                                    :src="label.imgUrl"
                                    :vClass="'ns ' + (__imgClass ? __imgClass : '')"
                                    v-if="label.eventName"
                                ></a>
                                <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + (__imgClass ? __imgClass : '')" v-else></a>
                            </block>
                            <v
                                :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                :style="(style || '') + label.style"
                                v-else-if="label.labelType === 1"
                            >
                                {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                            </v>
                        </block>
                    </v>
                </v>
            </block>
        </v>
        <v class="adb">
            <v class="add">
                <v class="ep">
                    <text class="di">￥</text>
                    <text>{{ item.goodsPriceYuan }}</text>
                </v>
            </v>
            <!-- parse <template is="price-tags" :data="{item:item}"></template> -->
            <block name="price-tags" v-if="false">
                <v class="ot">
                    <v class="ou" v-for="(label, index) in item.showLabelVo.afterPriceLabelList" :key="index">
                        <v class="ov" v-if="index !== 0 && label.subLabelType !== 'custom'"></v>

                        <!-- parse <template is="label-base" :data="{label:label,__preClass:'__feeds-card-price-tags-item'}"></template> -->
                        <block name="label-base" v-if="false">
                            <br :data="label.templateDom" :externalClass="'__feeds-card-prom-tags-item'" v-if="label.labelType === 3" />
                            <block v-else-if="label.labelType === 2">
                                <a
                                    legalcatchtap
                                    @tap.native.stop.prevent="cG($event, { eventData: label.eventData, eventName: label.eventName, log: label.log })"
                                    :data-event-data="label.eventData"
                                    :data-event-name="label.eventName"
                                    :data-log="label.log"
                                    :externalStyle="label.style"
                                    :src="label.imgUrl"
                                    :vClass="'ns ' + (__imgClass ? __imgClass : '')"
                                    v-if="label.eventName"
                                ></a>
                                <a :externalStyle="label.style" :src="label.imgUrl" :vClass="'ns ' + (__imgClass ? __imgClass : '')" v-else></a>
                            </block>
                            <v
                                :class="('__feeds-card-prom-tags-item' ? '__feeds-card-prom-tags-item' : '') + ' nt'"
                                :style="(style || '') + label.style"
                                v-else-if="label.labelType === 1"
                            >
                                {{ item.showLabelVo.bottomBannerLabelList[0].text }}
                            </v>
                        </block>
                    </v>
                </v>
            </block>
        </v>
        <v class="a34">
            <v class="adg">
                <v class="fj" v-for="(img, index) in item.goodsPicList" :key="index">
                    <v class="e9">
                        <j>
                            <a mode="aspectFill" resizeWidth="212" :src="img.picUrl" vClass="o8"></a>
                        </j>
                        <a :src="playIcon" vClass="ea" v-if="img.type === feedsImgDisplayType.VIDEO_COVER_NO_ICON && img.picUrl"></a>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../e/b6/b';
import a from '../../e/bv/e';
var e = require('../../c');
(0, e.p)({
    p: {
        item: [3, {}],
        titleBottomBg: [0, ''],
        backgroundColor: [0, '']
    },
    d: {
        playIcon: (0, e.u)('wx/3138'),
        feedsImgDisplayType: e.a0
    }
});
</script>
<style>
.ns {
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 4rpx;
    margin-right: 8rpx;
}
.nt {
    border-radius: 4rpx;
    flex-wrap: nowrap;
    font-size: 22rpx;
    line-height: 1;
    margin-right: 8rpx;
    padding: 2rpx 4rpx;
    white-space: nowrap;
}
.nt,
.nu {
    align-items: center;
    display: flex;
    font-weight: 400;
    justify-content: center;
    position: relative;
}
.nu {
    background: #07c160;
    border-radius: 8rpx;
    font-family: PingFangSC-Regular;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 46rpx;
    margin-bottom: 24rpx;
    width: 100%;
}
.nu,
.nv {
    color: #fff;
}
.nv {
    align-items: center;
    background: #fa5151;
    border: 2rpx solid #fff;
    border-radius: 16rpx 16rpx 16rpx 0;
    display: flex;
    font-size: 20rpx;
    font-weight: 400;
    height: 32rpx;
    justify-content: center;
    line-height: 20rpx;
    position: absolute;
    right: 146rpx;
    top: -16rpx;
    width: 116rpx;
}
.on {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    position: relative;
    width: 100%;
}
.on .oo {
    bottom: 0;
    height: 2px;
    left: 0;
    position: absolute;
    right: 0;
}
.on .op {
    display: inline-block;
    position: relative;
    vertical-align: top;
}
.on .op .oq {
    align-items: center;
    display: flex;
    height: 100%;
    justify-content: center;
}
.on .or {
    align-items: center;
    background: linear-gradient(90deg, hsla(0, 0%, 100%, 0), #fff 38rpx);
    bottom: 0;
    color: #9c9c9c;
    display: inline-flex;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    font-weight: 400;
    padding-left: 52rpx;
    position: absolute;
    right: 0;
}
.on .or .os {
    flex-shrink: 0;
    height: 28rpx;
    width: 28rpx;
}
.on .or .fl {
    background: rgba(0, 0, 0, 0.08);
    flex-shrink: 0;
    height: 24rpx;
    margin: 0 15rpx;
    width: 2rpx;
}
.ot {
    flex: 1;
    flex-wrap: wrap;
    height: 32rpx;
    margin-top: 2rpx;
    overflow: hidden;
}
.ot,
.ot .ou {
    align-items: flex-start;
    display: flex;
}
.ot .ou {
    flex-shrink: 0;
    margin-bottom: 8rpx;
}
.ot .__feeds-card-price-tags-item {
    font-family: PingFangSC-Medium;
    font-size: 28rpx;
    font-weight: 500;
    margin-right: 0;
    padding-right: 8rpx;
}
.ot .__feeds-card-price-tags-item:not(:first-child) {
    padding-left: 8rpx;
}
.ot .ov {
    background-color: rgba(0, 0, 0, 0.16);
    height: 24rpx;
    transform: translateY(4rpx);
    width: 1px;
}
.ow {
    margin-bottom: -8rpx;
    margin-top: 18rpx;
}
.ow .ox {
    display: flex;
    flex-wrap: wrap;
    max-height: 76rpx;
    overflow: hidden;
}
.ow .ox .__feeds-card-prom-tags-item,
.ow .ox .ns {
    margin-bottom: 8rpx;
}
.__feeds-card-prom-tags-item {
    border: 1px solid rgba(255, 103, 34, 0.5);
    color: #ff6722;
}
.h- {
    margin-top: 25rpx;
}
.h-,
.r9 {
    padding: 0 24rpx;
}
.q1 {
    margin-top: 22rpx;
    padding-left: 24rpx;
}
.q1,
.q1 .q2 {
    align-items: center;
    display: flex;
}
.q1 .q2 {
    color: #07c160;
    font-size: 24rpx;
    line-height: 24rpx;
}
.q1 .q2 .q3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eefa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.q1 .q2::after {
    border-right: 1px solid rgba(0, 0, 0, 0.12);
    content: '';
    height: 20rpx;
    margin: 0 18rpx;
}
.q1 .q4 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
}
.adb {
    flex-wrap: wrap;
    margin-top: 16rpx;
    min-height: 44rpx;
    padding: 0 24rpx;
}
.adb,
.adb .add {
    align-items: center;
    display: flex;
}
.adb .add {
    flex-shrink: 0;
    margin-right: 8rpx;
}
.adb .ep {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 40rpx;
    line-height: 44rpx;
}
.adb .ep .di {
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.a34 {
    margin-top: 20rpx;
    padding: 0 24rpx;
}
.adg {
    column-gap: 8rpx;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}
.adg .fj .e9 {
    position: relative;
}
.adg .fj .e9 .o8 {
    border-radius: 8rpx;
    display: block;
    height: 212rpx;
    width: 212rpx;
}
.adg .fj .e9 .ea {
    height: 62rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 62rpx;
}
@import '@/d/i/a.css';
</style>
