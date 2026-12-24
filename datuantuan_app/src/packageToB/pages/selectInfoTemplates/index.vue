<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择消息模板"></el>
            <v class="gu5">
                <v class="gu6" v-if="receiveInformTemplate && receiveInformTemplate.customTemplateId">
                    <v
                        @tap.native="handleSelect($event, { templateId: receiveInformTemplate.customTemplateId, type: 'receive' })"
                        :data-template-id="receiveInformTemplate.customTemplateId"
                        data-type="receive"
                    >
                        <v class="l_">
                            <v :class="'gu ' + (receiveInformTemplate.customTemplateId === selectedTemplateId ? 'lz' : '')"></v>
                            <v class="t">{{ receiveInformTemplate.title }}</v>
                        </v>
                    </v>
                    <v class="dl" v-if="receiveInformTemplate.example">{{ receiveInformTemplate.example }}</v>
                </v>
                <v class="gu6">
                    <v
                        @tap.native="handleSelect($event, { templateId: pickUpInformTemplate.customTemplateId, type: 'pickUp' })"
                        :data-template-id="pickUpInformTemplate.customTemplateId"
                        data-type="pickUp"
                    >
                        <v class="l_">
                            <v :class="'gu ' + (pickUpInformTemplate.customTemplateId === selectedTemplateId ? 'lz' : '')"></v>
                            <v class="t">{{ pickUpInformTemplate.title }}</v>
                        </v>
                        <v class="ah-">
                            <v @tap.native="handleShowPickUpTimeDialog" class="h7" v-if="expressType === expressTypeConstant.mention">
                                <v class="bru">选择提货时间</v>
                                <v class="gu7">
                                    <text class="c7y">{{ pickUpTimeText }}</text>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="dl" v-if="pickUpInformTemplate.example">{{ pickUpInformTemplate.example }}</v>
                </v>
                <v class="gu6">
                    <v
                        @tap.native="handleSelect($event, { templateId: delayInformTemplate.customTemplateId, type: 'delayInform' })"
                        :data-template-id="delayInformTemplate.customTemplateId"
                        data-type="delayInform"
                    >
                        <v class="l_">
                            <v :class="'gu ' + (delayInformTemplate.customTemplateId === selectedTemplateId ? 'lz' : '')"></v>
                            <v class="t">{{ delayInformTemplate.title }}</v>
                        </v>
                        <v class="ah-">
                            <v @tap.native="handleShowDialog" class="h7" v-if="expressType === expressTypeConstant.mention">
                                <v class="bru">预计到货时间</v>
                                <v class="gu7">
                                    <text class="c7y">{{ dealyDeliverText }}</text>
                                    <v class="d"></v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="dl" v-if="delayInformTemplate.example">{{ delayInformTemplate.example }}</v>
                </v>
                <v class="custom-template-container">
                    <e
                        @onImpr="onCustomTemplateImpr($event, { templateId: item.customTemplateId })"
                        :data-template-id="item.customTemplateId"
                        v-for="(item, index) in customTemplateList"
                        :key="index"
                    >
                        <v class="gu6">
                            <v
                                @tap.native="handleSelect($event, { index, templateId: item.customTemplateId, type: TEMPLATE_TYPE.CUSTOM })"
                                :data-index="index"
                                :data-template-id="item.customTemplateId"
                                :data-type="TEMPLATE_TYPE.CUSTOM"
                            >
                                <v class="l_">
                                    <v :class="'gu ' + (item.customTemplateId === selectedTemplateId ? 'lz' : '')"></v>
                                    <v class="t ad2">{{ item.title }}</v>
                                    <v class="cl5" v-if="!$isGroupAdmin">
                                        <v @tap.native.stop.prevent="handleEditCustomTemplate($event, { item })" class="btn ap2" :data-item="item">修改</v>
                                        <v @tap.native.stop.prevent="handleDeleteCustomTemplate($event, { item })" class="btn b34" :data-item="item">删除</v>
                                    </v>
                                </v>
                            </v>
                            <v class="dl" v-if="item.example">
                                <text :class="idx === 1 ? 'd1' : ''">{{ item.example }}</text>
                            </v>
                        </v>
                    </e>
                </v>
                <e @onImpr="onAddCustomTemplateBtnImpr" v-if="noticeChannel === NOTIFACTION_TYPE.SERVICE && customTemplateList.length < CUSTOM_TEMPLATE_LIMIT && !$isGroupAdmin">
                    <button @tap="handleCreateCustomTemplate" class="gu8">
                        <v class="ax3"></v>
                        <v>添加自定义模板</v>
                    </button>
                </e>
                <t :deltaHeight="140"></t>
                <v @tap.native="submit" class="ckr">
                    <v class="gu9">确定</v>
                    <t></t>
                </v>
            </v>
            <u9
                noYearWithNoon
                @close="handleClosePickUpTimeDialog"
                @submit="handleSubmitPickUpTime"
                :dialogScrollViewHeight="pickUpScrollViewHeight"
                :endDate="endDate"
                :isCustomTime="isCustomTimePickUp"
                :quickSelectTime="pickUpTimeText"
                :show="showPickUpTimeDialog"
                :showCustomTime="showCustomTime"
                :startDate="startDate"
                :timeList="pickUpTimeList"
                :title="PICK_UP_TITLE"
            ></u9>
            <u9
                noYearWithNoon
                @close="handleCloseDialog"
                @submit="handleSubmitSelectedTime"
                :dialogScrollViewHeight="deliverScrollViewHeight"
                :endDate="delayEndDate"
                :isCustomTime="isCustomTimeDelayPickUp"
                :quickSelectTime="dealyDeliverText"
                :show="showTimeDialog"
                :showCustomTime="showDelayCustomTime"
                :startDate="delayStartDate"
                :timeList="delayTimeList"
                :title="DELAY_TITLE"
            ></u9>
            <u8
                @close="hideCustomTemplateDialog"
                @submit="handleOperateCustomTemplate"
                :editType="curCustomTemplateEditType"
                :templateContent="templateContent"
                :templateName="templateName"
                v-if="customTemplateDialogVisible"
            ></u8>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var s = require('../../c');
var l = {
    SELECT_FIRST_TEMPLATE: 3714197,
    SELECT_SECOND_TEMPLATE: 3714198,
    SELECT_SECOND_TEMPLATE_TIME: 3714199,
    CONFIRM: 3714200,
    IMPR: 3714195
};
var m = {
    SELECT_FIRST_TEMPLATE: 3714314,
    SELECT_FIRST_TEMPLATE_TIME: 3714315,
    SELECT_SECOND_TEMPLATE: 3714316,
    SELECT_SECOND_TEMPLATE_TIME: 3714317,
    CONFIRM: 3717648,
    IMPR: 3714196
};
var { store: o = {} } = getApp();
var {
    main: { systemInfo: p }
} = o.getState && o.getState();
var T = p.windowHeight;
(0, i.p)({
    pageProperties: s.dE,
    data: {
        collectionNo: '',
        expressType: null,
        NOTIFACTION_TYPE: s.aH,
        noticeChannel: s.aH.SERVICE,
        shipStatus: s.dF.UNSHIPPED,
        dealyDeliverText: '暂不确定',
        pickUpTimeText: '随时',
        selectedTemplateId: '',
        receiveInformTemplate: {},
        pickUpInformTemplate: {},
        delayInformTemplate: {},
        delayTimeList: s.dG,
        DELAY_TITLE: s.dH,
        pickUpTimeList: s.dI,
        PICK_UP_TITLE: s.dJ,
        showTimeDialog: false,
        showPickUpTimeDialog: false,
        goodsNameTemplate: '',
        isCustomTimePickUp: false,
        isCustomTimeDelayPickUp: false,
        startDate: null,
        endDate: null,
        delayStartDate: null,
        delayEndDate: null,
        showCustomTime: false,
        showDelayCustomTime: false,
        pickUpScrollViewHeight: 400,
        deliverScrollViewHeight: 448,
        expressTypeConstant: a.bE,
        trackingInfo: {},
        CUSTOM_TEMPLATE_LIMIT: 10,
        TEMPLATE_TYPE: s.dK,
        confirmDeleteDialogVisible: false,
        customTemplateDialogVisible: false,
        curCustomTemplateEditType: s.dD.CREATE,
        customTemplateList: [],
        templateName: '',
        templateContent: '',
        customTemplateId: ''
    },
    onLoad(e) {
        var { collectionNo: t, expressType: i, noticeChannel: s } = e || {};
        this.setData(
            {
                collectionNo: t,
                expressType: parseInt(i, 10),
                noticeChannel: parseInt(s, 10),
                trackingInfo: parseInt(i, 10) === a.bE.mention ? m : l
            },
            () => {
                this.initData();
                this.setData({
                    pickUpScrollViewHeight: 2 * T * 0.7 - 108 - 138
                });
                (0, a.aq)({
                    page_el_sn: this.trackingInfo.IMPR
                });
            }
        );
    },
    onUnload() {
        a.J.cancel(169);
    },
    onCustomTemplateImpr(e) {
        var { templateId: t } = (0, a.g)(e);
        var i = this.getCustomTemplatePageElSn();
        if (i) {
            this.$impr({
                page_el_sn: i,
                extParams: {
                    custom_id: t
                }
            });
        }
    },
    onCustomTemplateClick(e) {
        var { templateId: t } = (0, a.g)(e);
        var i = this.getCustomTemplatePageElSn();
        if (i) {
            this.$click({
                page_el_sn: i,
                extParams: {
                    custom_id: t
                }
            });
        }
    },
    onAddCustomTemplateBtnImpr() {
        var e = this.getAddCustomTemplateBtnPageElSn();
        if (e) {
            this.$impr({
                page_el_sn: e
            });
        }
    },
    onAddCustomTemplateBtnClick() {
        var e = this.getAddCustomTemplateBtnPageElSn();
        if (e) {
            this.$click({
                page_el_sn: e
            });
        }
    },
    getCustomTemplatePageElSn() {
        return this.expressType === a.bE.mention ? 4436609 : 4436437;
    },
    getAddCustomTemplateBtnPageElSn() {
        return this.expressType === a.bE.mention ? 4436608 : 4436414;
    },
    initData() {
        var that = this;
        a.J.listen(
            169,
            (0, a._)(function (t) {
                if (void 0 === t) {
                    t = {};
                }
                var { templateData: i } = t;
                that.setData({
                    goodsNameTemplate: i.goodsNameTemplate
                });
                return (0, a.f)(that.getTemplatesInfo(), function () {
                    that.setDefaultCheck(i);
                });
            })
        );
    },
    getTemplatesInfo: (0, a._)(function () {
        var that = this;
        return (0, a.G)(
            (0, a.o)(function () {
                var { collectionNo: i, noticeChannel: l, expressType: m, shipStatus: o, goodsNameTemplate: p, dealyDeliverText: T, pickUpTimeText: n } = that;
                return (0, a.f)(
                    (0, a.b)(
                        t(
                            t({}, s.aI),
                            {},
                            {
                                data: {
                                    activityNo: i,
                                    shipStatus: o,
                                    noticeChannel: l,
                                    page: 1,
                                    size: 1,
                                    expressType: m
                                }
                            }
                        )
                    ),
                    function (a) {
                        var { result: i = {} } = a;
                        var m = i.informTemplates || [];
                        if (m.length > 0) {
                            var o = {
                                customTemplateList: []
                            };
                            m.forEach((e, a) => {
                                var i = /{goodsNamesAndQuantity}/g;
                                var m = /{predictTime}/g;
                                var r = /{siteName}/g;
                                var c = /{noticeMessage}/g;
                                var d = e.example;
                                if (i.test(d)) {
                                    l === s.aH.SERVICE ? (d = d.replace(i, '')) : l === s.aH.MESSAGE && (d = d.replace(i, p.slice(0, 8)));
                                }
                                if (r.test(d)) {
                                    d = d.replace(r, '自提点');
                                }
                                var u = [];
                                if (m.test(d)) {
                                    (u = d.replace(m, '#').split('#')).splice(1, 0, T);
                                    d = u.join('');
                                }
                                if (c.test(d)) {
                                    (u = d.replace(c, '#').split('#')).splice(1, 0, n);
                                    d = u.join('');
                                }
                                var h = t(
                                    t({}, e),
                                    {},
                                    {
                                        example: d,
                                        exampleArr: u,
                                        isChecked: false
                                    }
                                );
                                0 === a
                                    ? (o.pickUpInformTemplate = h)
                                    : 1 === a
                                    ? (o.delayInformTemplate = h)
                                    : 2 === a && h.customTemplateId === s.aX
                                    ? (o.receiveInformTemplate = h)
                                    : o.customTemplateList.push(h);
                            });
                            that.setData(o);
                        }
                    }
                );
            }, a.q)
        );
    }),
    setDefaultCheck(e) {
        var { selectedTemplateId: t } = e || {};
        this.setData({
            selectedTemplateId: t
        });
    },
    handleSelect(e) {
        var { type: t, templateId: i } = (0, a.g)(e);
        var { trackingInfo: l } = this;
        t === s.dK.CUSTOM
            ? this.onCustomTemplateClick(e)
            : (0, a.y)({
                  page_el_sn: t === s.dK.PICK_UP ? l.SELECT_FIRST_TEMPLATE : l.SELECT_SECOND_TEMPLATE
              });
        this.setData({
            selectedTemplateId: i
        });
    },
    handleCloseDialog() {
        this.setData({
            showTimeDialog: false
        });
    },
    handleShowDialog() {
        (0, a.y)({
            page_el_sn: this.trackingInfo.SELECT_SECOND_TEMPLATE_TIME
        });
        this.setData({
            showTimeDialog: true
        });
    },
    handleClosePickUpTimeDialog() {
        this.setData({
            showPickUpTimeDialog: false
        });
    },
    handleShowPickUpTimeDialog() {
        (0, a.y)({
            page_el_sn: this.trackingInfo.SELECT_FIRST_TEMPLATE_TIME
        });
        this.setData({
            showPickUpTimeDialog: true
        });
    },
    handleSubmitPickUpTime(e) {
        var { value: t, isCustomTime: i, timeList: s, startDate: l, endDate: m, showCustomTime: o } = (0, a.g)(e);
        var { pickUpInformTemplate: p } = this;
        var { exampleArr: T } = p || {};
        if (null == T ? void 0 : T.length) {
            T[1] = t;
            Object.assign(p, {
                exampleArr: T,
                example: T.join('')
            });
        }
        this.setData({
            pickUpTimeText: t,
            showPickUpTimeDialog: false,
            pickUpInformTemplate: p,
            pickUpTimeList: s,
            isCustomTimePickUp: i,
            startDate: l,
            endDate: m,
            showCustomTime: o
        });
    },
    handleSubmitSelectedTime(e) {
        var { value: t, isCustomTime: i, timeList: s, startDate: l, endDate: m, showCustomTime: o } = (0, a.g)(e);
        var { delayInformTemplate: p } = this;
        var { exampleArr: T } = p || {};
        if (null == T ? void 0 : T.length) {
            T[1] = t;
            Object.assign(p, {
                exampleArr: T,
                example: T.join('')
            });
        }
        this.setData({
            dealyDeliverText: t,
            showTimeDialog: false,
            delayInformTemplate: p,
            isCustomTimeDelayPickUp: i,
            delayTimeList: s,
            delayStartDate: l,
            delayEndDate: m,
            showDelayCustomTime: o
        });
    },
    showConfirmDeleteDialog() {
        this.setData({
            confirmDeleteDialogVisible: true
        });
    },
    hideConfirmDeleteDialog() {
        this.setData({
            confirmDeleteDialogVisible: false
        });
    },
    handleCreateCustomTemplate(e) {
        this.onAddCustomTemplateBtnClick();
        this.resetCustomTemplate();
        this.setData({
            curCustomTemplateEditType: s.dD.CREATE
        });
        this.showCustomTemplateDialog();
    },
    handleEditCustomTemplate(e) {
        var { item: t = {} } = (0, a.g)(e);
        var { title: i = '', example: l = '', customTemplateId: m = '' } = t || {};
        this.setData({
            templateName: i,
            templateContent: l,
            customTemplateId: m,
            curCustomTemplateEditType: s.dD.EDIT
        });
        this.showCustomTemplateDialog();
    },
    handleDeleteCustomTemplate(e) {
        var { item: t = {} } = (0, a.g)(e);
        var { customTemplateId: i = '' } = t || {};
        uni.showModal({
            title: '确定删除该模版',
            confirmColor: '#07C160',
            cancelColor: '#9C9C9C',
            success: (e) => {
                if (e.confirm) {
                    this.setData({
                        customTemplateId: i,
                        curCustomTemplateEditType: s.dD.DELETE
                    });
                    this.handleOperateCustomTemplate();
                }
            }
        });
    },
    showCustomTemplateDialog() {
        this.setData({
            customTemplateDialogVisible: true
        });
    },
    hideCustomTemplateDialog() {
        this.setData({
            customTemplateDialogVisible: false
        });
    },
    operateCustomNoticeTemplate: (0, a._)(function (e) {
        var { title: t, content: i, customTemplateId: l } = void 0 === e ? {} : e;
        return (0, a.f)(
            (0, s.dL)({
                data: {
                    noticeChannel: s.aH.SERVICE,
                    operation: this.curCustomTemplateEditType,
                    expressType: this.expressType,
                    title: t,
                    content: i,
                    customTemplateId: l
                }
            }).catch(a.e),
            function (e) {
                var { success: t, result: a = {} } = e || {};
                if (e && t) {
                    return a;
                }
            }
        );
    }),
    handleOperateCustomTemplate(t) {
        var that = this;
        var { templateName: l, templateContent: m } = (0, a.g)(t);
        var { customTemplateId: o = '', curCustomTemplateEditType: p } = this;
        this.operateCustomNoticeTemplate({
            title: l,
            content: m,
            customTemplateId: o
        }).then(
            (0, a._)(function (t) {
                if (t) {
                    return (0, a.f)(that.getTemplatesInfo(), function () {
                        var t = '添加成功';
                        if (p === s.dD.CREATE) {
                            t = '添加成功';
                            that.setData(e({}, 'customTemplateList[' + (that.customTemplateList.length - 1) + '].isChecked', true));
                        } else if (p === s.dD.EDIT) {
                            var l;
                            that.customTemplateList.find((e, t) => e.customTemplateId === o && (l = t));
                            t = '保存成功';
                            that.setData(e({}, 'customTemplateList[' + l + '].isChecked', true));
                        } else {
                            if (p === s.dD.DELETE) {
                                t = '删除成功';
                                that.setData({
                                    'pickUpInformTemplate.isChecked': true
                                });
                                a.J.trigger(199, {
                                    customTemplate: {}
                                });
                            }
                        }
                        that.resetCustomTemplate();
                        (0, a.h)({
                            title: t,
                            icon: 'none'
                        });
                    });
                }
            })
        );
    },
    resetCustomTemplate() {
        this.setData({
            templateName: '',
            templateContent: '',
            customTemplateId: '',
            curCustomTemplateEditType: ''
        });
    },
    submit() {
        var {
            delayInformTemplate: e,
            pickUpInformTemplate: i,
            receiveInformTemplate: s,
            dealyDeliverText: l = '',
            pickUpTimeText: m = '',
            trackingInfo: o,
            customTemplateList: p,
            selectedTemplateId: T
        } = this;
        (0, a.y)({
            page_el_sn: o.CONFIRM
        });
        var n = null;
        if (T === s.customTemplateId) {
            n = s;
        }
        if (T === i.customTemplateId) {
            n = i;
        }
        if (T === e.customTemplateId) {
            n = e;
        }
        n || (n = t({}, p.find((e) => e.customTemplateId === T) || {}));
        a.J.trigger(168, {
            templateData: {
                dealyDeliverText: l,
                pickUpTimeText: m,
                selectedTemplate: n,
                selectedTemplateId: T
            }
        });
        (0, a.dy)();
    }
});
</script>
<style>
.gu5 {
    position: relative;
}
page {
    background-color: #fff;
}
button,
button::after {
    border: none;
    margin: 0;
}
.gu6 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 12rpx;
    margin: 0 24rpx 24rpx;
}
.gu6:first-of-type {
    margin-top: 24rpx;
}
.gu6 .l_ {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx 24rpx;
    position: relative;
}
.gu6 .l_ .gu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/484e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 16rpx;
    width: 40rpx;
}
.gu6 .l_ .lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
}
.gu6 .l_ .t {
    color: #151516;
    font-size: 32rpx;
    line-height: 40rpx;
}
.gu6 .l_ .t.ad2 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 400rpx;
}
.gu6 .l_ .cl5 {
    align-items: center;
    display: flex;
    position: absolute;
    right: 24rpx;
    top: 50%;
    transform: translate(0, -50%);
}
.gu6 .l_ .cl5 .btn {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 26rpx;
    line-height: 1;
    padding: 10rpx;
}
.gu6 .l_ .cl5 .b34 {
    margin-left: 24rpx;
}
.gu6 .h7 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    margin-left: 76rpx;
    padding: 28rpx 24rpx 28rpx 0;
}
.gu6 .h7 .bru {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
}
.gu6 .h7 .gu7 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 40rpx;
}
.gu6 .h7 .gu7 .c7y {
    height: 40rpx;
    max-width: 400rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gu6 .h7 .gu7 .d {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/c941.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 12rpx;
    width: 24rpx;
}
.gu6 .dl {
    color: #58595b;
    font-size: 26rpx;
    line-height: 36rpx;
    padding: 30rpx 24rpx 30rpx 76rpx;
}
.gu8 {
    align-items: center;
    background-color: initial;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: center;
    margin: 24rpx;
}
.gu8 .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8cb8.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-right: 12rpx;
    width: 26rpx;
}
.ckr {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx 32rpx;
    position: fixed;
}
.ckr .gu9 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    width: 686rpx;
}
</style>
