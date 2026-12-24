<template>
    <view>
        <r style="display: contents">
            <v class="ah5"></v>
            <el usePlace :title="'个人主页'"></el>
            <e
                useNew
                @tap.native="goToOrderDetail($event, { element: 'card' })"
                data-element="card"
                :extParams="extParams"
                :log="cardElSn"
                observerClass="dd3"
                v-if="detail.parentOrderSn"
            >
                <a :src="detail.goodsImg" vClass="m4"></a>
                <v class="fo">
                    <v class="fk3 t">订单编号：{{ detail.parentOrderSn }}</v>
                </v>
                <v class="ev"></v>
            </e>
            <v class="ah-">
                <v class="dl">
                    <v class="lj">投诉时间：</v>
                    <v class="dd">{{ detail.fmtComplaintAt }}</v>
                </v>
                <v class="dl">
                    <v class="lj">投诉原因：</v>
                    <v class="dd">{{ COMPLAINT_2ND_TYPE_MAP[detail.complaintSecondType] || '其他' }}</v>
                </v>
                <v class="dl" v-if="role === 'c'">
                    <v class="lj">团员诉求：</v>
                    <v class="dd">
                        <v class="complaint-text">{{ detail.contentText }}</v>
                        <v class="amw">
                            <ee noGrayBg :canEdit="false" :galleryUrl="detail.fmtContentImg" :grap="16" imgClass="att" :itemHeight="174" :itemWidth="174"></ee>
                        </v>
                    </v>
                </v>
            </v>
            <t></t>
            <v class="ha" v-if="detail.parentOrderSn && detail.orderComplaintStatus !== COMPLAINT_STATUS.COMPLETE">
                <v class="ak4">
                    <block v-if="role === 'b'">
                        <v @tap.native="P7" class="btn as_">
                            <e useNew :extParams="extParams" :log="PAGE_EL_SN.detailAppealBtn">{{ APPEAL_STATUS_MAP[detail.appealStatus] || '我要申诉' }}</e>
                        </v>
                        <v @tap.native="goToOrderDetail($event, { element: 'button' })" class="btn as9" data-element="button">
                            <e useNew :extParams="extParams" :log="PAGE_EL_SN.detailHandleBtn">处理售后</e>
                        </v>
                    </block>
                    <v @tap.native="withdraw" class="btn as_" v-if="role === 'c'">
                        <e useNew :extParams="extParams" :log="PAGE_EL_SN.detailWithDrawBtn">投诉撤销</e>
                    </v>
                </v>
                <t></t>
            </v>
            <c @close="P_" closeType="inner" v-if="showAppealFailDialog">
                <v class="ak3">
                    <v class="t">本次申诉失败</v>
                    <block v-if="detail.curAppealCount === 2">
                        <v class="dd">本单已申诉失败2次，不再支持申诉。</v>
                        <v @tap.native="P_" class="btn">知道了</v>
                        <v @tap.native="forwardOfficialCustomer" class="c6t">
                            <a src="wx/e468"></a>
                            联系官方客服
                        </v>
                    </block>
                    <block v-else>
                        <v class="dd">{{ detail.reply || '您提交的申诉经审核暂未通过。请认真遵守《快团团用户服务协议》等规定，共同创造良好的社群团购环境。' }}</v>
                        <v @tap.native="P8" class="btn">再次申诉</v>
                    </block>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
var e = require('../../c');
require('../../../n/bh/a');
(0, t.f_)({
    pageProperties: e.ak,
    behaviors: [],
    data: {
        role: '',
        orderComplaintId: '',
        title: '',
        detail: {},
        APPEAL_STATUS_MAP: e.ah,
        COMPLAINT_2ND_TYPE_MAP: e.al,
        COMPLAINT_STATUS: e.ag,
        showAppealFailDialog: false,
        PAGE_EL_SN: e.am,
        cardElSn: '',
        extParams: {}
    },
    methods: {
        onSignIn() {
            var { order_complaint_role: a, order_complaint_id: t } = this.$query;
            this.s({
                role: a,
                orderComplaintId: t
            });
            this.loadDetail();
        },
        loadDetail() {
            var { role: a, orderComplaintId: i } = this;
            this.$showLoading();
            this.$baseRequest({
                url: '/api/ktt_gateway/safe/order/complaint/query/detail',
                $s: true,
                $c: true,
                data: {
                    orderComplaintId: i,
                    roleType: 'b' === a ? e.an.B : e.an.C
                }
            })
                .then((a) => {
                    this.$hideLoading();
                    var { role: i } = this;
                    var r = (0, t.k)(a, 'result.detail') || {};
                    var { orderComplaintId: l, orderComplaintStatus: o, complaintAppealId: d, appealStatus: s } = r;
                    this.s({
                        title: e.ao[o],
                        detail: this.P6(r),
                        cardElSn: 'b' === i ? e.am.detailCardB : e.am.detailCard,
                        extParams: {
                            order_complaint_id: l,
                            order_complaint_status: o,
                            appeal_id: d,
                            appeal_status: s
                        }
                    });
                })
                .catch(() => {
                    this.$hideLoading();
                });
        },
        P6(e) {
            var { complaintAt: i, contentImg: r } = e;
            return a(
                a({}, e),
                {},
                {
                    fmtComplaintAt: i ? t.N.formatTime(i, 'YYYY/MM/dd hh:mm') : '',
                    fmtContentImg: Array.isArray(r)
                        ? r.map((a) => ({
                              url: a
                          }))
                        : []
                }
            );
        },
        P7() {
            var {
                extParams: a,
                detail: { orderComplaintStatus: t, appealStatus: i }
            } = this;
            this.$click({
                page_el_sn: e.am.detailAppealBtn,
                extParams: a
            });
            if (t !== e.ag.COMPLETE) {
                i !== e.ai.FAIL
                    ? this.P8()
                    : this.s({
                          showAppealFailDialog: true
                      });
            }
        },
        P8() {
            if (this.showAppealFailDialog) {
                this.s({
                    showAppealFailDialog: false
                });
            }
            var {
                orderComplaintId: a,
                orderComplaintStatus: e,
                complaintSecondType: i,
                appealStatus: r,
                curAppealCount: l,
                appealContentImg: o,
                appealContentText: d
            } = this.detail;
            t.J.trigger('complaintAppealDetail', {
                orderComplaintId: a,
                orderComplaintStatus: e,
                complaintSecondType: i,
                appealStatus: r,
                curAppealCount: l,
                appealContentImg: o,
                appealContentText: d
            });
            this.P9();
            (0, t.O)({
                url: t.L.complaintAppeal,
                params: {
                    canEdit: true
                }
            });
        },
        P9() {
            this.$addNextShowCallback(() => {
                this.loadDetail();
            });
        },
        P_() {
            this.s({
                showAppealFailDialog: false
            });
        },
        goToOrderDetail(a) {
            var { element: i } = (0, t.g)(a);
            var {
                role: r,
                detail: { parentOrderSn: l },
                cardElSn: o,
                extParams: d
            } = this;
            this.$click({
                page_el_sn: 'card' === i ? o : e.am.detailHandleBtn,
                extParams: d
            });
            if (r && l) {
                this.P9();
                (0, t.O)({
                    url: 'b' === r ? t.L.orderDetailB : t.L.orderDetail,
                    params: {
                        order_sn: l
                    }
                });
            }
        },
        withdraw: (0, t._)(function () {
            var that = this;
            var {
                extParams: i,
                detail: { orderComplaintStatus: r, orderComplaintId: l }
            } = that;
            that.$click({
                page_el_sn: e.am.detailWithDrawBtn,
                extParams: i
            });
            if (r !== e.ag.COMPLETE) {
                return (0, t.f)(
                    that.$baseRequest({
                        url: '/api/ktt_gateway/safe/order/complaint/deal',
                        $s: true,
                        $e: true,
                        data: {
                            orderComplaintId: l,
                            dealType: e.ap.WITHDRAW
                        }
                    }),
                    function (t) {
                        if (null == t ? void 0 : t.success) {
                            that.$showToast({
                                title: '已撤销'
                            });
                            that.loadDetail();
                        }
                    }
                );
            }
        }),
        forwardOfficialCustomer() {
            (0, t.es)();
        }
    }
});
</script>
<style>
.ah5 {
    background-color: #fff;
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: -1;
}
.dd3 {
    align-items: center;
    box-shadow: inset 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
    width: 100%;
}
.dd3 .m4 {
    border-radius: 8rpx;
    height: 108rpx;
    width: 108rpx;
}
.dd3 .fo {
    align-items: center;
    display: flex;
    flex-grow: 1;
    padding-left: 16rpx;
    width: 562rpx;
}
.dd3 .fo .fk3 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}
.dd3 .fo .t {
    color: #151519;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    line-height: 28rpx;
}
.dd3 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.ah- {
    padding: 32rpx 32rpx 108rpx;
}
.ah- .dl {
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    line-height: 36rpx;
}
.ah- .dl:not(:first-child) {
    margin-top: 12rpx;
}
.ah- .dl .lj {
    color: #58595b;
    flex: 0;
    white-space: nowrap;
}
.ah- .dl .dd {
    color: #151516;
    flex: 1;
}
.ah- .dl .dd .amw {
    margin-top: 16rpx;
}
.ah- .dl .dd .amw .att {
    border-radius: 8rpx;
}
.ha {
    background-color: #fff;
    bottom: 0;
    box-shadow: inset 0rpx 2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 1;
}
.ha .ak4 {
    height: 92rpx;
    justify-content: flex-end;
    padding-right: 32rpx;
}
.ha .ak4,
.ha .ak4 .btn {
    align-items: center;
    display: flex;
}
.ha .ak4 .btn {
    border-radius: 8rpx;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 28rpx;
    margin-left: 16rpx;
    width: 144rpx;
}
.ha .ak4 .btn.as_ {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    color: #151516;
}
.ha .ak4 .btn.as9 {
    background: #07c160;
    color: #fff;
}
.ak3 {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 40rpx;
    width: 580rpx;
}
.ak3 .t {
    color: #151516;
    font-family: PingFangSC-Medium;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.ak3 .dd {
    color: #58595b;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
}
.ak3 .btn {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-family: PingFangSC-Regular;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 46rpx;
    margin-top: 40rpx;
    width: 500rpx;
}
.ak3 .btn,
.ak3 .c6t {
    align-items: center;
    display: flex;
    justify-content: center;
}
.ak3 .c6t {
    color: #07c160;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
    margin-top: 32rpx;
}
.ak3 .c6t image {
    height: 36rpx;
    margin-right: 12rpx;
    width: 36rpx;
}
</style>
