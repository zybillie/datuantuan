<template>
    <view>
        <r style="display: contents">
            <el usePlace title="企微账号许可购买"></el>
            <v class="gtz">
                <v class="dah">
                    <v class="b3l">
                        <v>请确认购买企业信息</v>
                        <v class="gt3">
                            <g externalClass="gp" :src="imgUtil.getCDNImgURL('wx/d342')"></g>
                            <v @tap.native="showPanel" class="d4">如何查看企业ID和本人账号</v>
                        </v>
                    </v>
                    <v class="bvw">
                        <v class="lj">企业ID < text class="b48">*</v>
                        <input
                            @blur="onCorpIdChange"
                            @input="changeCorpId"
                            class="y4"
                            :disabled="inputDisabled || renewOpenUserIds.length > 0"
                            placeholder="请输入企业ID"
                            placeholderClass="v4"
                            :value="corpId"
                        />
                    </v>
                    <v class="bvw">
                        <v class="lj">
                            企业名称
                            <text class="b48">*</text>
                        </v>
                        <input @input="changeCorpName" class="y4" :disabled="inputDisabled" placeholder="请输入企业名称" placeholderClass="v4" :value="corpName" />
                    </v>
                    <v class="bvw" v-if="showUidInput">
                        <v class="lj">
                            本人账号
                            <text class="b48">*</text>
                        </v>
                        <input
                            @input="changeOpenUserId"
                            class="y4"
                            :disabled="inputDisabled || renewOpenUserIds.length > 0"
                            placeholder="请输入本人账号"
                            placeholderClass="v4"
                            :value="openUserId"
                        />
                    </v>
                </v>
                <v class="dah" v-if="unPay.paySn">
                    <v class="b3l" style="color: #ff6722">您有1笔订单待支付</v>
                    <v class="gt4 gt8">
                        <g externalClass="un" :src="imgUtil.getCDNImgURL('wx/6db2')"></g>
                        <v class="dd">
                            <v class="t">快团团社群助手许可账号(1年)</v>
                            <v class="ha">
                                <v class="left">
                                    <v class="azy">¥</v>
                                    <v class="ep" v-if="price">{{ price }}</v>
                                    <v class="ep" v-else>-</v>
                                    <v class="d4">/账号</v>
                                </v>
                                <v class="y5">
                                    <text style="font-size: 24rpx">x</text>
                                    {{ unPay.number }}
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="bwa">
                        <v class="lj">商品总价</v>
                        <v class="lk" v-if="unPay.originPrice">¥{{ unPay.originPrice }}</v>
                        <v class="lk" v-else>-</v>
                    </v>
                    <v class="bwa">
                        <v class="lj">优惠</v>
                        <v class="lk" v-if="unPay.discountPrice">-¥{{ unPay.discountPrice }}</v>
                        <v class="lk" v-else>-</v>
                    </v>
                    <v class="bc6"></v>
                    <v class="bwa" style="height: 50rpx; padding-top: 8rpx; box-sizing: content-box">
                        <v class="lj">应付款</v>
                        <v class="lk ep" v-if="unPay.price">
                            <v class="azy">¥</v>
                            {{ unPay.price }}
                        </v>
                        <v class="lk ep" v-else>-</v>
                    </v>
                </v>
                <block v-else>
                    <v class="dah">
                        <v class="b3l" style="margin-bottom: 16rpx">
                            <text v-if="renewOpenUserIds.length > 0">已选择为{{ renewOpenUserIds.length }}个账号续期</text>
                            <text v-else>请确认购买许可账号数量</text>
                        </v>
                        <v class="ej-" v-if="expireTime || renewOpenUserIds.length > 0">
                            <v class="left">
                                <text v-if="renewOpenUserIds.length > 0">本次续期账号许可有效期：{{ nextExpireTime }}</text>
                                <text v-else>本次增购账号许可有效期：{{ effectParentOrderNum === 2 ? nextExpireTime : expireTime }}</text>
                            </v>
                            <v class="right" v-if="renewOpenUserIds.length > 0"></v>
                            <v @tap.native="showRulePanel" class="right" v-else>
                                <text>增购规则</text>
                                <g externalClass="gp" :src="imgUtil.getCDNImgURL('wx/3d9a')"></g>
                            </v>
                        </v>
                        <v class="gt0" v-else>
                            <v class="gt1">建议购买账号数：{{ recommend }}</v>
                            <v class="gt2">(企业近30天有{{ recommend }}名员工使用)</v>
                        </v>
                        <v class="gt4">
                            <g externalClass="un" :src="imgUtil.getCDNImgURL('wx/6db2')"></g>
                            <v class="dd">
                                <v class="t">快团团社群助手许可账号(1年)</v>
                                <v class="gt5">
                                    <v class="gt6">
                                        <g :src="imgUtil.getCDNImgURL('wx/6742')"></g>
                                    </v>
                                    <v>超过1000+头部团长已购买</v>
                                </v>
                                <v class="an2" v-if="expireTime && renewOpenUserIds.length === 0">已按照有效期折算单价</v>
                                <v class="ha">
                                    <v class="left">
                                        <v class="azy">¥</v>
                                        <v class="ep" v-if="price">{{ price }}</v>
                                        <v class="ep" v-else>-</v>
                                        <v class="d4">/账号</v>
                                        <v class="e_c">￥{{ PRICE }}</v>
                                    </v>
                                    <v class="guh">
                                        <v @tap.native="minus" class="aks"></v>
                                        <input
                                            @blur="onValueBlur"
                                            @input="onValueChange"
                                            class="gui"
                                            cursorSpacing="50"
                                            :disabled="renewOpenUserIds.length > 0"
                                            type="number"
                                            :value="count"
                                        />
                                        <v @tap.native="plus" class="a-u"></v>
                                        <v class="b" v-if="renewOpenUserIds.length > 0"></v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="dah">
                        <v class="b3l">价格明细</v>
                        <v class="bwa">
                            <v class="lj">商品总价</v>
                            <v class="lk" v-if="price">
                                <block v-if="corpId && corpName">
                                    <text v-if="!expireTime">¥{{ tools.stdFormatPrice(sum * 1 + price * 1) }}</text>
                                    <text v-else>¥{{ sum }}</text>
                                </block>
                                <text v-else>¥{{ sum }}</text>
                            </v>
                            <v class="lk" v-else>-</v>
                        </v>
                        <v class="bwa">
                            <v class="lj">优惠</v>
                            <v class="lk gt9" v-if="price">
                                <block v-if="corpId && corpName">
                                    <text v-if="!expireTime">（首次购买免费为管理员开通）-¥{{ price }}</text>
                                    <text v-else-if="renewOpenUserIds.length > 1 && effectParentOrderNum === 1">（首次续期免费为管理员续期）-¥{{ price }}</text>
                                    <text v-else>-¥0</text>
                                </block>
                                <text v-else>-¥0</text>
                            </v>
                            <v class="lk" v-else>-</v>
                        </v>
                        <v class="bc6"></v>
                        <v class="bwa" style="height: 50rpx; padding-top: 8rpx; box-sizing: content-box">
                            <v class="lj">应付款</v>
                            <v class="lk ep" v-if="price">
                                <v class="azy">¥</v>
                                <text v-if="renewOpenUserIds.length > 1 && effectParentOrderNum === 1">{{ tools.stdFormatPrice(sum * 1 - price * 1) }}</text>
                                <text v-else>{{ sum }}</text>
                            </v>
                            <v class="lk ep" v-else>-</v>
                        </v>
                    </v>
                </block>
                <v @tap.native="goToChat" class="gt_">
                    <g :src="imgUtil.getCDNImgURL('wx/d766')"></g>
                    <v>在线客服</v>
                </v>
                <v class="s-">
                    <v class="c8f">支付成功后概不支持退款，请谨慎购买</v>
                    <v class="fhn">
                        <block v-if="unPay.paySn">
                            <v @tap.native="handleCancel" class="gua">取消订单</v>
                            <v @tap.native="handleUnPay" class="gub">去支付</v>
                        </block>
                        <block v-else>
                            <v class="left">
                                <v v-if="corpId && corpName && !expireTime">共{{ count * 1 + 1 }}个账号</v>
                                <v v-else>共{{ count }}个账号</v>
                                <v style="margin-left: 20rpx">合计</v>
                                <v class="gt-" v-if="price">
                                    <v class="azy">¥</v>
                                    <v class="ep">
                                        <text v-if="renewOpenUserIds.length > 1 && effectParentOrderNum === 1">{{ tools.stdFormatPrice(sum * 1 - price * 1) }}</text>
                                        <text v-else>{{ sum }}</text>
                                    </v>
                                </v>
                                <v class="gt-" v-else>-</v>
                            </v>
                            <v @tap.native="createOrder" class="hk">提交订单</v>
                        </block>
                    </v>
                    <t></t>
                </v>
            </v>
            <v class="fum" v-if="closeGuideVisible">
                <v class="k3"></v>
                <v class="gk" :style="'top: ' + kttHeader.navBarHeight + 'px;'">
                    <g externalClass="gul" src="https://promotion.pddpic.com/promo/ktt/wx/304d.png.slim.png"></g>
                    <v class="dd">
                        <g externalClass="gum" src="https://promotion.pddpic.com/promo/ktt/wx/8fc1.png.slim.png"></g>
                        <v class="bqr">
                            <v>点击右上角关闭按钮</v>
                            <v>去【企微】查看订单详情</v>
                        </v>
                    </v>
                </v>
            </v>
            <p slow @close="closePanel" :show="panelVisible" :showGrayBottomLine="false" title="如何查看企业ID和本人账号" titleClass="m7">
                <v class="guc" slot="body">
                    <v class="gud">
                        <v @tap.native="handleTeachTabClick($event, { index: 1 })" :class="'gue ' + (activeTabIndex === 1 ? 'lz' : '')" :data-index="1">查看企业ID</v>
                        <v @tap.native="handleTeachTabClick($event, { index: 2 })" :class="'gue ' + (activeTabIndex === 2 ? 'lz' : '')" :data-index="2">查看本人账号</v>
                    </v>
                    <scroll-view enableFlex scrollY class="br4">
                        <g externalClass="guf gug" :src="imgUtil.getCDNImgURL('wx/d37c')" v-if="activeTabIndex === 1"></g>
                        <block v-else>
                            <v class="c8f">购买后将根据账号开通权限，请勿修改账号信息</v>
                            <g externalClass="guf m3" :src="imgUtil.getCDNImgURL('wx/d948')"></g>
                        </block>
                        <t></t>
                    </scroll-view>
                </v>
            </p>
            <p slow @close="closeRulePanel" :show="rulePanelVisible" :showGrayBottomLine="false" title="增购许可规则" titleClass="m7">
                <v class="guc" slot="body" style="height: 60vh">
                    <scroll-view enableFlex scrollY class="br4 b7f">
                        <v class="t">1. 增购介绍</v>
                        <v class="dd">增购是指在在已经购买的账号许可还在有效期内时，额外增加购买账号许可</v>
                        <v class="t">2. 增购许可有效期</v>
                        <v class="dd">增购许可的有效期与已购买的许可有效截止日期相同</v>
                        <v class="gr">如：账户中已购买的许可有效期至2022年6月30日，那么增购的许可有效期也是截至2022年6月30日</v>
                        <v class="t">3. 增购单价规则</v>
                        <v class="dd">单个账号的单价为￥100/年，增购账号的单价将依据企业账号有效期截止日期按月进行折算。计算规则为：增购账号单价=企业增购账号剩余有效月份*100/12</v>
                        <v class="gr">
                            如：企业于2022年8月31日首次购买了2个账号，首次购买的账号单价为￥100/个/年，2022年9月1日账号开通，则该企业账号的有效期截止日期为2023年8月31日；若企业于2022年10月30日增购3个账号，此时距离该企业账号有效期截止日期还剩10个月，则此时增购的3个账号的单价为：10*100/12=￥83.88
                        </v>
                        <t></t>
                    </scroll-view>
                </v>
            </p>
            <c @close="closeSuccessDialog" :canBgClose="false" :showClose="false" v-if="successVisible">
                <v class="guj">
                    <g externalClass="gl" src="https://promotion.pddpic.com/promo/ktt/wx/df41.png.slim.png"></g>
                    <v class="guk">支付成功</v>
                    <v class="ep">
                        <text class="azy">￥</text>
                        <text v-if="renewOpenUserIds.length > 1 && effectParentOrderNum === 1">{{ tools.stdFormatPrice(sum * 1 - price * 1) }}</text>
                        <text v-else>{{ sum }}</text>
                    </v>
                    <v class="gr">
                        <text v-if="estimateOrderStatus === ESTIMATE_ORDER_STATUS.DONE">账号开通成功，若您已购买多个账号，可前去「快团团社群助手主页」绑定其他员工。</text>
                        <text v-else>您申请的许可账号正在开通中，预计3个工作日内生效，届时会通过企微「快团团社群助手」消息通知您绑定员工账号。</text>
                    </v>
                    <v @tap.native="closeSuccessDialog" class="ha">我知道了</v>
                </v>
            </c>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../$/a5');
var a = require('../../$/lh');
require('../../../n/bh/a');
var r;
var i;
var n = require('../../c');
(i = r || (r = {}))[(i.WAIT = 0)] = 'WAIT';
i[(i.DONE = 10000)] = 'DONE';
var s = {
    paySn: '',
    orderId: '',
    orderType: 1
};
var o = (e) =>
    e && e.length > 0
        ? e
              .split(',')
              .map((e) => e.trim())
              .filter((e) => !!e)
        : [];
(0, t.p)({
    pageProperties: n.dv,
    mixins: [e.gf],
    data: {
        panelVisible: false,
        rulePanelVisible: false,
        sum: 0,
        count: 1,
        price: 0,
        expireTime: '',
        nextExpireTime: '',
        corpId: '',
        corpName: '',
        openUserId: '',
        renewOpenUserIds: [],
        recommend: 1,
        showUidInput: false,
        inputDisabled: false,
        activeTabIndex: 1,
        successVisible: false,
        closeGuideVisible: false,
        unPay: s,
        effectParentOrderNum: 0,
        estimateOrderStatus: r.WAIT,
        ESTIMATE_ORDER_STATUS: r,
        PRICE: 1000
    },
    paying: false,
    onLoad() {
        var { corpId: e = '', userId: t = '', openUserIds: a = '' } = this.$query;
        if (e) {
            var r = o(a);
            this.setData({
                corpId: e,
                openUserId: t,
                renewOpenUserIds: r
            });
            if (r.length > 0) {
                this.setData({
                    count: r.length
                });
            }
        }
    },
    onSignIn: (0, e._)(function () {
        var t = false;
        var that = this;
        var { corpId: r, scene: i } = that.$query;
        return (0, e.d)(
            function () {
                if (r) {
                    return (0, e.f)(that.queryBaseConfig(r), function () {
                        return (0, e.f)(that.queryUnPayOrder(r, true), function () {
                            t = true;
                        });
                    });
                }
            },
            function (r) {
                return t
                    ? r
                    : (0, e.D)(function () {
                          if (i && 't=' === i.slice(0, 2)) {
                              var t = i.slice(2);
                              return (0, e.f)(
                                  that.w(t, false).catch(() => ({})),
                                  function (t) {
                                      var r = (0, e.k)((t = t || {}), 'corpId');
                                      var i = (0, e.k)(t, 'openUserId');
                                      var n = (0, e.k)(t, 'openUserIds');
                                      var s = o(n);
                                      return (0, e.D)(function () {
                                          if (r) {
                                              that.setData({
                                                  corpId: r,
                                                  openUserId: i,
                                                  renewOpenUserIds: s,
                                                  inputDisabled: true
                                              });
                                              if (s.length > 0) {
                                                  that.setData({
                                                      count: s.length
                                                  });
                                              }
                                              return (0, e.f)(that.queryBaseConfig(r), function () {
                                                  return (0, e.a8)(that.queryUnPayOrder(r, true));
                                              });
                                          }
                                      });
                                  }
                              );
                          }
                      });
            }
        );
    }),
    calcSum(t, a) {
        if (t && a) {
            var r = e.N.price(t * a, 1);
            this.setData({
                sum: r
            });
        }
    },
    queryBaseConfig(t) {
        this.$showLoading();
        return this.$baseRequest({
            url: '/api/ktt_gateway/corp_wx/license/get_corp_license_base_info',
            $c: true,
            noNeedProxy: true,
            data: {
                corp_id: t.trim()
            }
        })
            .then((t) => {
                var {
                    originPrice: a,
                    discountPrice: r,
                    expireTime: i,
                    nextExpireTime: n,
                    corpName: s,
                    dynamicCorpPvUserNum: o = 1,
                    estimateOrderStatus: d = 0,
                    effectParentOrderNum: c = 1
                } = t.result || {};
                var u = Math.max(1, +o);
                if (i) {
                    var h = this.renewOpenUserIds.length > 0 ? e.N.price(a, 100) : e.N.price(r, 100);
                    this.setData({
                        price: h,
                        recommend: u,
                        estimateOrderStatus: d,
                        effectParentOrderNum: c,
                        expireTime: e.N.formatTime(i, 'YYYY/M/d'),
                        nextExpireTime: e.N.formatTime(n, 'YYYY/M/d'),
                        showUidInput: false
                    });
                    this.calcSum(h, this.count);
                } else {
                    var p = e.N.price(a, 100);
                    this.setData({
                        price: p,
                        recommend: u,
                        estimateOrderStatus: d,
                        showUidInput: !this.$query.userId && !this.openUserId
                    });
                    this.calcSum(p, this.count);
                }
                if (s) {
                    this.setData({
                        corpName: s
                    });
                }
                this.$hideLoading();
            })
            .catch(() => {
                this.$hideLoading();
            });
    },
    queryUnPayOrder(t, a) {
        this.$showLoading();
        return this.$baseRequest({
            url: '/api/ktt_gateway/corp_wx/license/get_un_pay_order',
            $c: true,
            noNeedProxy: true,
            data: {
                corp_id: t.trim()
            }
        })
            .then((t) => {
                this.$hideLoading();
                if (!t.result) {
                    return null;
                }
                var { orderDetailVo: r } = t.result || {};
                if (!r) {
                    return null;
                }
                var i = e.N.price(r.kttOrderPrice, 100);
                var n = e.N.price(r.preferentialPrice || 0, 100);
                var s = Number(i) + Number(n);
                var o = {
                    paySn: r.kttPaySn,
                    orderType: r.kttOrderType,
                    orderId: r.kttOrderId,
                    number: r.goodsNumber,
                    price: i,
                    discountPrice: n,
                    originPrice: s
                };
                if (!o.paySn) {
                    return null;
                }
                if (a) {
                    var d = o.number;
                    var c = o.originPrice / d;
                    this.setData({
                        count: d,
                        price: c,
                        unPay: o,
                        showUidInput: false
                    });
                    this.calcSum(c, d);
                }
                return o;
            })
            .catch(() => (this.$hideLoading(), null));
    },
    createOrder: (0, e._)(function () {
        var that = this;
        if (!that.paying) {
            if (that.corpId) {
                if (!that.showUidInput || that.openUserId) {
                    that.$showLoading();
                    that.paying = true;
                    var a = {
                        corp_id: that.corpId.trim(),
                        open_userid: that.openUserId.trim(),
                        goods_number: that.count,
                        page_sn: n.dv.page_sn
                    };
                    if (that.renewOpenUserIds.length > 0) {
                        a.open_user_ids = that.renewOpenUserIds;
                    }
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/corp_wx/license/create_order',
                                $c: true,
                                noNeedProxy: true,
                                data: a
                            })
                            .catch(() => ((that.paying = false), {})),
                        function (a) {
                            if (!(null == a ? void 0 : a.result)) {
                                that.$hideLoading();
                                return void (that.paying = false);
                            }
                            var r = (0, e.k)(a, 'result.paySn');
                            var i = (0, e.k)(a, 'result.type');
                            return (0, e.f)(that.handlePay(r, i), function () {
                                that.paying = false;
                                that.$hideLoading();
                            });
                        }
                    );
                }
                that.$showToast({
                    title: '请填写账号ID',
                    icon: 'none'
                });
            } else {
                that.$showToast({
                    title: '请填写企业信息',
                    icon: 'none'
                });
            }
        }
    }),
    handlePay: (0, e._)(function (t, r) {
        var that = this;
        return (0, e.G)(
            (0, e.o)(function () {
                var n = new a.W({
                    orderSn: t,
                    createType: r
                });
                return (0, e.G)(
                    (0, e.o)(
                        function () {
                            return (0, e.f)(n.start(), function () {
                                if (that.handlePaySuccess) {
                                    that.handlePaySuccess();
                                }
                            });
                        },
                        function () {
                            if (that.handlePayFail) {
                                that.handlePayFail();
                            }
                        }
                    )
                );
            }, e.q)
        );
    }),
    handleUnPay: (0, e._)(function () {
        var that = this;
        if (!that.paying) {
            that.$showLoading();
            that.paying = true;
            return (0, e.f)(that.queryUnPayOrder(that.corpId, false), function (a) {
                return a && a && a.paySn
                    ? (0, e.f)(that.handlePay(a.paySn, a.orderType), function () {
                          that.paying = false;
                          that.$hideLoading();
                      })
                    : ((that.paying = false),
                      that.$hideLoading(),
                      void that.$showToast({
                          title: '操作失败，请刷新页面重试'
                      }));
            });
        }
    }),
    handleCancel: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            that.$showModal({
                isInPage: true,
                title: '确定取消订单吗？',
                cancelText: '暂不取消',
                confirmText: '确定取消'
            }),
            function (a) {
                return (function () {
                    if (a.confirm) {
                        that.$showLoading();
                        return (0, e.f)(that.queryUnPayOrder(that.corpId, false), function (e) {
                            if (!e || !e || !e.paySn) {
                                that.$hideLoading();
                                return void that.$showToast({
                                    title: '操作失败，请刷新页面重试'
                                });
                            }
                            var a = e.orderId;
                            that.$baseRequest({
                                url: '/api/ktt_gateway/corp_wx/license/cancel_order',
                                $c: true,
                                $e: true,
                                noNeedProxy: true,
                                data: {
                                    ktt_order_id: a
                                }
                            })
                                .then(() => {
                                    var e = {
                                        unPay: s,
                                        showUidInput: that.showUidInput
                                    };
                                    that.expireTime || that.openUserId || (e.showUidInput = true);
                                    that.setData(e);
                                    that.queryBaseConfig(that.corpId.trim());
                                    that.$hideLoading();
                                })
                                .catch(() => {
                                    that.$hideLoading();
                                });
                        });
                    }
                })();
            }
        );
    }),
    handlePaySuccess() {
        this.setData({
            successVisible: true
        });
    },
    handlePayFail() {
        this.queryUnPayOrder(this.corpId, true);
    },
    showPanel() {
        this.setData({
            panelVisible: true
        });
    },
    closePanel() {
        this.setData({
            panelVisible: false
        });
    },
    showRulePanel() {
        this.setData({
            rulePanelVisible: true
        });
    },
    closeRulePanel() {
        this.setData({
            rulePanelVisible: false
        });
    },
    plus() {
        var e = this.count + 1;
        this.setData({
            count: e
        });
        this.calcSum(this.price, e);
    },
    minus() {
        if (!(this.count - 1 < 1)) {
            var e = this.count - 1;
            this.setData({
                count: e
            });
            this.calcSum(this.price, e);
        }
    },
    onValueChange(e) {
        var { value: t } = e.detail;
        this.setData({
            count: +t
        });
        this.calcSum(this.price, +t);
    },
    onValueBlur() {
        if (+this.count < 1) {
            this.setData({
                count: 1
            });
        }
    },
    changeCorpId(e) {
        var { value: t } = e.detail;
        this.setData({
            corpId: t.trim()
        });
    },
    changeCorpName(e) {
        var { value: t } = e.detail;
        this.setData({
            corpName: t.trim()
        });
    },
    changeOpenUserId(e) {
        var { value: t } = e.detail;
        this.setData({
            openUserId: t.trim()
        });
    },
    onCorpIdChange: (0, e._)(function () {
        var that = this;
        return (0, e.D)(function () {
            if (that.corpId) {
                return (0, e.f)(that.queryBaseConfig(that.corpId), function () {
                    that.setData({
                        unPay: s
                    });
                    return (0, e.a8)(that.queryUnPayOrder(that.corpId, true));
                });
            }
        });
    }),
    handleTeachTabClick(t) {
        var { index: a } = (0, e.g)(t);
        this.setData({
            activeTabIndex: a
        });
    },
    closeSuccessDialog() {
        this.setData({
            successVisible: false
        });
        this.exit();
    },
    exit() {
        this.setData({
            closeGuideVisible: true
        });
        if (uni.canIUse('exitMiniProgram')) {
            uni.exitMiniProgram();
        }
    },
    goToChat() {
        e.gr.call(this, {
            contactUrl: 'https://work.weixin.qq.com/kfid/kfc72363c9fc50d3ea5?enc_scene=ENCH9Zs6xvMKK8Q1Pgq7jhXGJXWhX5kG5YcpKhjZGjwg6oD'
        });
    }
});
</script>
<style>
.gtz {
    padding-bottom: 240rpx;
}
.gtz,
.gtz .dah {
    box-sizing: border-box;
}
.gtz .dah {
    background: #fff;
    padding: 16px;
}
.gtz .dah + .dah {
    margin-top: 16rpx;
}
.gtz .b3l {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 44rpx;
}
.gtz .b3l,
.gtz .ej- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-bottom: 24rpx;
    width: 100%;
}
.gtz .ej- {
    font-size: 26rpx;
    height: 32rpx;
    line-height: 26rpx;
}
.gtz .ej- .left {
    color: #ff6722;
    font-weight: 400;
}
.gtz .ej- .right {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-weight: 400;
}
.gtz .ej- .right .gp {
    flex: 0 0 auto;
    height: 32rpx;
    margin-left: 4rpx;
    width: 32rpx;
}
.gtz .gt0 {
    margin-bottom: 24rpx;
}
.gtz .gt0 .gt1 {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    margin-bottom: 8rpx;
}
.gtz .gt0 .gt2 {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 36rpx;
}
.gt3 {
    align-items: center;
    display: flex;
    height: 36rpx;
    justify-content: flex-end;
    width: 360rpx;
}
.gt3 .gp {
    height: 32rpx;
    width: 32rpx;
}
.gt3 .d4 {
    color: #07c160;
    font-size: 26rpx;
    font-weight: 400;
    height: 36rpx;
    line-height: 36rpx;
}
.gt4 {
    align-items: flex-start;
    background: rgba(7, 193, 96, 0.08);
    border-radius: 6rpx;
    box-sizing: border-box;
    display: flex;
    padding: 32rpx 24rpx;
    width: 686rpx;
}
.gt4 .un {
    flex: 0 0 auto;
    height: 120rpx;
    margin-right: 16rpx;
    width: 120rpx;
}
.gt4 .dd {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
    width: 100%;
}
.gt4 .dd .t {
    color: #151516;
    font-family: PingFangSC-Medium;
    font-size: 28rpx;
    font-weight: 500;
    height: 40rpx;
    width: 368rpx;
}
.gt4 .dd .gt5 {
    align-items: center;
    background: rgba(255, 103, 34, 0.16);
    border-radius: 6rpx;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 48rpx;
    margin: 16rpx 0;
    padding: 0 10rpx;
}
.gt4 .dd .gt5 .gt6 {
    align-items: center;
    display: flex;
    height: 32rpx;
    margin-right: 10rpx;
}
.gt4 .dd .gt5 .gt6 image {
    height: 32rpx;
    width: 152rpx;
}
.gt4 .dd .an2 {
    align-items: center;
    background: rgba(7, 193, 96, 0.1);
    border-radius: 4rpx;
    color: #07c160;
    display: flex;
    font-size: 24rpx;
    font-weight: 400;
    height: 32rpx;
    justify-content: center;
    line-height: 24rpx;
    margin-top: 12rpx;
    transform: translate(0, 4rpx);
    width: 248rpx;
}
.gt4 .dd .ha {
    display: flex;
    justify-content: space-between;
}
.gt4 .dd .ha .left {
    align-items: flex-end;
    display: flex;
    height: 50rpx;
    line-height: 44rpx;
}
.gt4 .dd .ha .left .azy {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 600;
    text-align: right;
}
.gt4 .dd .ha .left .ep {
    color: #ff6722;
    font-family: PingFangSC-Medium;
    font-size: 36rpx;
    font-weight: 600;
    line-height: 50rpx;
    margin: 0 8rpx;
}
.gt4 .dd .ha .left .d4 {
    color: rgba(0, 0, 0, 0.6);
    font-size: 24rpx;
    font-weight: 400;
}
.gt4 .dd .ha .left .e_c {
    color: rgba(0, 0, 0, 0.6);
    font-size: 24rpx;
    margin-left: 12rpx;
    text-decoration: line-through;
}
.gt4 .dd .ha .y5 {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
}
.gt8 {
    background: #f6f6f6;
    margin-bottom: 26rpx;
    padding: 24rpx;
}
.gt8 .un {
    width: 104rpx;
}
.gt8 .dd,
.gt8 .un {
    height: 104rpx;
}
.gt8 .dd .ha .left {
    height: 24rpx;
    line-height: 24rpx;
}
.gt8 .dd .ha .left .azy {
    font-size: 24rpx;
}
.gt8 .dd .ha .left .ep {
    font-size: 28rpx;
    line-height: 28rpx;
}
.bvw {
    align-items: center;
    display: flex;
}
.bvw + .bvw {
    margin-top: 32rpx;
}
.bvw .lj {
    align-items: center;
    color: #151516;
    display: flex;
    flex: 0 0 auto;
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    justify-content: flex-start;
    line-height: 40rpx;
    width: 144rpx;
}
.bvw .lj .b48 {
    color: #ff691d;
    line-height: 28rpx;
}
.bvw .lj .b48,
.bvw .y4 {
    font-size: 28rpx;
    font-weight: 400;
    margin-left: 8rpx;
}
.bvw .y4 {
    background: #fff;
    border: 2rpx solid #e1e1e1;
    border-radius: 6rpx;
    box-sizing: border-box;
    color: #58595b;
    flex: 1 1 auto;
    height: 56rpx;
    line-height: 56rpx;
    padding: 0 24rpx;
    width: 534rpx;
}
.bvw .v4 {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
}
.bwa {
    align-items: center;
    display: flex;
    height: 40rpx;
    justify-content: space-between;
}
.bwa + .bwa {
    margin-top: 10rpx;
}
.bwa .lj,
.bwa .lk {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
}
.bwa .lk {
    text-align: right;
}
.bwa .gt9 {
    align-items: center;
}
.bwa .ep,
.bwa .gt9 {
    display: flex;
    justify-content: flex-end;
}
.bwa .ep {
    align-items: flex-end;
    color: #ff6722;
    font-family: PingFangSC-Medium;
    font-size: 36rpx;
    font-weight: 500;
    height: 50rpx;
    line-height: 50rpx;
}
.bwa .azy {
    font-size: 28rpx;
    line-height: 46rpx;
    margin-right: 8rpx;
}
.bc6 {
    border: 2rpx solid rgba(0, 0, 0, 0.03);
    height: 4rpx;
    margin: 13rpx 0;
    width: 100%;
}
.gt_ {
    align-items: center;
    background-color: #fff;
    border: 2rpx solid #eee;
    border-radius: 40rpx 0 0 40rpx;
    bottom: 254rpx;
    box-shadow: 0rpx 6rpx 10rpx 0rpx hsla(0, 0%, 80%, 0.4);
    display: flex;
    font-size: 28rpx;
    height: 72rpx;
    padding-left: 24rpx;
    position: fixed;
    right: 0;
    width: 224rpx;
    z-index: 1;
}
.gt_ image {
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.s- {
    bottom: 0;
    left: 0;
    position: fixed;
}
.s-,
.s- .fhn {
    background: #fff;
    width: 100%;
}
.s- .fhn {
    box-sizing: border-box;
    height: 132rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.s- .fhn,
.s- .fhn .left {
    align-items: center;
    display: flex;
}
.s- .fhn .left {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 50rpx;
    line-height: 50rpx;
}
.s- .fhn .left .gt- {
    align-items: center;
    display: flex;
    margin-left: 8rpx;
}
.s- .fhn .left .gt- .azy {
    color: #ff6722;
    font-size: 28rpx;
    font-weight: 600;
    height: 44rpx;
    line-height: 44rpx;
    margin-top: 6rpx;
    text-align: right;
}
.s- .fhn .left .gt- .ep {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 600;
    height: 50rpx;
    line-height: 48rpx;
    margin-left: 8rpx;
}
.s- .fhn .hk {
    background: #07c160;
    color: #fff;
    width: 272rpx;
}
.s- .fhn .gua {
    background: #fff;
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    color: rgba(0, 0, 0, 0.8);
    width: 332rpx;
}
.s- .fhn .gub {
    background: #07c160;
    color: #fff;
    margin-left: 24rpx;
    width: 330rpx;
}
.s- .fhn .gua,
.s- .fhn .gub,
.s- .fhn .hk {
    align-items: center;
    border-radius: 6rpx;
    display: flex;
    font-size: 28rpx;
    font-weight: 500;
    height: 56rpx;
    justify-content: center;
    text-align: center;
}
.c8f {
    align-items: center;
    background: #fff9e4;
    box-sizing: border-box;
    color: #ff691d;
    display: flex;
    flex: 0 0 auto;
    font-size: 28rpx;
    font-weight: 400;
    height: 72rpx;
    line-height: 36rpx;
    padding: 0 32rpx;
    width: 100%;
}
.c8f:before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8877.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 40rpx 40rpx;
    content: '';
    display: inline-block;
    height: 40rpx;
    margin-right: 18rpx;
    width: 40rpx;
}
.m7 {
    text-align: center;
}
.guc {
    background: #fff;
    height: 75vh;
    width: 100%;
}
.guc .gud {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    width: 100%;
}
.guc .gud .gue {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    font-weight: 400;
    justify-content: center;
    width: 50%;
}
.guc .gud .gue.lz {
    color: #07c160;
    font-weight: 500;
    position: relative;
    text-align: center;
}
.guc .gud .gue.lz:after {
    background: #07c160;
    bottom: 0;
    content: '';
    display: inline-block;
    height: 4rpx;
    left: 50%;
    position: absolute;
    transform: translate(-50%, 0);
    width: 96rpx;
}
.guc .br4 {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 0 0 96rpx;
    width: 100%;
}
.guc .b7f {
    box-sizing: border-box;
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.guc .guf {
    flex: 0 0 auto;
}
.guc .guf.gug {
    height: 1892rpx;
}
.guc .guf.gug,
.guc .guf.m3 {
    margin-top: 40rpx;
    width: 686rpx;
}
.guc .guf.m3 {
    height: 2380rpx;
}
.guc .t {
    color: #151516;
    flex: 0 0 auto;
    font-size: 28rpx;
    font-weight: 500;
    height: 40rpx;
    line-height: 40rpx;
    margin-top: 32rpx;
    width: 100%;
}
.guc .t:first-of-type {
    margin-top: 16rpx;
}
.guc .dd {
    color: #58595b;
    width: 100%;
}
.guc .dd,
.guc .gr {
    flex: 0 0 auto;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 40rpx;
    margin-top: 16rpx;
    text-align: justify;
}
.guc .gr {
    color: #9c9c9c;
}
.guh {
    align-items: center;
    background: #fff;
    border-radius: 6rpx;
    display: flex;
    height: 56rpx;
    position: relative;
    width: 200rpx;
}
.guh .b {
    background: #dadada;
    height: 100%;
    left: 0;
    opacity: 0.5;
    position: absolute;
    top: 0;
    width: 100%;
}
.guh .aks {
    border: 2rpx solid #dbdbdb;
    border-radius: 6rpx 0 0 6rpx;
}
.guh .a-u {
    border: 2rpx solid #dbdbdb;
    border-radius: 0 6rpx 6rpx 0;
}
.guh .a-u:after {
    height: 20rpx;
    width: 2rpx;
}
.guh .a-u,
.guh .aks {
    background: #fff;
    flex: 0 0 auto;
    height: 56rpx;
    position: relative;
    width: 56rpx;
}
.guh .a-u:before,
.guh .aks:before {
    height: 2rpx;
    width: 20rpx;
}
.guh .a-u:after,
.guh .a-u:before,
.guh .aks:after,
.guh .aks:before {
    background-color: rgba(0, 0, 0, 0.4);
    content: '';
    display: inline-block;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
}
.guh .gui {
    border-bottom: 2rpx solid #dadada;
    border-top: 2rpx solid #dadada;
    color: rgba(0, 0, 0, 0.8);
    font-size: 24rpx;
    font-weight: 400;
    height: 56rpx;
    line-height: 24rpx;
    padding: 0 16rpx;
    text-align: center;
}
.guh .gui,
.guj {
    box-sizing: border-box;
}
.guj {
    align-items: center;
    background: #fff;
    border-radius: 12rpx;
    display: flex;
    flex-direction: column;
    height: 640rpx;
    padding: 48rpx 64rpx;
    width: 638rpx;
}
.guj .gl {
    height: 96rpx;
    width: 96rpx;
}
.guj .guk {
    color: #07c160;
    font-size: 28rpx;
    font-weight: 500;
    height: 40rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
}
.guj .ep {
    font-size: 56rpx;
    height: 80rpx;
    margin-bottom: 32rpx;
    margin-top: 32rpx;
}
.guj .ep,
.guj .ep .azy {
    color: #000;
    font-weight: 500;
    line-height: 80rpx;
}
.guj .ep .azy {
    font-size: 48rpx;
}
.guj .gr {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 40rpx;
    text-align: justify;
}
.guj .ha {
    align-items: center;
    background: #07c160;
    border-radius: 6rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 56rpx;
    justify-content: center;
    line-height: 28rpx;
    margin-top: 32rpx;
    width: 510rpx;
}
.fum {
    box-sizing: border-box;
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 1000;
}
.fum .k3 {
    background: rgba(0, 0, 0, 0.8);
    height: 100%;
    top: 0;
}
.fum .gk,
.fum .k3 {
    left: 0;
    position: absolute;
    width: 100%;
}
.fum .gk .gul {
    height: 88rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 88rpx;
}
.fum .gk .dd {
    align-items: flex-end;
    box-sizing: border-box;
    display: flex;
    height: 146rpx;
    justify-content: flex-end;
    padding-right: 28rpx;
    transform: translate(0, 88rpx);
}
.fum .gk .dd .gum {
    flex: 0 0 auto;
    height: 120rpx;
    margin-right: 4rpx;
    width: 178rpx;
}
.fum .gk .dd .bqr {
    background: #fff;
    border-radius: 8rpx;
    box-sizing: border-box;
    flex: 0 0 auto;
    padding: 16rpx 32rpx;
    position: relative;
    width: 420rpx;
}
.fum .gk .dd .bqr:after {
    border: 20rpx solid transparent;
    border-bottom-color: #fff;
    content: '';
    display: inline-block;
    position: absolute;
    right: 20rpx;
    top: -40rpx;
}
</style>
