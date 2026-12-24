<template>
    <view>
        <r style="display: contents">
            <el></el>
            <v class="ffa">
                <v @tap.native="O0($event, { pagekey: 'mallLanding' })" class="b9e" data-pagekey="mallLanding">
                    <text class="dd">新功能上线啦！快来看看吧~满减、秒杀、分享，让你的店铺蹭蹭蹭涨起来</text>
                    <v class="a4p">查看</v>
                </v>
                <v class="ffb">
                    <v class="mall-info-content">
                        <v class="e8u">
                            <j @tap.native="OU" externalClass="ais" mode="aspectFill" :src="shopLogo"></j>
                            <v class="ffc">
                                <v class="ait">{{ shopName }}</v>
                                <v @tap.native="toggleMallStatusPanelShow" :class="'ffd ' + (mallBizStatus === MALL_STATUS.PAUSED ? 'c61' : 'lz')">
                                    {{ mallBizStatus === MALL_STATUS.PAUSED ? '暂停营业' : '正在营业' }}
                                </v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="handlePreview" class="ffe">
                        进店
                        <v class="d"></v>
                    </v>
                    <v class="fff">
                        <eo
                            isShowTopShareButton
                            mallStyle
                            needRefresh
                            @goToChat="OQ"
                            @onCustomMessageShare="rP"
                            :chatRedPointValue="redPointMap[BADGE_ID.CHAT_MESSAGE].value"
                            :collectionActivityNo="collectionActivityNo"
                            :customMessageShare="customMessageShare"
                            :shareParams="shareParams"
                        ></eo>
                    </v>
                </v>
                <v class="wz ffg ffp">
                    <v @tap.native="OS" class="dum">
                        <v class="j2">店铺订单</v>
                        <v class="ffh">
                            <v class="ffi">
                                <v v-if="redPointMap[BADGE_ID.MALL_ORDER]">新订单</v>
                                <v v-else>查看全部</v>
                                <v class="ffm" v-if="redPointMap[BADGE_ID.MALL_ORDER]">
                                    {{ redPointMap[BADGE_ID.MALL_ORDER].value > 99 ? '99+' : redPointMap[BADGE_ID.MALL_ORDER].value }}
                                </v>
                                <v class="ffo"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v @tap.native="OR" class="wz ffg">
                    <v class="dum">
                        <v class="j2">店铺商品</v>
                        <v class="ffh">
                            <v class="ffi">
                                <v>查看全部</v>
                                <v class="ffo"></v>
                            </v>
                        </v>
                    </v>
                    <v class="age">
                        <v class="abe">
                            <v class="ffn">{{ shopGoods.normalGoodsNum }}</v>
                            <v class="ffv">销售中</v>
                        </v>
                        <v class="abe">
                            <v class="ffn">{{ shopGoods.hideGoodsNum }}</v>
                            <v class="ffv">已下架</v>
                        </v>
                        <v class="abe d42">
                            <v class="ffn ax3"></v>
                            <v class="ffv">新增商品</v>
                        </v>
                    </v>
                </v>
                <v @tap.native="OT" class="wz ffg">
                    <v class="dum">
                        <v class="j2">店铺数据</v>
                        <v class="ffh">
                            <v class="ffi">
                                <v>查看全部</v>
                                <v class="ffo"></v>
                            </v>
                        </v>
                    </v>
                    <v class="age">
                        <v class="abe">
                            <v class="ffn">{{ shopStatistics.totalIncomeYuan }}</v>
                            <v class="ffv">总收入</v>
                        </v>
                        <v class="abe">
                            <v class="ffn">{{ shopStatistics.totalOrderNum }}</v>
                            <v class="ffv">总订单</v>
                        </v>
                        <v class="abe">
                            <v class="ffn">{{ shopStatistics.totalVisitorNum }}</v>
                            <v class="ffv">总访客</v>
                        </v>
                    </v>
                </v>
                <v class="wz ffg">
                    <v class="dum">
                        <v class="j2">更多功能</v>
                    </v>
                    <v class="ffq">
                        <v
                            @tap.native="O3($event, { key: item.key })"
                            :class="'ffr ' + (index !== 2 ? 'ffu' : '')"
                            :data-key="item.key"
                            v-for="(item, index) in MORE_OPTS"
                            :key="index"
                        >
                            <b4 :content="item.tip && showMallNewStyleTemplate ? 'NEW' : ''">
                                <a :src="item.icon" vClass="ffs"></a>
                            </b4>

                            <v class="fft">{{ item.text }}</v>
                        </v>
                    </v>
                </v>
            </v>
            <t></t>
            <px @close="OV" @confirm="OW" :config="customShareDialogConfigObj" :show="showCustomShareDialog"></px>
            <kw @close="toggleMallStatusPanelShow" @succeed="setMallBizStatus" :mallBizStatus="mallBizStatus" :show="showMallStatusPanel"></kw>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../$/fn');
var a = require('../../$/fs');
var o = require('../../$/gj');
var l = require('../../c');
var s = require('../../$/gs');
var c = require('../../$/kh');
var n = require('../../$/kw');
var r = [
    {
        badgeId: e.iB.CHAT_MESSAGE,
        value: 0,
        type: e.iS.NUM
    },
    {
        badgeId: e.iB.MALL_ORDER,
        value: 0,
        type: e.iS.NUM
    }
];
(0, e.f_)({
    withTicket: true,
    behaviors: [n.c, e.a, e.ic, e.cj],
    pageProperties: l.d,
    initProperties: {
        hasDiscountActivity: false
    },
    data: {
        MORE_OPTS: [
            {
                key: 'styleTemplate',
                icon: 'https://promotion.pddpic.com/promo/ktt/wx/fa6f.png.slim.png',
                text: '店铺装修',
                tip: 'new'
            },
            {
                key: 'info',
                icon: 'https://promotion.pddpic.com/promo/ktt/wx/b428.png.slim.png',
                text: '店铺信息'
            },
            {
                key: 'helpSell',
                icon: 'https://promotion.pddpic.com/promo/ktt/wx/04b0.png.slim.png',
                text: '帮卖分销'
            },
            {
                key: 'discount',
                icon: 'https://promotion.pddpic.com/promo/ktt/wx/bcbc.png.slim.png',
                text: '店铺满减'
            },
            {
                key: 'luckyWheel',
                icon: 'https://promotion.pddpic.com/promo/ktt/wx/9348.png.slim.png',
                text: '幸运转盘'
            }
        ],
        enableHelpSell: false,
        collectionActivityNo: '',
        MALL_STATUS: s.M,
        GOODS_STATUS: o.G,
        SHARE_SCENE: e.gn,
        needGuide: false,
        shopLogo: '',
        shopName: '',
        mallBizStatus: s.M.ACTIVE,
        customMessageShare: false,
        showCustomShareDialog: false,
        redPointMap: {},
        BADGE_ID: e.iB,
        orderRedPoint: true,
        guideImgList: [],
        shopGoods: {
            normalGoodsNum: '-',
            hideGoodsNum: '-'
        },
        shopStatistics: {
            totalIncome: '-',
            totalOrderNum: '-',
            totalVisitorNum: '-'
        },
        transportChargeByWeight: false,
        freqShowStore: {
            helpsellMallClosingMask: false,
            mallNewStyleTemplate: false
        },
        shareParams: {},
        customShareDialogConfigObj: {
            title: '可自定义分享文案和图片',
            subTitle: '定制分享卡片，更容易吸引用户进入和购买',
            imgUrl: (0, e.u)('wx/a94f'),
            cancelText: '不了，已设置',
            confirmText: '好的，去设置'
        },
        wheelId: '',
        showMallStatusPanel: false,
        expressEnable: false,
        styleTemplateType: void 0
    },
    methods: {
        onSign: (0, e._)(function () {
            var t;
            var i = false;
            var that = this;
            var { collection_activity_no: o, need_guide: l, external_link: s } = that.$query;
            return (0, e.d)(
                function () {
                    if (s) {
                        that.$showLoading();
                        return (0, e.A)(c.f, function (o) {
                            var l = null === (t = null == o ? void 0 : o.result) || void 0 === t ? void 0 : t.activityNo;
                            l
                                ? (that.$query.collection_activity_no = l)
                                : ((0, e.dz)({
                                      url: e.L.mallSetting
                                  }),
                                  that.$hideLoading(),
                                  (i = true));
                        });
                    }
                },
                function (t) {
                    if (i) {
                        return t;
                    }
                    that.s({
                        collectionActivityNo: o,
                        shareParams: {
                            collectionActivityNo: o,
                            shareScene: 31,
                            shareType: e.ef.TIMELINE,
                            transparentParams: {
                                collection_activity_no: o
                            }
                        }
                    });
                    that.ON();
                    that.OP();
                    that.$baseRequest({
                        url: '/api/ktt_gateway/common/cloud_storage/scene_value/exists',
                        $c: true,
                        $s: true,
                        $e: true,
                        noNeedProxy: true,
                        data: {
                            scene: 0
                        }
                    })
                        .then((t) => {
                            var { result: e } = t;
                            e ||
                                that.s({
                                    customMessageShare: true
                                });
                        })
                        .catch(e.e);
                    that.checkFrequencyShow().then(() => {
                        if (that.freqShowStore.mallNewStyleTemplate) {
                            that.s({
                                showMallNewStyleTemplate: true
                            });
                        }
                    });
                    if (l) {
                        that.s({
                            needGuide: !!l
                        });
                    }
                }
            );
        }),
        onSignIn() {
            this.O1();
        },
        ON: (0, e._)(function () {
            var that = this;
            (0, e.i)();
            var { collection_activity_no: a } = that.$query;
            return (0, e.a8)(
                Promise.all([
                    that.getMallInfo(),
                    e.j6.call(that, {
                        collectionActivityNo: a
                    })
                ])
                    .then((o) => {
                        var [, l] = o;
                        (0, e.j)();
                        e.j7.call(
                            that,
                            t(
                                t({}, l),
                                {},
                                {
                                    shopName: that.shopName,
                                    collectionActivityNo: a
                                }
                            )
                        );
                    })
                    .catch(() => {
                        (0, e.j)(true);
                    })
            );
        }),
        getMallInfo() {
            var { collection_activity_no: i } = this.$query;
            return this.$baseRequest({
                url: '/api/ktt_shop/shop_query/query_shop_for_business',
                $c: true,
                $s: true,
                $e: true,
                data: {
                    activityNo: i
                }
            })
                .then((o) => {
                    var c = (0, e.k)(o || {}, 'result');
                    if (c) {
                        var {
                            shopLogo: n,
                            shopName: r,
                            shopGoods: h,
                            shopStatistics: p,
                            wheelId: u,
                            expressList: y,
                            mallBizStatus: m = s.M.ACTIVE,
                            enableHelpSell: _,
                            styleTemplateType: d
                        } = c;
                        if (this.$query.go_to_style_set) {
                            this.O2({
                                styleTemplateType: d,
                                shopActivityNo: i
                            });
                            this.$query.go_to_style_set = 0;
                        }
                        this.s({
                            shopLogo: n,
                            shopName: r,
                            shopGoods: h,
                            wheelId: u,
                            mallBizStatus: m,
                            shopStatistics: t(
                                t({}, p),
                                {},
                                {
                                    totalIncomeYuan: e.N.price(p.totalIncome, 100)
                                }
                            ),
                            transportChargeByWeight: (0, a.g)(y),
                            expressEnable: (0, l.i)(y),
                            enableHelpSell: _,
                            styleTemplateType: d
                        });
                    }
                })
                .catch((t) => {
                    (0, e.j)();
                    (0, l.h)(t);
                });
        },
        OO: (0, e._)(function () {
            var that = this;
            var { collection_activity_no: i } = that.$query;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_shop/shop_coupon/list',
                        $c: true,
                        $s: true,
                        data: {
                            activityNo: i
                        }
                    })
                    .catch(e.e),
                function (e) {
                    var { promotionInfoList: i } = (e || {}).result || {};
                    that.hasDiscountActivity = i && i.length;
                }
            );
        }),
        OP() {
            var { collection_activity_no: i } = this.$query;
            var { shopName: a } = this;
            if (a) {
                e.j6
                    .call(this, {
                        collectionActivityNo: i
                    })
                    .then((o) => {
                        e.j7.call(
                            this,
                            t(
                                t({}, o),
                                {},
                                {
                                    shopName: a,
                                    collectionActivityNo: i
                                }
                            )
                        );
                    });
            }
            this.OO();
            if (this.$hasShow) {
                this.O1();
            }
        },
        onPullDownRefresh: function () {
            this.ON();
        },
        onShareAppMessage(t) {
            var { collectionActivityNo: i, shopName: a } = this;
            var o = this.getRefShareSrc(t);
            return this.$share({
                type: e.gn.mall,
                extUrlParams: {
                    _x_ref_share_src: o
                },
                defaultShareInfo: (0, e.j9)({
                    shopName: a,
                    collectionActivityNo: i
                })
            });
        },
        getRefShareSrc(t) {
            var i = 'center';
            if ('menu' === (null == t ? void 0 : t.from)) {
                i = 'menu';
            }
            return (0, e.k)(this, '$currentPage.pageProperties.page_sn') + '_' + i + '_card';
        },
        update() {
            this.ON();
        },
        OQ() {
            (0, e.O)({
                url: e.L.chatCenter
            });
        },
        OR(t) {
            this.$addNextShowCallback(() => {
                this.update();
            });
            var { transportChargeByWeight: i } = this;
            (0, e.O)({
                url: e.L.mallGoods,
                params: {
                    collection_activity_no: this.$query.collection_activity_no,
                    is_charge_by_weight: i ? '1' : ''
                }
            });
        },
        OS() {
            (0, e.O)({
                url: e.L.orderManage,
                params: {
                    group_type: i.G.mall,
                    collection_activity_no: this.$query.collection_activity_no
                },
                success: () => {
                    this.gQ(e.iB.MALL_ORDER);
                }
            });
        },
        handlePreview() {
            (0, e.O)({
                url: e.L.captainShop,
                params: {
                    collection_activity_no: this.$query.collection_activity_no
                }
            });
        },
        OT() {
            this.$addNextShowCallback(() => {
                this.update();
            });
            (0, e.O)({
                url: e.L.newIncomeStatistic,
                params: {
                    collection_activity_no: this.collectionActivityNo,
                    from_mall: 1
                }
            });
        },
        OU() {
            this.$addNextShowCallback(() => {
                this.update();
            });
            (0, e.O)({
                url: e.L.mallSetting,
                params: {
                    collection_activity_no: this.collectionActivityNo
                }
            });
        },
        rP() {
            this.$baseRequest({
                url: '/api/ktt_gateway/common/cloud_storage/scene_value/set',
                $c: true,
                $s: true,
                $e: true,
                noNeedProxy: true,
                data: {
                    scene: 0,
                    value: 1
                }
            }).catch(e.e);
            this.s({
                showCustomShareDialog: true
            });
        },
        OV() {
            this.s({
                showCustomShareDialog: false,
                customMessageShare: false
            });
        },
        OW(t) {
            this.OV();
            this.O0({
                url: e.L.mallShare
            });
        },
        toggleMallStatusPanelShow() {
            var { showMallStatusPanel: t } = this;
            this.s({
                showMallStatusPanel: !t
            });
        },
        setMallBizStatus(t) {
            var { status: i } = (0, e.g)(t);
            this.s({
                mallBizStatus: i
            });
        },
        OX() {
            this.hasDiscountActivity
                ? (0, e.O)({
                      url: e.L.mallDiscountList,
                      params: {
                          collection_activity_no: this.$query.collection_activity_no,
                          canEdit: '1'
                      }
                  })
                : (0, e.O)({
                      url: e.L.mallDiscountEdit,
                      params: {
                          collection_activity_no: this.$query.collection_activity_no,
                          can_home_show: '1'
                      }
                  });
        },
        OY() {
            var { wheelId: t, collectionActivityNo: i } = this;
            e.J.cancelEvent(183);
            e.J.listen(183, (t) => {
                var { wheelId: e } = t;
                this.s({
                    wheelId: e
                });
            });
            (0, e.O)({
                url: e.L.luckyWheel,
                params: {
                    wheel_id: t || '',
                    collection_activity_no: i || '',
                    lw_is_from_mall: true
                }
            });
        },
        OZ() {
            e.J.cancelEvent(10);
            e.J.listen(10, (t) => {
                var { on: e } = t;
                this.s({
                    enableHelpSell: e
                });
            });
            var { enableHelpSell: t, expressEnable: i } = this;
            var { collection_activity_no: a } = this.$query;
            (0, e.O)({
                url: e.L.distributionSetting,
                params: {
                    express_enable: i,
                    init_value: t,
                    collection_activity_no: a
                }
            });
        },
        O0(t) {
            var { url: i } = t;
            (0, e.O)({
                url: i || e.L.mallLanding,
                params: {
                    collection_activity_no: this.$query.collection_activity_no
                }
            });
        },
        O1: (0, e._)(function () {
            var that = this;
            return (0, e.f)(that.gP(r), function (e) {
                that.s({
                    redPointMap: e
                });
            });
        }),
        O2(t) {
            var { styleTemplateType: i, shopActivityNo: a } = t;
            this.$addNextShowCallback(() => {
                this.update();
            });
            (0, e.O)({
                url: e.L.styleTemplate,
                params: {
                    collection_activity_no: a,
                    style_template_type: i
                }
            });
        },
        O3(t) {
            var { key: i } = (0, e.g)(t);
            var { collection_activity_no: a } = this.$query;
            var { styleTemplateType: o } = this;
            switch (i) {
                case 'styleTemplate':
                    this.hideFrequencyShow('mallNewStyleTemplate', {
                        immediate: false
                    });
                    this.s({
                        showMallNewStyleTemplate: false
                    });
                    this.O2({
                        styleTemplateType: o,
                        shopActivityNo: a
                    });
                    break;
                case 'info':
                    this.OU();
                    break;
                case 'helpSell':
                    this.OZ();
                    break;
                case 'discount':
                    this.OX();
                    break;
                case 'luckyWheel':
                    this.OY();
            }
        }
    }
});
</script>
<style>
.ffa {
    overflow: hidden;
}
.ffa .d {
    height: 26rpx;
    margin-left: 10rpx;
    width: 26rpx;
}
.ffa .b9e {
    align-items: center;
    background-color: #fff9e4;
    display: flex;
    height: 70rpx;
    justify-content: center;
    line-height: 34rpx;
    padding: 0 32rpx;
}
.ffa .b9e text {
    color: #ff6722;
    flex-grow: 1;
    font-size: 26rpx;
    max-width: 626rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ffa .b9e .a4p {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 26rpx;
    margin-left: 8rpx;
}
.ffa .ffb {
    background-image: linear-gradient(180deg, #fff, #fff 33%, hsla(0, 0%, 100%, 0) 94%);
    margin-bottom: 16rpx;
    padding: 40rpx 40rpx 0;
    position: relative;
    width: 750rpx;
}
.ffa .ffb .e8u {
    align-items: center;
    display: flex;
}
.ffa .ffb .ais {
    border-radius: 8rpx;
    display: block;
    height: 108rpx;
    margin-right: 16rpx;
    overflow: hidden;
    width: 108rpx;
}
.ffa .ffb .ffc {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    padding-bottom: 2rpx;
}
.ffa .ffb .ait {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    margin-bottom: 12rpx;
    max-width: 474rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ffa .ffb .ffd {
    align-items: center;
    border: 2rpx solid transparent;
    border-radius: 8rpx;
    display: flex;
    font-size: 22rpx;
    height: 44rpx;
    justify-content: center;
    line-height: 1;
    width: 146rpx;
}
.ffa .ffb .ffd,
.ffa .ffb .ffd.lz {
    color: var(--theme-color-green, #07c160);
}
.ffa .ffb .ffd.lz {
    border-color: rgba(7, 193, 96, 0.3);
}
.ffa .ffb .ffd.lz::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bfda.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 20rpx;
    width: 40rpx;
}
.ffa .ffb .ffd.c61 {
    border-color: rgba(255, 103, 34, 0.3);
    color: #ff6722;
}
.ffa .ffb .ffd.c61::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ad93.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 20rpx;
    width: 40rpx;
}
.ffa .ffb .ffe {
    align-items: center;
    background-color: rgba(7, 193, 96, 0.08);
    border-radius: 200rpx 0 0 200rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 26rpx;
    height: 54rpx;
    justify-content: flex-end;
    line-height: 1;
    padding-right: 16rpx;
    position: absolute !important;
    right: 0;
    top: 68rpx;
    width: 120rpx;
}
.ffa .ffb .ffe .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/82a2.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.ffa .ffb .fff {
    background-image: linear-gradient(180deg, hsla(0, 0%, 100%, 0.05), #fff);
    border-radius: 0 0 16rpx 16rpx;
    height: 64rpx;
    left: -16rpx;
    position: relative;
}
.ffa .wz {
    background-color: #fff;
}
.ffa .ffg {
    border-radius: 16rpx;
    font-size: 30rpx;
    line-height: 1;
    margin: 16rpx 24rpx;
    overflow: hidden;
}
.ffa .ffg .dum {
    background-color: #fff;
    color: #151516;
    height: 96rpx;
    padding: 0 32rpx;
}
.ffa .ffg .dum,
.ffa .ffg .ffh {
    align-items: center;
    display: flex;
}
.ffa .ffg .ffh {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 30rpx;
    justify-content: flex-end;
    text-align: right;
    white-space: nowrap;
}
.ffa .ffg .ffi {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
}
.ffa .ffg .ffm {
    background-color: #ff6722;
    border-radius: 18rpx;
    color: #fff;
    font-size: 24rpx;
    margin: 0 8rpx;
    padding: 6rpx 12rpx;
}
.ffa .ffg .age {
    align-items: flex-start;
    display: flex;
    height: 130rpx;
    justify-content: space-around;
    text-align: center;
}
.ffa .ffg .abe {
    color: #58595b;
    font-size: 28rpx;
    position: relative;
    width: 30%;
}
.ffa .ffg .ffn {
    color: #151516;
    font-family: ktt-number;
    font-size: 44rpx;
    font-weight: 700;
    line-height: 48rpx;
    margin-bottom: 14rpx;
}
.ffa .ffg .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/95d9.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.ffa .ffg .d42 {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    flex-direction: column;
}
.ffo {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/58c9.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    display: inline-block;
    height: 44rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.ffp {
    margin: 0 24rpx 16rpx !important;
}
.j2 {
    font-weight: 500;
}
.ffq {
    flex-flow: wrap;
    margin: 8rpx 64rpx 24rpx;
}
.ffq,
.ffr {
    display: flex;
}
.ffr {
    align-items: center;
    background: #fff;
    flex-direction: column;
    height: 128rpx;
    padding-top: 12rpx;
    position: relative;
    width: 140rpx;
}
.ffs {
    height: 56rpx;
    width: 56rpx;
}
.fft {
    color: #58595b;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 24rpx;
    margin-top: 16rpx;
    text-align: center;
}
.ffu {
    margin-right: 77rpx;
}
.ffv {
    font-size: 24rpx;
}
</style>
