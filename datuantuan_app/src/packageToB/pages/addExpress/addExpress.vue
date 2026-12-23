<template>
    <view>
        <r style="display: contents">
            <v class="ghu">
                <el usePlace title="快递信息"></el>
                <v class="du8" v-if="isJoinOrderRecordExist">拼团订单添加物流信息后将自动免拼</v>
                <v class="ze">
                    <v class="ghv">快递单号</v>
                    <v class="ghw">
                        <input @blur="Un" @focus="onFocus" @input="Uo" class="express-no-input y4" placeholder="请输入" placeholderClass="aam" :value="expressNo" />
                        <v @tap.native="handleClear" class="ar_" v-if="expressNo"></v>
                        <v @tap.native="handleScan" class="fpr"></v>
                    </v>
                </v>
                <v @tap.native="Uy" class="ze">
                    <v class="ghv">快递公司</v>
                    <v class="ghw">
                        <v class="cxn">
                            <text :class="expressCompany ? 'gh1' : 'gh2'">{{ expressCompany ? expressCompany : '未选择' }}</text>
                            <g externalClass="c8e" src="https://promotion.pddpic.com/promo/ktt/wx/7044.png.slim.png"></g>
                        </v>
                    </v>
                </v>
                <v class="pg">
                    <v @tap.native="confirm" class="ghz">保存</v>
                    <v @tap.native="handleDelete" class="gh0" v-if="showDeleteBtn">删除</v>
                </v>
            </v>
            <p slow @close="Uz" :show="showSelectCompanyPanel" title="选择快递公司">
                <v class="a3_" slot="body">
                    <eg @onSearch="UA" exClsSearchClass="gh3" placeholder="请输入快递公司" placeholderStyle="color: #9C9C9C;" :searchValue="searchCompany"></eg>
                    <scroll-view scrollY class="gh4" v-if="searchCompanys.length > 0">
                        <v @tap.native.stop.prevent="UB($event, { item })" class="gh6" :data-item="item" v-for="(item, index) in searchCompanys" :key="index">
                            <text class="f1s">{{ item }}</text>

                            <g externalClass="h7" src="https://promotion.pddpic.com/promo/ktt/wx/9e6a.png.slim.png" v-if="item === expressCompany"></g>
                        </v>
                    </scroll-view>
                    <v class="gh5" v-else>
                        <g src="https://promotion.pddpic.com/promo/ktt/wx/8288.png.slim.png"></g>
                        <p>暂无搜索结果，请检查快递名称是否输入正确或选择【其他】物流方式</p>
                    </v>
                    <t></t>
                </v>
            </p>
            <tq @close="closeCompanyDialog" @confirm="Uq" :companyList="suggestCompanyList" v-if="showSuggestionCompanyDialog"></tq>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var s = require('../../../@babel/runtime/w');
var e = require('../../../c');
var t = require('../../c');
(0, e.f_)({
    pageProperties: t.k,
    data: {
        searchCompany: '',
        expressNo: '',
        expressCompany: '',
        searchCompanys: [],
        showDeleteBtn: false,
        isJoinOrderRecordExist: false,
        showSelectCompanyPanel: false
    },
    initProperties: {
        allCompanys: [],
        isCompanyInput: false,
        query: {},
        orderSn: '',
        cancelListener: null,
        originDataInfo: {},
        isModify: false,
        activityNo: '',
        logisticsBizSn: '',
        isFetching: false
    },
    methods: {
        onLoad: (0, e._)(function () {
            var that = this;
            that.query = that.$query || {};
            var { order_sn: n } = that.query;
            that.orderSn = n;
            that.cancelListener = e.J.listenOnce('onForwardAddExpress', (e) => {
                that.originDataInfo = s({}, e || {});
                that.s({
                    expressNo: e.shippingNo,
                    expressCompany: e.shippingCompany
                });
                that.isModify = e.isModify;
                that.activityNo = e.activityNo;
                that.logisticsBizSn = e.logisticsBizSn;
                that.Um(e || {});
                that.initGroupBuyStatus();
            });
            return (0, e.f)((0, t.l)().catch(e.e), function (s) {
                that.allCompanys = (s || []).map((s) => s.shipName || '');
                that.s({
                    searchCompanys: that.allCompanys
                });
                that.confirm = (0, e.t)(that.confirm);
                that.delete = (0, e.t)(that.delete);
            });
        }),
        onUnload() {
            if (this.cancelListener) {
                this.cancelListener();
            }
        },
        Um(s) {
            var { shippingNo: e, activityNo: t } = s;
            this.s({
                showDeleteBtn: !(!e || !t)
            });
        },
        Un() {
            this.Ur();
            setTimeout(() => {
                this.isFetching = false;
            }, 2000);
        },
        onFocus() {
            this.isFetching = true;
        },
        Uo(s) {
            var e = s.detail.value;
            this.isFetching = true;
            this.s({
                expressNo: e
            });
        },
        Up(s) {
            if (void 0 === s) {
                s = [];
            }
            this.s({
                focus: false,
                showSuggestionCompanyDialog: true,
                suggestCompanyList: s
            });
        },
        Uq(s) {
            var { companyName: t } = (0, e.g)(s);
            if (t) {
                this.s({
                    expressCompany: t
                });
            }
            this.closeCompanyDialog();
        },
        closeCompanyDialog() {
            this.s({
                showSuggestionCompanyDialog: false,
                suggestCompanyList: []
            });
        },
        Ur: (0, e._)(function () {
            var i = false;
            var that = this;
            that.isFetching = true;
            var { expressNo: o } = that;
            if (o && /^[0-9a-zA-Z]*$/.test(o)) {
                var a = '';
                return (0, e.n)(
                    (0, e.o)(
                        function () {
                            return (0, e.f)(
                                that.$baseRequest(
                                    s(
                                        s({}, t.m),
                                        {},
                                        {
                                            data: {
                                                collectionActivityNo: that.activityNo,
                                                trackNo: o
                                            }
                                        }
                                    )
                                ),
                                function (s) {
                                    var e = (s = s || {}).result || [];
                                    setTimeout(() => {
                                        that.isFetching = false;
                                    }, 100);
                                    if (0 !== e.length) {
                                        if (1 === e.length) {
                                            a = e[0] || '';
                                        } else {
                                            that.Up(e);
                                        }
                                    } else {
                                        i = true;
                                    }
                                }
                            );
                        },
                        function () {
                            that.isFetching = false;
                        }
                    ),
                    function (s) {
                        if (i) {
                            return s;
                        }
                        that.s({
                            expressCompany: a
                        });
                    }
                );
            }
            that.isFetching = false;
        }),
        Us() {
            this.s({
                searchCompanys: []
            });
        },
        Ut() {
            this.s({
                focus: true
            });
        },
        handleCompanyBlur() {
            this.s({
                focus: false
            });
        },
        Uu() {
            this.s({
                expressCompany: '',
                focus: true
            });
        },
        confirm: (0, e._)(function () {
            var that = this;
            var { expressNo: t, expressCompany: i } = that;
            if (t) {
                if (i) {
                    return (0, e.f)(that.Ux(), function (n) {
                        if (n) {
                            return (0, e.a8)(
                                that.Uw({
                                    expressNo: t,
                                    expressCompany: i
                                })
                            );
                        }
                    });
                }
                that.$showToast({
                    title: '请选择快递公司'
                });
            } else {
                that.$showToast({
                    title: '请输入快递单号'
                });
            }
        }),
        delete() {
            e.w
                .showModal({
                    content: '确定删除本快递单信息？',
                    cancelText: '取消',
                    confirmText: '确定'
                })
                .then((s) => {
                    if (s.confirm) {
                        this.removeLogistics();
                    }
                });
        },
        Uv() {
            (0, e.dy)();
        },
        handleClear() {
            setTimeout(() => {
                this.s({
                    expressNo: '',
                    expressCompany: ''
                });
            }, 300);
        },
        handleScan() {
            uni.scanCode({
                success: (s) => {
                    s && s.result
                        ? (this.s({
                              expressNo: s.result
                          }),
                          this.Ur())
                        : this.handleScanFail(s);
                },
                fail: (s) => {
                    (s && s.errMsg && s.errMsg.indexOf('cancel')) || this.handleScanFail(s);
                }
            });
        },
        handleScanFail(s) {
            this.$error({
                e: s,
                msg: 'scan express fail'
            });
            this.$showToast({
                title: '无法识别，请手动输入'
            });
        },
        initGroupBuyStatus: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest(
                        s(
                            s({}, t.n),
                            {},
                            {
                                data: {
                                    activity_no: that.activityNo
                                }
                            }
                        )
                    )
                    .catch((s) => s),
                function (s) {
                    if (s && s.success) {
                        var {
                            result: { isJoinOrderRecordExist: e = false }
                        } = s;
                        var t = {
                            isJoinOrderRecordExist: e
                        };
                        that.s(t);
                    }
                }
            );
        }),
        Uw: (0, e._)(function (i) {
            var { expressNo: n, expressCompany: o } = i;
            var that = this;
            var r = that.isModify;
            var c = o;
            var l = n;
            var h = that.logisticsBizSn || null;
            var p = r ? that.originDataInfo.expressNo : null;
            var u = r ? that.originDataInfo.expressCompany : null;
            var m = {
                orderSn: that.orderSn,
                company: c,
                trackNo: l,
                logisticsBizSn: h
            };
            if ((p !== l || u !== c || !h) && (h || l || c)) {
                var y = t.o;
                if (h) {
                    y = t.p;
                }
                return (0, e.f)(
                    that
                        .$baseRequest(
                            s(
                                s({}, y),
                                {},
                                {
                                    data: m
                                }
                            )
                        )
                        .catch(e.e),
                    function (s) {
                        if (s && s.success) {
                            setTimeout(() => {
                                that.$showToast({
                                    title: l ? '提交成功，快递单号将发送给顾客' : '删除成功'
                                });
                            }, 400);
                            that.Uv();
                        }
                    }
                );
            }
        }),
        removeLogistics: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest(
                        s(
                            s({}, t.r),
                            {},
                            {
                                data: {
                                    logistics_biz_sn: that.logisticsBizSn,
                                    order_sn: that.orderSn
                                }
                            }
                        )
                    )
                    .catch(e.e),
                function (s) {
                    (null == s ? void 0 : s.success)
                        ? (setTimeout(() => {
                              that.$showToast({
                                  title: '删除成功'
                              });
                          }, 400),
                          that.Uv())
                        : that.$showToast({
                              title: '删除失败'
                          });
                }
            );
        }),
        Ux: (0, e._)(function () {
            var that = this;
            var { expressNo: t, expressCompany: i } = that;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_order/business/logistics/check_track_no_pattern',
                        data: {
                            track_no: t,
                            company: i
                        },
                        $e: true
                    })
                    .catch(e.e),
                function (e) {
                    return (
                        !!(null == e ? void 0 : e.result) ||
                        (that.$showToast({
                            title: '物流单号格式错误'
                        }),
                        false)
                    );
                }
            );
        }),
        Uy() {
            this.isFetching ||
                this.s({
                    showSelectCompanyPanel: true,
                    searchCompanys: this.allCompanys
                });
        },
        Uz() {
            this.s({
                searchCompany: '',
                showSelectCompanyPanel: false
            });
        },
        UA(s) {
            var e = s.detail.value;
            this.s({
                searchCompany: e || '',
                searchCompanys: e ? this.allCompanys.filter((s) => s.includes(e)) : this.allCompanys
            });
        },
        UB(s) {
            var { item: t } = (0, e.g)(s);
            this.s({
                expressCompany: t
            });
            this.Uz();
        }
    }
});
</script>
<style>
.ghu {
    min-height: 100vh;
}
.ghu .du8 {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 32rpx;
}
.ghu .ze {
    align-items: center;
    background: #fff;
    border-bottom: 2rpx solid #f4f4f4;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding-left: 32rpx;
    position: relative;
    width: 100%;
}
.ghu .ze .ghv {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    width: 160rpx;
}
.ghu .ze .ghw {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-right: 32rpx;
    position: relative;
}
.ghu .y4 {
    color: #151516;
    flex: 1;
    font-size: 38rpx;
    height: 30rpx;
    line-height: 1;
}
.ghu .fpr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/06a6.png.slim.png');
    height: 48rpx;
    margin-left: 56rpx;
    width: 48rpx;
}
.ghu .ar_,
.ghu .fpr {
    background-repeat: no-repeat;
    background-size: 100% 100%;
}
.ghu .ar_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8f78.png.slim.png');
    box-sizing: initial;
    height: 36rpx;
    margin-left: 16rpx;
    width: 36rpx;
}
.ghu .pg {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-top: 48rpx;
}
.ghu .ghz {
    background: var(--theme-color-green, #07c160);
    color: #fff;
}
.ghu .gh0,
.ghu .ghz {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 670rpx;
}
.ghu .gh0 {
    background: #fff;
    border: 1px solid #ff6722;
    color: #ff6722;
    margin-top: 30rpx;
}
.aam {
    color: #9c9c9c;
    font-size: 30rpx;
}
.cxn {
    align-items: center;
    display: flex;
    margin-left: 20rpx;
}
.cxn .gh1 {
    color: #151516;
    font-size: 30rpx;
}
.cxn .gh2 {
    color: #9c9c9c;
    font-size: 30rpx;
}
.a3_ {
    background-color: #fff;
    height: 70vh;
    overflow: hidden;
}
.a3_ .gh3 {
    height: 80rpx;
    margin: 20rpx auto;
    width: 100vw;
}
.a3_ .gh3,
.a3_ .gh4 {
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.a3_ .gh4 {
    height: calc(70vh - 110rpx - constant(safe-area-inset-bottom));
    height: calc(70vh - 110rpx - env(safe-area-inset-bottom));
    overflow-y: scroll;
}
.a3_ .gh5 {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: calc(70vh - 208rpx);
    justify-content: center;
    width: 100%;
}
.a3_ .gh5 image {
    height: 260rpx;
    width: 260rpx;
}
.a3_ .gh5 p {
    color: #9c9c9c;
    font-size: 26rpx;
    text-align: center;
    width: 520rpx;
}
.a3_ .gh6 {
    align-items: center;
    background: #fff;
    box-shadow: inset 0-1px 0 0 rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    width: 100%;
}
.a3_ .gh6 .f1s {
    color: #151516;
    font-size: 32rpx;
}
.a3_ .gh6 .h7 {
    height: 44rpx;
    width: 44rpx;
}
.c8e {
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
</style>
