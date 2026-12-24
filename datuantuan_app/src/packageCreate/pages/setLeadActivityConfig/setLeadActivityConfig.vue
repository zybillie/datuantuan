<template>
    <view>
        <r style="display: contents">
            <el usePlace title="设置推荐团购"></el>
            <v class="nb">
                <v class="fo">
                    <v>团购页好团推荐</v>
                    <v @tap.native="handlePreview" class="eb5">预览效果</v>
                </v>
                <v class="main-content">
                    <v @tap.native="w4" class="item">
                        <v class="left">
                            <v class="t">选择团购推荐</v>
                            <v class="dd">选择您心仪的团购展示在团购详情「好团推荐」模块，可提升团购曝光及转化</v>
                        </v>
                        <v class="right">
                            <v class="cyy" v-if="list.length">已选择{{ list.length }}个</v>
                            <v class="dps" v-else>未选择</v>
                        </v>
                    </v>
                    <v @tap.native="Hb" class="item">
                        <v class="left">
                            <v class="t">
                                <v class="b8-">
                                    开启智能好团推荐
                                    <v class="b5j" v-if="showRecActivityType !== 2">推荐开启</v>
                                </v>
                            </v>
                            <v class="dd">
                                开启后，将智能选择您的优质团购展示在「好团推荐」模块，团员复购率平均
                                <text class="ll">提升10%</text>
                            </v>
                        </v>
                        <v class="right">
                            <switch disabled :checked="showRecActivityType === 2" color="#07C160"></switch>
                        </v>
                    </v>
                </v>
            </v>
            <v class="nb" v-if="showBuyOneMore">
                <v class="fo">
                    <v>下单页再带1件</v>
                    <v @tap.native="handlePreview" class="eb5">预览效果</v>
                </v>
                <v class="main-content">
                    <v @tap.native="Hc($event, { log: '8496252' })" class="item" data-log="8496252">
                        <v class="left">
                            <v class="t">
                                <v class="b8-">
                                    开启智能商品推荐
                                    <v class="b5j" v-if="!buyOneMoreType">推荐开启</v>
                                </v>
                            </v>
                            <v class="dd">
                                开启后，将智能选择您的优质易成交商品展示在「再带1件」模块，团员客单价平均
                                <text class="ll">提升15%</text>
                            </v>
                        </v>
                        <v class="right">
                            <switch disabled :checked="buyOneMoreType" color="#07C160"></switch>
                        </v>
                    </v>
                </v>
            </v>
            <p showClose @close="closeGuidePanel" :show="showGuidePanel">
                <v class="eb6" slot="body">
                    <scroll-view enhanced scrollY :bounces="false" class="arc" :showScrollbar="false">
                        <a externalStyle="width: 750rpx;height: 276rpx;" src="wx/5a0a"></a>
                        <a externalStyle="width: 750rpx;height: 700rpx;" src="wx/24ba"></a>
                        <a externalStyle="width: 750rpx;height: 566rpx;" src="wx/858e" v-if="showBuyOneMore"></a>
                        <v @tap.native="closeGuidePanel" class="bq"></v>
                    </scroll-view>
                    <hw @cancel="closeGuidePanel" @confirm="Ha" cancelText="暂不开启" okText="一键开启" type="cancel-confirm" v-if="showPanelBtn"></hw>
                    <hw @confirm="closeGuidePanel" okText="去设置" v-else></hw>
                </v>
            </p>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var i = require('../../c');
(0, e.f_)({
    pageProperties: i.dN,
    behaviors: [e.cd],
    initProperties: {},
    data: {
        list: [],
        showRecActivityType: 0,
        showGuidePanel: false,
        showPanelBtn: true,
        buyOneMoreType: 1,
        showBuyOneMore: false
    },
    methods: {
        onSign() {
            var that = this;
            this.$eventChannel.once(102, function (i) {
                var { activityList: t = [], showRecActivityType: s, showBuyOneMore: o, buyOneMoreType: n } = void 0 === i ? {} : i;
                var y = {
                    list: t,
                    showRecActivityType: s
                };
                if (2 !== s) {
                    setTimeout(() => {
                        that.s({
                            showGuidePanel: true
                        });
                    }, 400);
                }
                if (void 0 !== n) {
                    Object.assign(y, {
                        buyOneMoreType: n
                    });
                }
                if (void 0 !== o) {
                    Object.assign(y, {
                        showBuyOneMore: o
                    });
                }
                that.s(y);
            });
            this.$eventChannel.on(103, (e) => {
                var { activityList: i } = e;
                if (i) {
                    this.s({
                        list: i
                    });
                }
            });
        },
        handlePreview() {
            this.s({
                showGuidePanel: true,
                showPanelBtn: false
            });
        },
        G_(i) {
            var { showRecActivityType: t, buyOneMoreType: s } = i;
            this.s(
                (0, e.r)({
                    showRecActivityType: t,
                    buyOneMoreType: s
                })
            );
            this.$eventChannel.emit(103, {
                showRecActivityType: t,
                buyOneMoreType: s
            });
        },
        Ha() {
            this.G_({
                showRecActivityType: 2,
                buyOneMoreType: 1
            });
            this.closeGuidePanel();
        },
        closeGuidePanel() {
            this.s({
                showGuidePanel: false
            });
        },
        Hb() {
            var { showRecActivityType: e } = this;
            this.G_({
                showRecActivityType: 2 === e ? 0 : 2
            });
        },
        w4() {
            var { list: i, showRecActivityType: t } = this;
            this.$eventChannel.emitPromise(102, {
                activityList: i,
                showRecActivityType: t
            });
            (0, e.O)({
                url: e.L.setLeadActivity,
                params: {
                    collection_activity_no: this.$query.collection_activity_no || ''
                }
            });
        },
        Hc(e) {
            this.standardLogClick(e);
            var i = this.buyOneMoreType ? 0 : 1;
            this.s({
                buyOneMoreType: i
            });
            this.$eventChannel.emit(103, {
                buyOneMoreType: i
            });
        }
    }
});
</script>
<style>
.nb {
    background: #fff;
    border-radius: 16rpx;
    margin: 24rpx auto;
    width: 702rpx;
}
.nb .fo {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-family: PingFangSC-Medium;
    font-size: 32rpx;
    font-weight: 500;
    height: 112rpx;
    justify-content: space-between;
    line-height: 32rpx;
    padding: 0 24rpx;
}
.nb .fo,
.nb .fo .eb5 {
    align-items: center;
    display: flex;
}
.nb .fo .eb5 {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 28rpx;
}
.nb .fo .eb5::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/45f2.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    flex-shrink: 0;
    height: 28rpx;
    margin-left: 8rpx;
    width: 28rpx;
}
.nb .main-content {
    padding: 0 24rpx;
}
.nb .item {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 32rpx 0 26rpx;
}
.nb .item .left {
    width: 456rpx;
}
.nb .item .left .t {
    color: #151516;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    line-height: 30rpx;
}
.nb .item .left .t .b5j {
    align-items: center;
    background: #fa5151;
    border: 1px solid #fff;
    border-radius: 18rpx 18rpx 18rpx 0;
    color: #fff;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 20rpx;
    height: 36rpx;
    justify-content: center;
    line-height: 20rpx;
    position: absolute;
    right: 0;
    top: -18rpx;
    transform: translateX(100%);
    width: 100rpx;
}
.nb .item .left .b8- {
    display: inline-block;
    position: relative;
}
.nb .item .left .dd {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 24rpx;
    line-height: 36rpx;
    margin-top: 10rpx;
}
.nb .item .left .ll {
    color: var(--theme-color-green, #07c160);
}
.nb .item .right {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
.nb .item .right .cyy,
.nb .item .right .dps {
    align-items: center;
    color: #58595b;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    line-height: 30rpx;
    text-align: right;
}
.nb .item .right .cyy::after,
.nb .item .right .dps::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f8f2.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.nb .item .right .dps {
    color: #9c9c9c;
}
.nb .item:last-child {
    border-bottom: none;
}
.eb6 {
    background-color: #f4fcf8;
    font-size: 0;
    position: relative;
}
.eb6 .arc {
    max-height: 70vh;
}
.eb6 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx;
    height: 108rpx;
    position: fixed;
    right: 0;
    top: 0;
    width: 108rpx;
    z-index: 100;
}
</style>
