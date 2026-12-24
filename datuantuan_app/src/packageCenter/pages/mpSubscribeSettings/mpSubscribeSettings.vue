<template>
    <view>
        <r style="display: contents">
            <el usePlace title="订阅通知设置"></el>
            <v class="c96" v-if="subscribeTipsBarVisible && showSubscribeGuide">
                <v class="c97">关注快团团公众号后可开启以下设置</v>
                <v class="c98">
                    <v @tap.native="handleSubscribeBtn" class="c99">
                        <e @onImpr="handleSubscribeTipsBarBtnImpr" :intersectionRatio="0.6" observerClass="ca2"></e>
                        关注
                    </v>
                    <v @tap.native="hideSubscribeTipsBar" class="c9_"></v>
                </v>
            </v>
            <v>
                <v class="ck-" v-for="(listItem, listIndex) in msgPushList" :key="listIndex">
                    <v>
                        <v class="c9-" v-for="(item, index) in listItem" :key="index">
                            <e @onImpr="handleSettingItemImpr" :extParams="item.extParams" :intersectionRatio="0.6" observerClass="ca2"></e>

                            <v class="ct7">
                                <v class="c_a">{{ ownSellRecord.nickname }}</v>
                                <v class="c_b">{{ item.accountDesc }}</v>
                            </v>

                            <v @tap.native="switchSupplyGroupPicker" class="c_c" v-if="item.accountId === HELP_SELL_INFORM_ID">
                                <v class="c_d">{{ subscribeAccept ? SUPPLY_GROUP_PUSH_TIME_RANGE[pickerFrequencyIdIdexMap[HELP_SELL_INFORM_ID]].name : '不开启' }}</v>
                                <v class="ev"></v>
                            </v>

                            <picker
                                @change="onPushTimeChange"
                                @tap.stop.prevent="handleSubscribe"
                                :data-account-id="item.accountId"
                                :disabled="showSubscribeGuide"
                                :range="PUSH_TIME_RANGE"
                                rangeKey="name"
                                :value="pickerFrequencyIdIdexMap[item.accountId]"
                                v-else-if="item.canSetFrequency"
                            >
                                <v class="c_c">
                                    <v class="c_d">{{ PUSH_TIME_RANGE[pickerFrequencyIdIdexMap[item.accountId]].name }}</v>
                                    <v class="ev"></v>
                                </v>
                            </picker>

                            <switch
                                @change="modifyMsgPushSetting"
                                @tap.stop.prevent="handleSubscribe"
                                :checked="item.needPush"
                                color="#07C160"
                                :data-account-id="item.accountId"
                                :disabled="showSubscribeGuide"
                                style="scale: 0.88"
                                v-else
                            ></switch>
                        </v>
                    </v>
                </v>
            </v>
            <c @close="handleCloseGuideDlg" v-if="guideDialogVisible">
                <v class="c_e">
                    <v class="t">关注快团团公众号</v>
                    <v class="d4">即可接受每日运营日报，新订单等通知</v>
                    <v @tap.native.stop.prevent="handleForwardArticle" class="btn">立即关注</v>
                </v>
            </c>
            <p slow @close="switchSupplyGroupPicker" :show="supplyGroupPickerShow">
                <v class="c_f" slot="body">
                    <v class="t">供货团长开团定时通知</v>
                    <v class="dl">为了避免打扰，在晚10点-早7点不做消息推送</v>
                    <picker-view @change="handlePickerViewChange" style="width: 100%; height: 336rpx" :value="[supplyGroupPickerIdx]">
                        <picker-view-column>
                            <v class="bu4" v-for="(item, index) in SUPPLY_GROUP_PUSH_TIME_RANGE" :key="index">{{ item.name }}</v>
                        </picker-view-column>
                    </picker-view>
                    <v class="s-">
                        <v @tap.native="switchSupplyGroupPicker" class="btn _">取消</v>
                        <v @tap.native="handleConfirmSupplyGroup" class="btn aa">确定</v>
                    </v>
                </v>
            </p>
            <d8
                @changeSubscribeGuide="changeSubscribeGuide($event, { tagId: 'subscribeGuide' })"
                @subscribeInfo="handleSubscribeInfo($event, { tagId: 'subscribeGuide' })"
                @updateLockSubStatus="updateLockSubStatus($event, { tagId: 'subscribeGuide' })"
                :checkTemplate="newGoodsIds"
                :guideSrc="imgUtil.getCDNImgURL('wx/b51b')"
                id="subscribeGuide"
                :triggerSubscribe="triggerSubscribe"
            ></d8>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var i = require('../../../@babel/runtime/w');
var t = require('../../../c');
var u = require('../../$/a5');
var s = require('../../c');
var r = require('../../$/fb');
var c = require('../../$/r');
var a = 4856667;
var n = 4861185;
var o = [
    {
        name: '不推送',
        value: -1
    },
    {
        name: '及时推送',
        value: 0
    },
    {
        name: '每5分钟推送1次',
        value: 300
    },
    {
        name: '每10分钟推送1次',
        value: 600
    },
    {
        name: '每30分钟推送1次',
        value: 1800
    },
    {
        name: '每60分钟推送1次',
        value: 3600
    }
];
var d = [
    {
        name: '不推送',
        value: -1
    },
    {
        name: '每30分钟推送1次',
        value: 1800
    },
    {
        name: '每1小时推送1次',
        value: 3600
    },
    {
        name: '每2小时推送1次',
        value: 7200
    }
];
var h = 'ktt_aggregate_help_sell_inform';
(0, u.p)({
    pageProperties: s.c5,
    mixins: [c.a, t.g0],
    data: {
        PUSH_TIME_RANGE: o,
        SUPPLY_GROUP_PUSH_TIME_RANGE: d,
        HELP_SELL_INFORM_ID: h,
        guideDialogVisible: false,
        supplyGroupPickerIdx: -1,
        msgPushList: [],
        subscribeTipsBarVisible: true,
        pickerFrequencyIdIdexMap: {},
        supplyGroupPickerShow: false,
        triggerSubscribe: false,
        subscribeAccept: false,
        SUBSCRIBE_STATUS: t.cl,
        newGoodsIds: t.h6
    },
    isShowSubscribeGuide: false,
    subscribeGuideComp: null,
    onLoad() {
        this.loadMsgPushSetting();
        this.initSubscribeAccept();
    },
    initSubscribeAccept: function () {
        var that = this;
        return (0, t.A)(t.F, function (i) {
            var { newGoodsTmpAccept: t } = i;
            that.setData({
                subscribeAccept: t
            });
        });
    },
    onShow() {
        this.getSubscribeInfo();
        if (this.hasShow) {
            this.checkSettingBackCaptainSubscribe();
        }
    },
    checkSettingBackCaptainSubscribe: (0, t._)(function () {
        var that = this;
        return (0, t.o)(
            function () {
                return (0, t.f)(that.settingBackCaptainSubscribeTrack(t.h6), function (i) {
                    if (void 0 !== i) {
                        var { supplyGroupPickerIdx: u } = that;
                        return (0, t.d)(
                            function () {
                                if (i) {
                                    return (0, t.D)(function () {
                                        if (that.isShowSubscribeGuide) {
                                            return (0, t.f)(
                                                that.modifyMsgPushSetting({
                                                    detail: {
                                                        accountId: h,
                                                        frequency: d[u].value
                                                    }
                                                }),
                                                function () {
                                                    that.switchSupplyGroupPicker();
                                                    var i = that.getSubscribeGuideComp();
                                                    if (i) {
                                                        i.switchGuidePanel();
                                                    }
                                                }
                                            );
                                        }
                                    });
                                }
                                if (-1 !== d[u].value) {
                                    that.modifyMsgPushSetting({
                                        detail: {
                                            accountId: h,
                                            frequency: -1
                                        }
                                    });
                                }
                            },
                            function () {
                                that.setData({
                                    subscribeAccept: i
                                });
                            }
                        );
                    }
                });
            },
            function (i) {
                that.$error({
                    msg: 'checkSettingBackCaptainSubscribe error',
                    e: i
                });
            }
        );
    }),
    getSubscribeGuideComp() {
        this.subscribeGuideComp || (this.subscribeGuideComp = this.zpSelectComponent('#subscribeGuide'));
        return this.subscribeGuideComp;
    },
    loadMsgPushSetting: (0, t._)(function () {
        var that = this;
        return (0, t.f)((0, s.c7)().catch(t.e), function (i) {
            if (i && i.success) {
                var { userPushMsgSettingVolist: t = [] } = i.result || {};
                var u = {};
                (t = t.filter((e) => [s.c6.ALL, s.c6.GROUP_COMMANDER].includes(e.dimension))).forEach((e) => {
                    var i = e.accountId === h ? d : o;
                    var t = i.findIndex((i) => i.value === e.frequency);
                    e.extParams = {
                        type: e.accountId,
                        frequency: i[t].value,
                        needPush: e.needPush
                    };
                    if (e.canSetFrequency) {
                        u[e.accountId] = e.needPush ? t : 0;
                    }
                });
                var r = {};
                t.forEach((e) => {
                    var { accountIdType: i } = e;
                    r[i] ? r[i].push(e) : (r[i] = [e]);
                });
                var c = Object.values(r);
                var a = u[h];
                that.setData({
                    msgPushList: c,
                    pickerFrequencyIdIdexMap: u,
                    supplyGroupPickerIdx: a
                });
            }
        });
    }),
    modifyMsgPushSetting: (0, t._)(function (e) {
        var that = this;
        that.$showLoading({
            mask: true,
            title: ''
        });
        var { accountId: r, frequency: c, value: a = false } = (0, t.g)(e);
        var o = (void 0 !== c && -1 !== c) || a;
        that.$click({
            page_el_sn: n,
            extParams: {
                type: r,
                needPush: o,
                frequency: c
            }
        });
        var d = {};
        if (void 0 !== c) {
            Object.assign(d, {
                frequency: c
            });
        }
        return (0, t.f)(
            (0, s.c8)({
                data: {
                    userPushMsgSettingVolist: [
                        i(
                            {
                                accountId: r,
                                needPush: o
                            },
                            d
                        )
                    ]
                }
            }).catch(t.e),
            function () {
                return (0, t.f)(that.loadMsgPushSetting(), function () {
                    that.$hideLoading();
                });
            }
        );
    }),
    getSubscribeInfo: (0, t._)(function () {
        var e = this._bI;
        return (0, t.f)(e && this._bI(r.M.PERSON_CENTER_GUIDE), function (e) {}, !e);
    }),
    onPushTimeChange(i) {
        var { value: u, accountId: s } = (0, t.g)(i);
        this.setData(e({}, 'pickerFrequencyIdIdexMap.' + s, u));
        this.modifyMsgPushSetting({
            detail: {
                accountId: s,
                frequency: o[u].value
            }
        });
    },
    getOrderRemindAccountId(e) {
        return (this.msgPushList.reduce((e, i) => (Array.isArray(i) ? e.concat(i) : e), []).find((i) => i.accountId === e) || {}).accountId;
    },
    handleSubscribeBtn() {
        this.$click({
            page_el_sn: a
        });
        this.handleSubscribe();
    },
    handleSubscribe() {
        if (this.showSubscribeGuide) {
            this.showGuideDialog();
        }
    },
    handleCloseGuideDlg() {
        this.$click({
            page_el_sn: 3101083
        });
        this.hideGuideDialog();
    },
    showGuideDialog() {
        this.setData({
            guideDialogVisible: true
        });
    },
    hideGuideDialog() {
        this.setData({
            guideDialogVisible: false
        });
    },
    handleForwardArticle() {
        this.$click({
            page_el_sn: 3101084
        });
        this.goToMpArticle();
        this.hideGuideDialog();
    },
    goToMpArticle() {
        this.$click({
            page_el_sn: 2641707
        });
        if (this._bK) {
            this._bK();
        }
    },
    hideSubscribeTipsBar() {
        this.setData({
            subscribeTipsBarVisible: false
        });
    },
    handleSubscribeTipsBarBtnImpr() {
        this.$impr({
            page_el_sn: a
        });
    },
    handleSettingItemImpr(e) {
        var { type: i, frequency: u, needPush: s } = (0, t.g)(e);
        this.$impr({
            page_el_sn: n,
            extParams: {
                type: i,
                frequency: u,
                needPush: s
            }
        });
    },
    switchSupplyGroupPicker() {
        var { pickerFrequencyIdIdexMap: e, supplyGroupPickerShow: i, subscribeAccept: t } = this;
        var u = !i;
        var s = {
            supplyGroupPickerShow: u
        };
        if (u) {
            s.supplyGroupPickerIdx = t ? e[h] : 0;
        }
        this.setData(s);
    },
    handleConfirmSupplyGroup: (0, t._)(function () {
        var that = this;
        var { supplyGroupPickerIdx: i, subscribeAccept: u } = that;
        return (0, t.D)(function () {
            if (u) {
                return (0, t.f)(
                    that.modifyMsgPushSetting({
                        detail: {
                            accountId: h,
                            frequency: d[i].value
                        }
                    }),
                    function () {
                        that.switchSupplyGroupPicker();
                    }
                );
            }
            that.showSubscribeGuide();
        });
    }),
    handlePickerViewChange(e) {
        var { value: i } = (0, t.g)(e);
        this.setData({
            supplyGroupPickerIdx: i[0]
        });
    },
    showSubscribeGuide() {
        this.setData({
            triggerSubscribe: !this.triggerSubscribe
        });
    },
    changeSubscribeGuide(e) {
        var { showSubscribeGuide: i } = (0, t.g)(e);
        this.isShowSubscribeGuide = i;
    },
    updateLockSubStatus: (0, t._)(function (e) {
        var that = this;
        var { isFollow: u } = (0, t.g)(e);
        return (0, t.D)(function () {
            if (u) {
                var { supplyGroupPickerIdx: e } = that;
                return (0, t.f)(
                    that.modifyMsgPushSetting({
                        detail: {
                            accountId: h,
                            frequency: d[e].value
                        }
                    }),
                    function () {
                        that.switchSupplyGroupPicker();
                        that.setData({
                            subscribeAccept: true
                        });
                    }
                );
            }
        });
    })
});
</script>
<style>
.ck- {
    background-color: #fff;
}
.ck-:not(:first-child) {
    margin-top: 24rpx;
}
.c96 {
    align-items: center;
    background: #fff9e4;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 24rpx 0 32rpx;
}
.c96 .c97 {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
}
.c96 .c98 {
    align-items: center;
    display: flex;
}
.c96 .c99 {
    background: var(--theme-color-green, #07c160);
    border-radius: 4rpx;
    color: #fff;
    font-size: 26rpx;
    line-height: 26rpx;
    padding: 10rpx 22rpx;
    position: relative;
}
.c96 .c9_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/954b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 24rpx;
    position: relative;
    width: 26rpx;
}
.c96 .c9_::after {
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
.c9- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 30rpx 32rpx;
    position: relative;
}
.c9-:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.c9- .ct7 {
    flex: 1;
    text-align: left;
}
.c9- .c_a {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-bottom: 18rpx;
}
.c9- .c_b {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
}
.c_c {
    align-items: center;
    display: flex;
    height: 70rpx;
}
.c_c .c_d {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 1;
}
.c_c .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c840.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.c_e {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: 360rpx;
    padding-top: 48rpx;
    width: 590rpx;
}
.c_e .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
}
.c_e .d4,
.c_e .t {
    line-height: 1;
    margin-bottom: 56rpx;
}
.c_e .d4 {
    color: #58595b;
    font-size: 30rpx;
}
.c_e .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 502rpx;
}
.ca2 {
    opacity: 0;
    position: absolute;
    width: 1rpx !important;
}
.c_f {
    background-color: #fff;
    line-height: 1;
    padding-bottom: 128rpx;
    padding-top: 32rpx;
}
.c_f .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 500;
    margin-bottom: 16rpx;
}
.c_f .dl,
.c_f .t {
    text-align: center;
}
.c_f .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-bottom: 32rpx;
}
.c_f .bu4 {
    height: 112rpx;
    line-height: 34px;
    text-align: center;
}
.c_f .s- {
    display: flex;
    justify-content: center;
    margin-top: 80rpx;
}
.c_f .s- .btn {
    border-radius: 4px;
    height: 76rpx;
    line-height: 76rpx;
    text-align: center;
    width: 232rpx;
}
.c_f .s- .btn._ {
    background-color: #f2f2f2;
    color: #07c160;
    margin-right: 32rpx;
}
.c_f .s- .btn.aa {
    background-color: #07c160;
    color: #fff;
}
</style>
