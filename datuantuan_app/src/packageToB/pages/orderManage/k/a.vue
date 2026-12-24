<template>
    <view>
        <template name="check-ligistics-number">
            <v @tap.native="XL" class="h6q">
                <m :height="28" :select="checkAbnormalToken" :width="28"></m>
                <v class="dl">校验物流单号</v>
            </v>
        </template>
        <p overHeader slow @close="cancel" :show="show" :title="!isFrom72ToShip ? '批量发货' : '我要发货'">
            <v class="h4z" slot="body" v-if="!isFrom72ToShip">
                <v class="h6g" v-if="isJoinOrderRecordExist">拼团订单添加物流信息后将自动免拼</v>
                <v class="t">自己填</v>
                <v class="h6h" :style="'margin-bottom:' + (isAcgActivity ? '0' : '20rpx')">
                    <v class="dh3 h6i">
                        <text class="csa">第1步：</text>
                        导出快递模版
                    </v>
                    <v class="cl5">
                        <v @tap.native.stop.prevent="XK($event, { type: EXPORT_TEMPLATE_TYPE.ORDER })" class="dx" :data-type="EXPORT_TEMPLATE_TYPE.ORDER">
                            <m :select="fileType === EXPORT_TEMPLATE_TYPE.ORDER"></m>
                            <v class="dyw">按订单号发货</v>
                        </v>
                        <v @tap.native.stop.prevent="XK($event, { type: EXPORT_TEMPLATE_TYPE.GOODS })" class="dx" :data-type="EXPORT_TEMPLATE_TYPE.GOODS" v-if="!isAcgActivity">
                            <m :select="fileType === EXPORT_TEMPLATE_TYPE.GOODS"></m>
                            <v class="dyw">按商品发货</v>
                        </v>
                    </v>
                    <v class="dh3">
                        <text class="csa">第2步：</text>
                        导出物流模版
                    </v>
                    <v class="cl5">
                        <button @tap="XG" class="btn ha_">导出到邮箱</button>
                        <v class="d4">或</v>
                        <button @tap="W0" class="btn ha_">复制下载链接</button>
                    </v>
                    <v class="dh3">
                        <text class="csa">第3步：</text>
                        导入运单号（仅支持微信文件）
                        <v @tap.native.stop.prevent="XE" class="h4l" v-if="uploadStatus === UPLOAD_SHIP_STATUS.ONGOING">
                            <v class="h6j">刷新</v>
                        </v>
                    </v>
                    <v class="cl5">
                        <button @tap="WH" class="btn ha_">{{ uploadStatus === UPLOAD_SHIP_STATUS.ONGOING ? '正在上传运单号' : '导入运单号' }}</button>
                    </v>
                </v>
                <v @tap.native.stop.prevent="XJ" class="t h6k" v-if="!isAcgActivity">
                    <v>他人代填</v>
                    <v :class="'ev ' + (showSendOther ? 'x1' : '')"></v>
                </v>
                <v class="h6l" v-if="showSendOther">
                    <v class="h6m">发送操作链接给好友：好友在电脑上点击链接，输入密码后3小时内下载本团购物流模版，可帮您填写快递单号并上传，完成发货。密码和链接有效期7天哦～</v>
                    <button @tap="WW" class="h6n btn ha_">生成链接并复制</button>
                </v>
                <t bgColor="#fff"></t>
            </v>
            <v class="h6o" slot="body" v-else>
                <v class="dh3">第1步：选择订单并导出快递模版</v>
                <v class="crc">
                    <v data-type @tap.native="XI" class="bre">
                        <v :class="'ld ' + (onlyExport72ToShip && 'lz')"></v>
                        超过72小时未发货
                    </v>
                    <v @tap.native="XI($event, { type: false })" class="bre" :data-type="false">
                        <v :class="'ld ' + (!onlyExport72ToShip && 'lz')"></v>
                        全部未发货
                    </v>
                </v>
                <v class="cl5">
                    <button @tap="XG" class="btn ha_">导出到邮箱</button>
                    <button @tap="W0" class="btn ha_">复制下载链接</button>
                </v>
                <v class="fl"></v>
                <v class="dh3">
                    第2步：导入运单号（仅支持微信文件）
                    <v @tap.native.stop.prevent="XE" class="h4l" v-if="uploadStatus === UPLOAD_SHIP_STATUS.ONGOING">
                        <v class="h6j">刷新</v>
                    </v>
                </v>
                <v class="cl5">
                    <button @tap="WH" class="btn ha_">{{ uploadStatus === UPLOAD_SHIP_STATUS.ONGOING ? '正在上传运单号' : '导入运单号' }}</button>
                </v>
                <t bgColor="#fff"></t>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_t from '../../../../e/b4/a/a';
import p from '../../../../e/b7/c';
import m from '../../../../e/b4/c/a';
import a from '../../../../e/bv/e';
var t = require('../../../../@babel/runtime/w');
var e = require('../../../../c');
var i = require('../../../c');
var n = {
    ORDER: i.aD.EXPRESS,
    GOODS: i.aD.GOODS_LOGISTICS_TEMPLATE
};
(0, e.p)({
    options: {
        multipleSlots: true
    },
    p: {
        collectionActivityNo: String,
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    this.XM();
                }
            }
        ],
        uploadStatus: [1, i.cm.SUCCESS],
        isJoinOrderRecordExist: [2, false],
        isFrom72ToShip: [2, false],
        trackingData: [3, {}],
        isAcgActivity: [2, false]
    },
    d: {
        UPLOAD_SHIP_STATUS: i.cm,
        tableData: [
            {
                title: '快递公司(必填)',
                content: '韵达快递'
            },
            {
                title: '快递单号(必填)',
                content: '88888888'
            },
            {
                title: '订单号(勿删)',
                content: '88888-999999999'
            },
            {
                title: '是否自动修正物流信息',
                content: '是'
            },
            {
                title: '跟团号',
                content: '1'
            },
            {
                title: '商品名称',
                content: '马来西亚猫山王B果2只装(白)+1;'
            },
            {
                title: '商品种类数',
                content: '1'
            },
            {
                title: '团长备注',
                content: ''
            },
            {
                title: '订单备注',
                content: ''
            },
            {
                title: '支付时间',
                content: '2020-12-17 00:01:37'
            },
            {
                title: '物流方式',
                content: '快递'
            },
            {
                title: '收货人',
                content: '张三'
            },
            {
                title: '联系电话',
                content: '19999999999'
            },
            {
                title: '省',
                content: '北京市'
            },
            {
                title: '市',
                content: '北京市'
            },
            {
                title: '区',
                content: '丰台区'
            },
            {
                title: '详细地址',
                content: '心愿小区6号楼809室'
            }
        ],
        onlyExport72ToShip: true,
        fileType: n.ORDER,
        EXPORT_TEMPLATE_TYPE: n,
        showSendOther: false,
        checkAbnormalToken: true
    },
    ticket: '',
    taskTimer: 0,
    lifeTimes: {
        detached() {
            this.clearTaskTimer();
        }
    },
    m: {
        cancel: function () {
            var { trackingData: t, isFrom72ToShip: e } = this;
            if (e && t.closeDialogFrom72) {
                this.$click({
                    page_el_sn: t.closeDialogFrom72
                });
            }
            this.t('cancel');
        },
        WH() {
            var { trackingData: t, isFrom72ToShip: e } = this;
            if (e) {
                if (t.uploadLogisticsFrom72Btn) {
                    this.$click({
                        page_el_sn: t.uploadLogisticsFrom72Btn
                    });
                }
            } else {
                if (t.uploadLogisticsBtn) {
                    this.$click({
                        page_el_sn: t.uploadLogisticsBtn
                    });
                }
            }
            this.t('onTapUploadLogistics', {
                checkAbnormalToken: true
            });
        },
        XE() {
            this.t('onUpdateUploadShipStatus');
        },
        XF() {
            var { isFrom72ToShip: t, onlyExport72ToShip: e, fileType: i } = this;
            var n = {
                endDate: e && t ? new Date().getTime() - 259200000 : new Date().getTime() + 86400000,
                fileType: i
            };
            if (t) {
                n.shippingAggregateStatus = 1;
            }
            return n;
        },
        XG() {
            var { trackingData: t, isFrom72ToShip: e, fileType: i } = this;
            e
                ? t.exportToEmailFrom72Btn &&
                  this.$click({
                      page_el_sn: t.exportToEmailFrom72Btn
                  })
                : t.exportToEmailBtn &&
                  this.$click({
                      page_el_sn: t.exportToEmailBtn
                  });
            this.t('onDownloadTemplateChange', {
                type: i,
                postData: this.XF(),
                needCheckExportPwd: true
            });
        },
        W0() {
            var { trackingData: t, isFrom72ToShip: e, fileType: i } = this;
            e
                ? t.copyDownloadLinkFrom72Btn &&
                  this.$click({
                      page_el_sn: t.copyDownloadLinkFrom72Btn
                  })
                : t.copyDownloadLinkBtn &&
                  this.$click({
                      page_el_sn: t.copyDownloadLinkBtn
                  });
            this.t('onCopyLogisticsTemplate', {
                type: i,
                postData: this.XF()
            });
        },
        copyLogisticsTemplate: (0, e._)(function () {
            var that = this;
            var o = that.XF();
            that.$showLoading();
            return (0, e.G)(
                (0, e.o)(
                    function () {
                        return (0, e.f)(
                            that.$baseRequest(
                                t(
                                    t({}, i.d5),
                                    {},
                                    {
                                        data: t(
                                            {
                                                activityNo: that.collectionActivityNo,
                                                startDate: 0
                                            },
                                            o
                                        )
                                    }
                                )
                            ),
                            function (t) {
                                var i = (0, e.k)(t, 'result.ticket');
                                if (i) {
                                    that.ticket = i;
                                    that.XH();
                                }
                            }
                        );
                    },
                    function (t) {
                        that.$hideLoading();
                        that.$showToast({
                            title: t.errorMsg || '系统错误'
                        });
                    }
                )
            );
        }),
        clearTaskTimer() {
            if (this.taskTimer) {
                clearTimeout(this.taskTimer);
            }
        },
        XH() {
            var that = this;
            this.clearTaskTimer();
            this.taskTimer = setTimeout(
                (0, e._)(function () {
                    return (0, e.f)(that.S(), function (i) {
                        (i = i || {}).status === e.js.SUCCEED
                            ? (that.$hideLoading(),
                              (0, e.P)({
                                  data: i.url
                              }),
                              that.cancel())
                            : i.status === e.js.RUNNING
                            ? that.XH()
                            : (that.$hideLoading(), that.clearTaskTimer());
                    });
                }),
                2000
            );
        },
        S() {
            return this.$baseRequest(
                t(
                    t({}, i.j),
                    {},
                    {
                        data: {
                            ticket: this.ticket
                        }
                    }
                )
            )
                .then((t) => t.result)
                .catch(e.e);
        },
        WW() {
            var { trackingData: t } = this;
            if (t.copyAndGenLinkBtn) {
                this.$click({
                    page_el_sn: t.copyAndGenLinkBtn
                });
            }
            this.t('onGenShareLink');
        },
        XI(t) {
            this.s({
                onlyExport72ToShip: (0, e.g)(t, 'type')
            });
        },
        XJ() {
            this.s({
                showSendOther: !this.showSendOther
            });
        },
        XK(t) {
            var { type: i } = (0, e.g)(t);
            this.s({
                fileType: i
            });
        },
        XL() {
            var { checkAbnormalToken: t } = this;
            this.s({
                checkAbnormalToken: !t
            });
        },
        XM: (0, e._)(function () {
            try {
                this.s({
                    checkAbnormalToken: true
                });
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
            return (0, e.f)();
        })
    }
});
</script>
<style>
button,
button::after {
    border: none;
    margin: 0;
}
.btn {
    background-color: initial;
    border-radius: 8rpx;
    font-size: 28rpx;
    height: 68rpx;
    line-height: 68rpx;
    width: 242rpx;
}
.btn.ha_ {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.h4z {
    background-color: #f0f0f0;
}
.h4z .h6g {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 1;
    padding: 18rpx 32rpx;
}
.h4z .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    padding: 32rpx;
}
.h4z .h6h,
.h4z .t {
    background-color: #fff;
}
.h4z .h6h {
    margin-bottom: 20rpx;
    padding: 40rpx 32rpx;
}
.h4z .h6h .dh3 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 30rpx;
    padding-top: 24rpx;
}
.h4z .h6h .dh3.h6i {
    padding-top: 0;
}
.h4z .h6h .dh3 .csa {
    font-weight: 700;
}
.h4z .h6h .dh3 .h4l {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    display: flex;
    justify-content: center;
    padding: 6rpx 12rpx;
}
.h4z .h6h .dh3 .h4l .h6j {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.h4z .h6h .cl5 {
    align-items: center;
    display: flex;
    padding: 24rpx 0;
}
.h4z .h6h .cl5 .d4 {
    color: #151516;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 0 24rpx;
}
.h4z .h6h .cl5 .dx {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    margin-right: 80rpx;
}
.h4z .h6h .cl5 .dx .dyw {
    margin-left: 16rpx;
}
.h4z .h6k {
    display: flex;
    justify-content: space-between;
}
.h4z .h6k .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 30rpx;
    transform: rotate(90deg);
    width: 30rpx;
}
.h4z .h6k .ev.x1 {
    transform: rotate(-90deg);
}
.h4z .h6l {
    background-color: #fff;
    padding: 32rpx;
}
.h4z .h6l .h6m {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.h4z .h6l .h6n {
    height: 68rpx;
    line-height: 68rpx;
    margin-top: 14rpx;
    width: 276rpx;
}
.h6o {
    background-color: #fff;
    color: #151516;
    padding: 0 0 42rpx 32rpx;
}
.h6o .dh3 {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 24rpx;
    padding-top: 40rpx;
}
.h6o .dh3,
.h6o .dh3 .h4l {
    align-items: center;
    display: flex;
}
.h6o .dh3 .h4l {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    justify-content: center;
    padding: 6rpx 12rpx;
}
.h6o .dh3 .h4l .h6j {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.h6o .crc {
    font-size: 32rpx;
    line-height: 1;
    margin-bottom: 30rpx;
}
.h6o .crc,
.h6o .crc .bre {
    align-items: center;
    display: flex;
}
.h6o .crc .bre {
    margin-right: 56rpx;
}
.h6o .crc .ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e34f.png.slim.png');
    background-size: contain;
    height: 36rpx;
    margin-right: 16rpx;
    width: 36rpx;
}
.h6o .crc .ld.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aa8f.png.slim.png');
}
.h6o .cl5 {
    align-items: center;
    display: flex;
}
.h6o .cl5 .btn {
    margin-right: 32rpx;
}
.h6o .fl {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 40rpx;
}
.h6q {
    align-items: center;
    display: flex;
}
.h6q .dl {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
}
</style>
