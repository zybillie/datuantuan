<template>
    <view>
        <v class="footer-container h4j">
            <v class="h4k eqg" v-if="uploadShipTipsVisible && uploadShipStatus === UPLOAD_SHIP_STATUS_MAP.ONGOING">
                <v class="left">正在上传运单号...</v>
                <v class="right">
                    <v @tap.native="WC" class="h4l">刷新状态</v>
                    <v @tap.native="WD" class="h4n"></v>
                </v>
            </v>
            <v
                class="h4m eqg"
                v-if="
                    (exportOrderTableInfo.status === EXPORT_ORDER_TABLE_STATUS.ONGOING || exportOrderTableInfo.status === EXPORT_ORDER_TABLE_STATUS.SUCCESS) &&
                    exportTableTipsVisible
                "
            >
                <block v-if="exportOrderTableInfo.status === EXPORT_ORDER_TABLE_STATUS.ONGOING">
                    <v class="left">正在生成{{ exportOrderTableInfo.previewType === PREVIEW_EXPORT_ORDER_TABLE_TYPE.ONLINE ? '在线查看订单数据' : '下载链接' }}...</v>
                    <v class="right">
                        <v @tap.native="WE" class="h4l">刷新状态</v>
                        <v @tap.native="WF" class="h4n"></v>
                    </v>
                </block>
                <block v-else-if="exportOrderTableInfo.status === EXPORT_ORDER_TABLE_STATUS.SUCCESS">
                    <v class="left">已生成{{ exportOrderTableInfo.previewType === PREVIEW_EXPORT_ORDER_TABLE_TYPE.ONLINE ? '在线查看订单数据' : '下载链接' }}</v>
                    <v class="right">
                        <v @tap.native="WG" class="axd">{{ exportOrderTableInfo.previewType === PREVIEW_EXPORT_ORDER_TABLE_TYPE.ONLINE ? '立即查看' : '复制链接' }}</v>
                        <v @tap.native="WF" class="h4n"></v>
                    </v>
                </block>
            </v>
            <v class="ha">
                <v class="bh5" v-if="showPurchaseEntry">
                    <e @onImpr="Wq">
                        <v @tap.native="Wr" class="bfs">
                            <v class="gsd h4q"></v>
                            <v class="bfu">去推单</v>
                        </v>
                    </e>
                </v>
                <v class="bh5">
                    <v @tap.native="Wu" class="bfs">
                        <v class="gsd a4s"></v>
                        <v class="bfu">通知</v>
                    </v>
                </v>
                <v class="bh5" v-if="isLogistics || isLocalExpress">
                    <v @tap.native="Wv" class="bfs">
                        <v class="gsd h4o"></v>
                        <v class="bfu">批量发货</v>
                    </v>
                </v>
                <v class="bh5" v-if="isCommunity">
                    <v @tap.native="Ws" class="bfs">
                        <v class="gsd h4r"></v>
                        <v class="bfu">批量退款</v>
                    </v>
                </v>
                <v class="bh5" v-if="!isSiteCommission">
                    <v @tap.native="WR" class="bfs">
                        <v class="gsd bdq"></v>
                        <v class="bfu">订单导出</v>
                    </v>
                </v>
                <v class="bh5" v-if="!isLocalLife && groupBaseInfo.subActivityType !== 9">
                    <v @tap.native="WA" class="bfs">
                        <v class="gsd h4p"></v>
                        <v class="bfu">商品核销</v>
                    </v>
                </v>
                <v class="bh5" v-if="groupBaseInfo.subActivityType === 9">
                    <v @tap.native="W2" class="bfs">
                        <v class="gsd h4s"></v>
                        <v class="bfu">合并订单</v>
                        <v class="h4t" v-if="showOrderManageMergeOrderEnrtyNew">新</v>
                    </v>
                </v>
            </v>
            <t></t>
        </v>
        <v class="a4-">
            <v class="h4h" v-if="uploadShipTipsVisible && uploadShipStatus === UPLOAD_SHIP_STATUS_MAP.ONGOING"></v>
            <v
                class="h4i"
                v-if="
                    (exportOrderTableInfo.status === EXPORT_ORDER_TABLE_STATUS.ONGOING || exportOrderTableInfo.status === EXPORT_ORDER_TABLE_STATUS.SUCCESS) &&
                    exportTableTipsVisible
                "
            ></v>
            <t deltaHeight="128"></t>
        </v>
        <w7
            @cancel="Ww($event, { tagId: 'shipOperatePanel' })"
            @onCopyLogisticsTemplate="W0($event, { tagId: 'shipOperatePanel' })"
            @onDownloadTemplateChange="openEmailDialog($event, { tagId: 'shipOperatePanel' })"
            @onGenShareLink="WW($event, { tagId: 'shipOperatePanel' })"
            @onTapUploadLogistics="WH($event, { tagId: 'shipOperatePanel' })"
            @onUpdateUploadShipStatus="WC($event, { tagId: 'shipOperatePanel' })"
            :collectionActivityNo="collectionActivityNo"
            id="shipOperatePanel"
            :isAcgActivity="groupBaseInfo.subActivityType === 9"
            :isFrom72ToShip="isDeal72ToShipOrder"
            :isJoinOrderRecordExist="isJoinOrderRecordExist"
            :show="shipOrderVisible"
            :trackingData="trackingData.shipOperatePanel"
            :uploadStatus="uploadShipStatus"
            v-if="shipOrderVisible"
        ></w7>
        <w5
            @closeCustomizePanel="closeCustomizePanel"
            @hide="hideExportOrderInfoPanel"
            @onExportOnGoing="WV"
            @onSetExportOrderTableInfo="WU"
            @openCustomizePanel="WT"
            @openEmailDialog="openEmailDialog"
            @submit="submitExportOrderInfo"
            @updateFilterCondition="setOrderExportFilterCondition"
            :collectionActivityNo="collectionActivityNo"
            :currentTab="currentTab"
            :express="selectExpress"
            :helpsellActivity="selectActivity"
            :isCommunity="isCommunity"
            :isMention="isMention"
            :orderExportFilterCondition="orderExportFilterCondition"
            :searchValue="searchValue"
            :show="exportOrderInfoPanelVisible"
            :skuIdList="skuIdList"
            :skuNameList="skuNameList"
        ></w5>
        <w6
            @close="closeCustomizePanel"
            @onExportOnGoing="WV"
            @onSetExportOrderTableInfo="WU"
            @openEmailDialog="openEmailDialog"
            :collectionActivityNo="collectionActivityNo"
            :exportOrderTableInfo="exportOrderTableInfo"
            :hasPassword="hasPassword"
            :isAcgActivity="groupBaseInfo.subActivityType === 9"
            :isDistributionFreePricing="isDistributionFreePricing"
            :isHelpDistributionActivity="isHelpDistributionActivity"
            :orderExportFilterCondition="orderExportFilterCondition"
            :show="customizeOrderInfoPanelVisible"
            v-if="customizeOrderInfoPanelVisible"
        ></w6>
        <w8 :activityNo="collectionActivityNo" @close="Wr" @success="openPushSuccessDialog" v-if="purchasePanelVisible"></w8>
        <w3 @cancel="Wz" @chooseChange="Wx" :options="noteList" v-if="showNoteList"></w3>
        <w4
            :activityNo="collectionActivityNo"
            @close="WP"
            @hideExportOrderInfoPanel="hideExportOrderInfoPanel"
            :fileType="emailFileType"
            :orderExportFilterCondition="orderExportFilterCondition"
            :postData="postData"
            v-if="emailDialogVisible"
        ></w4>
        <c :showClose="false" v-if="copyShareDialogVisible">
            <v class="h4v">
                <v class="h4w">链接和密码已生成</v>
                <v class="h4x ve">请前往电脑端打开链接并输入密码</v>
                <v class="h4x ve">链接：{{ otherSendOutInfo.url }}</v>
                <v class="h4x h4y">密码：{{ otherSendOutInfo.pwd }}</v>
                <v class="cl5">
                    <button @tap="WY" class="btn u6">取消</button>
                    <button @tap="WX" class="btn lm">复制</button>
                </v>
            </v>
        </c>
        <an id="_wxModal"></an>
        <w9 id="checkExportPwdModal"></w9>
        <w_ id="exportPwdInputModal"></w_>
        <se @complete="W1" @goPurchaseList="goPurchaseList" type="push" v-if="pushSuccessDialogVisible"></se>
    </view>
</template>

<script>
import __wtu_imp_t from '../../../../e/b4/a/a';
import w3 from '../../../$/ch';
import w4 from '../d/a';
import w5 from '../f/c';
import w6 from '../e/a';
import w7 from '../k/a';
import w8 from '../i/a';
import an from '../../../../e/ep/b';
import __wtu_imp_c from '../../../../e/b4/e/a';
import __wtu_imp_e from '../../../../e/b1/b';
import w9 from './b/a';
import w_ from './c/a';
import se from '../../../$/d2';
import __wtu_imp_a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../@babel/runtime/a');
var i = require('../../../../c');
var s = require('../../../c');
var o = require('../../../$/f2');
var r = s.cl.bottomBar;
var a = e(e(e(e({}, i.bE.express, '发货通知(快递)'), i.bE.mention, '提货通知(顾客自提)'), i.bE.noLogistics, '发货通知(无需物流)'), i.bE.local, '发货通知(同城配送)');
(0, i.p)({
    p: {
        collectionActivityNo: [0, ''],
        expressList: [
            4,
            [],
            function (t) {
                this.Wn(t);
            }
        ],
        isGroupAdmin: Boolean,
        isCommunity: Boolean,
        isLocalLife: Boolean,
        groupBaseInfo: [
            3,
            {},
            function (t) {
                if (t) {
                    this.Wo(t);
                }
            }
        ],
        isSiteCommission: Boolean,
        isJoinOrderRecordExist: Boolean,
        selectActivity: Object,
        selectExpress: Object,
        skuIdList: Array,
        skuNameList: Array,
        currentTab: Object,
        searchValue: String,
        isHelpDistributionActivity: Boolean,
        isDistributionFreePricing: Boolean,
        isAcgActivity: Boolean
    },
    d: {
        trackingData: s.cl,
        noteList: [],
        showNoteList: false,
        isMention: false,
        isLogistics: false,
        isLocalExpress: false,
        isNoLogistics: false,
        showSupplyPurchaseRedPoint: false,
        uploadShipStatus: s.cm.SUCCESS,
        uploadShipTipsVisible: true,
        UPLOAD_SHIP_STATUS_MAP: s.cm,
        orderExportFilterCondition: {
            startDate: (0, s.cn)(),
            endDate: new Date().getTime() + 86400000,
            isSelectAllDate: true
        },
        exportTableTipsVisible: true,
        exportOrderTableInfo: {
            status: o.E.NONE,
            url: '',
            previewType: s.co.ONLINE
        },
        postData: {},
        EXPORT_ORDER_TABLE_STATUS: o.E,
        PREVIEW_EXPORT_ORDER_TABLE_TYPE: s.co,
        emailFileType: s.aD.ORDER,
        emailDialogVisible: false,
        exportToEmailOptions: {
            visible: false,
            options: []
        },
        otherSendOutInfo: {
            url: '',
            pwd: ''
        },
        copyShareDialogVisible: false,
        purchasePanelVisible: false,
        isDeal72ToShipOrder: false,
        hasPassword: false,
        pushSuccessDialogVisible: false,
        showOrderManageMergeOrderEnrtyNew: false
    },
    checkAbnormalToken: null,
    pollingUploadShipStatusLock: false,
    lifetimes: {
        ready() {
            this.WB();
            this.W3();
        }
    },
    m: {
        Wn(t) {
            var e = t.map((t) => a[t.expressType]);
            this.s({
                noteList: e,
                isMention: !!t.find((t) => t.expressType === i.bE.mention),
                isLogistics: !!t.find((t) => t.expressType === i.bE.express),
                isLocalExpress: !!t.find((t) => t.expressType === i.bE.local),
                isNoLogistics: !!t.find((t) => t.expressType === i.bE.noLogistics)
            });
        },
        Wo: (0, i._)(function (t) {
            var that = this;
            var { activityType: s } = t || {};
            if (s !== i.cm.DISTRIBUTION_HELPER) {
                return (0, i.f)(that.Wp(), function (t) {
                    if ((0, i.k)(t, 'result.canUsePurchase') && (0, i.k)(t, 'result.canPushOrder')) {
                        that.s({
                            showPurchaseEntry: true
                        });
                    }
                });
            }
        }),
        Wp() {
            var { collectionActivityNo: e } = this;
            return this.$baseRequest(
                t(
                    t({}, s.cp),
                    {},
                    {
                        data: {
                            activityNo: e
                        }
                    }
                )
            )
                .then((t) => t)
                .catch(() => {});
        },
        Wq() {
            this.$impr({
                page_el_sn: r.purchaseEntryBtn
            });
        },
        Wr() {
            this.$click({
                page_el_sn: r.purchaseEntryBtn
            });
            this.s({
                purchasePanelVisible: !this.purchasePanelVisible
            });
        },
        Ws() {
            if (this.$getCurrentProxyUserNo()) {
                this.$showToast({
                    title: '批量退款仅限团长本人操作'
                });
            } else {
                var { collectionActivityNo: t } = this;
                (0, i.O)({
                    url: i.L.orderBatchRefund,
                    params: {
                        activity_no: t
                    }
                });
            }
        },
        goPurchase() {
            this.$click({
                page_el_sn: r.purchaseEntryBtn
            });
            var { collectionActivityNo: t } = this;
            (0, i.O)({
                url: i.L.purchaseManage,
                params: {
                    activity_no: t
                }
            });
            this.$addNextShowCallback(() => {
                this.Wt();
            });
        },
        Wt: (0, i._)(function () {
            var that = this;
            var { collectionActivityNo: o } = that;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.cr),
                            {},
                            {
                                data: {
                                    activityNo: o,
                                    redPointType: [2]
                                }
                            }
                        )
                    )
                    .catch(() => {}),
                function (t) {
                    if (t && t.result) {
                        var { activityHasNotPurchase: i } = t.result;
                        that.s({
                            showSupplyPurchaseRedPoint: !!i
                        });
                    }
                }
            );
        }),
        Wu() {
            this.$click({
                page_el_sn: r.sendNoteBtn
            });
            var { expressList: t = [], isSiteCommission: e } = this;
            if (e) this.Wy(i.bE.mention);
            else if (t.length > 1) {
                this.s({
                    showNoteList: true
                });
            } else {
                var s = t[0];
                if (s) {
                    this.Wy(s.expressType);
                }
            }
        },
        Wv() {
            this.$click({
                page_el_sn: r.batchOrderBtn
            });
            this.s({
                shipOrderVisible: true
            });
        },
        Ww() {
            this.s({
                shipOrderVisible: false,
                isDeal72ToShipOrder: false
            });
        },
        handleDeal72ToShip() {
            this.s({
                isDeal72ToShipOrder: true,
                shipOrderVisible: true
            });
        },
        Wx(t) {
            var { idx: e } = t.detail;
            var { expressList: i } = this;
            var s = i[e];
            if (s) {
                this.Wy(s.expressType);
            } else {
                this.Wz();
            }
        },
        Wy(t) {
            var { isSiteCommission: e, collectionActivityNo: s, isCommunity: o } = this;
            (0, i.O)({
                url: i.L.informNotice,
                params: {
                    collection_activity_no: s,
                    express_type: t,
                    is_site_commission: e ? 1 : '',
                    is_community: o ? 1 : ''
                }
            });
        },
        Wz() {
            this.s({
                showNoteList: false
            });
        },
        WA() {
            this.$click({
                page_el_sn: r.verifyBtn
            });
            if ((0, i.dr)('goods_verification')) {
                if (this.isGroupAdmin) {
                    (0, i.h)({
                        title: '团管理员暂无核销权限'
                    });
                } else {
                    var { isMention: t, groupBaseInfo: e = {}, isSiteCommission: s, collectionActivityNo: o, isJoinOrderRecordExist: a } = this;
                    var n = e.activityType;
                    (0, i.O)({
                        url: i.L.orderManagerBySearch,
                        params: {
                            collection_no: o,
                            activity_type: n,
                            is_mention: t ? '1' : '',
                            is_site_commission: s ? '1' : '',
                            has_group_order: a ? '1' : ''
                        }
                    });
                }
            }
        },
        WB() {
            var { isSiteCommission: t } = this;
            this.getUploadLogistics();
            t || this.getExportOrderTableInfo();
        },
        WC: (0, i.t)(function () {
            this.getUploadLogistics({
                needToast: true,
                needUpdateList: true
            });
        }),
        getUploadLogistics: (0, i._)(function (e) {
            var that = this;
            var { needToast: r = false, needUpdateList: a = false } = e || {};
            var { collectionActivityNo: n } = that;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.ct),
                            {},
                            {
                                data: {
                                    activityNo: n
                                }
                            }
                        )
                    )
                    .catch((t) => t),
                function (t) {
                    var { result: e = {}, errorMsg: n = '' } = t;
                    if (r) {
                        var c = '';
                        n ? (c = n) : e && (c = (0, s.cs)(e.status));
                        if (c) {
                            (0, i.h)({
                                title: c
                            });
                        }
                    }
                    e
                        ? (a && e.status === s.cm.SUCCESS && that.t('refreshList'),
                          that.s({
                              uploadShipStatus: e.status
                          }))
                        : that.s({
                              uploadShipStatus: s.cm.FAIL
                          });
                }
            );
        }),
        WD() {
            this.s({
                uploadShipTipsVisible: false
            });
        },
        WE: (0, i.t)(function () {
            this.getExportOrderTableInfo({
                noErrorToast: false
            });
        }),
        getExportOrderTableInfo: (0, i._)(function (e) {
            var that = this;
            var { noErrorToast: a = true } = e || {};
            var { collectionActivityNo: n } = that;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.cv),
                            {},
                            {
                                noErrorToast: a,
                                data: {
                                    activityNo: n
                                }
                            }
                        )
                    )
                    .catch(() => {}),
                function (t) {
                    if (t && t.success) {
                        var e;
                        var { result: n } = t;
                        e = n
                            ? {
                                  status: n.status,
                                  previewType: n.previewType,
                                  url: n.url
                              }
                            : {
                                  status: o.E.NONE,
                                  url: ''
                              };
                        that.s({
                            exportOrderTableInfo: e
                        });
                        if (false === a) {
                            var c = (0, s.cu)(n.status, n.previewType);
                            if (c) {
                                (0, i.h)({
                                    title: c
                                });
                            }
                        }
                    } else {
                        that.s({
                            exportOrderTableInfo: {
                                status: o.E.NONE
                            }
                        });
                    }
                }
            );
        }),
        WF() {
            this.s({
                exportTableTipsVisible: false
            });
        },
        WG() {
            var { exportOrderTableInfo: t } = this;
            s.cq.call(this, t.previewType, t.url);
            this.WF();
        },
        WH: (0, i._)(function (t) {
            var that = this;
            var { uploadShipStatus: o } = that;
            if (o !== s.cm.ONGOING) {
                var { checkAbnormalToken: r } = t.detail;
                that.checkAbnormalToken = r;
                that.Ww();
                return (0, i.f)(
                    that.WJ().catch(() => {}),
                    function (t) {
                        if (t) {
                            that.WI(t);
                        }
                    }
                );
            }
        }),
        WI: (0, i._)(function (t) {
            var that = this;
            that.pollingUploadShipStatusLock = true;
            return (0, i.f)(
                that.WK(t).catch(() => {}),
                function (t) {
                    var o = (0, i._)(function (r) {
                        var a;
                        var n;
                        if (void 0 === r) {
                            r = '';
                        }
                        var c = new Promise((t) => {
                            setTimeout(() => {
                                that.pollingUploadShipStatusLock = false;
                                t({
                                    status: s.cm.ONGOING,
                                    title: '正在上传运单号，成功后顾客将在微信收到发货通知'
                                });
                            }, 30000);
                        });
                        var l = new Promise((i, s) => {
                            that.WL(t, r)
                                .then((t) => i(t))
                                .catch((t) => s(t));
                        });
                        (0, i.i)({
                            mask: true,
                            title: '正在导入'
                        });
                        return (0, i.f)(
                            Promise.race([l, c]).catch((t) => t),
                            function (t) {
                                var r = false;
                                t = t || {};
                                (0, i.j)();
                                if (null == t ? void 0 : t.abnormalToken) {
                                    that.$showModal({
                                        content:
                                            '您上传的物流单号含字母和数字之外的字符，可能导致物流轨迹查询失败，请检查~\n若您希望继续上传，可以取消勾选【校验物流单号】后再次上传',
                                        showCancel: false,
                                        confirmText: '知道了'
                                    });
                                }
                                return (0, i.d)(
                                    function () {
                                        if (null == t ? void 0 : t.pwdErr) {
                                            return (0, i.f)(
                                                null === (n = null === (a = that.zpSelectComponent('#exportPwdInputModal')) || void 0 === a ? void 0 : a.showModal) || void 0 === n
                                                    ? void 0
                                                    : n.call(a),
                                                function (t) {
                                                    return (function () {
                                                        if (null == t ? void 0 : t.password) {
                                                            return (0, i.f)(o(null == t ? void 0 : t.password), function () {
                                                                r = true;
                                                            });
                                                        }
                                                    })();
                                                }
                                            );
                                        }
                                        that.$showModal({
                                            content: t && t.title ? t.title : '系统错误，请重试',
                                            showCancel: false,
                                            confirmText: '知道了'
                                        });
                                    },
                                    function (i) {
                                        if (r) {
                                            return i;
                                        }
                                        that.s({
                                            uploadShipStatus: t ? t.status : s.cm.ONGOING
                                        });
                                        if (t && t.status === s.cm.SUCCESS) {
                                            that.t('refreshList');
                                        }
                                    }
                                );
                            }
                        );
                    });
                    return (0, i.cV)(o);
                }
            );
        }),
        WJ: (0, i._)(function () {
            var that = this;
            return (0, i.f)(
                i.w
                    .chooseMessageFile({
                        count: 1,
                        type: 'file',
                        extension: ['xls', 'xlsx']
                    })
                    .catch((e) => {
                        that.$error({
                            e: e,
                            msg: 'chooseMessageFile fail'
                        });
                    }),
                function (t) {
                    if (t) {
                        var e = t.tempFiles[0] || {};
                        var i = e.name;
                        if (/(\.xlsx)$/.test(i)) {
                            return e;
                        }
                        uni.showModal({
                            title: '系统仅支持导入文件名后缀为xlsx的文件',
                            content: '',
                            showCancel: false
                        });
                    }
                }
            );
        }),
        WK: (0, i._)(function (t) {
            return (0, i.f)(
                this.WN(t).catch(() => ({})),
                function (t) {
                    var { url: e = '' } = t;
                    return e;
                }
            );
        }),
        WL: (0, i._)(function (t, e) {
            if (void 0 === t) {
                t = '';
            }
            if (void 0 === e) {
                e = '';
            }
            var that = this;
            return (0, i.f)(
                that.WM(t, e).catch(() => ({
                    success: false
                })),
                function (t) {
                    var { success: e } = t;
                    if (!e) {
                        throw {
                            title: '系统错误，请重试',
                            status: s.cm.FAIL
                        };
                    }
                    return (0, i.o)(
                        function () {
                            var t = {};
                            return (0, i.n)(
                                (0, s.cw)(
                                    function () {
                                        return (0, i.f)(that.WO(), function (e) {
                                            t = e;
                                            return (0, i.a8)((0, i.cP)(2000));
                                        });
                                    },
                                    function () {
                                        return !!t.needPoll && !!that.pollingUploadShipStatusLock;
                                    }
                                ),
                                function () {
                                    return {
                                        status: t.status,
                                        title: (0, s.cs)(t.status)
                                    };
                                }
                            );
                        },
                        function (t) {
                            return Promise.reject(t);
                        }
                    );
                }
            );
        }),
        WM: (0, i._)(function (e, o) {
            if (void 0 === e) {
                e = '';
            }
            if (void 0 === o) {
                o = '';
            }
            var that = this;
            return (0, i.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, s.cx),
                            {},
                            {
                                data: {
                                    activityNo: that.collectionActivityNo,
                                    logisticsUrl: e,
                                    checkAbnormalToken: that.checkAbnormalToken,
                                    password: o || null
                                }
                            }
                        )
                    )
                    .catch(i.e),
                function (t) {
                    return (null == t ? void 0 : t.success)
                        ? {
                              success: true
                          }
                        : {
                              success: false
                          };
                }
            );
        }),
        WN: (0, i._)(function (t) {
            var that = this;
            var { path: o, size: r } = t || {};
            return (0, i.f)((0, i.jG)('chain_sell').catch(i.e), function (t) {
                var a = new Date();
                var n = null;
                var c = false;
                return (0, i.f)(
                    i.w
                        .uploadFile({
                            url: i.aC.fileDomain + '/general_file',
                            filePath: o,
                            name: 'file',
                            formData: {
                                sign: t
                            }
                        })
                        .catch((t) => {
                            n = new Date();
                            c = true;
                            (0, i.jF)({
                                error: t,
                                name: 'uploadFile fail in upload ship xlsx',
                                data: (0, s.cy)(n, a, r)
                            });
                        }),
                    function (t) {
                        n = new Date();
                        return t && t.data
                            ? (that.$infoByBatch({
                                  msg: 'upload ship xlsx time',
                                  data: (0, s.cy)(n, a, r)
                              }),
                              JSON.parse(t.data) || {})
                            : (c ||
                                  that.$error({
                                      msg: 'uploadFile fail in upload ship xlsx',
                                      data: (0, s.cy)(n, a, r),
                                      e: new Error()
                                  }),
                              {});
                    }
                );
            });
        }),
        WO: (0, i._)(function () {
            var { collectionActivityNo: e } = this;
            return (0, i.f)(
                this.$baseRequest(
                    t(
                        t({}, s.ct),
                        {},
                        {
                            data: {
                                activityNo: e
                            }
                        }
                    )
                ).catch((t) => t),
                function (t) {
                    var { result: e = {}, errorMsg: i = '', errorCode: o } = t;
                    if (10000001 === o) {
                        throw {
                            status: s.cm.FAIL,
                            title: i || '',
                            abnormalToken: true
                        };
                    }
                    if (11090000 === o) {
                        throw {
                            status: s.cm.FAIL,
                            title: i || '',
                            pwdErr: true
                        };
                    }
                    if (i || !e) {
                        throw {
                            status: s.cm.FAIL,
                            title: i || ''
                        };
                    }
                    return e.status === s.cm.ONGOING
                        ? {
                              needPoll: true,
                              status: e.status
                          }
                        : {
                              needPoll: false,
                              status: e.status
                          };
                }
            );
        }),
        openEmailDialog: (0, i._)(function (t) {
            var that = this;
            var { type: s, postData: o = {}, needCheckExportPwd: r } = (0, i.g)(t);
            return (0, i.f)(
                r && that.WQ(),
                function (t) {
                    (r && !t) ||
                        that.s({
                            emailDialogVisible: true,
                            emailFileType: s,
                            postData: o
                        });
                },
                !r
            );
        }),
        setOrderExportFilterCondition(t) {
            var { orderExportFilterCondition: e } = this;
            Object.assign(e, t.detail || {});
            this.s({
                orderExportFilterCondition: e
            });
        },
        WP() {
            this.s({
                emailDialogVisible: false,
                postData: {}
            });
        },
        WQ: (0, i._)(function (e, o) {
            if (void 0 === e) {
                e = true;
            }
            if (void 0 === o) {
                o = 'password';
            }
            var r;
            var a;
            var n;
            var c;
            var that = this;
            return (0, i.f)(that.$baseRequest(t({}, s.cz)).catch(i.e), function (t) {
                var s = false;
                var { forceSetPassword: u, hasPassword: d, remindGetPermission: h } = (null == t ? void 0 : t.result) || {};
                that.s({
                    hasPassword: d
                });
                return (0, i.d)(
                    function () {
                        return e && h && 'orderExport' === o
                            ? (0, i.f)(
                                  null === (a = null === (r = that.zpSelectComponent('#checkExportPwdModal')) || void 0 === r ? void 0 : r.showModal) || void 0 === a
                                      ? void 0
                                      : a.call(r, false, h),
                                  function (t) {
                                      return (0, i.D)(function () {
                                          if (null == t ? void 0 : t.confirm) {
                                              return (0, i.f)(that.WQ(false), function (t) {
                                                  if (t) {
                                                      that.WS();
                                                  }
                                              });
                                          }
                                      });
                                  }
                              )
                            : u
                            ? (0, i.f)(
                                  null === (c = null === (n = that.zpSelectComponent('#checkExportPwdModal')) || void 0 === n ? void 0 : n.showModal) || void 0 === c
                                      ? void 0
                                      : c.call(n, u),
                                  function (t) {
                                      if (null == t ? void 0 : t.confirm) {
                                          if (!u) {
                                              s = true;
                                              return true;
                                          }
                                          (0, i.O)({
                                              url: i.L.orderExportSetting
                                          });
                                      }
                                  }
                              )
                            : (null == t ? void 0 : t.success)
                            ? ((s = true), true)
                            : void 0;
                    },
                    function (t) {
                        return !!s && t;
                    }
                );
            });
        }),
        WR: (0, i._)(function () {
            var that = this;
            that.$click({
                page_el_sn: r.exportOrderBtn
            });
            return (0, i.f)(that.WQ(true, 'orderExport'), function (e) {
                if (e) {
                    that.WS();
                }
            });
        }),
        WS() {
            this.s({
                exportOrderInfoPanelVisible: true
            });
        },
        hideExportOrderInfoPanel() {
            this.s({
                exportOrderInfoPanelVisible: false
            });
            this.closeCustomizePanel();
        },
        closeCustomizePanel() {
            this.s({
                customizeOrderInfoPanelVisible: false
            });
        },
        WT() {
            this.s({
                customizeOrderInfoPanelVisible: true
            });
        },
        WU(t) {
            var e = t.detail;
            this.s({
                exportOrderTableInfo: e,
                exportTableTipsVisible: true
            });
        },
        WV() {
            this.closeCustomizePanel();
            this.hideExportOrderInfoPanel();
        },
        WW: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.WQ(), function (e) {
                if (e) {
                    return (0, i.f)(
                        (0, s.cA)({
                            data: {
                                activityNo: that.collectionActivityNo
                            }
                        }).catch(i.e),
                        function (e) {
                            if (e && e.success) {
                                that.WZ();
                                var { pwd: s = '', token: o } = e.result || {};
                                var { pcDomain: r } = i.aC;
                                var a = (0, i.eG)(r + '/orders/stranger_export', {
                                    token: o,
                                    activity_no: that.collectionActivityNo
                                });
                                that.s({
                                    otherSendOutInfo: {
                                        url: a,
                                        pwd: s
                                    }
                                });
                            }
                        }
                    );
                }
            });
        }),
        WX() {
            var { pwd: t, url: e } = this.otherSendOutInfo || {};
            if (t && e) {
                var s = '请前往电脑端打开链接并输入密码\n链接：' + this.otherSendOutInfo.url + '\n密码：' + this.otherSendOutInfo.pwd;
                (0, i.P)({
                    data: s,
                    success: () => {
                        this.WY();
                    }
                });
            }
        },
        WY() {
            this.s({
                copyShareDialogVisible: false
            });
        },
        WZ() {
            this.s({
                copyShareDialogVisible: true
            });
        },
        W0: (0, i._)(function () {
            var t;
            var e;
            var that = this;
            return (0, i.f)(that.WQ(), function (i) {
                if (i) {
                    null === (e = null === (t = that.zpSelectComponent('#shipOperatePanel')) || void 0 === t ? void 0 : t.copyLogisticsTemplate) || void 0 === e || e.call(t);
                }
            });
        }),
        openPushSuccessDialog() {
            this.s({
                pushSuccessDialogVisible: true
            });
        },
        W1() {
            this.s({
                pushSuccessDialogVisible: false
            });
        },
        goPurchaseList() {
            (0, i.O)({
                url: i.L.purchaseOrderList
            });
        },
        W2() {
            try {
                if (this.showOrderManageMergeOrderEnrtyNew) {
                    i.w.setStorage({
                        key: 'order_manage_merge_order_entry',
                        data: true
                    });
                    this.s({
                        showOrderManageMergeOrderEnrtyNew: false
                    });
                }
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
            this.$addNextShowCallback(() => {
                this.t('refreshList');
            });
            (0, i.O)({
                url: i.L.makeGoodsMergeOrder,
                params: {
                    activity_no: this.collectionActivityNo
                }
            });
        },
        W3() {
            try {
                i.w.getStorageSync('order_manage_merge_order_entry') ||
                    this.s({
                        showOrderManageMergeOrderEnrtyNew: true
                    });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
        }
    }
});
</script>
<style>
.h4h,
.h4i {
    height: 70rpx;
}
.footer-container {
    background-color: #fff;
    bottom: 0;
    position: fixed;
    width: 100%;
    z-index: 98;
}
.footer-container.h4j {
    border-top: 1px solid #f0f0f0;
}
.footer-container .eqg {
    background-color: #fff9e4;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 0 32rpx;
}
.footer-container .eqg,
.footer-container .eqg.h4k .right {
    align-items: center;
    display: flex;
}
.footer-container .eqg.h4k .right .h4l {
    color: #9c9c9c;
}
.footer-container .eqg.h4m {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    line-height: 34rpx;
    padding: 0 32rpx;
}
.footer-container .eqg.h4m,
.footer-container .eqg.h4m .right {
    align-items: center;
    display: flex;
}
.footer-container .eqg.h4m .right .h4l {
    color: #9c9c9c;
}
.footer-container .eqg.h4m .right .axd {
    color: #58595b;
}
.footer-container .eqg .h4n {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6ca6.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 24rpx;
    width: 26rpx;
}
.ha {
    background-color: #fff;
    display: flex;
    height: 128rpx;
    width: 100%;
    z-index: 98;
}
.ha .bh5 {
    flex-grow: 1;
    justify-content: center;
}
.ha .bfs,
.ha .bh5 {
    align-items: center;
    display: flex;
}
.ha .bfs {
    flex-direction: column;
    height: 90rpx;
    justify-content: space-around;
    position: relative;
    width: 125rpx;
}
.ha .bfs .gsd {
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 56rpx;
    position: relative;
    width: 56rpx;
}
.ha .bfs .gsd.a4s {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5407.png');
}
.ha .bfs .gsd.h4o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3060.png.slim.png');
}
.ha .bfs .gsd.bdq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4576.png.slim.png');
}
.ha .bfs .gsd.h4p {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f79d.png.slim.png');
}
.ha .bfs .gsd.h4q {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eff5.png.slim.png');
}
.ha .bfs .gsd.h4r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/af2a.png');
}
.ha .bfs .gsd.h4s {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aeb9.png.slim.png');
}
.ha .bfs .bfu {
    color: #828282;
    font-size: 20rpx;
    line-height: 1;
    margin-top: 8rpx;
}
.ha .bfs .h4t {
    align-items: center;
    background: #fa5151;
    border-radius: 16rpx 16rpx 16rpx 0;
    color: #fff;
    display: inline-flex;
    font-size: 20rpx;
    height: 32rpx;
    justify-content: center;
    position: absolute;
    right: 12rpx;
    top: -16rpx;
    width: 36rpx;
}
.h4v {
    background-color: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    width: 580rpx;
}
.h4v .h4w {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    padding: 56rpx 0 0;
    text-align: center;
}
.h4v .h4x {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    margin: 0 70rpx;
}
.h4v .h4x.ve {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    padding-top: 20rpx;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.h4v .h4x.h4y {
    line-height: 1;
    padding: 16rpx 0 44rpx;
}
.h4v .cl5 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
}
.h4v .cl5 .btn {
    flex: 1;
    font-size: 34rpx;
    height: 100%;
    line-height: 112rpx;
    text-align: center;
}
.h4v .cl5 .btn:not(:first-child) {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
}
.h4v .cl5 .u6 {
    color: #9c9c9c;
}
.h4v .cl5 .lm {
    color: var(--theme-color-green, #07c160);
}
</style>
