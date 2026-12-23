<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" :title="pageText.pageTitle || '反馈与建议'"></el>
            <v @touchend.native="$onPageViewTouchEnd" class="cb8">
                <block v-if="activeType.title">
                    <v class="fl8" v-if="submitSuccess">
                        <v class="fl9"></v>
                        <v class="apm"></v>
                        <v class="cvo">提交成功!</v>
                        <v class="cvp">感谢您的建议，我们将持续为您改进</v>
                        <v @tap.native="handleComplete" class="lm">完成</v>
                        <e useNew @onImpr="handleListEntryImpr">
                            <v @tap.native="forwardFeedBackList" class="fl-">
                                查看反馈记录
                                <v class="ev"></v>
                            </v>
                        </e>
                        <v class="fl_"></v>
                    </v>
                    <block v-else>
                        <v class="flu" v-if="allowOrderSelect">
                            <v class="b4s">
                                <v class="baf">
                                    <block v-if="!selectOrderInfo.parentOrderSn">选择</block>
                                    你要{{ pageText.typeKeyWord }}的订单
                                </v>
                                <v @tap.native="openOrderSelectPanel" class="flv" v-if="selectOrderInfo.parentOrderSn">
                                    <v class="dzj"></v>
                                    更换订单
                                </v>
                            </v>
                            <qm externalClass="a6h" :orderInfo="selectOrderInfo" v-if="selectOrderInfo.parentOrderSn"></qm>
                            <v class="flw" v-else>
                                <v @tap.native="openOrderSelectPanel" class="flx">去选订单</v>
                            </v>
                        </v>
                        <v @tap.native="switchComplaintReasonPanel" class="des" v-if="activeType.code === FEED_BACK_CODE_MAP.SERVICE_COMPLAINT">
                            <v class="b9f">投诉原因</v>
                            <v class="ep8">
                                <v v-if="activeTimeText">{{ activeTimeText }}</v>
                                <v class="v4" v-else>{{ selectedComplaintReason || '请选择' }}</v>
                            </v>
                            <v class="ep9 d"></v>
                        </v>
                        <v class="bs7">
                            <v class="t">{{ pageText.descTitle }}</v>
                            <v class="flz">{{ feedBackDesc.length }}/{{ MAX_DESC_LEN }}</v>
                        </v>
                        <v class="dd">
                            <v class="fl0" v-if="subTypes && subTypes.length">
                                <v
                                    @tap.native="handleSubTypeChange($event, { typeInfo: item })"
                                    :class="'fl1 ' + (activeSubType.code === item.code ? 'lz' : '')"
                                    :data-type-info="item"
                                    v-for="(item, index) in subTypes"
                                    :key="index"
                                >
                                    {{ item.subType }}
                                </v>
                            </v>
                            <v class="aq6">
                                <textarea
                                    autoHeight
                                    disableDefaultPadding
                                    @blur="handleDescChange"
                                    @input="handleDescChange"
                                    class="aq7"
                                    :cursorSpacing="80"
                                    :maxlength="MAX_DESC_LEN"
                                    :placeholder="pageText.descPlaceholder"
                                    placeholderClass="b4a"
                                    :value="feedBackDesc"
                                ></textarea>
                            </v>
                            <ee
                                addTitle="相关截图"
                                @addImage="addThumbnail"
                                @deleteGallery="deleteThumbnail"
                                @onGalleryUrlChange="handleGalleryUrlChange"
                                :galleryUrl="imageUrls"
                                :grap="24"
                                imgClass="doe"
                                itemClass="img-item-class"
                                :itemBorderRadius="8"
                                :itemHeight="212"
                                :itemWidth="212"
                            ></ee>
                        </v>
                        <v class="bs7">
                            <v class="t">
                                联系方式
                                <text class="fly">(选填，便于我们与您联系)</text>
                            </v>
                        </v>
                        <v class="fl2">
                            <v class="fl3">
                                <v class="fl4">联系人</v>
                                <v class="fl5">
                                    <f3
                                        customInput
                                        focus
                                        @input="handleContactChange($event, { key: 'contact' })"
                                        :cursorSpacing="12"
                                        data-key="contact"
                                        :inputValue="contact"
                                        inputareaClass="fl6"
                                        :maxlength="20"
                                        placeholder="请输入我们称呼您的方式"
                                        placeholderStyle="color:#9c9c9c"
                                    ></f3>
                                </v>
                            </v>
                            <v class="fl3">
                                <v class="fl4">联系电话</v>
                                <v class="fl5">
                                    <f3
                                        customInput
                                        focus
                                        @input="handleContactChange($event, { key: 'mobile' })"
                                        :cursorSpacing="12"
                                        data-key="mobile"
                                        :inputValue="mobile"
                                        inputareaClass="fl6"
                                        :maxlength="30"
                                        placeholder="请输入您的联系电话"
                                        placeholderStyle="color:#9c9c9c"
                                    ></f3>
                                </v>
                            </v>
                        </v>
                        <e useNew @onImpr="handleListEntryImpr" v-if="false">
                            <v @tap.native="forwardFeedBackList" class="fl7">
                                查看反馈记录
                                <v class="ev"></v>
                            </v>
                        </e>
                        <v class="zu">
                            <t></t>
                        </v>
                        <v class="fe">
                            <e useNew :log="tracking.SUBMIT_BTN">
                                <v @tap.native="submit" class="lf">提交</v>
                            </e>
                            <t></t>
                        </v>
                    </block>
                </block>
                <block v-else>
                    <v class="fma">选择反馈的问题类型</v>
                    <v class="fmb">
                        <v @tap.native="handleTypeChange($event, { typeInfo: item })" class="fl1" :data-type-info="item" v-for="(item, index) in feedBackTypes" :key="index">
                            <v class="dl5">
                                <v class="mb">{{ item.title }}</v>
                                <v class="fmc">{{ item.desc }}</v>
                            </v>

                            <v class="ev"></v>
                        </v>
                    </v>
                    <v class="fmd">
                        <v @tap.native="forwardFeedBackList" class="a2y">反馈记录</v>
                        <v @tap.native="forwardOfficialCustomer" class="a2y">官方客服</v>
                    </v>
                    <t></t>
                </block>
                <ql
                    :activityNo="activityNo"
                    @close="closeOrderSelectPanel"
                    @confirm="onSelectOrderChange"
                    :preSelectedOrderSn="selectOrderInfo.parentOrderSn"
                    :show="showOrderSelectPanel"
                    :typeKeyWord="pageText.typeKeyWord"
                ></ql>
                <an id="_wxModal"></an>
            </v>
            <p slow @close="switchComplaintReasonPanel" :show="showComplaintReasonPanel" title="选择投诉原因" v-if="activeType.code === FEED_BACK_CODE_MAP.SERVICE_COMPLAINT">
                <v class="fme" slot="body">
                    <scroll-view scrollY style="height: 70vh">
                        <block v-for="(item, index) in reasonVOList" :key="index">
                            <v class="t">{{ item.category }}</v>

                            <v class="item-wrap">
                                <v
                                    @tap.native="handleSelectComplaintReason($event, { item: subItem })"
                                    class="item"
                                    :data-item="subItem"
                                    v-for="(subItem, index1) in item.reasonList"
                                    :key="index1"
                                >
                                    {{ subItem.reason }}
                                </v>
                            </v>
                        </block>
                    </scroll-view>
                    <t></t>
                </v>
            </p>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var i = require('../../$/a5');
var n = require('../../c');
var r = {
    SUBMIT_BTN: 5470482,
    FEED_BACK_LIST_ENTRY: 5470483
};
var s = t(t({}, 0, '已有申请在审核中'), 1, '申请已通过，无需再次申请');
(0, i.p)({
    pageProperties: n.aC,
    data: {
        tracking: r,
        feedBackTypes: (0, a.dB)(n.aH),
        MAX_DESC_LEN: n.aD,
        MIN_DESC_LEN: n.aE,
        FEED_BACK_ID_MAP: n.aF,
        FEED_BACK_CODE_MAP: n.aG,
        DEFAULT_GOODS_IMG: (0, a.ed)(),
        activeType: {
            code: '',
            title: ''
        },
        allowOrderSelect: false,
        subTypes: [],
        activeSubType: {
            code: '',
            subType: ''
        },
        feedBackDesc: '',
        imageUrls: [],
        contact: '',
        mobile: '',
        pageText: {
            pageTitle: ''
        },
        submitSuccess: false,
        showOrderSelectPanel: false,
        selectOrderInfo: {
            parentOrderSn: ''
        },
        ownerUserNo: '',
        showComplaintReasonPanel: false,
        selectedComplaintReason: '',
        reasonVOList: [],
        selectedComplaintCode: -1
    },
    onLoad: (0, a._)(function () {
        this.initQuery();
        return (0, a.f)();
    }),
    initQuery() {
        this.setData({
            activityNo: this.$query.collection_activity_no || null,
            ownerUserNo: this.$query.owner_user_no
        });
        var { activityNo: e, ownerUserNo: t, feedBackTypes: a } = this;
        if (!e || !t) {
            var i = a.findIndex((e) => e.id === n.aF.INFRINGEMENT);
            if (i > -1) {
                a.splice(i, 1);
                this.setData({
                    feedBackTypes: a
                });
            }
        }
    },
    checkInfringementComplaintStatus: (0, a._)(function () {
        var that = this;
        var { activityNo: i } = that;
        if (i) {
            return (0, a.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, n.aI),
                            {},
                            {
                                data: {
                                    activityNo: i
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (e) {
                    e = e || {};
                    var { existComplaintRecord: a, brandComplaintApprovalVo: i = {} } = e;
                    if (!a) {
                        return false;
                    }
                    var { approvalStatus: n } = i;
                    var r = s[n];
                    return (
                        !!r &&
                        (that.$showToast({
                            title: r,
                            icon: 'none'
                        }),
                        true)
                    );
                }
            );
        }
    }),
    handleTypeChange: (0, a._)(function (e) {
        var t = false;
        var that = this;
        var { title: r, code: s, pageText: o, subTypes: l = [], allowOrderSelect: c = false, id: d } = (0, a.g)(e, 'typeInfo') || {};
        return (0, a.d)(
            function () {
                if (n.aF.INFRINGEMENT === d) {
                    return (0, a.f)(that.checkInfringementComplaintStatus(), function (e) {
                        if (e) {
                            t = true;
                        } else {
                            if (that.$getCurrentProxyUserNo()) {
                                var n = that.$showToast({
                                    title: '管理员无权限操作，请切换至创建者账号'
                                });
                                t = true;
                                return n;
                            }
                            var { activityNo: r, ownerUserNo: s } = that;
                            (0, a.T)({
                                pageName: 'ktt_infringement_complaint_review',
                                params: {
                                    collection_activity_no: r,
                                    owner_user_no: s
                                }
                            });
                            t = true;
                        }
                    });
                }
                if (s === n.aG.SERVICE_COMPLAINT) {
                    that.queryComplaintReason();
                }
            },
            function (e) {
                if (t) {
                    return e;
                }
                if (s !== that.activeType.code) {
                    that.setData({
                        activeType: {
                            code: s,
                            title: r
                        },
                        allowOrderSelect: c,
                        subTypes: l,
                        activeSubType: {
                            code: '',
                            subType: ''
                        },
                        pageText: o,
                        showOrderSelectPanel: c
                    });
                }
            }
        );
    }),
    queryComplaintReason: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.$baseRequest(e({}, n.aJ)).catch(a.e), function (e) {
            var { reasonVOList: a = {} } = e || {};
            that.setData({
                reasonVOList: a
            });
        });
    }),
    handleSubTypeChange(e) {
        var { subType: t, code: i } = (0, a.g)(e, 'typeInfo') || {};
        if (i !== this.activeSubType.code) {
            this.setData({
                activeSubType: {
                    code: i,
                    subType: t
                }
            });
        }
    },
    openOrderSelectPanel() {
        this.setData({
            showOrderSelectPanel: true
        });
    },
    closeOrderSelectPanel() {
        this.setData({
            showOrderSelectPanel: false
        });
    },
    onSelectOrderChange(e) {
        var { orderInfo: t } = (0, a.g)(e);
        this.setData({
            selectOrderInfo: t || {}
        });
    },
    handleDescChange: (0, a.bV)(function (e) {
        var { value: t } = (0, a.g)(e);
        if (t && t.length > n.aD) {
            this.$showToast({
                title: '不能超过' + n.aD + '字'
            });
            t = t.slice(0, n.aD);
        }
        this.setData({
            feedBackDesc: t
        });
    }),
    handleContactChange: (0, a.bV)(function (e) {
        var { key: i, value: n } = (0, a.g)(e);
        this.setData(t({}, i, n));
    }),
    handleGalleryUrlChange(e) {
        var { galleryUrl: t } = (0, a.g)(e);
        this.setData({
            imageUrls: t
        });
    },
    deleteThumbnail(e) {
        var { imageUrls: t = [] } = this;
        var { index: i } = (0, a.g)(e);
        t.splice(i, 1);
        this.setData({
            imageUrls: t
        });
    },
    addThumbnail: (0, a._)(function () {
        var that = this;
        var { imageUrls: t } = that;
        return (0, a.f)(
            (0, a.as)({
                count: 9 - t.length,
                sizeType: ['original', 'compressed'],
                sourceType: ['album', 'camera']
            }).catch(a.e),
            function (i) {
                return (0, a.a8)(
                    (0, a.ff)({
                        isRect: false,
                        images: i,
                        anti: true,
                        onSizeChange: (a) => {
                            var i = {
                                imageUrls: [...t, ...a]
                            };
                            that.setData(i);
                        }
                    }).catch(a.e)
                );
            }
        );
    }),
    submit: (0, a.bV)(
        (0, a._)(function () {
            var that = this;
            var {
                activeType: t,
                feedBackDesc: i,
                imageUrls: s,
                contact: o,
                mobile: l,
                activityNo: c,
                activeSubType: d,
                selectOrderInfo: u,
                allowOrderSelect: p,
                selectedComplaintCode: h
            } = that;
            that.$click({
                page_el_sn: r.SUBMIT_BTN
            });
            if (!that.validBeforeSubmit() && !that.submiting) {
                that.submiting = true;
                that.$showLoading({
                    title: '提交中'
                });
                return (0, a.n)(
                    (0, a.o)(function () {
                        var r = {
                            type: t.code,
                            description: i || null,
                            imageUrls: s.map((e) => e.url),
                            name: o || null,
                            mobile: l || null,
                            secondaryType: d.code || 0,
                            scene: c ? 1 : 0,
                            activityNo: c || null,
                            orderSn: (p && u.parentOrderSn) || null,
                            isHelpSell: p && u.isHelpSell ? 1 : 0
                        };
                        if (t.code === n.aG.SERVICE_COMPLAINT) {
                            r.complainReasonCode = h;
                        }
                        return (0, a.f)(
                            (0, n.aK)({
                                data: r
                            }),
                            function () {
                                that.setData({
                                    submitSuccess: true,
                                    pageText: {}
                                });
                            }
                        );
                    }, a.q),
                    function () {
                        that.$hideLoading();
                        that.submiting = false;
                    }
                );
            }
        }),
        100
    ),
    validBeforeSubmit() {
        var {
            activeType: e,
            feedBackDesc: t,
            mobile: i,
            pageText: r,
            activeSubType: s,
            subTypes: o,
            selectOrderInfo: l,
            selectedComplaintReason: c,
            selectedComplaintCode: d
        } = this;
        var u = new a.bN();
        u.add('required', e.title, '请选择类型');
        if (o && o.length) {
            u.add('required', s.code, '请选择' + (r.typeKeyWord || '') + '类型');
        }
        if (e.code === n.aG.SERVICE_COMPLAINT) {
            u.add('required', (0, a.k)(l, 'parentOrderSn'), '请选择投诉订单');
            u.add('required', c, '请选择投诉原因');
            u.add('equalValue', d, -1, '请选择投诉原因');
        }
        u.add('required', t, '请输入' + (r.typeKeyWord || '') + '内容');
        u.add('minLength', t, n.aE, '请输入' + n.aE + '字以上内容');
        if (i) {
            u.add('mobilePhoneSimple', i, '请输入正确的联系电话');
        }
        var p = u.validate();
        if (p) {
            this.$showToast({
                title: p
            });
        }
        return !!p;
    },
    switchComplaintReasonPanel() {
        this.setData({
            showComplaintReasonPanel: !this.showComplaintReasonPanel
        });
    },
    handleComplete() {
        (0, a.dy)();
    },
    handleBack: (0, a._)(function () {
        var e = false;
        var that = this;
        var { submitSuccess: i, feedBackDesc: n, imageUrls: r } = that;
        return (0, a.d)(
            function () {
                if (!i && (n || r.length)) {
                    return (0, a.f)(
                        that.$showModal({
                            title: '您的反馈尚未提交，是否确认返回？',
                            confirmText: '确认返回'
                        }),
                        function (t) {
                            t.confirm || (e = true);
                        }
                    );
                }
            },
            function (t) {
                if (e) {
                    return t;
                }
                (0, a.dy)();
            }
        );
    }),
    forwardFeedBackList() {
        this.$click({
            page_el_sn: r.FEED_BACK_LIST_ENTRY,
            extParams: {
                btn_type: this.submitSuccess ? 1 : 0
            }
        });
        (0, a.O)({
            url: a.L.feedBackList
        });
    },
    handleListEntryImpr() {
        this.$impr({
            page_el_sn: r.FEED_BACK_LIST_ENTRY,
            extParams: {
                btn_type: this.submitSuccess ? 1 : 0
            }
        });
    },
    forwardOfficialCustomer() {
        (0, a.es)();
    },
    handleSelectComplaintReason(e) {
        var { item: t } = (0, a.g)(e);
        this.setData({
            selectedComplaintReason: t.reason,
            selectedComplaintCode: t.code
        });
        this.switchComplaintReasonPanel();
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}
.flu,
page {
    width: 100%;
}
.flu {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.flu .b4s {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.flu .b4s .baf {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.flu .b4s .flv {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    height: 100%;
}
.flu .b4s .flv .dzj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5ff5.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.flu .a6h {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.flu .flw {
    padding: 0 32rpx 32rpx;
    width: 100%;
}
.flu .flw .flx {
    border: 1px solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.des,
.flu .flw .flx {
    align-items: center;
    background-color: #fff;
    display: flex;
}
.des {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 42rpx;
    padding: 0 32rpx;
}
.des:last-child {
    border-bottom: 0;
}
.des .b9f {
    color: #151516;
    flex-shrink: 0;
    font-size: 32rpx;
    font-weight: 700;
}
.des .ep8 {
    flex-grow: 1;
    text-align: right;
}
.des .ep9 {
    flex-shrink: 0;
    margin-left: 8rpx;
}
.des .v4 {
    color: #9c9c9c;
}
.bs7 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
    width: 100%;
}
.bs7 .t {
    color: #151516;
    flex-grow: 1;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.bs7 .t .fly {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    margin-left: 8rpx;
}
.bs7 .flz {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
}
.dd {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-bottom: 24rpx;
    padding: 32rpx;
    width: 100%;
}
.dd .fl0 {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 32rpx;
}
.dd .fl0 .fl1 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #9c9c9c;
    font-size: 26rpx;
    height: 58rpx;
    line-height: 58rpx;
    margin-right: 16rpx;
    padding: 0 16rpx;
    text-align: center;
}
.dd .fl0 .fl1:last-child {
    margin-right: 0;
}
.dd .fl0 .fl1.lz {
    background-color: rgba(7, 193, 96, 0.12);
    color: var(--theme-color-green, #07c160);
}
.dd .aq6 {
    margin-bottom: 32rpx;
    width: 100%;
}
.dd .aq6 .aq7 {
    color: #58595b;
    min-height: 212rpx;
    padding: 0;
    width: 100%;
}
.dd .aq6 .aq7,
.dd .aq6 .b4a {
    font-size: 28rpx;
    line-height: 40rpx;
}
.dd .aq6 .b4a {
    color: #9c9c9c;
}
.fl2 {
    background-color: #fff;
    margin-bottom: 48rpx;
    width: 100%;
}
.fl2 .fl3 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 98rpx;
    padding: 0 32rpx;
    width: 100%;
}
.fl2 .fl3 .fl4 {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 1;
    width: 160rpx;
}
.fl2 .fl3 .fl5 {
    flex-grow: 1;
    overflow: hidden;
}
.fl2 .fl3 .fl5 .fl6 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 2;
    width: 100%;
}
.fl7 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    height: 120rpx;
    justify-content: center;
    margin-bottom: 24rpx;
    width: 100%;
}
.fl7 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.zu {
    padding: 138rpx 0 0;
}
.fe,
.zu {
    width: 100%;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    z-index: 999;
}
.fe .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.fe .lf,
.fl8 {
    align-items: center;
    display: flex;
    width: 100%;
}
.fl8 {
    background-color: #fff;
    flex-direction: column;
    flex-grow: 1;
    justify-items: center;
}
.fl8 .fl9 {
    flex: 1;
}
.fl8 .fl_ {
    flex: 2;
}
.fl8 .apm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5558.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    margin-bottom: 32rpx;
    width: 108rpx;
}
.fl8 .cvo {
    color: #333;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 16rpx;
}
.fl8 .cvp {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 64rpx;
}
.fl8 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 32rpx;
    height: 80rpx;
    line-height: 80rpx;
    margin-bottom: 24rpx;
    text-align: center;
    width: 234rpx;
}
.fl8 .fl- {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    justify-items: center;
    line-height: 1;
}
.fl8 .fl- .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.fma {
    color: #58595b;
    font-size: 28rpx;
    height: 76rpx;
    line-height: 76rpx;
    padding-left: 32rpx;
}
.fma,
.fmb {
    width: 100%;
}
.fmb {
    background-color: #fff;
}
.fmb .fl1 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
    width: 100%;
}
.fmb .fl1:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.fmb .fl1 .dl5 .mb {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
    margin-bottom: 16rpx;
}
.fmb .fl1 .dl5 .fmc {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 32rpx;
}
.fmb .fl1 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 32rpx;
    width: 24rpx;
}
.fmd {
    align-items: center;
    display: flex;
    position: relative;
    width: 100%;
}
.fmd:after {
    background-color: rgba(0, 0, 0, 0.06);
    content: '';
    height: 26rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 1px;
}
.fmd .a2y {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 1;
    padding: 38rpx 0;
    width: 50%;
}
.fme {
    background-color: #fff;
}
.fme .item,
.fme .t {
    padding: 34rpx 0;
}
.fme .t {
    color: #9c9c9c;
    font-size: 26rpx;
    padding-bottom: 0;
    padding-left: 32rpx;
}
.fme .item-wrap .item {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 30rpx;
    margin-left: 32rpx;
}
</style>
