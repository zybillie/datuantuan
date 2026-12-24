<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleCustomBack" title="创建直播"></el>
            <v class="b0l">
                <v class="b0m">严禁任何违法违规等不良行为，违禁者视严重程度处罚</v>
                <v class="af-">
                    <v class="aga">
                        <v class="j2">直播标题</v>
                        <v class="bzx">
                            <input
                                @blur="changeValueBlur"
                                @input="changeValue"
                                class="b0p"
                                :disabled="status === LIVE_STATUS.END"
                                maxlength="15"
                                placeholder="请输入直播标题 (最多15字)"
                                placeholderClass="b0q"
                                :value="title"
                            />
                        </v>
                    </v>
                    <v @tap.native="handleChangeGroup" class="aga">
                        <v class="j2">选择团购</v>
                        <v class="bzx">
                            <v v-if="activityNoList.length">已选{{ activityNoList.length }}个团购</v>
                            <v class="b0r" v-else>请选择，支持多团多商品</v>
                            <v class="b0t"></v>
                        </v>
                    </v>
                    <v @tap.native="handleNoticePanel" class="aga">
                        <v class="j2">直播面向人群</v>
                        <v class="bzx">
                            <v>{{ pushText }}</v>
                            <v class="b0t"></v>
                        </v>
                    </v>
                    <v @tap.native="handleChangeStyle" class="aga">
                        <v class="j2">团购排列样式</v>
                        <v class="bzx">
                            <v>{{ listStyle === LIST_STYLE.LEFT_RIGHT ? '左右排序' : '上下排列' }}</v>
                            <v class="b0t"></v>
                        </v>
                    </v>
                    <v class="aga">
                        <v class="j2">开播方式</v>
                        <v class="bzx" v-if="kttShowId">
                            <v>{{ liveShowStartTime ? '预约开播' : '立即开播' }}</v>
                        </v>
                        <v class="bzx" v-else>
                            <v
                                @tap.native="handleSelectStartMode($event, { val: item.value })"
                                class="b0x"
                                :data-val="item.value"
                                v-for="(item, index) in liveStartModeList"
                                :key="index"
                            >
                                <m :select="item.value === liveStartMode"></m>

                                <v class="lj">{{ item.label }}</v>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="setLiveStartTime" class="aga" v-if="liveStartMode === LIVE_START_MODE_MAP.FUTURE">
                        <v class="j2">开播时间</v>
                        <v :class="'bzx ' + (status !== LIVE_STATUS.UN_START ? 'b0s' : '')">
                            <v v-if="liveStartTime">{{ liveStartTime }}</v>
                            <v class="b0r" v-else>请选择</v>
                            <v class="b0t" v-if="liveStartTimeCanChange"></v>
                        </v>
                    </v>
                    <v @tap.native="handleSetRedPacket" class="aga" v-if="liveStartMode === LIVE_START_MODE_MAP.FUTURE">
                        <v class="j2">预约红包</v>
                        <v class="bzx">
                            <v v-if="setRedPacketInfo.couponAmount || reserveRedPacketVo.isUsing">已设置</v>
                            <v v-else-if="reserveRedPacketVo.eventNo">已停发</v>
                            <v class="b0r" v-else>未设置</v>
                            <v class="b0t"></v>
                        </v>
                    </v>
                    <v @tap.native="handleChangeAddFans" :class="'aga ' + (kttShowId && !fansCard.cardId ? 'b0n' : '')">
                        <v class="j2">
                            <v>加粉挂件</v>
                            <v class="b0o">选填，创建直播后不可再添加或取消</v>
                        </v>
                        <v class="bzx">
                            <v v-if="fansCard.cardId">已设置</v>
                            <v class="b0r" v-else>未设置</v>
                            <v class="b0t"></v>
                        </v>
                    </v>
                    <v class="aga">
                        <v class="j2">
                            <v>直播封面</v>
                            <v class="b0o">选填，建议图片比例为2:3，不得低于800x1200像素</v>
                        </v>
                        <v class="e9">
                            <ee
                                useDefaultUpload
                                @onGalleryUrlChange="handleImgChange"
                                :canEdit="status !== LIVE_STATUS.END"
                                countOneLine="1"
                                :galleryUrl="imageList"
                                :grap="24"
                                itemClass="dtf"
                                :itemHeight="144"
                                :itemWidth="144"
                                :length="1"
                            ></ee>
                        </v>
                    </v>
                </v>
                <v class="s-">
                    <v class="dl">开播后，团员可通过团长主页和已选团购内的悬浮窗进入直播间；团长创建的直播需由团长开播，管理员创建的直播需由管理员开播。</v>
                    <v class="jr">
                        <block v-if="status === LIVE_STATUS.LIVING && isFromObsPush">
                            <v @tap.native="handleModify" class="btn x4">保存修改</v>
                            <v @tap.native="go2LivePush2Operate" :class="'btn ' + (isSelfCreate ? '' : 'b0u')">回到直播</v>
                        </block>
                        <block v-else-if="status === LIVE_STATUS.LIVING || isFromLivePushPage">
                            <v @tap.native="handleModify" class="btn x4">保存修改</v>
                            <v @tap.native="handleStartLive" :class="'btn ' + (isSelfCreate ? '' : 'b0u')">回到直播</v>
                        </block>
                        <block v-else-if="status === LIVE_STATUS.UN_START">
                            <v @tap.native="handleSave" class="btn x4">保存</v>
                            <block v-if="liveStartMode === LIVE_START_MODE_MAP.FUTURE">
                                <v @tap.native="handleSaveAndPreview" class="btn" v-if="!kttShowId || !liveShowStartTime">发布直播</v>
                                <v @tap.native="handlePreview" class="btn" v-else>回到直播</v>
                            </block>
                            <v @tap.native="handleStartLive" class="btn" v-else>立即开播</v>
                        </block>
                        <v class="btn ac7 b0u" v-else-if="status === LIVE_STATUS.END">立即直播</v>
                    </v>
                    <t bgColor="#ffffff"></t>
                </v>
            </v>
            <p slow @close="handleNoticePanel" :show="showNoticePanel">
                <v class="b0v" slot="body">
                    <v class="m6">
                        <v class="awl">
                            <text>直播面向人群</text>
                        </v>
                        <v @tap.native.stop.prevent="handleNoticePanel" class="bq"></v>
                    </v>
                    <v class="br4">
                        <v @tap.native="handleSubsNoticeSelect($event, { index })" class="rt" :data-index="index" v-for="(item, index) in noticeList" :key="index">
                            <text class="lj">{{ item.name }}</text>

                            <m :select="item.value === selectPushInfo.pushType"></m>
                        </v>
                    </v>
                    <v class="rv">
                        <v class="rw">
                            <v @tap.native="handleConfirm" class="lm">确定</v>
                        </v>
                    </v>
                </v>
            </p>
            <gy isOnlyShow @hidePanel="hidePanel" :goodsMap="goodsMap" :selectList="activityNoList" :showPanel="showPanel"></gy>
            <an id="_wxModal"></an>
            <a1 @close="hideAuthSignProtocol" @success="X" :checkItems="needCheckItems" v-if="showAuthSignProtocol"></a1>
            <g3
                hideText
                @change="changeTime($event, { tagId: 'time-picker' })"
                @hide="hideTimePicker($event, { tagId: 'time-picker' })"
                id="time-picker"
                :startTime="liveStartRange"
                :value="liveStartTime || liveStartRange"
            >
                <v class="b0y" v-if="kttShowId && liveShowStartTime">修改后，将按照新的开播时间向已预约成员发送开播提醒</v>
            </g3>
            <g0 isFromLive @cancel="handleChangeAddFans" @onAdd="handleAddFans" :disabelCancel="kttShowId" :show="showAddFansPanel" :useFansCard="fansCard"></g0>
            <g1
                isPreviewLive
                @closeSetPanel="closeSetPacketPanel"
                @createNewSuccss="handleCreateNewPacket"
                :setPreviewRedPacketInfo="setRedPacketInfo"
                v-if="showRedPacketSet"
            ></g1>
            <g2
                isPreviewLive
                @close="handleShowPacketDetail"
                @handlePause="handlePauseRedPacket"
                :eventNo="reserveRedPacketVo.eventNo"
                :previewRedPacketInfo="reserveRedPacketVo"
                :showPacketDetailPanel="showPacketDetailPanel"
            ></g2>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var i = require('../../c');
var s = require('../../$/ab');
var n = {
    pushType: 0,
    pushText: '全部成员可见'
};
var r = {
    NOW: 1,
    FUTURE: 2
};
var o = 106188;
var l = 3600000;
(0, a.p)({
    pageProperties: i.a,
    mixins: [t.fY, s.m, t.fZ],
    pickComps: null,
    data: e(
        e(
            {
                showNoticePanel: false,
                imageList: [],
                title: '',
                listStyle: i.L.LEFT_RIGHT
            },
            n
        ),
        {},
        {
            selectPushInfo: e({}, n),
            activityNoList: [],
            status: i.b.UN_START,
            noticeList: [
                {
                    value: 0,
                    name: '全部成员可见'
                },
                {
                    value: 1,
                    name: '仅帮卖团长可见'
                },
                {
                    value: 2,
                    name: '仅普通团员（非帮卖）可见'
                },
                {
                    value: 3,
                    name: '仅自己可见'
                }
            ],
            LIST_STYLE: i.L,
            isFromLivePushPage: false,
            LIVE_STATUS: i.b,
            goodsMap: {},
            MAX_SIZE: 16,
            isSelfCreate: true,
            kttShowId: '',
            externalSourceId: '',
            liveStartTime: '',
            LIVE_START_MODE_MAP: r,
            liveStartMode: r.NOW,
            liveStartModeList: [
                {
                    label: '立即开播',
                    value: 1
                },
                {
                    label: '预约开播',
                    value: 2
                }
            ],
            liveStartRange: '',
            liveEndRange: '',
            showTimePicker: false,
            liveShowStartTime: null,
            liveStartTimeCanChange: true,
            roomId: '',
            publishType: i.P.WXAPP,
            showAddFansPanel: false,
            fansCard: {},
            setRedPacketInfo: {},
            showRedPacketSet: false,
            reserveRedPacketVo: {}
        }
    ),
    sourceId: false,
    loading: false,
    onLoad() {
        var { ktt_show_id: e, external_source_id: t, is_from_live_push_page: a } = this.$query;
        var i = {
            kttShowId: e,
            externalSourceId: t,
            isFromLivePushPage: !!a
        };
        this.setData(i);
        this.queryLiveInfo();
    },
    queryLiveInfo: (0, t._)(function () {
        var that = this;
        var { kttShowId: s, externalSourceId: n, noticeList: o } = that;
        if (s && n) {
            (0, t.i)({
                title: '加载中...'
            });
            return (0, t.f)(
                that
                    .$baseRequest(
                        e(
                            e({}, i.c),
                            {},
                            {
                                data: {
                                    ktt_show_id: s,
                                    external_source_id: n
                                }
                            }
                        )
                    )
                    .catch(t.e),
                function (s) {
                    (0, t.j)();
                    if (s && s.result) {
                        var { liveShowConfigVo: n, status: l, isSelfCreate: h, publishType: d, roomId: c, fansCard: u, reserveRedPacketVo: v } = s.result;
                        var { cover: m, title: f, listStyle: S, pushType: T, liveShowActivityVolist: _, liveShowStartTime: P } = n || {};
                        var p = that.pushText;
                        o.forEach((e) => {
                            if (e.value === T) {
                                p = e.name;
                            }
                        });
                        var g = '';
                        var w = r.NOW;
                        var k = true;
                        if (P) {
                            w = r.FUTURE;
                            g = t.N.formatTime(P / 1000, 'YYYY/MM/dd hh:mm');
                            var y = P - Date.now() > 10800000;
                            k = l === i.b.UN_START && y;
                        }
                        var { eventNo: I, status: L } = v || {};
                        that.setData({
                            imageList: [
                                {
                                    url: m
                                }
                            ],
                            title: f,
                            listStyle: S,
                            pushType: T,
                            pushText: p,
                            selectPushInfo: {
                                pushType: T,
                                pushText: p
                            },
                            activityNoList: _.map((e) => e.activityNo),
                            status: l,
                            isSelfCreate: h,
                            liveStartTime: g,
                            liveStartMode: w,
                            liveShowStartTime: P,
                            liveStartTimeCanChange: k,
                            isFromObsPush: d === i.P.OBS,
                            roomId: c,
                            publishType: d,
                            fansCard: u || {},
                            reserveRedPacketVo: e(
                                e({}, v),
                                {},
                                {
                                    isUsing: I && 0 === L
                                }
                            )
                        });
                    }
                }
            );
        }
    }),
    handleChangeGroup() {
        var { activityNoList: e, status: a } = this;
        if (a !== i.b.END) {
            this.$eventChannel.cancel(254);
            this.$eventChannel.cancel(255);
            this.$eventChannel.emitPromise(254, {
                activityNoList: e
            });
            this.$eventChannel.once(255, (e) => {
                var { selectList: t } = e;
                this.setData({
                    activityNoList: t
                });
            });
            (0, t.O)({
                url: t.L.chooseGroupGoods
            });
        } else {
            this.loadEndLiveActivity();
        }
    },
    handleNoticePanel() {
        var { status: e, showNoticePanel: t } = this;
        if (e !== i.b.END) {
            this.setData({
                showNoticePanel: !t
            });
        }
    },
    handleImgChange(e) {
        var { galleryUrl: a } = (0, t.g)(e);
        this.setData({
            imageList: a
        });
    },
    changeValue(e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            title: a
        });
    },
    changeValueBlur(e) {
        var { value: a } = (0, t.g)(e);
        var i = a.trim();
        if (i.length > 16) {
            this.$showToast({
                title: '直播标题不能超过16个字',
                icon: 'none'
            });
        }
        this.setData({
            title: i
        });
    },
    handleSubsNoticeSelect(e) {
        var { index: a } = (0, t.g)(e);
        var { value: i, name: s } = this.noticeList[a];
        this.setData({
            selectPushInfo: {
                pushType: i,
                pushText: s
            }
        });
    },
    handleConfirm() {
        var { selectPushInfo: t } = this;
        this.setData(
            e(
                e({}, t),
                {},
                {
                    showNoticePanel: false
                }
            )
        );
    },
    handleChangeStyle() {
        var { listStyle: e, status: a } = this;
        if (a !== i.b.END) {
            this.$eventChannel.cancel(254);
            this.$eventChannel.cancel(255);
            this.$eventChannel.emitPromise(254, {
                listStyle: e
            });
            this.$eventChannel.once(255, (e) => {
                var { listStyle: t } = e;
                this.setData({
                    listStyle: t
                });
            });
            (0, t.O)({
                url: t.L.groupArrayStyle
            });
        }
    },
    handleSave: (0, t.bM)(
        (0, t._)(function () {
            var that = this;
            that.$click({
                page_el_sn: that.status === i.b.UN_START ? 5690159 : 5690161
            });
            return (0, t.f)(that.handleSetLiveConfig(), function (a) {
                var { kttShowId: i } = a || {};
                return (0, t.D)(function () {
                    if (i) {
                        that.$eventChannel.emitPromise(253);
                        return (0, t.f)(
                            (0, t.aj)({
                                title: '保存成功',
                                icon: 'none'
                            }),
                            function () {
                                (0, t.dy)();
                            }
                        );
                    }
                });
            });
        })
    ),
    handleModify: (0, t._)(function () {
        var that = this;
        return (0, t.f)(
            that.$showModal({
                content: '正在直播中，确认修改直播内容信息吗？',
                cancelText: '取消',
                confirmText: '确认'
            }),
            function (t) {
                if (t.confirm) {
                    that.handleSave();
                }
            }
        );
    }),
    handleCustomBack: (0, t._)(function () {
        var that = this;
        var { imageList: a, activityNoList: s, title: n, status: r } = that;
        return (0, t.D)(function () {
            if ((a.length || s.length || n) && r !== i.b.END && !that.sourceId) {
                return (0, t.f)(
                    that.$showModal({
                        content: '您修改的内容尚未保存',
                        cancelText: '取消',
                        confirmText: '确认离开'
                    }),
                    function (e) {
                        if (e.confirm) {
                            (0, t.dy)();
                        }
                    }
                );
            }
            (0, t.dy)();
        });
    }),
    handleSetLiveConfig: (0, t._)(function () {
        var that = this;
        var {
            imageList: s,
            title: n,
            listStyle: o,
            pushType: h,
            activityNoList: d,
            kttShowId: c,
            ENTRY_TYPE: u,
            ENTRY_TYPE_TEXT_MAP: v,
            liveStartTime: m,
            liveStartMode: f,
            status: S,
            liveStartTimeCanChange: T,
            fansCard: _,
            setRedPacketInfo: P,
            reserveRedPacketVo: p
        } = that;
        var g = new t.bN();
        var w = n.trim();
        var k = (d || []).length;
        var y = S === i.b.UN_START;
        var I = m ? (0, t.bW)(m).getTime() : '';
        g.add('required', w, '请输入直播标题');
        g.add('maxValue', w.length, 16, '直播标题不能超过16个字');
        g.add('required', k, '请选择直播团购');
        g.add('maxValue', k, i.M, '团购个数不能超过' + i.M + '个');
        if (y && f === r.FUTURE) {
            g.add('required', I, '请选择开播时间');
            if (T) {
                g.add('minValue', I, Date.now() + l, '开播时间需为当前1小时以后');
            }
        }
        var L = g.validate();
        if (!L) {
            var C = i.d;
            var N = {};
            var D = {
                pushType: h,
                multiActLive: k
            };
            c ? ((C = i.m), (N.ktt_show_id = c)) : (D.startLive = v[u.LIST]);
            if (f === r.FUTURE && ((N.live_show_start_time = I), !p.eventNo && P.couponAmount)) {
                var { couponAmount: R, activityNo: b, couponNum: x, couponPeriod: $, couponThreshold: A, eventType: M } = P;
                Object.assign(N, {
                    reserve_red_packet_vo: {
                        activity_no: b,
                        coupon_amount: R,
                        coupon_num: x,
                        coupon_period: $,
                        coupon_threshold: A,
                        event_type: M
                    }
                });
            }
            if (null == _ ? void 0 : _.cardId) {
                var { cardName: E, cardDesc: U, cardId: V, cardUrl: F } = _;
                N.fans_card = {
                    card_id: V,
                    card_name: E,
                    card_url: F,
                    card_desc: U
                };
            }
            return (0, t.o)(
                function () {
                    return (0, t.f)(
                        that.$baseRequest(
                            e(
                                e({}, C),
                                {},
                                {
                                    noErrorToast: true,
                                    data: e(
                                        {
                                            cover: (0, t.k)(s, '0.url') || '',
                                            title: w,
                                            list_style: o,
                                            push_type: h,
                                            activity_no_list: d,
                                            entry_type: (0, t.k)(u || {}, 'LIST') || ''
                                        },
                                        N
                                    )
                                }
                            )
                        ),
                        function (e) {
                            that.sourceId = !!e;
                            (0, t.K)({
                                type: 'live_config',
                                tags: D
                            });
                            return (null == e ? void 0 : e.result) || {};
                        }
                    );
                },
                function (e) {
                    return (0, t.d)(
                        function () {
                            if (410001 === e.errorCode) {
                                return (0, t.f)(
                                    (0, t.eQ)({
                                        content: '完成实名后可继续开播',
                                        cancelText: '取消',
                                        confirmText: '去完成'
                                    }),
                                    function (e) {
                                        if (e.confirm) {
                                            (0, t.O)({
                                                url: t.L.finance
                                            });
                                        }
                                    }
                                );
                            }
                            that.$showToast({
                                title: e.errorMsg || '请稍后重试'
                            });
                        },
                        function () {
                            return {};
                        }
                    );
                }
            );
        }
        that.$showToast({
            title: L,
            icon: 'none'
        });
    }),
    go2LivePush2Operate() {
        var { isSelfCreate: e, kttShowId: a, externalSourceId: i, publishType: s, roomId: n, isFromLivePushPage: r } = this;
        if (e) {
            r
                ? (0, t.dy)()
                : (0, t.dz)({
                      url: t.L.livePush,
                      params: {
                          ktt_show_id: a,
                          external_source_id: i,
                          publish_type: s,
                          roomId: n
                      }
                  });
        } else {
            this.$impr({
                page_el_sn: o
            });
            var l = this.$getCurrentProxyUserNo();
            this.$showToast({
                title: (0, t.cf)(l) ? '管理员创建的直播需由管理员开播' : '团长创建的直播需由团长开播',
                icon: 'none'
            });
        }
    },
    handleStartLive: (0, t.bM)(
        (0, t._)(function () {
            var that = this;
            var { status: a, isSelfCreate: s, isFromLivePushPage: n } = that;
            return (function () {
                if (!n) {
                    if (!s) {
                        that.$impr({
                            page_el_sn: o
                        });
                        var r = that.$getCurrentProxyUserNo();
                        return void that.$showToast({
                            title: (0, t.cf)(r) ? '管理员创建的直播需由管理员开播' : '团长创建的直播需由团长开播',
                            icon: 'none'
                        });
                    }
                    if (a === i.b.UN_START) {
                        that.$click({
                            page_el_sn: 5690160
                        });
                    }
                    return (0, t.f)(that.handleSetLiveConfig(), function (a) {
                        var { externalSourceId: i, kttShowId: s } = a || {};
                        return (function () {
                            if (i) {
                                return (0, t.f)(that.checkProtocol(), function (t) {
                                    if (t) {
                                        that.setData({
                                            externalSourceId: i,
                                            kttShowId: s
                                        });
                                        that.auth();
                                    }
                                });
                            }
                        })();
                    });
                }
                (0, t.dy)();
            })();
        })
    ),
    authPassed() {
        var { externalSourceId: e, imageList: a, title: s, kttShowId: n, status: r } = this;
        var o = (0, t.k)(a, '0.url') || '';
        this._cd({
            image: o,
            title: s,
            externalSourceId: e,
            showId: n,
            needBackLive: r === i.b.LIVING
        });
    },
    loadEndLiveActivity: (0, t.bM)(
        (0, t._)(function () {
            var that = this;
            var { activityNoList: s, goodsMap: n } = that;
            if (s.length) {
                if (!Object.keys(n).length) {
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, i.q),
                                    {},
                                    {
                                        data: {
                                            activity_no_list: s
                                        }
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            var { result: i } = e || {};
                            if (i) {
                                var { activityFeeds: s = [] } = i;
                                var n = s.reduce((e, a) => {
                                    var i = (0, t.fV)(a);
                                    var { activityNo: s, activityTitle: n, goodsPicList: r } = i;
                                    i.title = n;
                                    i.displayImageList = r || [];
                                    e[s] = i;
                                    return e;
                                }, {});
                                that.setData({
                                    goodsMap: n,
                                    showPanel: true
                                });
                            }
                        }
                    );
                }
                that.setData({
                    showPanel: true
                });
            }
        })
    ),
    hidePanel() {
        this.setData({
            showPanel: false
        });
    },
    handleSelectStartMode(e) {
        var { val: a } = (0, t.g)(e);
        var { status: s } = this;
        if (s === i.b.UN_START) {
            this.setData({
                liveStartMode: a
            });
            a === r.FUTURE
                ? this.initTime()
                : this.setData({
                      liveStartTime: ''
                  });
        }
    },
    initTime() {
        var e = Date.now() + l + 60000;
        this.setData({
            liveStartRange: t.N.formatTime(e / 1000, 'YYYY/MM/dd hh:mm')
        });
    },
    changeTime(e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            liveStartTime: a
        });
        this.hideTimePicker();
    },
    handleSaveAndPreview: (0, t._)(function () {
        var that = this;
        return (0, t.o)(
            function () {
                if (!that.loading) {
                    that.loading = true;
                    return (0, t.f)(that.handleSetLiveConfig(), function (a) {
                        var { kttShowId: i, externalSourceId: s } = a;
                        i && s
                            ? (that.$eventChannel.emitPromise(253),
                              (0, t.dz)({
                                  url: t.L.liveBroadcastPreview,
                                  params: {
                                      ktt_show_id: i,
                                      live_extra_id: s
                                  },
                                  success: () => {
                                      that.loading = false;
                                  }
                              }))
                            : (that.loading = false);
                    });
                }
            },
            function () {
                that.loading = false;
            }
        );
    }),
    handlePreview() {
        var { kttShowId: e, externalSourceId: a } = this;
        (0, t.dz)({
            url: t.L.liveBroadcastPreview,
            params: {
                ktt_show_id: e,
                live_extra_id: a
            }
        });
    },
    setLiveStartTime() {
        var { status: e, liveStartTimeCanChange: t } = this;
        if (e === i.b.UN_START) {
            t
                ? (this.setData({
                      showTimePicker: true
                  }),
                  this.initTime(),
                  this.showTimePicker())
                : this.$showToast({
                      title: '开播前3小时内不允许修改开播时间'
                  });
        }
    },
    showTimePicker() {
        var e;
        this.pickComps || (this.pickComps = this.zpSelectComponent('#time-picker'));
        if (this.pickComps) {
            null === (e = this.pickComps) || void 0 === e || e.toggle(true);
        }
    },
    hideTimePicker() {
        this.setData({
            showTimePicker: false
        });
    },
    handleAddFans(e) {
        var { value: a } = (0, t.g)(e);
        this.setData({
            fansCard: a
        });
    },
    handleChangeAddFans() {
        var { showAddFansPanel: e, fansCard: t, kttShowId: a } = this;
        !a || (null == t ? void 0 : t.cardId)
            ? this.setData({
                  showAddFansPanel: !e
              })
            : this.$showToast({
                  title: '创建直播后不可再添加加粉挂件'
              });
    },
    handleSetRedPacket() {
        var { reserveRedPacketVo: e, kttShowId: t } = this;
        e.eventNo
            ? this.setData({
                  showPacketDetailPanel: true
              })
            : t
            ? this.$showToast({
                  title: '创建后不可设置预约红包'
              })
            : this.setData({
                  showRedPacketSet: true
              });
    },
    closeSetPacketPanel() {
        this.setData({
            showRedPacketSet: false
        });
    },
    handleCreateNewPacket(e) {
        var { redPacketInfo: a } = (0, t.g)(e);
        this.setData({
            setRedPacketInfo: a,
            showRedPacketSet: false
        });
    },
    handleShowPacketDetail() {
        this.setData({
            showPacketDetailPanel: false
        });
    },
    handlePauseRedPacket(a) {
        var { status: i } = (0, t.g)(a);
        var { reserveRedPacketVo: s } = this;
        this.setData({
            reserveRedPacketVo: e(
                e({}, s),
                {},
                {
                    status: i,
                    isUsing: false
                }
            )
        });
    }
});
</script>
<style>
.b0l .b0m {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.b0l .af- {
    background: #fff;
}
.b0l .af- .aga {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    min-height: 94rpx;
    padding: 30rpx 32rpx;
    position: relative;
}
.b0l .af- .aga:first-child {
    border-top: none;
}
.b0l .af- .aga.b0n .j2 {
    color: #9c9c9c;
}
.b0l .af- .aga .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.b0l .af- .aga .b0o {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 12rpx;
}
.b0l .af- .aga .b0p {
    color: #58595b;
    font-size: 30rpx;
    height: 30rpx;
    text-align: right;
    width: 500rpx;
}
.b0l .af- .aga .b0q {
    color: #9c9c9c;
}
.b0l .af- .aga .bzx {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 30rpx;
}
.b0l .af- .aga .b0r,
.b0l .af- .aga .b0s {
    color: #9c9c9c;
}
.b0l .af- .aga .b0t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3efb.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.b0l .af- .aga .e9 {
    margin-left: 32rpx;
    width: 144rpx;
}
.b0l .s- {
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 11;
}
.b0l .s- .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
    margin: 0 auto;
    text-align: center;
    width: 562rpx;
}
.b0l .s- .jr {
    background: #fff;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 24rpx;
}
.b0l .s- .jr,
.b0l .s- .jr .btn {
    align-items: center;
    display: flex;
}
.b0l .s- .jr .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.b0l .s- .jr .btn.x4 {
    background: #fff;
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.b0l .s- .jr .btn.ac7 {
    width: 702rpx;
}
.b0l .s- .jr .btn.b0u {
    opacity: 0.5;
}
.b0v {
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    height: 812rpx;
    position: relative;
    width: 750rpx;
}
.b0v .m6 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 108rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    position: relative;
}
.b0v .m6,
.b0v .m6 .awl {
    align-items: center;
    display: flex;
}
.b0v .m6 text {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
}
.b0v .m6 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 48rpx;
    height: 60rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 60rpx;
}
.b0v .br4 .rt {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 34rpx;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.b0v .rv {
    bottom: 0;
    left: 0;
    padding-bottom: env(safe-area-inset-bottom);
    position: absolute;
    right: 0;
}
.b0v .rv .rw {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.b0v .rv .rw .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
.b0x {
    align-items: center;
    display: inline-flex;
    margin-right: 64rpx;
}
.b0x .lj {
    margin-left: 12rpx;
}
.b0x:last-child {
    margin-right: 0;
}
.b0y {
    background: #fef9e6;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 26rpx;
    padding: 20rpx 32rpx;
    text-align: left;
}
</style>
