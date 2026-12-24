<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="dot" v-if="false">
            <v class="g6d">
                <a src="wx/c84b" vClass="g6e"></a>
            </v>
        </block>
        <r style="display: contents">
            <el usePlace v2 :showHeader="false" title="">
                <v class="g6g">
                    <text>供货扶持计划</text>
                    <a @tap.native="handleCheckProtocol" src="wx/0722" vClass="g6h"></a>
                </v>
            </el>
            <v @tap.native="handleStarApply" class="g5y" v-if="$gray.supplySupportStarApply">
                <a lazyLoad src="/static/packageToC/pages/officialAidStatLand/wx/da4fbd.jpeg.slim.jpeg" vClass="g5z"></a>
            </v>
            <v class="g55">
                <v class="t">
                    <v class="g56">
                        <a src="wx/85cf" vClass="g57"></a>
                        扶持核心数据
                        <a lazyLoad @tap.native="switchDataIntroDialog" src="wx/5cc1" vClass="g58"></a>
                    </v>
                    <v class="fwo">{{ startTime }} - {{ endTime }}</v>
                </v>
                <v class="tb">
                    <v class="mk">
                        <v class="mm">
                            <v class="b42">目标完成度</v>
                            <v class="ftb">{{ taskSchedule }}%</v>
                        </v>
                        <v class="mm">
                            <v class="b42">目标供货交易额</v>
                            <v class="ftb">{{ targetOrderAmt }}</v>
                        </v>
                    </v>
                    <v class="mk">
                        <v class="mm">
                            <v class="b42">供货交易额</v>
                            <v class="ftb">{{ orderAmt }}</v>
                        </v>
                        <v class="mm">
                            <v class="b42">供货团曝光次数</v>
                            <v class="ftb">{{ supplyImprCnt }}</v>
                        </v>
                    </v>
                    <v class="mk">
                        <v class="mm">
                            <v class="b42">新增有效帮卖关系数</v>
                            <v class="ftb">{{ newHsellCaptCnt }}</v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="g59">
                <v class="b_7">
                    <v class="g5_">
                        <a src="wx/85cf" vClass="g57"></a>
                        优秀学员排名
                    </v>
                    <v class="elc">{{ pt }}更新</v>
                </v>
                <v class="mj">
                    <v class="mk g5-">
                        <v class="mm">排名</v>
                        <v class="mm">名称</v>
                        <v class="mm">目标完成度</v>
                        <v class="mm">帮卖口碑</v>
                    </v>
                    <block v-for="(item, index) in rankList" :key="index">
                        <v class="mk g6b" v-if="rank > 21 && item.isSelf">
                            <v class="mm">
                                <!-- parse <template is="dot" data></template> -->
                                <block name="dot">
                                    <v class="g6d">
                                        <a src="wx/c84b" vClass="g6e"></a>
                                    </v>
                                </block>
                            </v>
                            <v class="mm">
                                <!-- parse <template is="dot" data></template> -->
                                <block name="dot" v-if="false">
                                    <v class="g6d">
                                        <a src="wx/c84b" vClass="g6e"></a>
                                    </v>
                                </block>
                            </v>
                            <v class="mm"></v>
                            <v class="mm"></v>
                        </v>

                        <v :class="'mk ' + (item.isSelf ? 'g6a' : '')">
                            <v class="mm">{{ item.rank }}</v>
                            <v class="mm">
                                {{ tools.fmtUserName(item.nickname) }}
                                <text class="g6c" v-if="item.isSelf">自己</text>
                            </v>
                            <v class="mm">{{ tools.fmtTaskSche(item.taskSchedule) }}%</v>
                            <v class="mm">{{ WomLvl_Map[item.womLvl] || '未获得' }}</v>
                        </v>
                    </block>
                </v>
            </v>
            <t></t>
            <c :showClose="false" v-if="showContactModal">
                <v class="a5p">
                    <v class="t">签署成功！扫码添加微信进群</v>
                    <a showMenuByLongpress src="wx/a710" vClass="m1"></a>
                    <v class="btn">长按扫码</v>
                </v>
            </c>
            <c @close="switchDataIntroDialog" closeType="inner" v-if="showDataIntroDialog">
                <v class="g6f">
                    <v class="t">扶持核心数据</v>
                    <v class="item" key="name" v-for="(item, index) in DATA_INTRO" :key="index">
                        <text class="j2">{{ item.name }}</text>

                        <text class="dd">{{ (index === barrageList.length - 1 ? barrageList[0] : barrageList[index + 1]).content }}</text>
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var a = require('../../$/a5');
var e = require('../../c');
var r = (t) => (t || '').replace(/\-/g, '/');
(0, a.p)({
    pageProperties: e.a9,
    data: {
        userInfo: {},
        hasProtocol: false,
        showContactModal: false,
        taskSchedule: 0,
        startTime: '',
        endTime: '',
        newHsellCaptCnt: 0,
        supplyImprCnt: 0,
        orderAmt: 0,
        rankList: [],
        WomLvl_Map: {
            0: '未解锁',
            1: '黄金口碑',
            2: '铂金口碑',
            3: '黑金口碑'
        },
        rank: 0,
        targetOrderAmt: 0,
        womLvl: 0,
        pt: '',
        showDataIntroDialog: false,
        DATA_INTRO: [
            {
                name: '数据更新周期：',
                content: '当日数据次日更新'
            },
            {
                name: '目标完成度：',
                content: '当前累计供货交易额/目标供货交易额'
            },
            {
                name: '目标供货交易额：',
                content: '扶持期间的目标供货交易额'
            },
            {
                name: '供货交易额：',
                content: '扶持开始到昨日的累积供货交易额'
            },
            {
                name: '供货团曝光次数：',
                content: '扶持开始到昨日供货团长的供货团的累计曝光次数'
            },
            {
                name: '新增有效帮卖关系数：',
                content: '扶持开始到昨日新增且产生订单的帮卖团长数'
            }
        ],
        $gray: {
            supplySupportStarApply: false
        }
    },
    onLoad() {
        this.queryStatisticData();
    },
    queryStatisticData: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/supply_support/v2/data',
                    $c: true
                })
                .catch((a) => {
                    if (35013 === (null == a ? void 0 : a.error_code)) {
                        setTimeout(() => {
                            (0, t.bk)({
                                url: t.L.index
                            });
                        }, 2000);
                    }
                }),
            function (e) {
                if (null == e ? void 0 : e.result) {
                    var {
                        startTime: n,
                        endTime: o,
                        supplyImprCnt: s,
                        newHsellCaptCnt: l,
                        taskSchedule: p,
                        targetOrderAmt: i,
                        orderAmt: u,
                        supportRankVolist: c,
                        rank: d,
                        womLvl: m,
                        pt: h
                    } = e.result;
                    that.setData({
                        taskSchedule: +(100 * (p || 0)).toFixed(2),
                        startTime: r(n),
                        endTime: r(o),
                        supplyImprCnt: s,
                        newHsellCaptCnt: l,
                        targetOrderAmt: t.N.price(i || 0, 100),
                        orderAmt: t.N.price(u || 0, 100),
                        rankList: c || [],
                        rank: d,
                        womLvl: m,
                        pt: r(h)
                    });
                }
            }
        );
    }),
    showQrcode() {
        this.setData({
            showContactModal: true
        });
    },
    switchDataIntroDialog() {
        this.setData({
            showDataIntroDialog: !this.showDataIntroDialog
        });
    },
    handleCheckProtocol() {
        (0, t.a5)(t.a6.ktt_supply_support);
    },
    handleStarApply() {
        (0, t.O)({
            url: t.L.starApplyLanding
        });
    }
});
</script>
<style>
.g5y {
    margin-bottom: 16rpx;
}
.g5y .g5z {
    height: 278rpx;
    width: 100%;
}
.g55 {
    background-color: #fff;
}
.g55 .t {
    background-image: linear-gradient(-3deg, #fff, #fff6ee);
    display: flex;
    justify-content: space-between;
    padding: 32rpx;
}
.g55 .g56,
.g55 .t {
    align-items: center;
}
.g55 .g56 {
    color: #151516;
    display: inline-flex;
    font-size: 30rpx;
}
.g55 .g56 .g57 {
    height: 34rpx;
    margin-right: 12rpx;
    width: 36rpx;
}
.g55 .g56 .g58 {
    height: 32rpx;
    margin-left: 6rpx;
    width: 32rpx;
}
.g55 .fwo {
    color: #9c9c9c;
    font-size: 24rpx;
}
.g55 .mk {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.g55 .mm {
    flex: 1;
    padding: 32rpx;
}
.g55 .mm .b42 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
}
.g55 .mm .ftb {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.g55 .mm:not(:first-child) {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
}
.g59 {
    background-color: #fff;
    margin-top: 20rpx;
}
.g59 .b_7 {
    background-image: linear-gradient(-3deg, #fff, #fff6ee);
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-between;
    padding: 32rpx;
}
.g59 .b_7,
.g59 .g5_ {
    align-items: center;
    display: flex;
}
.g59 .g5_ .g57 {
    height: 34rpx;
    margin-right: 12rpx;
    width: 36rpx;
}
.g59 .g5_ {
    color: #151516;
    font-size: 30rpx;
}
.g59 .elc {
    color: #9c9c9c;
    font-size: 24rpx;
}
.g59 .mk {
    align-items: center;
    color: #58595b;
    display: flex;
    height: 72rpx;
}
.g59 .mk.g5- {
    color: #9c9c9c;
}
.g59 .mk.g6a {
    background: #fffaf7;
}
.g59 .mk.g6b {
    height: auto;
}
.g59 .mm {
    display: inline-flex;
    flex: 1;
    font-size: 24rpx;
}
.g59 .mm,
.g59 .mm .g6c {
    align-items: center;
    justify-content: center;
}
.g59 .mm .g6c {
    border: 1rpx solid #bd6c49;
    border-radius: 5rpx;
    color: #bd6c49;
    display: flex;
    font-size: 20rpx;
    height: 26rpx;
    margin-left: 8rpx;
}
.g59 .g6d {
    display: block;
}
.g59 .g6d .g6e {
    height: 30rpx;
    width: 6rpx;
}
.a5p {
    background-color: #fff;
    border-radius: 8rpx;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.a5p .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 1;
    text-align: center;
}
.a5p .m1 {
    display: block;
    height: 324rpx;
    margin: 48rpx auto;
    width: 324rpx;
}
.a5p .btn {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.g6f {
    background: #fff;
    border-radius: 8px;
    padding: 48rpx 56rpx;
    width: 580rpx;
}
.g6f .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    margin-bottom: 24rpx;
    text-align: center;
}
.g6f .item {
    font-size: 28rpx;
    line-height: 40rpx;
    margin-bottom: 16rpx;
}
.g6f .item .j2 {
    color: #151516;
    font-weight: 500;
}
.g6f .item .dd {
    color: #58595b;
}
.g6g {
    align-items: center;
    display: flex;
    margin-left: auto;
    margin-right: auto;
}
.g6g text {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    margin-right: 8rpx;
}
.g6g .g6h {
    height: 36rpx;
    width: 64rpx;
}
@import '@/packageToC/pages/officialAidStatLand/officialAidStatLand.css';
</style>
