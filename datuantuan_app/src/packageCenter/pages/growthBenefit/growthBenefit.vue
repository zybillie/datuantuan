<template>
    <view class="placeholder">页面模板待修复</view>
    </template>
        <template name="progress">
            <v class="c6d">
                <v class="c6e">
                    <v class="c6f">
                        <v>{{ missionName }}</v>
                        <v @tap.native="showSharePanel" class="b-">
                            <v class="dvg">立即邀请</v>
                        </v>
                    </v>
                    <v class="aq1">
                        <v :class="'c6g ' + (rewardItem.hasFinish ? '' : 'c6h')" v-for="(rewardItem, index) in rewards" :key="index">
                            <v class="c6i">
                                <v class="c6k">
                                    <text>¥</text>
                                    {{ rewardItem.fmtReward }}
                                </v>
                            </v>

                            <v class="c6j has-complete"></v>

                            <v class="bpr">{{ rewardItem.targetProgress }}人参团</v>

                            <v @tap.native="receiveProgressReward($event, { reward: rewardItem })" :class="'ca ' + (rewardItem.hasReceived ? 'awy' : '')" :data-reward="rewardItem">
                                {{ rewardItem.hasReceived ? '已领取' : '领取' }}
                            </v>
                        </v>
                        <v class="c6l c6m"></v>
                        <v class="c6l c6n" :style="'width: ' + hasFinishLineWith + 'rpx'"></v>
                    </v>
                </v>
            </v>
        </template>
        <r style="display: contents">
            <el usePlace title="团长成长福利"></el>
            <v class="c53">团长成长福利有效期至2022年6月20日，敬请期待更多活动</v>
            <block v-if="inited">
                <v class="c54" v-if="!isBanned">
                    <v class="c55">
                        <v class="th">
                            <a src="/static/packageCenter/pages/growthBenefit/wx/0995.png" vClass="c56"></a>
                            <v class="a03">{{ stageName }}</v>
                        </v>
                        <v class="c58">
                            <v class="f-v">
                                <v class="c59">
                                    <text>¥</text>
                                    {{ claimedRedPackAmount }}
                                </v>
                                <v class="bq9">{{ totalRedPackAmount }}元红包，已领取{{ claimedRedPackAmount }}元</v>
                            </v>
                            <v @tap.native="goToRedpacket" class="c5_">
                                去使用
                                <a src="/static/packageCenter/pages/growthBenefit/wx/3700.png" vClass="ev"></a>
                            </v>
                        </v>
                    </v>
                    <v class="c5-">
                        <v class="left">领红包</v>
                        <v @tap.native="go2Redpacket" class="gn">
                            <v>红包如何使用</v>
                            <a src="/static/packageCenter/pages/growthBenefit/wx/c2ab.png" vClass="c6a"></a>
                        </v>
                    </v>
                    <!-- parse <template :is="item" :data="...missionMap[item]" v-for="(item,index) in (missionTemplates)" :key="index"></template> -->
                    <block name="item" v-if="false" :data="...missionMap[item]" v-for="(item, index) in missionTemplates" :key="index">
                        <v class="bsi">
                            <v class="bsj" :style="followerInfo.participateNo > 9999 ? 'font-size: 20rpx' : ''">{{ followerInfo.participateNo }}</v>
                            <j externalClass="bsk" :src="followerInfo.avatar" v-if="followerInfo.avatar"></j>
                            <text class="amt" v-if="followerInfo.nickName">{{ followerInfo.nickName }}</text>
                            <text class="bsl">{{ followerInfo.timeSpan }}</text>
                        </v>
                        <v class="bsm" v-if="followerInfo.isCancelFromB && (isAdmin || isOwner)">
                            <text class="bsn">已取消跟团</text>
                        </v>
                        <v class="bsm" v-else>
                            <v class="bsn">{{ followerInfo.goodsName || '' }}{{ followerInfo.goodsSpecification ? '(' + followerInfo.goodsSpecification + ')' : '' }}</v>
                            <v class="g5">+{{ followerInfo.goodsNumber || 0 }}</v>
                        </v>
                    </block>
                </v>
                <v class="c6r" v-else>
                    <a src="/static/packageCenter/pages/growthBenefit/wx/b548.png" vClass="bl4"></a>
                    <v class="c6s">账户异常</v>
                    <v class="c6s">账户异常详情请咨询快团团官方客服</v>
                </v>
            </block>
            <eu
                @close="changeData($event, { path: 'showSharePanel', value: false })"
                data-path="showSharePanel"
                :data-value="false"
                :shareParams="$shareInfoPosterMap[$shareConfig.type]"
                :shareTrackingInfo="shareTrackingInfo"
                :show="showSharePanel"
                :type="$shareConfig.type"
            ></eu>
            <c @close="handleClickRiskDialog" closeType="inner" v-if="showReceiveFailDialog">
                <v class="c6u">
                    <v class="c6v">
                        <v class="azn">账户异常，详情请咨询快团团官方客服</v>
                    </v>
                    <button @tap="handleClickRiskDialog" class="c6t">知道了</button>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../$/a5');
var r = require('../../c');
var s = 4482512;
var n = ['L10002', 'T10002'];
var o = ['L10001', 'T10001'];
var c = {
    INIT: 0,
    IN_PROGRESS: 1,
    CAN_FEE_CHECK: 2,
    WATING_CHECK: 3,
    CAN_GET_REWARD: 4,
    FINISH: 5
};
var l = {
    NOT_FINISH: 0,
    CAN_RECEIVE: 1,
    RECEIVE_SUCCESS: 2,
    RECEIVE_FAIL: 3,
    RISK_CUSTOM: 4
};
(0, a.p)({
    pageProperties: r.b4,
    withTicket: true,
    shareCollectionActivityNo: '',
    data: {
        inited: false,
        hasFeePrivilege: false,
        showReceiveFailDialog: false,
        isBanned: false,
        missionMap: {},
        collectionActivityNo: '',
        shareTrackingInfo: {
            poster: 4487683
        }
    },
    onLoad() {
        (0, i.g2)();
    },
    onSignIn: (0, i._)(function () {
        var that = this;
        return (0, i.f)(that.queryGrowthBenefit(), function () {
            that.getCaptainGrowthDetail();
            that.queryLateastActivityNo();
        });
    }),
    queryGrowthBenefit: (0, i._)(function () {
        var e = false;
        var that = this;
        return (0, i.n)(
            (0, i.o)(function () {
                return (0, i.A)(i.h3, function (t) {
                    var { hasDetailEntry: a } = t || {};
                    a ||
                        ((0, i.bk)({
                            url: i.L.index
                        }),
                        (e = true));
                });
            }, i.q),
            function (i) {
                if (e) {
                    return i;
                }
                that.setData({
                    inited: true
                });
            }
        );
    }),
    getCaptainGrowthDetail() {
        var e;
        (void 0 === e && (e = {}),
        (0, i.b)(
            t(
                {
                    url: '/api/ktt_gameplay/leader_growth/detail/query',
                    method: 'GET',
                    $e: true,
                    $c: true
                },
                e
            )
        ).then(function (e) {
            if (void 0 === e) {
                e = {};
            }
            return e.result;
        }))
            .then((e) => {
                var { currentStage: a, stageModels: r, newbieStage: u, isBanned: h } = e || {};
                if (h) {
                    this.setData({
                        isBanned: h
                    });
                    return void this.$click({
                        page_el_sn: s
                    });
                }
                var d = (r || []).filter((e) => a === e.stage);
                var { stageName: g } = d[0] || {};
                var { hasFeePrivilege: p, missionList: v, claimedRedPackAmount: _, restRedPackAmount: m, totalRedPackAmount: S } = u || {};
                var { missionTemplates: w, missionMap: f } = (v || []).reduce(
                    (e, a) => {
                        var { missionModelId: r, rewards: s = [], progress: u, missionSn: h } = a;
                        var { missionTemplates: d, missionMap: g } = e;
                        var p = '';
                        var v = t(
                            t({}, a),
                            {},
                            {
                                MISSION_STATUS: c
                            }
                        );
                        if (n.includes(r)) {
                            var _ = u;
                            if ((s || []).length) {
                                v.rewards = s.map((e) => {
                                    var { rewardAmount: t, targetProgress: a, rewardStatus: r } = e || {};
                                    _ = a;
                                    e.hasFinish = u >= a;
                                    e.fmtReward = i.N.price(t || 0, 100);
                                    e.missionSn = h;
                                    e.hasReceived = r === l.RECEIVE_SUCCESS;
                                    return e;
                                });
                                v.REWARD_STATUS = l;
                                v.hasFinishLineWith = u === _ ? 622 : Math.floor(104 * u);
                            }
                            p = 'progress';
                        }
                        if (o.includes(r)) {
                            p = 'first-activity';
                            v.rewardStatus = (0, i.k)(s, '0.rewardStatus');
                            v.REWARD_STATUS = l;
                            v.rwdModelId = (0, i.k)(s, '0.rwdModelId') || '';
                        }
                        if (p) {
                            g[p] = v;
                            d.push(p);
                        }
                        return {
                            missionTemplates: d,
                            missionMap: g
                        };
                    },
                    {
                        missionTemplates: [],
                        missionMap: {}
                    }
                );
                this.setData({
                    missionTemplates: w,
                    missionMap: f,
                    hasFeePrivilege: p,
                    currentStage: a,
                    curStageObj: d,
                    stageName: g,
                    claimedRedPackAmount: i.N.price(_ || 0, 100),
                    restRedPackAmount: i.N.price(m || 0, 100),
                    totalRedPackAmount: i.N.price(S || 0, 100)
                });
            })
            .catch(
                (0, i._)(function (e) {
                    return (0, i.f)(
                        (0, i.aj)({
                            duration: 2000,
                            title: e.errorMsg || '系统繁忙，请稍后'
                        }),
                        function () {
                            (0, i.dy)();
                        }
                    );
                })
            );
    },
    receiveProgressReward(e) {
        var { reward: t } = (0, i.g)(e);
        var { missionSn: a, rwdModelId: r, rewardStatus: s } = t || {};
        if (s === l.CAN_RECEIVE) {
            this.$click({
                page_el_sn: 4479371
            });
            this.receiveReward(a, r);
        }
    },
    getFirstActivityReward(e) {
        var { missionSn: t, rewardStatus: a, rwdModelId: r } = (0, i.g)(e);
        if (a === l.CAN_RECEIVE) {
            this.$click({
                page_el_sn: 4479365
            });
            this.receiveReward(t, r);
        }
    },
    receiveReward(e, a) {
        (function (e) {
            if (void 0 === e) {
                e = {};
            }
            return (0, i.b)(
                t(
                    {
                        url: '/api/ktt_gameplay/leader_growth/mission_reward/claim',
                        $c: true,
                        $s: true
                    },
                    e
                )
            ).then((e) => (e || {}).result);
        })({
            data: {
                missionSn: e,
                rwdModelId: a
            }
        })
            .then((e) => {
                var { result: t } = e || {};
                2 === t
                    ? (this.$click({
                          page_el_sn: s
                      }),
                      this.setData({
                          showReceiveFailDialog: true
                      }))
                    : (this.getCaptainGrowthDetail(),
                      (0, i.h)({
                          title: '领取成功',
                          icon: 'none'
                      }));
            })
            .catch((e) => {
                (0, i.h)({
                    title: e.errorMsg || '领取失败',
                    icon: 'none'
                });
            });
    },
    handleClickRiskDialog() {
        this.setData({
            showReceiveFailDialog: false
        });
        (0, i.dy)();
    },
    queryLateastActivityNo: (0, i._)(function () {
        var that = this;
        return (0, i.f)(
            (function (e) {
                if (void 0 === e) {
                    e = {};
                }
                return (0, i.b)(
                    t(
                        {
                            url: '/api/ktt_group/activity_query/query_last_activity',
                            $c: true,
                            $e: true
                        },
                        e
                    )
                ).then(function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    return e.result;
                });
            })().catch(i.e),
            function (t) {
                var { collectionActivityNo: a, title: r } = t || {};
                return (0, i.D)(function () {
                    if (a) {
                        that.shareCollectionActivityNo = a;
                        return (0, i.f)(
                            that
                                .$generalShareTicket(
                                    {
                                        timeout: 5000,
                                        data: {
                                            shareScene: 1,
                                            collectionActivityNo: a
                                        }
                                    },
                                    false
                                )
                                .catch(i.e),
                            function (t) {
                                var { result: s = {} } = t || {};
                                that.$prepareShare(
                                    {
                                        card: {
                                            imageUrl: (0, i.k)(s, 'imageUrl') || i.et,
                                            title: r || i.gj,
                                            path: i.L.activity,
                                            params: {
                                                collection_activity_no: a
                                            }
                                        },
                                        poster: {
                                            shareScene: 1,
                                            collectionActivityNo: a,
                                            transparentParams: {
                                                collection_activity_no: a
                                            }
                                        }
                                    },
                                    i.gn.default
                                );
                            }
                        );
                    }
                });
            }
        );
    }),
    showSharePanel() {
        if (!this.shareCollectionActivityNo) {
            this.$click({
                page_el_sn: 4487196
            });
            return void (0, i.h)({
                title: '当前没有可参团的团购，请先开团',
                icon: 'none'
            });
        }
        this.$click({
            page_el_sn: 4479367
        });
        this.setData({
            showSharePanel: true
        });
    },
    onShareAppMessage(e) {
        this.$click({
            page_el_sn: 4487682
        });
        return this.$share({
            type: i.gn.default
        });
    },
    goToRedpacket() {
        this.$click({
            page_el_sn: 4479360
        });
        (0, i.O)({
            url: i.L.redPacket
        });
    },
    closeDialog(t) {
        this.setData(e({}, t, false));
    },
    showDialog(t) {
        this.setData(e({}, t, true));
    },
    closeReceiveFailDialog() {
        (0, i.dy)();
    },
    go2Redpacket() {
        (0, i.T)({
            pageName: 'ktt_red_packet_promote'
        });
    },
    changeData(e) {
        var t = (0, i.g)(e);
        var { path: a, value: r } = t || {};
        if (a) {
            var s = {};
            s[a] = r;
            this.setData(s);
        }
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.c53 {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 70rpx;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c54 {
    padding: 32rpx;
}
.c54 .c55 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5a1a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 292rpx;
    padding: 40rpx 40rpx 32rpx;
    width: 686rpx;
}
.c54 .th {
    align-items: center;
    display: flex;
}
.c54 .th .c56 {
    height: 52rpx;
    width: 52rpx;
}
.c54 .th .a03 {
    color: #fff;
    font-size: 36rpx;
    font-weight: 700;
    line-height: 36rpx;
    margin-left: 8rpx;
    text-shadow: 0 2rpx 0 rgba(0, 0, 0, 0.16);
}
.c54 .c58 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    line-height: 1;
    margin-top: 72rpx;
}
.c54 .c58 .c59 {
    color: #fff;
    font-size: 48rpx;
    font-weight: 700;
}
.c54 .c58 .c59 text {
    font-size: 36rpx;
}
.c54 .c58 .bq9 {
    color: hsla(0, 0%, 100%, 0.9);
    font-size: 26rpx;
    margin-top: 14rpx;
}
.c54 .c5_ {
    align-items: center;
    color: hsla(0, 0%, 100%, 0.8);
    display: flex;
    font-size: 26rpx;
}
.c54 .c5_ .ev {
    height: 36rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.c54 .c5- {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 32rpx;
    padding-top: 32rpx;
    position: relative;
}
.c54 .c5-::after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: -32rpx;
    position: absolute;
    top: 0;
    width: 100vw;
}
.c54 .c5- .left {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 44rpx;
}
.c54 .c5- .gn {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 26rpx;
}
.c54 .c5- .gn .c6a {
    height: 26rpx;
    margin-left: 4rpx;
    width: 26rpx;
}
.c6d {
    margin-top: 32rpx;
}
.c6d .c6e {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    padding: 32rpx;
}
.c6d .c6e .c6f {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: space-between;
    line-height: 32rpx;
}
.c6d .c6e .c6f text {
    color: #ff6722;
}
.c6d .c6e .c6f .b- {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 28rpx;
    font-weight: 400;
    height: 52rpx;
    justify-content: center;
    line-height: 1;
    width: 144rpx;
}
.c6d .aq1,
.c6d .c6e .c6f .b- {
    align-items: center;
    display: flex;
}
.c6d .aq1 {
    justify-content: space-around;
    margin-top: 48rpx;
    position: relative;
}
.c6d .aq1 .c6g {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.c6d .aq1 .c6g.c6h .c6i {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6b89.png.slim.png');
}
.c6d .aq1 .c6g.c6h .c6j {
    background-color: #e3e3e3;
}
.c6d .aq1 .c6g.c6h .c6k,
.c6d .aq1 .c6g.c6h .ca {
    opacity: 0.3;
}
.c6d .aq1 .c6i {
    background: url('https://promotion.pddpic.com/promo/ktt/wx/1d4e.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 92rpx;
    padding-top: 20rpx;
    position: relative;
    width: 92rpx;
}
.c6d .aq1 .c6i .c6k {
    color: #c04700;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 28rpx;
    text-align: center;
}
.c6d .aq1 .c6i .c6k text {
    font-size: 22rpx;
    line-height: 22rpx;
}
.c6d .aq1 .c6j {
    background-color: #ff5539;
    border-radius: 50%;
    height: 24rpx;
    margin-top: 12rpx;
    width: 24rpx;
    z-index: 2;
}
.c6d .aq1 .ca {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 52rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 24rpx;
    width: 128rpx;
}
.c6d .aq1 .ca.awy {
    opacity: 0.3;
}
.c6d .aq1 .bpr {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 12rpx;
}
.c6d .aq1 .c6l {
    background-color: #e3e3e3;
    border-radius: 6rpx;
    height: 8rpx;
    left: 0;
    position: absolute;
    top: 112rpx;
}
.c6d .aq1 .c6m {
    width: 622rpx;
}
.c6d .aq1 .c6n {
    background-color: #ff5539;
    z-index: 1;
}
.c6o {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    display: flex;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 32rpx;
}
.c6o.awy .c6p {
    opacity: 0.3;
}
.c6o .c6q {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.c6o .c6q text {
    color: #ff6722;
}
.c6o .c6p {
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 28rpx;
    line-height: 1;
    padding: 12rpx 16rpx;
}
.c6o .c6p,
.c6r {
    align-items: center;
    display: flex;
    justify-content: center;
}
.c6r {
    flex-direction: column;
    padding-top: 360rpx;
}
.c6r .bl4 {
    height: 260rpx;
    width: 260rpx;
}
.c6r .c6s {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    text-align: center;
}
.c6r .c6t {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    margin-top: 48rpx;
    width: 232rpx;
}
.c6r .c6t::after {
    border: none;
}
.c6u {
    background-color: #fff;
    border-radius: 20rpx;
    line-height: 1;
    padding: 48rpx 32rpx;
    width: 580rpx;
}
.c6u .c6v .azn {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 24rpx;
    text-align: center;
}
.c6u .c6t {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    margin-top: 54rpx;
    width: 516rpx;
}
.c6u .c6t::after {
    border: none;
}
@import '@/d/j/a/a.css';
</style>
