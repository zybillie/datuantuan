<template>
    <view>
        <r style="display: contents">
            <el usePlace title="立享免单"></el>
            <v class="er2">
                <v class="bww">
                    <block v-if="status === ASSIST_FREE_STATUS.init">本团免单活动未开始</block>
                    <block v-else-if="status === ASSIST_FREE_STATUS.close">本团免单活动已关闭</block>
                    <block v-else-if="isEnd">本团免单活动已结束</block>
                    <block v-else-if="status === ASSIST_FREE_STATUS.open">
                        <v class="d9-">
                            活动已开始
                            <text>{{ startDay }}</text>
                            天，
                            <q :endTime="endTime" :startTime="startTime" timeWrapStyle="dq"></q>
                            后结束
                        </v>
                        <v @tap.native="handleClose" class="fp">
                            <e useNew log="9667011">关闭活动</e>
                        </v>
                    </block>
                </v>
                <v class="q4">
                    <v class="bww">规则详情</v>
                    <v class="bwv">
                        <v class="vy">
                            <v class="d_a">免单券类型</v>
                            <v class="f6">{{ couponType === 0 ? '无门槛券' : '满减券' }}</v>
                        </v>
                        <v class="vy">
                            <v class="d_a">免单券金额</v>
                            <v class="f6">
                                <text>{{ couponPackAmount }}元券</text>
                                ：{{ couponText }}
                            </v>
                        </v>
                        <v class="vy">
                            <v class="d_a">本团免单券数量</v>
                            <v class="f6">{{ totalRewards }}</v>
                        </v>
                        <v class="vy">
                            <v class="d_a">免单券使用期限</v>
                            <v class="f6">{{ durationDays }}天</v>
                        </v>
                        <v class="vy">
                            <v class="d_a">助力对象</v>
                            <v class="f6">{{ assistType === 0 ? '不限身份' : '店新客' }}</v>
                        </v>
                        <v class="vy">
                            <v class="d_a">助力人数</v>
                            <v class="f6">{{ assistCnt }}人</v>
                        </v>
                    </v>
                </v>
                <v class="q4">
                    <v class="bww">
                        <v>数据详情</v>
                        <v @tap.native="handleToRecord" class="dms">
                            领取详情
                            <v class="c3k"></v>
                        </v>
                    </v>
                    <v class="a3z">
                        <v class="dl2">
                            <v class="d_b" v-if="sentRewards">
                                <text>¥</text>
                                {{ sentCouponAmount }}
                            </v>
                            <v class="d_b" v-else>--</v>
                            <v class="dmq">已发放券金额</v>
                        </v>
                        <v class="dl2">
                            <v class="d_c" v-if="sentRewards">
                                {{ sentRewards }}
                                <text>人</text>
                            </v>
                            <v class="d_c" v-else>--</v>
                            <v class="dmq">已领券</v>
                        </v>
                    </v>
                </v>
                <v class="af-">
                    <v class="bww">规则说明</v>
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
                <hw @cancel="handleDelete" @confirm="handleModify" cancelText="删除" okText="修改" type="cancel-confirm" v-if="status === ASSIST_FREE_STATUS.init"></hw>
            </v>
            <p slow @close="xb" :show="showRecordPanel" title="免单券领取详情">
                <v class="dns" slot="body">
                    <scroll-view scrollY class="ux" v-if="recordList.length || hasMore">
                        <s @loadMore="loadMoreRecord" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300">
                            <v class="a5o" v-for="(item, index) in recordList" :key="index">
                                <j externalClass="h" :src="item.avatar"></j>

                                <v class="j">{{ item.nickName }}</v>

                                <v class="d1">{{ item.awardTime }}</v>
                            </v>
                        </s>
                    </scroll-view>
                    <v class="tt" v-else-if="!isLoading">
                        <bw hintText="暂无数据"></bw>
                    </v>
                    <t></t>
                </v>
            </p>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var s = require('../../c');
function a(s) {
    var { awardTime: a } = s;
    return e(
        e({}, s),
        {},
        {
            awardTime: t.N.formatTime(a / 1000, 'YYYY/MM/dd hh:mm:ss')
        }
    );
}
class r extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_gameplay/assist_order_free/bis/award_record/page_query',
                    $c: true
                },
                t
            ),
            pageSizeKey: 'size',
            pageNumberKey: 'page',
            pageSize: 20,
            name: 'RecordListModel'
        });
    }
    formatList(e) {
        var { awardRecordList: t } = e;
        return (t || []).map(a);
    }
}
var i = {
    init: 0,
    open: 1,
    close: 2
};
(0, t.f_)({
    pageProperties: s.d2,
    behaviors: [],
    initProperties: {
        recordListModel: null
    },
    data: {
        assistOrderFreeSn: '',
        activityNo: '',
        activityTitle: '',
        couponPackAmount: '',
        totalRewards: '',
        sentRewards: '',
        serverTime: 0,
        startTime: 0,
        endTime: 0,
        assistCnt: 0,
        assistType: 0,
        couponType: 0,
        durationDays: 0,
        startDay: 0,
        status: i.init,
        sentCouponAmount: '',
        ASSIST_FREE_STATUS: i,
        couponText: '',
        recordList: [],
        hasMore: false,
        isLoading: true,
        showRecordPanel: false,
        isEnd: false
    },
    methods: {
        onSign() {
            var { assist_order_free_sn: e } = this.$query;
            this.s({
                assistOrderFreeSn: e
            });
            this.lE();
        },
        lE: (0, t._)(function () {
            var that = this;
            var { assistOrderFreeSn: a } = that;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/assist_order_free/bis/base_info/detail_query',
                        $c: true,
                        data: {
                            assist_order_free_sn: a
                        }
                    })
                    .catch(t.e),
                function (a) {
                    if (null == a ? void 0 : a.result) {
                        var { assistOrderFreeBaseInfoVo: r } = a.result;
                        var {
                            activityNo: i,
                            activityTitle: o,
                            startTime: n,
                            endTime: d,
                            status: u,
                            inviteConfig: { couponPack: c },
                            assistConfig: l
                        } = r || {};
                        var { couponPackAmount: p, totalRewards: m, sentRewards: h, couponList: _ } = c || {};
                        var { assistCnt: f, assistType: y } = l || {};
                        var { couponType: T, durationDays: v } = (_ || [])[0] || {};
                        var g = (0, t.am)() || Date.now();
                        var w = n > g ? 0 : Math.floor((g - n) / 86400000);
                        var R = (_ || []).reduce((s, a) => {
                            var { discountAmount: r, minAmount: i } = a;
                            s[r]
                                ? (s[r].couponNum = s[r].couponNum + 1)
                                : (s[r] = e(
                                      e({}, a),
                                      {},
                                      {
                                          couponNum: 1,
                                          discountAmountYuan: t.N.price(r, 100),
                                          minAmountYuan: t.N.price(i, 100)
                                      }
                                  ));
                            return s;
                        }, {});
                        var b = Object.values(R)
                            .sort((e, t) => t.discountAmount - e.discountAmount)
                            .map((e) => {
                                var { couponNum: t, minAmountYuan: s, discountAmountYuan: a, couponType: r } = e;
                                return 0 === r ? a + '元 x' + t : '满' + s + '减' + a + '元 x' + t;
                            });
                        that.s({
                            activityNo: i,
                            activityTitle: o,
                            couponPackAmount: t.N.price(p, 100),
                            totalRewards: m,
                            sentRewards: h,
                            serverTime: g,
                            startTime: n,
                            endTime: d,
                            assistCnt: f,
                            assistType: y,
                            couponType: T,
                            durationDays: v,
                            startDay: w,
                            status: u,
                            sentCouponAmount: t.N.price(h * p, 100),
                            couponText: b.join('、'),
                            isEnd: g >= d
                        });
                    }
                }
            );
        }),
        w9() {
            this.recordListModel || (this.recordListModel = new r());
            return this.recordListModel;
        },
        loadMoreRecord() {
            var e = this.w9();
            var { assistOrderFreeSn: t } = this;
            this.s({
                isLoading: true
            });
            e.getNextPage({
                data: {
                    assist_order_free_sn: t
                }
            })
                .then((e) => {
                    var { originList: t = [], list: s = [], pageNumber: a, abort: r } = e;
                    r ||
                        this.s({
                            hasMore: t.length > 0,
                            isLoading: false,
                            recordList: 1 === a ? s : this.recordList.concat(s)
                        });
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        handleToRecord: (0, t._)(function () {
            var that = this;
            that.$showLoading();
            return (0, t.f)(that.loadMoreRecord(), function () {
                that.$hideLoading();
                that.s({
                    showRecordPanel: true
                });
            });
        }),
        xb() {
            this.s({
                showRecordPanel: false
            });
        },
        handleDelete: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that.$showModal({
                    title: '确定删除吗？',
                    content: '操作不可撤销，请谨慎操作',
                    cancelText: '我再想想',
                    confirmText: '确认'
                }),
                function (s) {
                    var { assistOrderFreeSn: a } = that;
                    if (null == s ? void 0 : s.confirm) {
                        that.$baseRequest({
                            url: '/api/ktt_gameplay/assist_order_free/bis/base_info/delete',
                            $c: true,
                            data: {
                                assist_order_free_sn: a
                            }
                        })
                            .then(
                                (0, t._)(function () {
                                    return (0, t.f)(
                                        (0, t.aj)({
                                            title: '已删除'
                                        }),
                                        function () {
                                            that.$eventChannel.emitPromise(184, {
                                                assistOrderFreeSn: ''
                                            });
                                            (0, t.dy)();
                                        }
                                    );
                                })
                            )
                            .catch(t.e);
                    }
                }
            );
        }),
        handleModify() {
            var { assistOrderFreeSn: e, couponPackAmount: s, totalRewards: a, durationDays: r, assistCnt: i, assistType: o, couponType: n } = this;
            this.$eventChannel.cancel(185);
            this.$eventChannel.emitPromise(185, {
                assistOrderFreeSn: e,
                couponPackAmount: s,
                totalRewards: a,
                durationDays: r,
                assistCnt: i,
                assistType: o,
                couponType: n
            });
            this.$addNextShowCallback(() => {
                this.lE();
            });
            (0, t.O)({
                url: t.L.luckyOrderSet,
                params: {
                    assist_order_free_sn: e
                }
            });
        },
        handleClose: (0, t._)(function () {
            var that = this;
            that.$click({
                page_el_sn: 9667011
            });
            return (0, t.f)(
                that.$showModal({
                    title: '确认关闭【立享免单】吗？',
                    content: '关闭后不可恢复，请谨慎操作',
                    cancelText: '我再想想',
                    confirmText: '确认'
                }),
                function (s) {
                    var { assistOrderFreeSn: a } = that;
                    if (null == s ? void 0 : s.confirm) {
                        that.$baseRequest({
                            url: '/api/ktt_gameplay/assist_order_free/bis/base_info/close',
                            $c: true,
                            data: {
                                assist_order_free_sn: a
                            }
                        })
                            .then(() => {
                                that.$showToast({
                                    title: '活动已关闭'
                                });
                                that.s({
                                    status: i.close
                                });
                            })
                            .catch(t.e);
                    }
                }
            );
        })
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.bww {
    background: #fff;
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
}
.bww,
.bww .d9- {
    align-items: center;
    display: flex;
}
.bww .d9- text {
    color: #ff6722;
}
.bww .d9- .dq {
    color: #ff6722;
    font-size: 30rpx;
}
.bww .d9- .dq text {
    font-size: 30rpx !important;
}
.bww .dms {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 1;
}
.bww .dms .c3k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1823.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.bww .fp {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    font-weight: 400;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    width: 136rpx;
}
.q4 {
    background: #fff;
    margin-top: 16rpx;
}
.q4 .bwv {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 32rpx;
}
.q4 .bwv .vy {
    align-items: flex-start;
    display: flex;
    font-size: 30rpx;
    line-height: 44rpx;
}
.q4 .bwv .vy:not(:first-child) {
    margin-top: 16rpx;
}
.q4 .bwv .vy .d_a {
    color: #58595b;
    flex-shrink: 0;
    width: 250rpx;
}
.q4 .bwv .vy .f6 {
    color: #151516;
}
.q4 .bwv .vy .f6 text {
    color: #ff6722;
}
.q4 .a3z {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.q4 .a3z .dl2 {
    align-items: flex-start;
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    flex-direction: column;
    height: 148rpx;
    justify-content: center;
    padding: 0 32rpx;
    width: 50%;
}
.q4 .a3z .dl2 .d_b {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 1;
}
.q4 .a3z .dl2 .d_b text {
    font-size: 24rpx;
    margin-right: 4rpx;
}
.q4 .a3z .dl2 .dmq {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.q4 .a3z .dl2 .d_c {
    color: #151516;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 1;
}
.q4 .a3z .dl2 .d_c text {
    font-size: 24rpx;
    margin-left: 4rpx;
}
.af- {
    background: #fff;
    margin-top: 16rpx;
}
.af- .u {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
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
.dns {
    background: #fff;
}
.dns .ux {
    height: 60vh;
    width: 100%;
}
.dns .a5o {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    padding: 0 32rpx;
}
.dns .a5o .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 48rpx;
    width: 48rpx;
}
.dns .a5o .j {
    color: #151516;
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-left: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dns .a5o .d1 {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 48rpx;
}
.dns .tt {
    height: 656rpx;
    width: 100%;
}
</style>
