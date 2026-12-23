<template>
    <view>
        <p @close="close" :customIndex="customIndex" :show="showPacketDetailPanel" :title="panelTitle">
            <v class="bzq" slot="body">
                <scroll-view scrollY :class="'bzr ' + (isPreviewLive && previewRedPacketInfo.isUsing ? 'bzs' : '')">
                    <v class="l_"></v>
                    <v class="bzj">
                        <v class="bzt">
                            <v class="bzu">红包类型</v>
                            <v v-if="isNormal">无门槛券</v>
                            <v v-else>满{{ couponThreshold }}元可用</v>
                        </v>
                        <v class="bzt">
                            <v class="bzu">单个金额(元)</v>
                            <v>{{ couponAmount }}</v>
                        </v>
                        <v class="bzt">
                            <v class="bzu">有效期(天)</v>
                            <v>{{ couponPeriod }}</v>
                        </v>
                        <v class="bzt">
                            <v class="bzu">券总数(张)</v>
                            <v>{{ totalNum }} (已领取{{ sendNum }})</v>
                        </v>
                        <block v-if="!isPreviewLive">
                            <v class="bzt">
                                <v class="bzu">需满足时长</v>
                                <v v-if="viewDuration">{{ viewDuration }}分钟</v>
                                <v v-else>无需满足</v>
                            </v>
                            <v class="bzt">
                                <v class="bzu">领取条件</v>
                                <v>{{ needSubscribe ? '需要' : '无需' }}订阅</v>
                            </v>
                        </block>
                        <v class="bzt">
                            <v class="bzu">适用范围</v>
                            <v class="vx" v-if="title">{{ '个人主页' }}</v>
                            <v v-else>全部团购</v>
                        </v>
                    </v>
                    <v class="h9"></v>
                    <s
                        @loadMore="loadListData"
                        :hasMore="hasMore"
                        :loading="isLoading"
                        noMoreBgColor="#fff"
                        noMoreText="没有更多了"
                        :rootMargin="200"
                        v-if="listData.length || hasMore"
                    >
                        <v class="beq" v-for="(item, index) in listData" :key="index">
                            <j externalClass="h" :src="item.avatar"></j>

                            <v class="q4">
                                <v class="j2">{{ item.userName }}</v>
                                <v class="d1">{{ item.sendTime }}</v>
                            </v>
                        </v>
                    </s>
                    <v class="tt" v-else-if="!isLoading">
                        <bw hintText="暂无用户领取"></bw>
                    </v>
                </scroll-view>
                <v class="jr" v-if="isPreviewLive && previewRedPacketInfo.isUsing">
                    <v @tap.native="handlePause" class="bzv">停止发红包</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import s from '../../../e/b4/h/b';
import j from '../../../e/b6/b';
import bw from '../../../e/b4/f/c';
import __wtu_imp_t from '../../../e/b4/a/a';
import a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../c');
function a(i) {
    var { sendTime: a, expireTime: o } = i;
    return e(
        e({}, i),
        {},
        {
            expireTime: t.N.formatTime(o / 1000, 'YYYY/MM/dd hh:mm'),
            sendTime: t.N.formatTime(a / 1000, 'YYYY/MM/dd hh:mm')
        }
    );
}
class o extends t.B {
    constructor(t) {
        if (void 0 === t) {
            t = {};
        }
        super({
            requestConfig: e(
                {
                    url: '/api/ktt_group/live_show/red_packet/query_detail',
                    $c: true
                },
                t
            ),
            pageSizeKey: 'page_size',
            pageNumberKey: 'page_number',
            pageSize: 10,
            key: 'userNo',
            name: 'PacketDetailModel'
        });
        this.liveShowRedPacketVo = {};
    }
    formatData(e) {
        var { userInfoVolist: t, liveShowRedPacketVo: i } = e.result;
        this.liveShowRedPacketVo = i;
        return (t || []).map(a);
    }
}
(0, t.p)({
    p: {
        eventNo: [0, ''],
        showPacketDetailPanel: [
            2,
            false,
            function (e) {
                if (e) {
                    this.initData();
                }
            }
        ],
        isPreviewLive: [2, false],
        previewRedPacketInfo: [
            3,
            {},
            function (e) {
                var { eventNo: t, isUsing: i } = e || {};
                if (t) {
                    this.s({
                        panelTitle: i ? '预约红包详情' : '预约红包详情  (已停发)'
                    });
                }
            }
        ]
    },
    packetModel: null,
    d: {
        isLoading: true,
        hasMore: false,
        listData: [],
        isNormal: false,
        viewDuration: 0,
        needSubscribe: false,
        couponAmount: '',
        couponThreshold: '',
        totalNum: 0,
        sendNum: 0,
        couponPeriod: 0,
        title: '',
        customIndex: {
            'z-index': 10000
        },
        panelTitle: '红包领取详情'
    },
    m: {
        initData() {
            this.getModel().reset();
            this.loadListData();
        },
        getModel() {
            this.packetModel || (this.packetModel = new o());
            return this.packetModel;
        },
        loadListData() {
            var e = this.getModel();
            this.s({
                isLoading: true
            });
            return e
                .getNextPage({
                    data: {
                        event_no: this.eventNo
                    }
                })
                .then((t) => {
                    var { abort: a, list: o = [], pageNumber: s, originList: n = [] } = t;
                    if (!a) {
                        var r = {
                            listData: (1 === s ? [] : this.listData).concat(o),
                            hasMore: !!n.length,
                            isLoading: false
                        };
                        if (1 === s) {
                            var {
                                isNormal: u,
                                viewDuration: l,
                                needSubscribe: d,
                                couponAmount: c,
                                couponThreshold: h,
                                totalNum: m,
                                sendNum: p,
                                couponPeriod: v,
                                title: g
                            } = (0, i.f)(e.liveShowRedPacketVo);
                            Object.assign(r, {
                                isNormal: u,
                                viewDuration: l,
                                needSubscribe: d,
                                couponAmount: c,
                                couponThreshold: h,
                                totalNum: m,
                                sendNum: p,
                                couponPeriod: v,
                                title: g || ''
                            });
                        }
                        this.s(r);
                    }
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        close() {
            this.t('close');
        },
        handlePause: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that.$showModal({
                    content: '确认停止发红包吗？停止后将无法再次开启',
                    confirmText: '确认',
                    cancelText: '再想想',
                    isInPage: true
                }),
                function (i) {
                    if (null == i ? void 0 : i.confirm) {
                        var { eventNo: a } = that.previewRedPacketInfo;
                        that.$baseRequest({
                            url: '/api/ktt_group/live_show/red_packet/close',
                            data: {
                                event_no: a
                            }
                        })
                            .then(() => {
                                that.$showToast({
                                    title: '已停止发红包'
                                });
                                that.t('handlePause', {
                                    status: 1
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
.bzq,
.bzr {
    background: #fff;
}
.bzr {
    height: 60vh;
    width: 100%;
}
.bzr.bzs {
    height: calc(60vh - 138rpx);
}
.bzr .l_ {
    height: 32rpx;
    width: 100%;
}
.bzr .bzj {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin: 0 auto;
    padding: 24rpx;
    width: 686rpx;
}
.bzr .bzj .bzt {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
}
.bzr .bzj .bzt:not(:first-child) {
    margin-top: 24rpx;
}
.bzr .bzj .bzt .bzu {
    color: #58595b;
    width: 188rpx;
}
.bzr .bzj .bzt .vx {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 442rpx;
}
.bzr .h9 {
    background: #f5f5f5;
    height: 16rpx;
    margin-top: 32rpx;
    width: 100%;
}
.bzr .beq {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 132rpx;
    margin: 0 auto;
    width: 686rpx;
}
.bzr .beq .h {
    border-radius: 8rpx;
    height: 70rpx;
    width: 70rpx;
}
.bzr .beq .q4 {
    margin-left: 16rpx;
}
.bzr .beq .q4 .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 36rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 560rpx;
}
.bzr .beq .q4 .d1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.bzr .tt {
    height: 540rpx;
}
.jr {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.jr .bzv {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 702rpx;
}
</style>
