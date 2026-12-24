<template>
    <view>
        <r style="display: contents">
            <el usePlace title="导出订单小票"></el>
            <v class="gk_" id="page-container">
                <v class="fo">小票样例</v>
                <v class="d8u">
                    <v class="ads">
                        <v class="gk-">
                            <v class="aot">快递-已支付</v>
                            <v class="order-import-time">导出时间:2020-05-28 15:23:01</v>
                        </v>
                        <v class="gla">
                            <v class="glb" id="sensitive-info">
                                <v class="glc">1</v>
                                <v class="gld">
                                    <v class="order-user-name">{{ sensitiveInfo.nickname }}</v>
                                    <v class="order-user-phone">{{ sensitiveInfo.phone }}</v>
                                </v>
                            </v>
                            <v class="ze">
                                <v class="express-contracter">联系人：{{ sensitiveInfo.receiver }}</v>
                                <v class="receive-address">收货地址：{{ sensitiveInfo.receiveAddress }}</v>
                            </v>
                        </v>
                        <v class="glg" id="money-info">
                            <v class="glh">商品</v>
                            <v class="gli">{{ moneyInfo.moneyLabel }}</v>
                            <v class="goods-num-label">数量</v>
                        </v>
                        <v class="abd">
                            <v class="abe">
                                <v class="d0">护手霜（100毫升）</v>
                                <v class="qb">{{ moneyInfo.moneyValue }}</v>
                                <v class="ame">1</v>
                            </v>
                            <v class="abe">
                                <v class="d0">护手霜护手霜护手霜护手霜护手霜护手霜护手霜护手霜（100毫升）</v>
                                <v class="qb">{{ moneyInfo.moneyValue }}</v>
                                <v class="ame">1</v>
                            </v>
                            <block v-if="showMoneyInfo">
                                <v class="abe glj">
                                    <v class="d0">运费</v>
                                    <v class="qb">5</v>
                                    <v class="ame"></v>
                                </v>
                                <v class="abe an2">
                                    <v class="d0">优惠</v>
                                    <v class="qb">-6</v>
                                    <v class="ame"></v>
                                </v>
                                <v class="abg">
                                    <v class="d0">总计</v>
                                    <v class="qb">15</v>
                                    <v class="ame">2</v>
                                </v>
                            </block>
                        </v>
                        <v class="alu" v-if="showCaptainInfo">
                            <v class="glk">
                                <g externalClass="e_" :src="imgUtil.getCDNImgURL('wx/99fd.jpeg')"></g>
                            </v>
                            <v class="right">
                                <v class="alw">团长主页</v>
                                <v class="gll">帮卖介绍</v>
                            </v>
                        </v>
                        <v class="gle" id="captain-info">
                            <v class="glf">下单时间:2020-05-08 14:36:24</v>
                            <v class="order-sort-num">1/2</v>
                        </v>
                    </v>
                </v>
                <t bgColor="#f0f0f0"></t>
            </v>
            <v class="f5n" v-if="ready">
                <v class="glm">
                    <v class="a9q">
                        <v class="operation-label">敏感信息打码</v>
                        <switch @change="onSensitiveChange" :checked="hideSensitiveInfo" color="#07C160" style="scale: 0.88"></switch>
                    </v>
                    <v class="a9q">
                        <v class="operation-label">显示金额信息</v>
                        <switch @change="onMoneyChange" :checked="showMoneyInfo" color="#07C160" style="scale: 0.88"></switch>
                    </v>
                    <v class="a9q">
                        <v class="operation-label">底部显示主页信息</v>
                        <switch @change="onCaptainChange" :checked="showCaptainInfo" color="#07C160" style="scale: 0.88"></switch>
                    </v>
                    <v class="a9q gln">
                        <picker @change="onOrderTypeChange" class="cus" :range="orderTypes" rangeKey="name" :value="typeIndex">
                            <v class="glo">
                                <v class="c_d">{{ orderTypes[typeIndex].name }}</v>
                                <v class="ev"></v>
                            </v>
                        </picker>
                    </v>
                </v>
                <v class="cly">
                    <v @tap.native="openEmailDialog" class="lf">确定导出</v>
                </v>
                <t bgColor="white"></t>
            </v>
            <cy @close="closeEmailDialog" @submit="send" exportType="RECEIPT" v-if="showEmailDialog"></cy>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var n = require('../../$/a5');
var o = require('../../c');
var i = (e) =>
    e
        ? {
              nickname: '晴空万里',
              phone: '188****8888',
              receiver: '张*',
              receiveAddress: '河北省秦皇岛市北戴河区中山大道12号'
          }
        : {
              nickname: '晴空万里',
              phone: '18888888888',
              receiver: '张三',
              receiveAddress: '河北省秦皇岛市北戴河区中山大道12号'
          };
(0, n.p)({
    pageProperties: o.az,
    data: {
        hideSensitiveInfo: false,
        sensitiveInfo: i(),
        showMoneyInfo: false,
        moneyInfo: {
            moneyLabel: '',
            moneyValue: ''
        },
        showCaptainInfo: false,
        orderTypes: [
            {
                name: '按跟团号顺序导出',
                sort: 0
            },
            {
                name: '按团长顺序导出',
                sort: 3
            },
            {
                name: '按物流类型导出',
                sort: 1
            },
            {
                name: '相同下单人的订单排在一起',
                sort: 2
            }
        ],
        typeIndex: 0
    },
    baseTop: 68,
    sensitiveInfoTop: 165,
    moneyInfoTop: 260,
    onLoad: (0, t._)(function (e) {
        var that = this;
        that.query = that.$query || e || {};
        that.fetchLastConfig();
        that.initDomInfo();
        that.initEvents();
        return (0, t.f)();
    }),
    onUnload() {
        if (this.onCancelSetCustomPrint) {
            this.onCancelSetCustomPrint();
        }
    },
    initDomInfo() {
        try {
            var e = uni.createSelectorQuery();
            e.select('#page-container').boundingClientRect((e) => {
                this.baseTop = e.top;
            });
            e.select('#sensitive-info').boundingClientRect((e) => {
                this.sensitiveInfoTop = e.top;
            });
            e.select('#money-info').boundingClientRect((e) => {
                this.moneyInfoTop = e.top;
            });
            e.select('#captain-info').boundingClientRect((e) => {
                this.captainInfoTop = e.top;
            });
            e.exec();
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
            this.$error({
                name: 'customPrint initDomInfo error',
                msg: 'customPrint initDomInfo error',
                e: e
            });
        }
    },
    initEvents() {
        this.onCancelSetCustomPrint = t.J.listenOnce(116, (e) => {
            var { collectionActivityNo: t, startDate: n, endDate: o, filterCondition: i = [], isSelectOrderSn: a = false, startOrderSn: s, endOrderSn: r } = e || {};
            this.setData({
                collectionActivityNo: t,
                startDate: n,
                endDate: o,
                filterCondition: i,
                isSelectOrderSn: a,
                startOrderSn: s,
                endOrderSn: r
            });
        });
    },
    fetchLastConfig: (0, t._)(function () {
        var that = this;
        var { orderTypes: n } = that;
        return (0, t.n)(
            (0, t.o)(function () {
                return (0, t.A)(o.aA, function (t) {
                    if (t) {
                        var { maskSensitiveInfo: o, showGoodsAmount: i, showActivityOwnerInfo: a, sortType: s = 0 } = t;
                        var r = n.findIndex((e) => e.sort === s);
                        that.setData(
                            {
                                hideSensitiveInfo: !!o,
                                showMoneyInfo: !!i,
                                showCaptainInfo: !!a,
                                typeIndex: r >= 0 ? r : 0
                            },
                            () => {
                                that.changeInitData();
                            }
                        );
                    }
                });
            }, t.q),
            function () {
                that.setData({
                    ready: true
                });
            }
        );
    }),
    changeInitData() {
        var { hideSensitiveInfo: e, showMoneyInfo: t } = this;
        if (e) {
            this.setData({
                sensitiveInfo: i(e)
            });
        }
        if (t) {
            this.setData({
                moneyInfo: {
                    moneyLabel: '金额',
                    moneyValue: '8'
                }
            });
        }
    },
    onSensitiveChange(e) {
        var { value: n } = (0, t.g)(e);
        var o = i(n);
        this.setData({
            hideSensitiveInfo: n,
            sensitiveInfo: o
        });
        uni.pageScrollTo({
            scrollTop: this.sensitiveInfoTop - this.baseTop,
            duration: 300
        });
    },
    onMoneyChange(e) {
        var { value: n } = (0, t.g)(e);
        this.setData({
            showMoneyInfo: n
        });
        n
            ? this.setData({
                  moneyInfo: {
                      moneyLabel: '金额',
                      moneyValue: '8'
                  }
              })
            : this.setData({
                  moneyInfo: {
                      moneyLabel: '',
                      moneyValue: ''
                  }
              });
        uni.pageScrollTo({
            scrollTop: this.moneyInfoTop - this.baseTop,
            duration: 300
        });
    },
    onCaptainChange(e) {
        var { value: n } = (0, t.g)(e);
        this.setData({
            showCaptainInfo: n
        });
        uni.pageScrollTo({
            scrollTop: this.captainInfoTop - this.baseTop,
            duration: 300
        });
    },
    onOrderTypeChange(e) {
        var { value: n } = (0, t.g)(e);
        this.setData({
            typeIndex: n
        });
    },
    openEmailDialog: (0, t._)(function () {
        this.setData({
            showEmailDialog: true
        });
        return (0, t.f)();
    }),
    closeEmailDialog() {
        this.setData({
            showEmailDialog: false
        });
    },
    send: (0, t._)(function (n) {
        var that = this;
        var {
            collectionActivityNo: a,
            startDate: s,
            endDate: r,
            hideSensitiveInfo: c,
            showMoneyInfo: l,
            showCaptainInfo: h,
            typeIndex: d,
            orderTypes: f,
            filterCondition: p,
            isSelectOrderSn: u,
            startOrderSn: m,
            endOrderSn: v
        } = that;
        var I = (0, o.aB)(p);
        var y = {};
        Object.assign(
            y,
            e({}, I),
            u
                ? {
                      participateNoStart: m,
                      participateNoEnd: v
                  }
                : {}
        );
        var D = f[d] || {};
        var { email: T } = (0, t.g)(n);
        return (0, t.f)(
            (0, o.aC)({
                data: e(
                    {
                        emailAddress: T,
                        fileType: o.aD.ORDER_RECEIPT,
                        activityNo: a,
                        startDate: s,
                        endDate: r,
                        maskSensitiveInfo: c ? 1 : 0,
                        showGoodsAmount: l ? 1 : 0,
                        showActivityOwnerInfo: h ? 1 : 0,
                        sortType: D.sort || 0
                    },
                    y
                )
            }).catch(t.e),
            function (e) {
                if (e && e.success) {
                    that.hasSended = true;
                    that.showToast('操作成功，正在导出到邮箱', 2000);
                    setTimeout(() => {
                        that.closeEmailDialog();
                    }, 500);
                }
            }
        );
    }),
    showToast(e, n) {
        if (void 0 === n) {
            n = 1500;
        }
        (0, t.h)({
            title: e,
            icon: 'none',
            duration: n
        });
    }
});
</script>
<style>
.gk_ {
    padding-bottom: 620rpx;
}
.gk_ .fo {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
    padding: 32rpx 24rpx;
}
.gk_ .d8u {
    padding: 0 24rpx;
}
.ads {
    background-color: #fff;
    color: #151516;
    font-size: 28rpx;
    padding: 40rpx 28rpx;
}
.ads .gk- {
    display: flex;
    line-height: 40rpx;
    padding-bottom: 14rpx;
}
.ads .gla {
    padding-bottom: 12rpx;
}
.ads .aot {
    flex: 1;
    margin-left: 4rpx;
}
.ads .glb {
    align-items: center;
    display: flex;
    margin-bottom: 8rpx;
    padding-right: 8rpx;
}
.ads .glc {
    font-size: 100rpx;
    font-weight: 700;
    line-height: 100rpx;
    margin-right: 16rpx;
}
.ads .gld {
    font-size: 32rpx;
    font-weight: 400;
    line-height: 40rpx;
}
.ads .gle {
    display: flex;
    margin: 0 4rpx;
}
.ads .gle .glf {
    flex: 1;
    font-size: 28rpx;
    line-height: 40rpx;
}
.ads .glg {
    display: flex;
    font-size: 36rpx;
    font-weight: 700;
    justify-content: space-between;
    line-height: 50rpx;
    padding-bottom: 8rpx;
}
.ads .ze {
    font-size: 32rpx;
    line-height: 44rpx;
    word-break: break-all;
}
.ads .glh {
    width: 400rpx;
}
.ads .gli {
    text-align: right;
    width: 120rpx;
}
.ads .abd {
    padding-bottom: 8rpx;
}
.ads .abe {
    display: flex;
    font-size: 32rpx;
    line-height: 50rpx;
}
.ads .abe.glj {
    padding-top: 8rpx;
}
.ads .abe.an2 {
    margin: 4rpx 0;
}
.ads .d0 {
    width: 400rpx;
}
.ads .qb {
    flex: 1;
    text-align: right;
    width: 120rpx;
    word-break: break-all;
}
.ads .ame {
    text-align: right;
    width: 100rpx;
}
.ads .abg {
    display: flex;
    font-size: 36rpx;
    font-weight: 700;
    justify-content: space-between;
    line-height: 50rpx;
    margin: 0 4rpx;
}
.ads .alu {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    margin-bottom: 10rpx;
}
.ads .alu .glk {
    height: 228rpx;
    margin: 0 18rpx 8rpx 0;
    width: 228rpx;
}
.ads .alu .e_ {
    height: 100%;
    width: 100%;
}
.ads .alu .right {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
}
.ads .alu .right .alw {
    font-size: 40rpx;
    line-height: 48rpx;
    margin-bottom: 8rpx;
}
.ads .alu .right .gll {
    font-size: 28rpx;
    line-height: 40rpx;
}
.ads .alu .right .alw,
.ads .alu .right .gll {
    text-align: center;
}
.f5n {
    background-color: #fff;
    bottom: 0;
    color: #151516;
    font-size: 28rpx;
    left: 0;
    position: fixed;
    right: 0;
}
.f5n .glm {
    padding: 0 24rpx;
}
.f5n .a9q {
    align-items: center;
    border-bottom: 2rpx solid #ededed;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    width: 100%;
}
.f5n .a9q.gln {
    border-bottom: none;
}
.f5n .cly {
    border-top: 2rpx solid #ededed;
    padding: 24rpx;
}
.f5n .cly,
.f5n .lf {
    display: flex;
    justify-content: center;
}
.f5n .lf {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 86rpx;
    width: 700rpx;
}
.f5n .cus,
.f5n .glo {
    width: 100%;
}
.f5n .glo {
    align-items: center;
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding-right: 20rpx;
}
.f5n .glo .c_d {
    line-height: 1;
}
.f5n .glo .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    width: 30rpx;
}
</style>
