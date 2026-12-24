<template>
    <view>
        <r style="display: contents">
            <el usePlace title="创建批量自动帮卖计划"></el>
            <v class="em6" v-if="status === 1">
                <a src="wx/b44b" vClass="biw" :webp="false"></a>
                <v class="t">已开启批量自动帮卖</v>
                <v class="dl">
                    已为你自动帮卖明星团-昨日上新团
                    <block v-if="showClose">
                        ，持续日期为
                        <v>{{ timeRange }}</v>
                    </block>
                </v>
            </v>
            <v class="em6" v-else-if="status === 0">
                <a src="wx/f3d7" vClass="ej" :webp="false"></a>
                <v class="t">批量自动帮卖已结束</v>
                <v class="dl" v-if="showClose">持续日期为{{ timeRange }}</v>
            </v>
            <v class="em7" v-if="status !== -1 && (todayMaxNum || yesterdayNum || todayNum)">
                <v class="baf">
                    <text class="t">批量自动帮卖数据</text>
                    <text class="dl">数据实时更新</text>
                </v>
                <v class="bki">
                    <v class="dl2">
                        <v class="ka">{{ yesterdayNum }}</v>
                        <v class="dl">昨日已开团数</v>
                    </v>
                    <v class="dl2">
                        <v class="ka">{{ todayMaxNum }}</v>
                        <v class="dl">今日可开团数上限</v>
                    </v>
                    <v class="dl2">
                        <v class="ka">{{ todayNum }}</v>
                        <v class="dl">今日已开团数</v>
                    </v>
                </v>
            </v>
            <v class="em2">
                <v class="baf" v-if="status !== -1">
                    <text class="t">批量自动帮卖详情</text>
                </v>
                <v class="item">
                    <v class="left">帮卖范围</v>
                    <v class="right">明星团-每日上新</v>
                </v>
                <v class="item">
                    <v class="left">帮卖频率</v>
                    <v class="right">每2分钟开1个团</v>
                </v>
                <v class="item">
                    <v class="left">持续时间</v>
                    <v class="right">8点-22点</v>
                </v>
                <v @tap.native="parseEventDynamicCode($event, status === -1 ? 'HD' : '')" class="item" data-log="8439310" data-type="open" v-if="status === -1 || showClose">
                    <v class="left">持续日期</v>
                    <v :class="'right ' + (timeRange ? '' : 'v4')">
                        <v v-if="timeRange">{{ timeRange }}</v>
                        <block v-else>
                            <v>请选择</v>
                            <v class="d"></v>
                        </block>
                    </v>
                </v>
            </v>
            <hw
                @confirm="setDataBooleanChange($event, { disable: !timeRange, log: '8439309', msg: '请先选择持续日期', path: 'showConfirmDialog' })"
                :data-disable="!timeRange"
                data-log="8439309"
                data-msg="请先选择持续日期"
                data-path="showConfirmDialog"
                :okDisable="!timeRange"
                okText="开启批量自动帮卖"
                v-if="status === -1"
            ></hw>
            <hw @confirm="HH" okText="重新设置批量自动帮卖" v-else-if="status === 0"></hw>
            <hw @cancel="HF" @confirm="HD" cancelText="取消批量自动帮卖" okText="修改自动帮卖时间" type="cancel-confirm" v-else-if="showClose"></hw>
            <p @close="setDataBooleanChange($event, { path: 'showTimePicker' })" data-path="showTimePicker" :show="showTimePicker" title="选择持续日期">
                <v class="em3" slot="body">
                    <v @tap.native="handleChangeTime" class="em4">
                        <v :class="'em5 ' + (timePickerInfo.duration === 3 ? 'cgx' : '')" data-index="3">3个月</v>
                        <v :class="'em5 ' + (timePickerInfo.duration === 6 ? 'cgx' : '')" data-index="6">半年</v>
                        <v :class="'em5 ' + (timePickerInfo.duration === 12 ? 'cgx' : '')" data-index="12">一年</v>
                    </v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'timePickerInfo.renewal' })" class="s_" data-path="timePickerInfo.renewal">
                        <m :select="timePickerInfo.renewal"></m>
                        <v class="em1">到期后自动续期</v>
                    </v>
                    <hw @confirm="HE" okText="确定"></hw>
                </v>
            </p>
            <c @close="setDataBooleanChange($event, { path: 'showConfirmDialog' })" :canBgClose="false" closeType="inner" data-path="showConfirmDialog" v-if="showConfirmDialog">
                <v class="div">
                    <v class="t">温馨提示</v>
                    <v>
                        <v class="ao5">1. 开启批量自动帮卖后，系统将根据你选择的帮卖频率和帮卖数量，进行自动帮卖</v>
                        <v class="ao5">2. 当帮卖团数达到每日最高帮卖团数上限后，将停止自动帮卖</v>
                        <v class="ao5">3. 自动帮卖的为明星团-昨日上新团</v>
                        <v class="ao5">4. 允许随时停止和开启批量自动帮卖</v>
                        <v class="ao5">5. 你开启本功能后，批量自动帮卖将视为你本人的行为，与帮卖团相关的售后等纠纷由你自行处理并承担相应的责任，与快团团无关</v>
                    </v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'isAccept' })" class="by-" data-path="isAccept">
                        <m :select="isAccept"></m>
                        <v class="em1">我已阅读并同意以上内容</v>
                    </v>
                    <v
                        @tap.native="parseEventDynamicCode($event, isAccept ? 'handleOpen' : 'disableMessage')"
                        :class="'uo ' + (isAccept ? '' : 'b')"
                        data-log="8439314"
                        data-message="请先勾选“我已阅读并同意以上内容”"
                    >
                        确定
                    </v>
                </v>
            </c>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../c');
require('../../../n/bh/a');
var a = {
    3: '3个月',
    6: '半年',
    12: '一年'
};
(0, e.f_)({
    pageProperties: t.A,
    behaviors: [e.a],
    initProperties: {},
    data: {
        id: 0,
        todayMaxNum: '',
        todayNum: '',
        yesterdayNum: '',
        status: -1,
        renewal: true,
        duration: 6,
        timeRange: '',
        showTimePicker: false,
        auto: true,
        showClose: false,
        timePickerInfo: {
            duration: 6,
            renewal: true
        }
    },
    methods: {
        onSign() {
            var { close: e } = this.$query;
            if (e) {
                this.s({
                    showClose: true
                });
            }
            this.queryInfo();
        },
        queryInfo() {
            this.$baseRequest({
                url: '/api/ktt_gameplay/star_leader/help_sell/auto/info/query',
                $c: true
            }).then((e) => {
                var {
                    result: { id: t = 0, todayMaxNum: i = 0, todayNum: s = 0, yesterdayNum: r = 0, status: n = -1, renewal: o = true, duration: d = 6, timeRange: u = '' }
                } = e;
                this.s({
                    id: t,
                    todayMaxNum: i,
                    todayNum: s,
                    yesterdayNum: r,
                    status: n,
                    renewal: o,
                    duration: d,
                    timeRange: u ? (a[d] || d + '个月') + '(' + u + ')' : ''
                });
            });
        },
        HD(t) {
            var { type: a } = (0, e.g)(t);
            var { duration: i, renewal: s } = this;
            this.standardLogClick(t);
            this.s({
                showTimePicker: true,
                timePickerInfo: {
                    duration: i,
                    renewal: 'open' !== a || s
                }
            });
        },
        handleChangeTime(t) {
            var { index: a } = (0, e.g)(t);
            if (void 0 !== a) {
                this.s({
                    'timePickerInfo.duration': parseInt(a, 10)
                });
            }
        },
        HE() {
            var {
                timePickerInfo: { renewal: t, duration: a },
                id: i,
                status: s
            } = this;
            var r = new Date();
            var n = +r;
            var o = 86400000;
            var d = new Date(r.setMonth(r.getMonth() + a) - o);
            if (d.getDate() - r.getDate() < -1) {
                d = new Date(+d - d.getDate() * o);
            }
            this.s({
                showTimePicker: false,
                duration: a,
                renewal: t,
                timeRange:
                    {
                        3: '3个月',
                        6: '半年',
                        12: '一年'
                    }[a] +
                    '(' +
                    e.N.formatTime(n, 'YYYY/MM/dd') +
                    '-' +
                    e.N.formatTime(+d, 'YYYY/MM/dd') +
                    ')'
            });
            if (i && -1 !== s) {
                this._HG(i).then(() => {
                    this.$showToast({
                        title: '修改成功'
                    });
                });
            }
        },
        disableMessage(t) {
            var { message: a } = (0, e.g)(t);
            this.$showToast({
                title: a
            });
        },
        HF: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that.$showModal({
                    title: '确定取消批量自动帮卖吗？',
                    content: '取消后将不会为你自动帮卖明星团-昨日上新团，考虑清楚哦',
                    cancelText: '暂不取消'
                }),
                function (e) {
                    if (e.confirm) {
                        that._HG(that.id, 0).then(() => {
                            that.$showToast({
                                title: '取消成功'
                            });
                        });
                    }
                }
            );
        }),
        handleOpen(e) {
            this.standardLogClick(e);
            this._HG().then(() => {
                this.$showToast({
                    title: '你已成功开启批量自动帮卖～'
                });
                this.queryInfo();
            });
        },
        _HG(t, a) {
            if (void 0 === a) {
                a = 1;
            }
            var { duration: i, renewal: s } = this;
            return this.$baseRequest({
                url: '/api/ktt_gameplay/star_leader/help_sell/auto/info/set',
                $s: true,
                data: (0, e.r)({
                    duration: i,
                    renewal: s,
                    id: t,
                    status: a
                })
            }).then((e) => {
                var {
                    result: { duration: t, timeRange: a, renewal: i, status: s, id: r }
                } = e;
                this.s({
                    duration: t,
                    timeRange: a,
                    renewal: i,
                    status: s,
                    showConfirmDialog: false,
                    id: r
                });
            });
        },
        HH() {
            this.s({
                status: -1,
                timeRange: ''
            });
        }
    }
});
</script>
<style>
.em1 {
    margin-left: 16rpx;
}
.em2 {
    background-color: #fff;
}
.item {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.item,
.item .right {
    align-items: center;
    display: flex;
    font-size: 30rpx;
}
.item .right {
    color: #58595b;
}
.item .right.v4 {
    color: #9c9c9c;
}
.item .d {
    height: 26rpx;
    margin-left: 4rpx;
    width: 26rpx;
}
.em3 {
    background-color: #fff;
    position: relative;
}
.em3 .em4 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding: 40rpx 32rpx;
}
.em3 .em4 .em5 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    width: 218rpx;
}
.em3 .em4 .em5.cgx {
    background-color: rgba(7, 193, 96, 0.12);
    color: #07c160;
}
.em3 .s_ {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    margin-bottom: 120rpx;
    padding: 0 32rpx;
}
.div {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.div .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 46rpx;
    text-align: center;
}
.div .ao5 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin: 16rpx 0;
}
.div .by- {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 32rpx;
    margin: 36rpx auto 24rpx;
}
.div .uo {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.div .uo.b {
    opacity: 0.3;
}
.em6 {
    align-items: center;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 24rpx;
    padding: 74rpx 32rpx 64rpx;
}
.em6 .ej {
    height: 128rpx;
    margin-bottom: -10rpx;
    width: 128rpx;
}
.em6 .biw {
    height: 108rpx;
    width: 108rpx;
}
.em6 .t {
    color: #151516;
    font-size: 40rpx;
    font-weight: 500;
    margin-top: 50rpx;
}
.em6 .dl,
.em6 .t {
    line-height: 40rpx;
}
.em6 .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-top: 24rpx;
    text-align: center;
}
.baf {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    padding: 32rpx;
}
.baf .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
}
.baf .dl,
.baf .t {
    line-height: 32rpx;
}
.baf .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-left: 16rpx;
}
.em7 {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.em7 .bki,
.em7 .bki .dl2 {
    align-items: center;
    display: flex;
}
.em7 .bki .dl2 {
    flex: 1;
    flex-direction: column;
    height: 154rpx;
    justify-content: center;
    position: relative;
}
.em7 .bki .dl2:not(:last-child)::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2687.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    content: '';
    height: 50rpx;
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 1px;
}
.em7 .bki .ka {
    color: #151516;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 36rpx;
}
.em7 .bki .dl {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 20rpx;
}
</style>
