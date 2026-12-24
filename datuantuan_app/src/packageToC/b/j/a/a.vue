<template>
    <view>
        <v class="fr_ aiy">
            <v class="h33">
                <v class="amm">{{ orderInfo.expressName }}</v>
                <v
                    @tap.native.stop.prevent="YP"
                    class="amn"
                    v-if="
                        ((orderInfo.expressType === EXPRESS_TYPE.mention &&
                            orderInfo.aggregateStatus !== ORDER_STATUS.PAY &&
                            orderInfo.aggregateStatus !== ORDER_STATUS.PART_PICK) ||
                            orderInfo.expressType === EXPRESS_TYPE.noLogistics) &&
                        orderInfo.subActivityType !== SUB_ACTIVITY_TYPE.LOCAL_LIFE &&
                        orderInfo.aggregateStatus !== ORDER_STATUS.TO_PAY
                    "
                >
                    <v class="h8f"></v>
                    <text class="h8g">生成核销码</text>
                </v>
                <block v-else>
                    <v @tap.native.stop.prevent="el" class="amn" v-if="orderInfo.logisticsList && orderInfo.logisticsList.length">
                        查看物流
                        <v class="ev"></v>
                    </v>
                </block>
            </v>
            <v @tap.native.stop.prevent="el" class="amo" v-if="orderInfo.logisticsList.length">
                <v class="amp" v-for="(logisticsItem, logisticsIndex) in orderInfo.logisticsList" :key="logisticsIndex">
                    <v class="zr" style="color: #07c160">
                        <text>【{{ logisticsItem.showTrace ? logisticsItem.traceStatusName : '已发货' }}】</text>
                        <text>包裹{{ logisticsIndex + 1 }}</text>
                        <text class="amq"></text>
                        <text>{{ logisticsItem.shippingCompany || '无配送方' }}：</text>
                        <text>{{ logisticsItem.description || '暂无物流信息' }}</text>
                    </v>
                </v>
                <v class="fsa"></v>
            </v>
            <v @tap.native.stop.prevent="YO" class="amo" v-else-if="messageInfo">
                <v class="amp">
                    <v class="zr">{{ messageInfo }}</v>
                    <v class="d"></v>
                </v>
                <v class="fsa"></v>
            </v>
            <v class="fsb">
                <e useNew log="9715745">
                    <v
                        class="h8q"
                        v-if="
                            orderInfo.expressType === EXPRESS_TYPE.mention &&
                            (orderInfo.aggregateStatus === ORDER_STATUS.PAY || orderInfo.aggregateStatus === ORDER_STATUS.PART_PICK) &&
                            orderInfo.subActivityType !== SUB_ACTIVITY_TYPE.LOCAL_LIFE
                        "
                    >
                        <v class="h8r">
                            <a :src="initShareImage" vClass="h8s"></a>
                            <v style="margin: 0 auto">
                                <v class="v1">
                                    <a src="wx/e69c" vClass="a73"></a>
                                    <v>请提货时出示二维码图片；若非本人提货可</v>
                                </v>
                                <v class="v1" style="margin-top: 4rpx">将图片分享给提货人</v>
                            </v>
                            <v class="f3r" v-if="orderInfo.selfPickSiteNo">
                                <v @tap.native="sc" class="b-">分享给好友</v>
                                <v @tap.native="YQ" class="as7">保存图片</v>
                            </v>
                        </v>
                    </v>
                </e>
                <v class="amr beq" :data-site-no="orderInfo.selfPickSiteNo" v-if="orderInfo.selfPickSiteNo">
                    <v class="h2p"></v>
                    <v class="gn">
                        <v class="ams vy">自提点：{{ orderInfo.selfPickUpSiteName }}</v>
                        <v class="h8h vy">{{ orderInfo.selfPickUpAddress }}</v>
                        <v class="dy vy">
                            <v class="amt" v-if="orderInfo.selfPickUpContactName">{{ orderInfo.selfPickUpContactName }}</v>
                            <block v-if="orderInfo.selfPickUpContactMobile">
                                <v class="fh2">{{ orderInfo.selfPickUpContactMobile }}</v>
                                <v
                                    @tap.native.stop.prevent="call($event, { phone: orderInfo.selfPickUpContactMobile })"
                                    class="ak_"
                                    :data-phone="orderInfo.selfPickUpContactMobile"
                                ></v>
                            </block>
                        </v>
                        <v class="amw vy" v-if="orderInfo.selfPickImageList.length > 0">
                            <a
                                @tap.native.stop.prevent="previewMentionCover($event, { urlIndex: index, urlList: orderInfo.selfPickImageList })"
                                :data-url-index="index"
                                :data-url-list="orderInfo.selfPickImageList"
                                mode="aspectFill"
                                :src="imageItem"
                                vClass="amx"
                                v-for="(imageItem, index) in orderInfo.selfPickImageList"
                                :key="index"
                            ></a>
                        </v>
                    </v>
                </v>
                <block v-if="orderInfo.receiverName || orderInfo.receiverMobile || orderInfo.receiveAddress || orderInfo.customItemList.length > 0">
                    <v class="fse beq">
                        <v class="h2o"></v>
                        <v class="gn hkw">
                            <v class="fsg vy" v-if="orderInfo.receiverName || orderInfo.receiverMobile">
                                <text class="fsh" v-if="orderInfo.receiverName">{{ orderInfo.receiverName }}</text>
                                <text v-if="orderInfo.receiverMobile">{{ orderInfo.receiverMobile }}</text>
                                <e useNew @tap.native="handleShowVirtualPhone" log="10324304" v-if="orderInfo.receiverMobileVirtualNumber">
                                    <button class="h8k">
                                        <text>取件可能需要虚拟号</text>
                                        <v class="e6y"></v>
                                    </button>
                                </e>
                                <text class="h64" v-if="customModifyAddress.applyModifyAddressSuccessTime && customModifyAddress.applyModifyAddressStatus !== 0">已修改</text>
                            </v>
                            <v class="a68 vy" v-if="orderInfo.receiveAddress">{{ orderInfo.receiveAddress }}</v>
                            <v
                                class="d24 vy"
                                v-if="!signUpOrderUtil.checkIsSignUpCustomItem(customItem, CUSTOM_TYPE)"
                                v-for="(customItem, index) in orderInfo.customItemList"
                                :key="index"
                            >
                                <v class="fsi">{{ customItem.name }}</v>

                                ：

                                <block v-if="customItem.type === CUSTOM_TYPE.PICTURE && customItem.attachmentList.length > 0">
                                    <v @tap.native="oe($event, { attachmentList: customItem.attachmentList })" class="fsj" :data-attachment-list="customItem.attachmentList">
                                        {{ customItem.attachmentList.length }}张
                                    </v>
                                    <v class="ev"></v>
                                </block>

                                <v class="fsj">{{ customItem.value }}</v>
                            </v>
                        </v>
                        <block
                            v-if="
                                orderInfo.aggregateStatus === ORDER_STATUS.PAY &&
                                customModifyAddress.applyModifyAddressStatus !== 0 &&
                                (orderInfo.expressType === EXPRESS_TYPE.express || orderInfo.expressType === EXPRESS_TYPE.local)
                            "
                        >
                            <v class="am2"></v>
                            <v @tap.native.stop.prevent="handleModifyAddress" class="zj"></v>
                        </block>
                    </v>
                    <v @tap.native="onShowModifyAddress" class="bsr" v-if="customModifyAddress.applyModifyAddressStatus === 0">
                        已提交修改申请，待团长审核
                        <a src="wx/b8e9" vClass="h8l"></a>
                    </v>
                </block>
                <v class="h8m beq" v-if="signUpOrderUtil.checkHasSignUpCustomItem(orderInfo.customItemList, CUSTOM_TYPE)">
                    <v class="h8n"></v>
                    <v class="gn">
                        <v class="h8o vy" v-for="(customItem, index) in orderInfo.customItemList" :key="index">
                            <block v-if="signUpOrderUtil.checkIsSignUpCustomItem(customItem, CUSTOM_TYPE)">
                                <v class="boe">{{ customItem.name }}：</v>
                                <v class="ftb">{{ customItem.value }}</v>
                            </block>
                        </v>
                    </v>
                </v>
                <v class="amy beq" v-if="orderInfo.acgExclusiveNickName">
                    <v class="h8p"></v>
                    <v class="gn">
                        <v class="amz vy">
                            <v class="am0">
                                <text class="lj">团内昵称：</text>
                                <text>{{ orderInfo.acgExclusiveNickName }}</text>
                            </v>
                            <v class="am2"></v>
                            <v @tap.native.stop.prevent="handleAcgNickname" class="zj"></v>
                        </v>
                    </v>
                </v>
                <v class="amy beq">
                    <v class="ezw"></v>
                    <v class="gn">
                        <v class="amz vy">
                            <v class="am0">
                                <text class="lj">团员备注：</text>
                                <text class="am1" v-if="orderInfo.buyerMemo">{{ orderInfo.buyerMemo }}</text>
                                <text class="hcm" v-else>无备注</text>
                            </v>
                            <block v-if="canRemark">
                                <v class="am2"></v>
                                <v @tap.native.stop.prevent="showRemarkDialog" class="zj"></v>
                            </block>
                        </v>
                        <v class="captain-remark vy" v-if="orderInfo.businessNote">
                            <v class="am0">
                                团长备注：
                                <text class="am3">{{ orderInfo.businessNote }}</text>
                            </v>
                        </v>
                        <c_ :businessRemarkMediaList="orderInfo.businessRemarkMediaList"></c_>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_e from '../../../../e/b1/b';
import j from '../../../../e/b6/b';
import c_ from '../../../../e/s/a';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
(0, e.p)({
    p: {
        orderInfo: [3, {}],
        messageInfo: [0, ''],
        canRemark: [2, true],
        customModifyAddress: [3, {}]
    },
    d: {
        CUSTOM_TYPE: e.bF,
        EXPRESS_TYPE: e.bE,
        SUB_ACTIVITY_TYPE: e.S,
        ORDER_STATUS: e.U,
        shareImage: '',
        initShareImage: '',
        ELEMENTS_INFO_TYPE: e.d4
    },
    lifetimes: {
        attached() {
            var { orderInfo: t } = this;
            (t.expressType !== e.bE.mention && t.expressType !== e.bE.noLogistics) || (t.aggregateStatus !== e.U.PAY && t.aggregateStatus !== e.U.PART_PICK) || this.YN();
        }
    },
    m: {
        Qm() {
            var { orderInfo: e } = this;
            return e.parentOrderSn;
        },
        YN: (0, e._)(function () {
            var that = this;
            var { orderInfo: r } = that;
            var { parentOrderSn: a } = r;
            var s = '';
            return (0, e.f)(
                that
                    .$generalShareTicket(
                        {
                            data: {
                                shareType: e.ef.TIMELINE,
                                shareScene: 16,
                                parentOrderSn: a
                            }
                        },
                        false
                    )
                    .catch(e.e),
                function (e) {
                    if (e && e.result) {
                        s = e.result.imageUrl;
                        that.s({
                            initShareImage: s
                        });
                    }
                    s ||
                        that.$showToast({
                            title: '核销码获取失败，请重试'
                        });
                    return s;
                }
            );
        }),
        el() {
            var { orderInfo: t } = this;
            (0, e.O)({
                url: e.L.orderExpressDetail,
                params: {
                    order_sn: this.Qm(),
                    collection_activity_no: t.activityNo
                }
            });
        },
        YO() {
            (0, e.T)({
                pageName: 'ktt_order_note',
                params: {
                    order_sn: this.Qm()
                }
            });
        },
        oe(t) {
            var { attachmentList: r = [] } = (0, e.g)(t);
            if (r.length > 0) {
                uni.previewImage({
                    current: r[0],
                    urls: r
                });
            }
        },
        previewMentionCover(t) {
            var { urlIndex: r = 0, urlList: a = [] } = (0, e.g)(t);
            uni.previewImage({
                current: a[r],
                urls: a
            });
        },
        showRemarkDialog() {
            this.t('remark');
        },
        YP() {
            this.t('scanCode');
        },
        call(t) {
            var { phone: r } = (0, e.g)(t);
            if (r) {
                e.w.makePhoneCall({
                    phoneNumber: r
                });
            }
        },
        onShowModifyAddress() {
            this.t('onShowModifyAddress');
        },
        handleModifyAddress() {
            this.t('handleModifyAddress');
        },
        saveImage: (0, e._)(function () {
            return (0, e.f)(this.YT(), function (t) {
                (0, e.Q)(t).catch(e.e);
            });
        }),
        YQ() {
            this.YR();
        },
        YR() {
            this.saveImage();
            this.$click({
                page_el_sn: 9715747
            });
            this.YS();
        },
        YS() {
            var t;
            (0, e.eE)({
                shareRouter: '/' + (null === (t = this.$currentPage) || void 0 === t ? void 0 : t.route),
                shareRouterPosition: 'others',
                shareStatus: 'success',
                shareType: 'poster'
            });
        },
        sc: (0, e._)(function () {
            this.$click({
                page_el_sn: 9715746
            });
            return (0, e.f)(this.YT(), function (t) {
                var r = t || '';
                if (r) {
                    r.startsWith('https://')
                        ? (0, e.eF)(r)
                              .then((t) => {
                                  e.w
                                      .showShareImageMenu({
                                          path: t.tempFilePath,
                                          style: 'v2'
                                      })
                                      .catch(e.e);
                              })
                              .catch(e.e)
                        : e.w
                              .showShareImageMenu({
                                  path: r,
                                  style: 'v2'
                              })
                              .catch(e.e);
                }
            });
        }),
        YT: (0, e._)(function () {
            var that = this;
            var { orderInfo: r } = that;
            var { parentOrderSn: a, selfPickSiteNo: s } = r;
            var n = '';
            return (0, e.f)(
                that
                    .$generalShareTicket(
                        {
                            data: {
                                shareType: e.ef.TIMELINE,
                                shareScene: 16,
                                parentOrderSn: a,
                                siteNo: s
                            }
                        },
                        false
                    )
                    .catch(e.e),
                function (e) {
                    if (e && e.result) {
                        n = e.result.imageUrl;
                        that.s({
                            shareImage: n
                        });
                    }
                    n ||
                        that.$showToast({
                            title: '核销码获取失败，请重试'
                        });
                    return n;
                }
            );
        }),
        handleAcgNickname() {
            this.t('handleAcgNickname');
        },
        handleShowVirtualPhone() {
            this.$click({
                page_el_sn: 10324304
            });
            this.t('handleShowVirtualPhone');
        }
    }
});
</script>
<style>
.ak_,
.zj {
    position: relative;
}
.ak_:after,
.zj:after {
    bottom: -4rpx;
    content: '';
    left: -16rpx;
    position: absolute;
    right: -16rpx;
    top: -4rpx;
}
.am2 {
    background-color: rgba(0, 0, 0, 0.04);
    flex-shrink: 0;
    height: 26rpx;
    margin: 4rpx 24rpx;
    width: 1px;
}
.zj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c314.png.slim.png');
}
.ak_,
.zj {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 34rpx;
    width: 34rpx;
}
.ak_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/154b.png.slim.png');
    margin-left: 16rpx;
}
.fr_ {
    background-color: #fff;
}
.fr_ .h33 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.fr_ .h33 .amm {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.fr_ .h33 .amn {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
}
.fr_ .h33 .amn .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c85b.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 24rpx;
    margin-left: 8rpx;
    width: 16rpx;
}
.fr_ .h33 .amn .h8f {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/82c3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 8rpx;
    width: 40rpx;
}
.fr_ .h33 .amn .h8g {
    color: var(--theme-color-green, #07c160);
}
.fr_ .amo {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    padding: 30rpx 32rpx 30rpx 16rpx;
    position: relative;
}
.fr_ .amo .amp {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.fr_ .amo .amp:not(:first-child) {
    margin-top: 32rpx;
}
.fr_ .amo .amp .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c85b.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    flex-shrink: 0;
    height: 24rpx;
    margin-left: 16rpx;
    width: 16rpx;
}
.fr_ .amo .amp .zr {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fr_ .amo .amp .zr .amq {
    background-color: #ccc;
    display: inline-block;
    height: 23rpx;
    margin: 0 16rpx;
    transform: translateY(1rpx);
    width: 2rpx;
}
.fr_ .amo .fsa {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 0;
}
.fr_ .fsb {
    font-size: 28rpx;
    line-height: 34rpx;
    padding: 28rpx 32rpx;
}
.fr_ .fsb .beq .gn {
    color: #58595b;
}
.fr_ .fsb .beq .vy {
    overflow: hidden;
    word-break: break-all;
}
.fr_ .fsb .beq .vy:empty {
    display: none;
}
.fr_ .fsb .beq .vy:not(:last-of-type) {
    margin-bottom: 8rpx;
}
.fr_ .fsb .beq:not(:last-of-type) {
    margin-bottom: 24rpx;
}
.fr_ .fsb .amr {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding-bottom: 26rpx;
}
.fr_ .fsb .amr .h2p {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/574b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 34rpx;
    margin-right: 8rpx;
    width: 34rpx;
}
.fr_ .fsb .amr .ams {
    color: #151516;
    font-weight: 700;
}
.fr_ .fsb .amr .dy {
    align-items: center;
    display: flex;
}
.fr_ .fsb .amr .amw {
    display: flex;
}
.fr_ .fsb .amr .amw .amx {
    border-radius: 4rpx;
    height: 118rpx;
    margin-right: 16rpx;
    width: 118rpx;
}
.fr_ .fsb .fse {
    display: flex;
}
.fr_ .fsb .fse .hkw {
    flex-grow: 1;
}
.fr_ .fsb .fse .h2o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/414e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 34rpx;
    margin-right: 8rpx;
    width: 34rpx;
}
.fr_ .fsb .fse .fsg {
    display: flex;
    flex-wrap: wrap;
    line-height: 32rpx;
}
.fr_ .fsb .fse .fsg .fsh {
    margin-right: 20rpx;
}
.fr_ .fsb .fse .fsg .h8k {
    align-items: center;
    background-color: #fff;
    border: 2rpx solid rgba(7, 193, 96, 0.4);
    border-radius: 4rpx;
    color: #07c160;
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 8rpx;
    padding: 0 10rpx;
}
.fr_ .fsb .fse .fsg .h8k .e6y {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cb4c88.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 4rpx;
    width: 14rpx;
}
.fr_ .fsb .fse .fsg .h8k::after {
    border: none;
}
.fr_ .fsb .fse .fsg .h64 {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.4);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 8rpx;
    padding: 0 8rpx;
    transform: translateY(-2rpx);
    width: -webkit-fit-content;
    width: fit-content;
}
.fr_ .fsb .fse .d24 .fsi {
    display: inline;
}
.fr_ .fsb .fse .d24 .fsj {
    display: inline;
    white-space: normal;
    word-break: break-all;
}
.fr_ .fsb .fse .d24 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 24rpx;
    width: 24rpx;
}
.fr_ .fsb .bsr {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 32rpx;
    padding-left: 44rpx;
}
.fr_ .fsb .bsr .h8l {
    height: 28rpx;
    margin-left: 8rpx;
    width: 16rpx;
}
.fr_ .fsb .h8m {
    align-items: flex-start;
    display: flex;
}
.fr_ .fsb .h8m .h8n {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4942.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 34rpx;
    margin-right: 8rpx;
    width: 34rpx;
}
.fr_ .fsb .h8m .gn .h8o {
    align-items: center;
    display: flex;
}
.fr_ .fsb .amy {
    display: flex;
}
.fr_ .fsb .amy .h8p {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38aa.png.slim.png');
}
.fr_ .fsb .amy .ezw,
.fr_ .fsb .amy .h8p {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 34rpx;
    margin-right: 8rpx;
    width: 34rpx;
}
.fr_ .fsb .amy .ezw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4546.png.slim.png');
}
.fr_ .fsb .amy .gn {
    flex-grow: 1;
    overflow: hidden;
}
.fr_ .fsb .amy .amz {
    display: flex;
}
.fr_ .fsb .amy .amz .am0 {
    flex-grow: 1;
    overflow: hidden;
}
.fr_ .fsb .amy .amz .am0 .lj {
    display: inline;
    white-space: nowrap;
}
.fr_ .fsb .amy .amz .am0 .am1 {
    color: #ff6722;
    display: inline;
}
.fr_ .fsb .amy .am3 {
    color: #ff6722;
}
.fr_ .fsb .h8q {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.03);
    margin-bottom: 35rpx;
    width: 100%;
}
.fr_ .fsb .h8q .h8r {
    border: 2rpx solid rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin: 4rpx 61rpx 39rpx;
    padding: 32rpx 32rpx 40rpx;
}
.fr_ .fsb .h8q .h8r .h8s {
    height: 280rpx;
    margin: 0 auto 32rpx;
    width: 280rpx;
}
.fr_ .fsb .h8q .h8r .v1 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
}
.fr_ .fsb .h8q .h8r .v1 .a73 {
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.fr_ .fsb .h8q .h8r .f3r {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 40rpx;
}
.fr_ .fsb .h8q .h8r .f3r .b- {
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    padding: 16rpx;
}
.fr_ .fsb .h8q .h8r .f3r .as7,
.fr_ .fsb .h8q .h8r .f3r .b- {
    align-items: center;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    font-weight: 400;
    height: 60rpx;
    line-height: 28rpx;
    text-align: center;
}
.fr_ .fsb .h8q .h8r .f3r .as7 {
    background: #07c160;
    border: 2rpx solid #07c160;
    border-radius: 8rpx;
    color: #fff;
    margin-left: 24rpx;
    padding: 16rpx 30rpx 16rpx 32rpx;
}
</style>
