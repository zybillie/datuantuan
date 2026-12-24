<template>
    <view>
        <r style="display: contents">
            <el usePlace title="设置立享免单"></el>
            <v class="de4">
                <v class="b9e">
                    <v class="gr">立享免单可让下单用户拉人抢券，秒提复购</v>
                    <v @tap.native="G0" class="a42">
                        查看详情
                        <v class="c3k"></v>
                    </v>
                </v>
                <v class="af- dri">
                    <v class="cqj">
                        <v class="d_e">免单券类型</v>
                        <v class="b0c">
                            <v @tap.native="G1($event, { path: 'couponType', type: COUPON_TYPE.reduce })" class="arl" data-path="couponType" :data-type="COUPON_TYPE.reduce">
                                <m :select="couponType === COUPON_TYPE.reduce"></m>
                                <text class="c2o">满减券</text>
                            </v>
                            <v @tap.native="G1($event, { path: 'couponType', type: COUPON_TYPE.normal })" class="arl" data-path="couponType" :data-type="COUPON_TYPE.normal">
                                <m :select="couponType === COUPON_TYPE.normal"></m>
                                <text class="c2o">无门槛券</text>
                            </v>
                        </v>
                    </v>
                    <v class="d_g">
                        <v class="d_e">
                            免单券金额
                            <text v-if="couponType === COUPON_TYPE.normal">(券包金额建议小于商品最低价格)</text>
                        </v>
                        <v class="d_f" v-if="couponType === COUPON_TYPE.reduce">
                            每张券优惠力度均
                            <text>92折</text>
                            ，券包金额建议小于商品最低价格
                        </v>
                        <v @tap.native="G1($event, { path: 'couponPackAmount', type: '10' })" class="dh d_i" data-path="couponPackAmount" data-type="10">
                            <v class="d_h">
                                <m :select="couponPackAmount === '10'"></m>
                            </v>
                            <v class="bz6" v-if="couponType === COUPON_TYPE.reduce">
                                <text class="g5">10元券</text>
                                ：满62减5 < text>x1、满37减3 < text>x1、满25减2 < text>x1
                            </v>
                            <v class="bz6" v-else>
                                <text class="g5">10元券</text>
                                ：3元
                                <text>x2</text>
                                、2元
                                <text>x2</text>
                            </v>
                        </v>
                        <v @tap.native="G1($event, { path: 'couponPackAmount', type: '20' })" class="dh" data-path="couponPackAmount" data-type="20">
                            <v class="d_h">
                                <m :select="couponPackAmount === '20'"></m>
                            </v>
                            <v class="bz6" v-if="couponType === COUPON_TYPE.reduce">
                                <text class="g5">20元券</text>
                                ：满62减5 < text>x1、满50减4 < text>x1、满37减3 < text>x3、满25减2 < text>x1
                            </v>
                            <v class="bz6" v-else>
                                <text class="g5">20元券</text>
                                ：5元
                                <text>x1</text>
                                、4元
                                <text>x1</text>
                                、3元
                                <text>x3</text>
                                、2元
                                <text>x1</text>
                            </v>
                        </v>
                        <v @tap.native="G1($event, { path: 'couponPackAmount', type: '30' })" class="dh" data-path="couponPackAmount" data-type="30">
                            <v class="d_h">
                                <m :select="couponPackAmount === '30'"></m>
                            </v>
                            <v class="bz6" v-if="couponType === COUPON_TYPE.reduce">
                                <text class="g5">30元券</text>
                                ：满62减5 < text>x2、满50减4 < text>x2、满37减3 < text>x2、满25减2 < text>x3
                            </v>
                            <v class="bz6" v-else>
                                <text class="g5">30元券</text>
                                ：5元
                                <text>x1</text>
                                、4元
                                <text>x1</text>
                                、3元
                                <text>x5</text>
                                、2元
                                <text>x3</text>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="af-">
                    <v class="aga">
                        <v class="c8z">本团免单数量</v>
                        <input
                            @blur="G2"
                            @input="G2"
                            class="dlx"
                            data-path="totalRewards"
                            placeholder="请输入，最多可设置100个"
                            placeholderStyle="color:#9C9C9C"
                            type="number"
                            :value="totalRewards"
                        />
                    </v>
                    <v class="aga">
                        <v class="c8z">免单券使用期限</v>
                        <input
                            @blur="G2"
                            @input="G2"
                            class="dlx"
                            data-path="durationDays"
                            placeholder="请输入，最多可设置30天"
                            placeholderStyle="color:#9C9C9C"
                            type="number"
                            :value="durationDays"
                        />
                    </v>
                </v>
                <v class="af-">
                    <v class="cqj">
                        <v class="d_e">助力对象</v>
                        <v class="b0c">
                            <v @tap.native="G1($event, { path: 'assistType', type: ASSIST_TYPE.all })" class="arl" data-path="assistType" :data-type="ASSIST_TYPE.all">
                                <m :select="assistType === ASSIST_TYPE.all"></m>
                                <v class="c2o">不限身份</v>
                            </v>
                            <v @tap.native="G1($event, { path: 'assistType', type: ASSIST_TYPE.new })" class="arl" data-path="assistType" :data-type="ASSIST_TYPE.new">
                                <m :select="assistType === ASSIST_TYPE.new"></m>
                                <v class="c2o">
                                    店新客
                                    <text>(从未跟团过你的用户)</text>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="af-">
                    <v class="aga d_j">
                        <v class="c8z">
                            助力人数
                            <text>(最多4人)</text>
                        </v>
                        <v class="d_k">
                            <v @tap.native="G3" class="d_l"></v>
                            <v class="ka">{{ assistCnt }}</v>
                            <v @tap.native="handleAdd" class="akt"></v>
                        </v>
                    </v>
                </v>
                <v class="af-">
                    <v class="ai3">规则说明</v>
                    <v class="u">
                        <v>1. 已发出的优惠券无法追回，团长需谨慎配置；</v>
                        <v>2.邀请对象点击分享链接并助力后，才计入成功人数；</v>
                        <v>3. 活动发布后，不可修改或删除，但可关闭，且关闭后不可重启；</v>
                        <v>
                            4.
                            <text>仅“订单金额≥免单券金额”的订单，团员才会有立享免单活动入口，建议团长参考团购商品价格设置“免单券金额”;</text>
                        </v>
                        <v>
                            5.
                            活动时效和团购时效一致，但活动时效最长300天。活动发布300天后活动会自动关闭，且关闭后不可重启。活动发布300天内，如团购结束活动会结束，团购重启活动也会重启，且团员发起的未助力成功的活动可继续邀请好友助力领免单;
                        </v>
                    </v>
                </v>
                <hw @cancel="handleCancel" @confirm="handleSubmit" cancelText="取消" :okText="assistOrderFreeSn ? '确认修改' : '创建'" type="cancel-confirm"></hw>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var e = require('../../../c');
var s = require('../../c');
var n = {
    min_amount: 6200,
    discount_amount: 500,
    coupon_type: 1
};
var o = {
    min_amount: 5000,
    discount_amount: 400,
    coupon_type: 1
};
var i = {
    min_amount: 3700,
    discount_amount: 300,
    coupon_type: 1
};
var r = {
    min_amount: 2500,
    discount_amount: 200,
    coupon_type: 1
};
var u = {
    min_amount: 200,
    discount_amount: 200,
    coupon_type: 0
};
var d = {
    min_amount: 300,
    discount_amount: 300,
    coupon_type: 0
};
var _ = {
    min_amount: 400,
    discount_amount: 400,
    coupon_type: 0
};
var c = {
    min_amount: 500,
    discount_amount: 500,
    coupon_type: 0
};
var p = {
    10: [n, i, r],
    20: [n, o, i, i, i, r],
    30: [n, n, o, o, i, i, r, r, r]
};
var m = {
    10: [d, d, u, u],
    20: [c, _, d, d, d, u],
    30: [c, _, d, d, d, d, d, u, u, u]
};
var l = {
    reduce: 1,
    normal: 0
};
var y = {
    new: 1,
    all: 0
};
(0, e.f_)({
    pageProperties: s.d4,
    behaviors: [],
    initProperties: {},
    data: {
        couponPackAmount: '',
        totalRewards: '',
        durationDays: '',
        assistCnt: 1,
        assistType: y.all,
        couponType: l.normal,
        ASSIST_TYPE: y,
        COUPON_TYPE: l,
        assistOrderFreeSn: ''
    },
    methods: {
        onSign() {
            var { assist_order_free_sn: t } = this.$query;
            if (t) {
                this.$eventChannel.on(185, (t) => {
                    var { assistOrderFreeSn: a, couponPackAmount: e, totalRewards: s, durationDays: n, assistCnt: o, assistType: i, couponType: r } = t;
                    this.s({
                        assistOrderFreeSn: a,
                        couponPackAmount: e,
                        totalRewards: s,
                        durationDays: n,
                        assistCnt: o,
                        assistType: i,
                        couponType: r
                    });
                });
            }
        },
        G1(t) {
            var { type: s, path: n } = (0, e.g)(t);
            this.s(a({}, n, s));
        },
        G2(t) {
            var { value: s, path: n } = (0, e.g)(t);
            this.s(a({}, n, s));
        },
        G3() {
            var { assistCnt: t } = this;
            this.s({
                assistCnt: t < 2 ? 1 : t - 1
            });
        },
        handleAdd() {
            var { assistCnt: t } = this;
            if (t >= 4) {
                this.$showToast({
                    title: '助力人数最多设置4人'
                });
            }
            this.s({
                assistCnt: t >= 4 ? 4 : t + 1
            });
        },
        handleCancel() {
            (0, e.dy)();
        },
        handleSubmit: (0, e._)(function () {
            var a = false;
            var that = this;
            that.$click({
                page_el_sn: 9667927
            });
            var { couponPackAmount: n, totalRewards: o, durationDays: i, assistCnt: r, assistType: u, couponType: d, assistOrderFreeSn: _ } = that;
            var c = !!_;
            var y = new e.bN();
            y.add('required', n, '请选择免单券金额');
            y.add('required', o, '请输入免单数量');
            y.add('maxValue', o, 100, '免单数量最多可设置100个');
            y.add('required', i, '请输入使用期限');
            y.add('maxValue', i, 30, '使用期限最多可设置30天');
            y.add('maxValue', r, 4, '助力人数最多为4人');
            var h = y.validate();
            if (!h) {
                return (0, e.d)(
                    function () {
                        if (!_) {
                            return (0, e.f)(
                                that.$showModal({
                                    title: '确认配置【立享免单】吗？',
                                    content: '立享免单随团购发布生效，团购发布后仅可关闭活动，不可修改或删除，请谨慎操作',
                                    cancelText: '我再想想',
                                    confirmText: '确定'
                                }),
                                function (t) {
                                    (null == t ? void 0 : t.confirm) || (a = true);
                                }
                            );
                        }
                    },
                    function (y) {
                        if (a) {
                            return y;
                        }
                        var h = d === l.normal ? m[n] : p[n];
                        var f = _ ? '/api/ktt_gameplay/assist_order_free/bis/base_info/update' : '/api/ktt_gameplay/assist_order_free/bis/base_info/create';
                        that.$baseRequest({
                            url: f,
                            convertToCamel: true,
                            data: {
                                assist_order_free_sn: _ || '',
                                invite_config: {
                                    coupon_pack: {
                                        coupon_pack_amount: Math.round(100 * parseFloat(n)),
                                        total_rewards: parseFloat(o),
                                        coupon_list: (h || []).map((a) =>
                                            t(
                                                t({}, a),
                                                {},
                                                {
                                                    duration_days: parseFloat(i)
                                                }
                                            )
                                        )
                                    }
                                },
                                assist_config: {
                                    assist_cnt: r,
                                    assist_type: u
                                }
                            }
                        })
                            .then(
                                (0, e._)(function (t) {
                                    var { result: a } = t;
                                    return (0, e.f)(
                                        (0, e.aj)({
                                            title: c ? '修改成功' : '创建成功'
                                        }),
                                        function () {
                                            that.$eventChannel.emitPromise(184, {
                                                assistOrderFreeSn: _ || a.assistOrderFreeSn
                                            });
                                            (0, e.dy)();
                                        }
                                    );
                                })
                            )
                            .catch(e.e);
                    }
                );
            }
            that.$showToast({
                title: h
            });
        }),
        G0() {
            (0, e.T)({
                pageName: 'ktt_lucky_order_intr',
                params: {
                    is_from_set: 1
                }
            });
        }
    }
});
</script>
<style>
.b9e {
    align-items: center;
    background: #fff9e4;
    display: flex;
    height: 70rpx;
    justify-content: space-between;
    padding: 0 24rpx;
}
.b9e .gr {
    color: #ff6722;
}
.b9e .a42,
.b9e .gr {
    font-size: 26rpx;
    line-height: 1;
}
.b9e .a42 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
}
.b9e .a42 .c3k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5900.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.af- {
    background: #fff;
    margin-top: 16rpx;
}
.af-.dri {
    margin-top: 0;
}
.af- .d_e {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    line-height: 1;
}
.af- .d_e text {
    margin-left: 8rpx;
}
.af- .d_e text,
.af- .d_f {
    color: #9c9c9c;
    font-size: 26rpx;
}
.af- .d_f {
    line-height: 1;
    margin-top: 16rpx;
}
.af- .d_f text {
    color: #ff6722;
}
.af- .cqj {
    background: #fff;
    padding: 32rpx;
}
.af- .cqj .b0c {
    margin-top: 24rpx;
}
.af- .cqj .b0c,
.af- .cqj .b0c .arl {
    align-items: center;
    display: flex;
}
.af- .cqj .b0c .arl:not(:first-child) {
    margin-left: 40rpx;
}
.af- .cqj .b0c .arl .c2o {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.af- .cqj .b0c .arl .c2o text {
    color: #9c9c9c;
    font-size: 26rpx;
}
.af- .d_g {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 32rpx 24rpx;
}
.af- .d_g .dh {
    align-items: flex-start;
    display: flex;
    margin-top: 16rpx;
}
.af- .d_g .dh .d_h {
    padding-top: 4rpx;
}
.af- .d_g .dh.d_i {
    margin-top: 24rpx;
}
.af- .d_g .dh .bz6 {
    color: #151516;
    font-size: 30rpx;
    line-height: 44rpx;
    margin-left: 16rpx;
}
.af- .d_g .dh .bz6 text {
    color: #ff6722;
}
.af- .d_g .dh .bz6 .g5 {
    color: #151516;
    font-weight: 700;
}
.af- .aga {
    align-items: center;
    display: flex;
    height: 96rpx;
    padding: 0 32rpx;
}
.af- .aga:not(:first-child) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.af- .aga.d_j {
    justify-content: space-between;
}
.af- .aga .c8z {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    line-height: 1;
    width: 264rpx;
}
.af- .aga .c8z text {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-left: 8rpx;
}
.af- .aga .dlx {
    color: #58595b;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 1;
    width: 400rpx;
}
.af- .aga .d_k,
.af- .aga .dlx {
    align-items: center;
    display: flex;
}
.af- .aga .d_k .d_l {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6d6d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 48rpx;
}
.af- .aga .d_k .ka {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    text-align: center;
    width: 68rpx;
}
.af- .aga .d_k .akt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6673.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 44rpx;
    width: 48rpx;
}
.af- .ai3 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 1;
    padding: 0 32rpx;
}
.af- .u {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 44rpx;
    padding: 24rpx 32rpx;
}
.af- .u v,
.af- .u view {
    margin-bottom: 12rpx;
}
.af- .u text {
    color: #ff6722;
}
</style>
