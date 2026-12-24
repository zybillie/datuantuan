<template>
    <view>
        <r style="display: contents">
            <el @showHeaderChange="headerChange" :showHeader="false" :usePlace="!!searchValue" :v2="!!searchValue" v-if="isInit">
                <v class="ay" v-if="searchValue">
                    <a src="wx/ca10" vClass="ia" :webp="false"></a>
                </v>
                <v class="fo" :style="'width: ' + (menuLeftRpx || 564) + 'rpx'" v-else>
                    <v @tap.native="b8" class="ar1" v-if="showTitle">
                        <a src="/static/packageHelpSell/pages/todayStarCaptains/wx/ab4a.png" vClass="e2g" :webp="false"></a>
                        搜索团购标题
                    </v>
                    <v :class="'auk ' + ($appData.isIOS ? '' : 'e2h')" v-else>
                        <a @tap.native.stop.prevent="b8" src="wx/608e" vClass="e2i" :webp="false"></a>
                        <a @tap.native.stop.prevent="handleShare" src="wx/7b68" vClass="e2i" :webp="false"></a>
                    </v>
                </v>
            </el>
            <v :class="'be5 ' + (searchValue ? '' : 'e2l')" v-if="isInit">
                <v class="epm" :style="'top: ' + (kttHeader.navBarHeightRpx - 2) + 'rpx;'" v-if="searchValue">
                    <v class="t7">
                        <v @tap.native="b8($event, { value: searchValue })" class="ar4" :data-value="searchValue">
                            <v class="epk"></v>
                            <v class="lk">{{ searchValue }}</v>
                            <v @tap.native.stop.prevent="b8" class="ar_"></v>
                        </v>
                    </v>
                </v>
                <v class="dmw" v-else>
                    <v class="e2o">
                        <a @tap.native="hN($event, { path: 'showPromisePanelGray' })" data-path="showPromisePanelGray" src="wx/06bf" vClass="e2p" :webp="false"></a>
                    </v>
                    <v
                        @tap.native="vS($event, { log: '8284331' })"
                        class="e2q"
                        data-log="8284331"
                        :style="collectionInfo.bannerUrl ? 'background-image: url(+collectionInfo.bannerUrl+)' : ''"
                        v-if="collectionInfo"
                    ></v>
                    <v class="gk" v-if="starResourceList.length">
                        <v
                            @tap.native="handleToDetail($event, { index, log: item.log })"
                            class="e2r"
                            :data-index="index"
                            :data-log="item.log"
                            v-for="(item, index) in starResourceList"
                            :key="index"
                        >
                            <v class="e2s">
                                <a src="wx/120f" vClass="e2t" :webp="false"></a>
                                <v class="j2">{{ item.resourceName }}</v>
                                <a src="wx/4daa" vClass="e2t" :webp="false"></a>
                            </v>

                            <v class="e2u">{{ item.resourceDesc }}</v>

                            <v class="e2v">
                                <j externalClass="e2v">
                                    <a mode="aspectFill" :resizeWidth="166" :src="item.goodsInfo.goodsPicInfo.picUrl || DEFAULT_GOODS_IMGS" vClass="e2v" :webp="false"></a>
                                </j>
                                <a
                                    src="/static/packageHelpSell/pages/todayStarCaptains/wx/2845.png"
                                    vClass="ea"
                                    :webp="false"
                                    v-if="item.goodsInfo.goodsPicInfo.type === 1 && item.goodsInfo.goodsPicInfo.picUrl"
                                ></a>
                                <v class="e2w" v-if="item.goodsInfo.explosiveGoodsValue">转化率{{ item.goodsInfo.explosiveGoodsValue }}%</v>
                                <v class="e2w" v-else-if="item.goodsInfo.hotSaleValue">热卖{{ item.goodsInfo.hotSaleValue }}件</v>
                                <v class="e2w" v-else>赚¥{{ item.goodsInfo.goodsMaxCommissionPriceYuan || 0 }}</v>
                            </v>
                        </v>
                    </v>
                </v>
                <e longObserver @onEnter="KN" @onLeave="KM" :rootTop="searchValue ? -kttHeader.navBarHeightRpx - 108 : 4 - kttHeader.navBarHeightRpx"></e>
                <v :class="'tab-container ' + (sticky ? 'b51' : '')" :style="'top: ' + ((searchValue ? kttHeader.navBarHeightRpx + 112 : kttHeader.navBarHeightRpx) - 6) + 'rpx;'">
                    <scroll-view enableFlex scrollX class="tab-wrap">
                        <v
                            @tap.native="handleChangeTab($event, { index })"
                            :class="'a1f ' + (index === activeIndex ? 'a0l' : '')"
                            :data-index="index"
                            mark:log="8305445"
                            :mark:logCate_id="item.resourceId"
                            v-for="(item, index) in tabList"
                            :key="index"
                        >
                            <e useNew @onImpr="bh">
                                <a
                                    :externalStyle="index === activeIndex ? item.icon.styleFocus || item.icon.style : item.icon.styleUnfocus || item.icon.style"
                                    :src="index === activeIndex ? item.icon.imgFocus || item.icon.img : item.icon.imgUnfocus || item.icon.img"
                                    vClass="a0n"
                                    :webp="false"
                                    v-if="item.icon"
                                ></a>
                                <block v-else>
                                    {{ item.name }}
                                    <text v-if="item.filterNew">({{ starTotalNewNum }})</text>
                                </block>
                            </e>
                        </v>
                    </scroll-view>
                </v>
                <v class="a4i">
                    <s @loadMore="loadStarActivities" :hasMore="hasMore" :loadMoreError="loadMoreError" :loading="loading" noMoreText="" v-if="activityList.length">
                        <or
                            :bUserNo="bUserNo"
                            @updateFeedsItemEvent="KO"
                            :canCreateModifyGroup="canCreateModifyGroup"
                            :containerClass="index === 0 ? 'e2j' : 'e2k'"
                            :index="index"
                            :item="item"
                            :tracking="tracking"
                            v-for="(item, index) in activityList"
                            :key="index"
                        ></or>
                        <t></t>
                    </s>
                    <v class="tt" v-else-if="!hasMore && !loading">
                        <bw :hintText="searchValue ? '暂无搜索结果' : '暂无商品'" :type="searchValue ? 'search' : 'goods'"></bw>
                        <t></t>
                    </v>
                </v>
            </v>
            <v @tap.native="parseEventDynamicCode($event, hideSide ? '' : 'hN')" :class="'d63 ' + (hideSide ? 't6' : '')">
                <a data-path="showPointTaskPanel" src="https://promotion.pddpic.com/promo/ktt/wx/524e.png" vClass="cn2 e3p" :webp="false" v-if="showPointTask"></a>
                <a data-log="8284161" data-path="showTaskPanel" src="wx/8b2d" vClass="cn2" :webp="false" v-else></a>
                <a @tap.native="KR" src="wx/fe27" vClass="cn2" :webp="false" v-if="hasAutoPlanEntry"></a>
            </v>
            <ot show @close="hN($event, { path: 'showPromisePanelGray' })" data-path="showPromisePanelGray" v-if="showPromisePanelGray"></ot>
            <eu @close="u" :preLoad="false" :shareParams="shareParams" :show="$shareConfig.show"></eu>
            <p @close="hN($event, { path: 'showTaskPanel' })" data-path="showTaskPanel" :show="showTaskPanel" title="明星团帮卖任务">
                <v class="e20" slot="body">
                    <v class="e21">
                        1.本月冲刺任务
                        <text>完成即可在下月获得丰厚奖励</text>
                    </v>
                    <v class="bbe e2x">
                        <v class="fq" :style="'width: ' + curTaskPercent + '%'"></v>
                        <v :class="'bp4 ' + (curTaskPercent >= 100 ? 'e2y' : '')" :style="'left: ' + curTaskPercent + '%'"></v>
                        <v :class="'ckw ' + (curTaskPercent > 80 ? 'e2z' : '')" :style="'left: ' + curTaskPercent + '%'">
                            <block v-if="curTaskPercent >= 100">销售额已达标</block>
                            <block v-else>还差¥{{ diffTaskYuan }}</block>
                        </v>
                    </v>
                    <v class="dh">
                        <v class="bz6">
                            <v class="e22">
                                <text>¥</text>
                                {{ taskTargetYuan }}
                            </v>
                            <v class="kn">本月帮卖目标</v>
                        </v>
                        <v class="bz6">
                            <v class="e22">
                                <text>¥</text>
                                {{ thisMonthGmvYuan }}
                            </v>
                            <v class="kn">本月帮卖销售额</v>
                        </v>
                    </v>
                    <v class="e21">2.{{ prevMonthTaskList.length ? '上' : '本' }}月奖励领取</v>
                    <v class="e23" v-for="(item, index) in prevMonthTaskList.length ? prevMonthTaskList : thisMonthTaskList" :key="index">
                        <a :src="item.icon" vClass="b70" :webp="false"></a>

                        <v class="e24">
                            <v class="e25">{{ item.text }}</v>
                            <v>需满足:本月销售额{{ item.taskTargetYuan }}元以上</v>
                        </v>

                        <v
                            @tap.native="handleReceive($event, { index })"
                            :class="'btn ' + (item.rewardStatus === REWARD_STATUS.FINISHED ? '' : 'bk0')"
                            :data-index="index"
                            v-if="prevMonthTaskList.length"
                        >
                            <block v-if="item.rewardStatus === REWARD_STATUS.FINISHED">去领取</block>
                            <block v-else-if="item.rewardStatus === REWARD_STATUS.RECEIVED">已领取</block>
                            <block v-else>未解锁</block>
                        </v>
                    </v>
                    <t></t>
                </v>
            </p>
            <p @close="hN($event, { path: 'showPointTaskPanel' })" data-path="showPointTaskPanel" :show="showPointTaskPanel">
                <v class="e26" slot="body">
                    <a src="wx/113a" vClass="bq" :webp="false"></a>
                    <v class="e27">
                        <v @tap.native.stop.prevent="hN($event, { path: 'showRuleDialog' })" class="e28" data-path="showRuleDialog"></v>
                        <v class="avk">
                            任务剩余时间
                            <ou :endTime="starEndTime"></ou>
                        </v>
                    </v>
                    <v class="e29">
                        <v class="e2-">
                            积分进度
                            <text class="e3a">每帮卖1元对应1积分</text>
                        </v>
                        <v class="e3b">
                            <a src="wx/3841" vClass="ct0" :webp="false" v-if="!starDiffGmv"></a>
                            <v class="e3c" :style="'left: ' + (starTaskPercent > 80 ? 80 : starTaskPercent) + '%'" v-else>还差{{ starDiffGmv }}积分</v>
                            <v class="e3d" :style="'left: ' + starTaskPercent + '%'"></v>
                            <v class="e3e" :style="'width: ' + (100 - starTaskPercent) + '%;'"></v>
                            <a
                                @tap.native="handleShowDialog"
                                :src="!starDiffGmv ? 'https://promotion.pddpic.com/promo/ktt/wx/d9df.png' : 'https://promotion.pddpic.com/promo/ktt/wx/5649.gif'"
                                vClass="b6_"
                                :webp="false"
                            ></a>
                        </v>
                        <v class="e3f">
                            <v class="e3g">
                                已有积分
                                <text>{{ starCurrGmv }}</text>
                            </v>
                            <v class="e3g">
                                目标积分
                                <text>{{ starTargetGmv }}</text>
                            </v>
                        </v>
                    </v>
                    <v class="e29 e2_">
                        <v class="e2-">每日任务</v>
                        <v :class="'e3h ' + (index === 0 ? 'e3i' : '')" v-for="(item, index) in dailyTaskList" :key="index">
                            <a
                                :src="
                                    item.taskType === 0
                                        ? 'https://promotion.pddpic.com/promo/ktt/wx/aa4b.png.slim.png'
                                        : 'https://promotion.pddpic.com/promo/ktt/wx/4944.png.slim.png'
                                "
                                vClass="e3j"
                                :webp="false"
                            ></a>

                            <v class="e3k">{{ item.desc }}</v>

                            <v class="e3l e3m" v-if="item.status === LIMIT_STAR_TASK.RECEIVED">已完成</v>

                            <v @tap.native="KQ($event, { index })" class="e3l" :data-index="index" v-else>{{ item.status === LIMIT_STAR_TASK.FINISHED ? '点击领取' : '去完成' }}</v>
                        </v>
                    </v>
                    <t></t>
                </v>
            </p>
            <c @close="hN($event, { path: 'showSuccOpenDialog' })" closeType="inner" data-path="showSuccOpenDialog" v-if="showSuccOpenDialog">
                <v class="erf">
                    <v class="cvo">
                        恭喜你永久开通
                        <a src="wx/a234" vClass="e3n" :webp="false"></a>
                    </v>
                    <v class="del">明星团由快团团官方严选，助力团长安心帮卖～</v>
                    <v @tap.native="handleToHelpSell" class="ehl">去帮卖</v>
                </v>
            </c>
            <c @close="hN($event, { path: 'showRuleDialog' })" closeType="inner" data-path="showRuleDialog" v-if="showRuleDialog">
                <v class="e3o">
                    <v class="blx">任务规则</v>
                    <v class="u">
                        <text>积分进度：</text>
                        限时帮卖任务需要在21 天内完成，完成后即可领取奖励；到期未完成，则限时帮卖任务关闭；参加限时帮卖任务期间，每帮卖 1 元对应获得 1
                        积分；同时可以参加每日任务获得额外积分
                    </v>
                    <v class="u">
                        <text>每日任务：</text>
                        每日浏览明星团主页获得 2 积分（不要求浏览时间），每日开启帮卖 6 个明星团帮卖团获得 8 积分；任务会在每天零点刷新，完成任务后清及时领取
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../@babel/runtime/a');
var a = require('../../../c');
var s = require('../../c');
var r = require('../../$/ao');
var i = require('../../$/il');
var n = require('../../$/ba');
var o = e(
    e(
        e({}, a.hU.COMM, {
            icon: 'https://promotion.pddpic.com/promo/ktt/wx/435f.png.slim.png',
            text: '解锁高佣榜单专区'
        }),
        a.hU.HOT,
        {
            icon: 'https://promotion.pddpic.com/promo/ktt/wx/1947.png.slim.png',
            text: '解锁7天实时热销榜单'
        }
    ),
    a.hU.LABEL,
    {
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/c642.png.slim.png',
        text: '官方授予【明星带货】荣誉标签'
    }
);
var l = {
    UNFINISHED: 0,
    FINISHED: 1,
    RECEIVED: 2
};
var h = [
    {
        resourceId: '',
        name: '全部'
    },
    {
        resourceId: '',
        name: '今日上新',
        filterNew: true
    }
];
var c = {
    UNFINISHED: 0,
    FINISHED: 1,
    RECEIVED: 2
};
(0, a.f_)({
    behaviors: [a.g8, r.s, a.Z, s.bG, a.cd, a.hT, a.hW],
    withTicket: true,
    pageProperties: s.b_,
    initProperties: {
        scrollTimer: 0,
        searchStickyObserverCancel: void 0
    },
    data: {
        menuLeftRpx: 0,
        searchValue: '',
        isInit: false,
        applyIndex: -1,
        tracking: {
            CAPTAIN_BLOCK: 5574141,
            ACTIVITY_CARD: 5988502,
            editHelpSell: 5574133,
            directHelpSell: 5574134,
            SEE_BTN: 5574139
        },
        DEFAULT_GOODS_IMGS: a.ar,
        shareParams: {},
        starTotalNewNum: 0,
        tabList: h,
        activeIndex: 0,
        showTaskPanel: false,
        curTaskPercent: 0,
        prevMonthTaskList: [],
        thisMonthTaskList: [],
        remainTimeStr: '',
        taskTargetYuan: '',
        diffTaskYuan: '',
        thisMonthGmvYuan: '',
        REWARD_STATUS: l,
        sticky: false,
        showTitle: false,
        hasAutoPlanEntry: false,
        collectionInfo: null,
        LIMIT_STAR_TASK: c,
        showPointTask: false,
        showPointTaskPanel: false,
        showRuleDialog: false,
        showSuccOpenDialog: false,
        starTargetGmv: 0,
        starCurrGmv: 0,
        starDiffGmv: 0,
        starEndTime: 0,
        dailyTaskList: [],
        starTaskPercent: 0,
        hideSide: false
    },
    methods: {
        onLoadNoLogin() {
            this.KJ();
        },
        onSign() {
            uni.setBackgroundColor({
                backgroundColor: '#f9efe0'
            });
            var { share_scene: t } = this.$query;
            var e = this.$sceneTicket;
            if (e && 10006 == +t) {
                this.$baseRequest({
                    url: '/api/ktt_gateway/user/bind/star_help',
                    $c: true,
                    data: {
                        ticket: e
                    }
                })
                    .then((t) => {
                        if ([0, 1].indexOf(t.result.isAccepted) > -1) {
                            this.init();
                        } else {
                            (0, a.bk)({
                                url: a.L.index
                            });
                        }
                    })
                    .catch(() => {
                        (0, a.bk)({
                            url: a.L.index
                        });
                    });
            } else {
                this.init();
            }
        },
        init() {
            this.s({
                isInit: true
            });
            this.cc();
            this.KK();
            this.KL();
            this.qX();
            this.vR();
            this.am();
            var { custom_src: t = '' } = this.$query;
            t ||
                this.i({
                    _x_rec_universal_src: '43'
                });
            this.KI();
            this.KP();
            this.getAutoPlanEntry();
        },
        onPageScroll() {
            var { hideSide: t } = this;
            t ||
                this.s({
                    hideSide: true
                });
            if (this.scrollTimer) {
                clearTimeout(this.scrollTimer);
            }
            this.scrollTimer = setTimeout(() => {
                this.s({
                    hideSide: false
                });
            }, 1000);
        },
        vR() {
            this.$baseRequest({
                url: '/api/ktt_gameplay/star/collection/latest/query',
                $c: true,
                data: {
                    type: 1
                }
            }).then((t) => {
                var {
                    result: { collectionSn: e, imgList: a, bgColor: s, bgUrl: r, bannerUrl: i, isShow: n }
                } = t;
                if (n) {
                    this.s({
                        collectionInfo: {
                            collectionSn: e,
                            imgList: a,
                            bgColor: s,
                            bgUrl: r,
                            bannerUrl: i
                        }
                    });
                }
            });
        },
        KI() {
            this.beforeInitStarActivity();
            var { keyword: t = '' } = this.$query;
            this.handleSearch({
                detail: {
                    value: t
                }
            });
        },
        onPullDownRefresh() {
            this.reloadActivityList();
            setTimeout(uni.stopPullDownRefresh);
        },
        KJ() {
            var { menuLeft: t = 0 } = (0, a.H)();
            var e = (0, a.ab)(t) || 0;
            if (e) {
                this.s({
                    menuLeftRpx: e
                });
            }
        },
        KK: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, i.q),
                            {},
                            {
                                noErrorToast: true,
                                data: {
                                    filter_new: true,
                                    pageSize: 20,
                                    listId: ''
                                }
                            }
                        )
                    )
                    .catch(a.e),
                function (t) {
                    var s = (0, a.k)(t, 'result.totalNewNum') || 0;
                    that.s({
                        starTotalNewNum: s
                    });
                }
            );
        }),
        hN(t) {
            var { path: s } = (0, a.g)(t);
            this.standardLogClick(t);
            if (s) {
                this.s(e({}, s, !(0, a.k)(this, s)));
            }
        },
        formatStatOptionList: function (e) {
            if (void 0 === e) {
                e = [];
            }
            return e.slice(0, 3).map((e) => {
                var a = parseFloat(e.num) || 0;
                var s = '';
                a < 10000 || (a < 100000000 ? ((a = parseInt(String(a / 10000))), (s = '万')) : ((a = parseFloat((a / 100000000).toFixed(2))), (s = '亿')));
                return t(
                    t({}, e),
                    {},
                    {
                        number: a,
                        suffix: s + e.baseUnit
                    }
                );
            });
        },
        handleToDetail(t) {
            var { index: e } = (0, a.g)(t);
            var { resourceType: s } = this.starResourceList[e];
            this.standardLogClick(t);
            (0, a.O)({
                url: a.L.starActivityZone,
                params: {
                    reward_type: s
                }
            });
        },
        handleShare() {
            this.s({
                shareParams: {
                    shareScene: 74
                }
            });
            this.$showShare();
        },
        onShareAppMessage(t) {
            var { scene: e } = (0, a.g)(t);
            return this.$share({
                type: e,
                defaultShareInfo: {
                    imageUrl: 'https://promotion.pddpic.com/promo/ktt/wx/174f.png.slim.png',
                    title: '为你推荐快团团明星团，快来看看吧',
                    path: a.L.todayStarCaptains
                }
            });
        },
        handleSearch(t) {
            var { value: e } = (0, a.g)(t);
            this.s({
                searchValue: e
            });
            this.getModel().updateRequestParams({
                data: {
                    keyword: e
                }
            });
            this.reloadActivityList();
        },
        KL: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/star_leader/help_sell/query/star/month/task/status',
                        $c: true,
                        $s: true
                    })
                    .catch(a.e),
                function (s) {
                    if (null == s ? void 0 : s.result) {
                        var { prevMonthTaskStatus: r = [], thisMonthTaskStatus: i = [], thisMonthGmv: l = 0, endTime: h = 0, serverTime: c } = s.result;
                        var u = i.reduce((t, e) => Math.max(t, e.taskTarget), 0);
                        var d = l && u ? (l >= u ? 1 : l / u) : 0;
                        var { days: p, hours: m, minutes: T } = (0, n.g)(Math.max(h - c, 0) / 1000);
                        var v = parseFloat((100 * d).toFixed(2));
                        that.s({
                            curTaskPercent: v < 2 ? 2 : v,
                            diffTaskYuan: a.N.price(Math.max(u - l, 0), 100),
                            prevMonthTaskList: r.map((e) =>
                                t(
                                    t({}, e),
                                    {},
                                    {
                                        taskTargetYuan: a.N.price(e.taskTarget, 100)
                                    },
                                    o[e.rewardType]
                                )
                            ),
                            thisMonthTaskList: i.map((e) =>
                                t(
                                    t({}, e),
                                    {},
                                    {
                                        taskTargetYuan: a.N.price(e.taskTarget, 100)
                                    },
                                    o[e.rewardType]
                                )
                            ),
                            thisMonthGmvYuan: a.N.price(l, 100),
                            taskTargetYuan: a.N.price(u, 100),
                            remainTimeStr: (+p ? +p + '天' : '') + (+m ? +m + '时' : '') + (+T ? +T + '分' : '')
                        });
                    }
                }
            );
        }),
        handleReceive: (0, a._)(function (t) {
            var that = this;
            var { index: r } = (0, a.g)(t);
            var { taskType: i, rewardType: n, rewardStatus: o } = that.prevMonthTaskList[r];
            if (o === l.FINISHED) {
                (0, a.i)();
                return (0, a.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gameplay/star_leader/help_sell/receive/star/month/reward',
                            $c: true,
                            $s: true,
                            data: {
                                taskType: i,
                                rewardType: n
                            }
                        })
                        .catch(a.e),
                    function (t) {
                        (0, a.j)();
                        if (null == t ? void 0 : t.success) {
                            that.$showToast({
                                title: '领取成功'
                            });
                            that.s(e({}, 'prevMonthTaskList[' + r + '].rewardStatus', l.RECEIVED));
                        }
                    }
                );
            }
        }),
        qX: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/star_leader/help_sell/query/valid/resource',
                        $c: true,
                        $s: true
                    })
                    .catch(a.e),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { resourceModelList: a = [] } = e.result;
                        var s =
                            null == a
                                ? void 0
                                : a.map((t) => ({
                                      resourceId: t.resourceId,
                                      name: t.resourceName,
                                      icon: t.tabIcon
                                  }));
                        var r = h.concat(s);
                        var i = {
                            tabList: r
                        };
                        var n = r.findIndex((e) => '' + e.resourceId === that.$query.resource_id);
                        that.s(i);
                        if (n >= 0) {
                            that._handleChangeTab(n);
                        }
                    }
                }
            );
        }),
        handleChangeTab(t) {
            var { index: e } = (0, a.g)(t);
            this.standardLogClick(t);
            this._handleChangeTab(e);
        },
        _handleChangeTab(t) {
            if (this.tabList[t]) {
                var { resourceId: e, filterNew: a } = this.tabList[t];
                this.i({
                    _x_sub_universal_src: a && !e ? 9999 : e
                });
                this.s({
                    activeIndex: t,
                    resourceId: e,
                    filterNew: !!a
                });
                this.reloadActivityList();
            }
        },
        headerChange(t) {
            var { show: e } = (0, a.g)(t);
            this.s({
                showTitle: e
            });
        },
        vS(t) {
            var e;
            var s;
            var r;
            this.standardLogClick(t);
            (0, a.O)({
                url: a.L.recommendStarActivity,
                params: {
                    collection_sn: null === (e = this.collectionInfo) || void 0 === e ? void 0 : e.collectionSn,
                    bg: null === (s = this.collectionInfo) || void 0 === s ? void 0 : s.bgUrl,
                    color: null === (r = this.collectionInfo) || void 0 === r ? void 0 : r.bgColor
                }
            });
        },
        KM() {
            this.s({
                sticky: true
            });
        },
        KN() {
            this.s({
                sticky: false
            });
        },
        KO(t) {
            var { showPointTask: e } = this;
            if (e) {
                this.KP();
            }
            this.fO(t);
        },
        KP: (0, a._)(function () {
            var that = this;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gameplay/star_leader/help_sell/timed/entry/query',
                        $c: true
                    })
                    .catch(a.e),
                function (e) {
                    if (null == e ? void 0 : e.result) {
                        var { hasEntry: a, endTime: s, targetGmv: r, currGmv: i, dailyTaskList: n } = e.result;
                        that.s({
                            showPointTask: a,
                            starTargetGmv: r,
                            starCurrGmv: i,
                            starDiffGmv: i >= r ? 0 : r - i,
                            starEndTime: s,
                            dailyTaskList: n,
                            starTaskPercent: i >= r ? 100 : parseFloat(((i / r) * 100).toFixed(2))
                        });
                    }
                }
            );
        }),
        KQ(t) {
            var { index: s } = (0, a.g)(t);
            var { starCurrGmv: r, starTargetGmv: i, dailyTaskList: n } = this;
            var { status: o, taskType: l, score: h } = n[s] || {};
            o !== c.UNFINISHED
                ? this.$baseRequest({
                      url: '/api/ktt_gameplay/star_leader/help_sell/timed/score/receive',
                      $c: true,
                      $s: true,
                      data: {
                          taskType: l
                      }
                  })
                      .then(() => {
                          this.$showToast({
                              title: '恭喜获得' + h + '积分'
                          });
                          var t = r + h;
                          this.s(
                              e(
                                  e(e(e({}, 'dailyTaskList[' + s + '].status', c.RECEIVED), 'starCurrGmv', t), 'starDiffGmv', t >= i ? 0 : i - t),
                                  'starTaskPercent',
                                  t >= i ? 100 : parseFloat(((t / i) * 100).toFixed(2))
                              )
                          );
                      })
                      .catch(a.e)
                : this.s({
                      showPointTaskPanel: false
                  });
        },
        handleShowDialog() {
            var { starDiffGmv: t } = this;
            t ||
                this.s({
                    showSuccOpenDialog: true
                });
        },
        handleToHelpSell() {
            this.s({
                showSuccOpenDialog: false,
                showPointTaskPanel: false
            });
        },
        KR() {
            (0, a.O)({
                url: a.L.autoBatchPlan
            });
        },
        getAutoPlanEntry() {
            this.$baseRequest({
                url: '/api/ktt_gameplay/star_leader/help_sell/auto/entry/query',
                $c: true
            }).then((t) => {
                var {
                    result: { hasEntry: e }
                } = t;
                this.s({
                    hasAutoPlanEntry: e
                });
            });
        }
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
.ay {
    align-items: center;
    display: flex;
    justify-content: center;
    width: 100%;
}
.ia {
    height: 36rpx;
    width: 278rpx;
}
.fo {
    font-size: 36rpx;
    height: 60rpx;
    justify-content: flex-end;
    padding-right: 16rpx;
    position: relative;
}
.fo,
.fo .ar1 {
    align-items: center;
    display: flex;
    width: 100%;
}
.fo .ar1 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    color: #9c9c9c;
    font-size: 32rpx;
    height: 64rpx;
    justify-content: center;
    margin-left: 128rpx;
}
.fo .ar1 .e2g {
    height: 32rpx;
    margin-left: 20rpx;
    margin-right: 10rpx;
    width: 32rpx;
}
.fo .auk {
    align-items: center;
    display: flex;
    top: -2rpx;
}
.fo .auk.e2h {
    top: 0rpx;
}
.fo .auk .e2i {
    height: 64rpx;
    margin-left: 16rpx;
    width: 64rpx;
}
.epm {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding: 16rpx 24rpx;
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.epm .t7 {
    justify-content: center;
}
.epm .t7,
.epm .t7 .ar4 {
    align-items: center;
    display: flex;
}
.epm .t7 .ar4 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    color: #151516;
    flex: 1;
    font-size: 32rpx;
    height: 80rpx;
    line-height: 48rpx;
    overflow: hidden;
    padding: 0 8rpx 0 16rpx;
}
.epm .t7 .ar4 .epk {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1400.png.slim.png');
    background-size: contain;
    margin-right: 16rpx;
}
.epm .t7 .ar4 .ar_,
.epm .t7 .ar4 .epk {
    background-repeat: no-repeat;
    flex-shrink: 0;
    height: 48rpx;
    width: 48rpx;
}
.epm .t7 .ar4 .ar_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dab.png.slim.png');
    background-position: 50%;
    background-size: 32rpx 32rpx;
    margin-left: 8rpx;
}
.epm .t7 .ar4 .lk {
    flex-grow: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.be5 {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.be5 .e2j {
    border-radius: 0 0 16rpx 16rpx;
    margin-top: 0;
}
.be5 .e2k {
    margin-top: 16rpx;
}
.e2l {
    background: #f5f5f5;
    min-height: 100vh;
    padding-bottom: 24rpx;
}
.a0n {
    display: block;
    height: 100%;
    width: 100%;
}
.dmw {
    margin-bottom: 16rpx;
    z-index: 0;
}
.dmw,
.dmw .e2o {
    position: relative;
}
.dmw .e2o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9a42.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 542rpx;
    margin-bottom: -190rpx;
    width: 750rpx;
    z-index: -1;
}
.dmw .e2o .e2p {
    height: 54rpx;
    left: 54rpx;
    position: absolute;
    top: 264rpx;
    width: 644rpx;
}
.dmw .e2q {
    align-items: center;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    border-radius: 16rpx;
    display: flex;
    height: 148rpx;
    margin: 0 auto 16rpx;
    padding: 24rpx;
    width: 702rpx;
}
.dmw .e2q .left {
    width: 218rpx;
}
.dmw .e2q .right {
    flex: 1;
    justify-content: space-between;
}
.dmw .e2q .right,
.dmw .gk {
    align-items: center;
    display: flex;
}
.dmw .gk {
    margin: 0 auto;
    position: relative;
    width: 702rpx;
    z-index: 99;
}
.dmw .gk .e2r {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e63a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: 302rpx;
    padding-top: 22rpx;
    width: 224rpx;
}
.dmw .gk .e2r:not(:first-child) {
    margin-left: 14rpx;
}
.dmw .gk .e2r .e2s {
    align-items: center;
    display: flex;
    justify-content: center;
}
.dmw .gk .e2r .e2s .j2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin: 0 10rpx;
}
.dmw .gk .e2r .e2s .e2t {
    height: 30rpx;
    width: 14rpx;
}
.dmw .gk .e2r .e2u {
    color: #58595b;
    font-size: 22rpx;
    line-height: 1;
    margin: 12rpx 0;
}
.dmw .gk .e2v {
    border-radius: 8rpx;
    height: 192rpx;
    position: relative;
    width: 192rpx;
}
.dmw .gk .e2v .e2w {
    align-items: center;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 16rpx;
    bottom: 12rpx;
    color: #fff;
    display: flex;
    font-size: 22rpx;
    height: 30rpx;
    justify-content: center;
    left: 50%;
    line-height: 30rpx;
    padding: 0 12rpx;
    position: absolute;
    transform: translateX(-50%);
    white-space: nowrap;
}
.dmw .gk .e2v .ea {
    height: 48rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 48rpx;
}
.a4i {
    display: flex;
    flex: 1;
    flex-direction: column;
    margin: 0 auto;
    position: relative;
    width: 702rpx;
}
.a4i .tt {
    background-color: #fff;
    border-bottom-left-radius: 16rpx;
    border-bottom-right-radius: 16rpx;
}
.tab-container {
    position: -webkit-sticky;
    position: sticky;
    z-index: 201;
}
.tab-container.b51 {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.tab-wrap {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 16rpx 16rpx 0 0;
    height: 104rpx;
    margin: auto;
    overflow: auto;
    padding: 0 24rpx;
    width: 702rpx;
    z-index: 99;
}
.tab-wrap,
.tab-wrap .a1f {
    display: flex;
    flex-wrap: nowrap;
}
.tab-wrap .a1f {
    align-items: center;
    color: #58595b;
    font-size: 30rpx;
    height: 102rpx;
    justify-content: center;
    margin-left: 34rpx;
    padding-top: 4rpx;
    white-space: nowrap;
}
.tab-wrap .a1f:first-child {
    margin-left: 0;
}
.tab-wrap .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.tab-wrap .a1f.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 0;
    position: absolute;
    width: 100%;
}
.bbe {
    background: #e0e0e0;
    border-radius: 6rpx;
    height: 12rpx;
    position: relative;
    width: 364rpx;
}
.bbe.e2x {
    margin: 48rpx auto 0;
    width: 652rpx;
}
.bbe .fq {
    background: var(--theme-color-green, #07c160);
    border-radius: 6rpx;
    bottom: 0;
    height: 12rpx;
    left: 0;
    position: absolute;
}
.bbe .bp4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/93eb.png.slim.png');
    height: 24rpx;
    position: absolute;
    top: 6rpx;
    transform: translate(-50%, -50%);
    width: 24rpx;
    z-index: 11;
}
.bbe .bp4,
.bbe .bp4.e2y {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.bbe .bp4.e2y {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3cc5.png.slim.png');
    height: 36rpx;
    width: 36rpx;
}
.bbe .ckw {
    background: #ff6722;
    border: 2rpx solid #fff;
    border-radius: 12rpx 12rpx 12rpx 0;
    color: #fff;
    display: inline-block;
    font-size: 22rpx;
    height: 32rpx;
    line-height: 30rpx;
    padding: 0 10rpx;
    position: absolute;
    top: -40rpx;
    white-space: nowrap;
}
.bbe .ckw.e2z {
    border-radius: 12rpx 12rpx 0 12rpx;
    transform: translateX(-100%);
}
.e20 {
    background: #fff;
    min-height: 732rpx;
    padding: 40rpx 24rpx;
}
.e20 .e21 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.e20 .e21 text {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    margin-left: 8rpx;
}
.e20 .dh {
    align-items: center;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.08);
    display: flex;
    margin: 46rpx auto 40rpx;
    padding-bottom: 40rpx;
    width: 702rpx;
}
.e20 .dh .bz6 {
    text-align: center;
    width: 350rpx;
}
.e20 .dh .bz6:first-child {
    border-right: 2rpx solid rgba(0, 0, 0, 0.08);
}
.e20 .dh .e22 {
    color: #151516;
    font-family: ktt-number;
    font-size: 44rpx;
    line-height: 1;
}
.e20 .dh .e22 text {
    font-size: 28rpx;
}
.e20 .dh .kn {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.e20 .e23 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 16rpx;
    display: flex;
    height: 120rpx;
    margin-top: 24rpx;
    padding: 16rpx 24rpx 24rpx;
    width: 702rpx;
}
.e20 .e23 .b70 {
    height: 68rpx;
    width: 68rpx;
}
.e20 .e23 .e24 {
    color: #9c9c9c;
    flex-grow: 1;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 12rpx;
}
.e20 .e23 .e24 .e25 {
    color: #151516;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-bottom: 10rpx;
}
.e20 .e23 .btn {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 144rpx;
}
.e20 .e23 .btn.bk0 {
    background: rgba(7, 193, 96, 0.5);
}
.d63 {
    bottom: 320rpx;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    opacity: 1;
    position: fixed;
    right: 12rpx;
    transition: right 1s;
    width: 112rpx;
    z-index: 202;
}
.d63.t6 {
    opacity: 0.6;
    right: -84rpx;
}
.e26 {
    background: linear-gradient(151deg, #fde5d4, #ffd8d5 74%, #fde5d4);
    border-radius: 24rpx 24rpx 0 0;
    padding-bottom: 40rpx;
    position: relative;
}
.e26 .bq {
    height: 48rpx;
    position: absolute;
    right: 18rpx;
    top: -64rpx;
    width: 48rpx;
    z-index: 11;
}
.e26 .e27 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b7b8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 236rpx;
    padding-top: 94rpx;
    position: relative;
    width: 750rpx;
}
.e26 .e27 .e28 {
    height: 60rpx;
    position: absolute;
    right: 0;
    top: 26rpx;
    width: 100rpx;
}
.e26 .e27 .avk {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-size: 24rpx;
    line-height: 1;
    margin: 0 32rpx;
}
.e26 .e29 {
    background: #fff;
    border-radius: 16rpx;
    margin: -82rpx auto 0;
    padding: 40rpx 32rpx 48rpx;
    position: relative;
    width: 702rpx;
    z-index: 9;
}
.e26 .e29.e2_ {
    margin-top: 24rpx;
}
.e26 .e29 .e2- {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.e26 .e29 .e2- .e3a {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    margin-left: 12rpx;
}
.e26 .e29 .e3b {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8d34.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-radius: 10rpx;
    height: 20rpx;
    margin-top: 98rpx;
    position: relative;
    width: 606rpx;
}
.e26 .e29 .e3b .e3c {
    align-items: center;
    background: rgba(245, 80, 0, 0.12);
    border-radius: 24rpx 24rpx 24rpx 0;
    color: #ff6722;
    display: inline-flex;
    font-size: 24rpx;
    height: 44rpx;
    padding: 0 12rpx;
    position: absolute;
    top: -62rpx;
    transform: translateX(8rpx);
    white-space: nowrap;
}
.e26 .e29 .e3b .e3d {
    background: #07c160;
    border: 2rpx solid #fff;
    border-radius: 50%;
    height: 28rpx;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 28rpx;
    z-index: 11;
}
.e26 .e29 .e3b .e3e {
    background: #f5f5f5;
    border-radius: 10rpx;
    height: 20rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.e26 .e29 .e3b .b6_ {
    height: 68rpx;
    position: absolute;
    right: -32rpx;
    top: -30rpx;
    width: 68rpx;
    z-index: 99;
}
.e26 .e29 .e3b .ct0 {
    height: 46rpx;
    position: absolute;
    right: -34rpx;
    top: -88rpx;
    width: 160rpx;
}
.e26 .e29 .e3f {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 32rpx;
}
.e26 .e29 .e3f .e3g {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
}
.e26 .e29 .e3f .e3g text {
    font-family: ktt-number;
    font-size: 26rpx;
    margin-left: 4rpx;
}
.e26 .e29 .e3h {
    align-items: center;
    display: flex;
    margin-top: 40rpx;
}
.e26 .e29 .e3h.e3i {
    margin-top: 36rpx;
}
.e26 .e29 .e3h .e3j {
    height: 64rpx;
    width: 64rpx;
}
.e26 .e29 .e3h .e3k {
    color: #151516;
    flex-grow: 1;
    font-size: 28rpx;
    font-weight: 700;
    margin-left: 16rpx;
}
.e26 .e29 .e3h .e3l {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    min-width: 102rpx;
    padding: 0 12rpx;
}
.e26 .e29 .e3h .e3l.e3m {
    opacity: 0.3;
}
.ehl {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 500rpx;
}
.erf {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    text-align: center;
    width: 580rpx;
}
.erf .cvo {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 46rpx;
}
.erf .cvo .e3n {
    height: 32rpx;
    margin-left: 6rpx;
    width: 138rpx;
}
.erf .del {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin: 22rpx 0 40rpx;
}
.e3o {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.e3o .blx {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    margin-bottom: 32rpx;
    text-align: center;
}
.e3o .u {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
}
.e3o .u text {
    color: #151516;
    font-weight: 700;
}
.cn2 {
    height: 104rpx;
    margin-top: 48rpx;
    width: 112rpx;
}
.cn2.e3p {
    height: 116rpx;
    width: 120rpx;
}
</style>
