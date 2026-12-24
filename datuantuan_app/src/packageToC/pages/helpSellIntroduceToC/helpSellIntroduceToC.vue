<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="isBrand ? '企业介绍' : pageTitle"></el>
            <v>
                <v class="w_" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx;'" v-if="tabList.length > 1">
                    <v @tap.native="handleTabSelect($event, { value: item })" class="tab-item" :data-value="item" v-for="(item, index) in tabList" :key="index">
                        <v :class="'a97 ' + (item === currentTab ? 'lz' : '')">{{ TAB_MAP[item].label }}</v>
                    </v>
                </v>
                <v class="g13" v-if="currentTab === TAB.HELPSELL">
                    <v class="dy">
                        <v class="b9i">
                            <a :src="captainData.avatar" vClass="bsk"></a>
                            <v class="b9j">
                                <v class="b9k">{{ captainData.userName }}</v>
                                <v class="b9l" v-if="captainData.mainCategory.length">
                                    主营：
                                    <v class="b9m" v-for="(item, index) in captainData.mainCategory" :key="index">{{ item.cateName }}</v>
                                </v>
                            </v>
                        </v>
                        <v class="b9n b9r" v-if="supplyRepuInfo.subType && supplyRepuInfo.marked">
                            <v class="bww">
                                <a mode="heightFix" :src="MARK_OTHER_INFO[supplyRepuInfo.subType].icon" vClass="a3s"></a>
                                <swiper autoplay circular vertical class="a8z" duration="300" easingFunction="easeInOutCubic" interval="3000">
                                    <swiper-item>
                                        <v class="b9t">
                                            已超越同期
                                            <text>{{ MARK_OTHER_INFO[supplyRepuInfo.subType].rate }}</text>
                                            的团长
                                        </v>
                                    </swiper-item>
                                    <swiper-item>
                                        <v class="b9t">
                                            <a src="wx/016a" vClass="q3"></a>
                                            已开启订单保护期
                                        </v>
                                    </swiper-item>
                                </swiper>
                            </v>
                            <v @tap.native.stop.prevent="parseEventDynamicCode($event, isHelpSell ? '' : 'handleToHelpSell')" class="b9o">
                                <v class="a81" :data-user-no="captainData.userNo">
                                    <v class="b9p">
                                        <v class="b9q">72小时发货率:</v>
                                        <v class="gq">
                                            <text>{{ supplyRepuInfo.shpRto }}</text>
                                            %
                                        </v>
                                    </v>
                                    <v class="b9p">
                                        <v class="b9q">好评率:</v>
                                        <v class="gq">
                                            <text>{{ supplyRepuInfo.posEvalRto }}</text>
                                            %
                                        </v>
                                    </v>
                                    <v class="b9p">
                                        <v class="b9q">售后率排名:</v>
                                        <v class="gq">
                                            前
                                            <text>{{ supplyRepuInfo.weightedCrtAfsRto }}</text>
                                            %
                                        </v>
                                    </v>
                                </v>
                                <v class="hky" v-if="!isHelpSell"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="aiy a3z" v-if="currentTab === TAB.HELPSELL && (baseList.length || coreList.length || serviceList.length)">
                    <v class="esu">优势数据</v>
                    <v class="p3">
                        <block v-if="baseList.length">
                            <v class="t">基础数据</v>
                            <v class="b9a">
                                <v class="b9b" v-for="(item, index) in baseList" :key="index">
                                    <v class="b9c">{{ item.title }}</v>

                                    <v>
                                        <text class="ll">{{ item.suffixNum }}</text>
                                        {{ item.suffixUnit }}
                                    </v>
                                </v>
                            </v>
                        </block>
                        <block v-if="coreList.length">
                            <v class="t">核心数据</v>
                            <v class="b9a">
                                <v class="b9b" v-for="(item, index) in coreList" :key="index">
                                    <v class="b9c">{{ item.title }}</v>

                                    <v>
                                        <text class="ll">{{ item.suffixNum }}</text>
                                        {{ item.suffixUnit }}
                                    </v>
                                </v>
                            </v>
                        </block>
                        <block v-if="serviceList.length">
                            <v class="t">服务数据</v>
                            <v class="b9a">
                                <v class="b9b" v-for="(item, index) in serviceList" :key="index">
                                    <v class="b9c">{{ item.title }}</v>

                                    <v>
                                        <text class="ll">{{ item.suffixNum }}</text>
                                        {{ item.suffixUnit }}
                                    </v>
                                </v>
                            </v>
                        </block>
                    </v>
                </v>
                <v @tap.native="handleQrClick" class="aiy g1_" v-if="currentTab === TAB.HELPSELL && showXcQR">
                    <v class="t">相册素材</v>
                    <v class="buj g2c">
                        <v class="qr-left-part">
                            <v class="g1-">微信扫描二维码关注我，轻松看货传图</v>
                            <v class="g1-">关注后可在“快团团”App中查看</v>
                        </v>
                        <v class="g2a">
                            <a src="wx/8717" vClass="g2b"></a>
                            点击查看
                        </v>
                    </v>
                </v>
                <v :class="'aiy e0o ' + (currentTab === TAB.SELF ? 'g2d' : '')" :style="currentTab === TAB.SELF ? FULL_HEIGHT : ''">
                    <v v-if="isBrand">
                        <v class="f8f">
                            <v class="g11">
                                <v class="oj">
                                    <v class="om">
                                        {{ captainData.userName }}
                                        <text v-if="item.remark">({{ item.remark }})</text>
                                    </v>
                                    <a src="wx/297a" vClass="adj"></a>
                                </v>
                                <v class="c0j" v-if="captainData.position">
                                    <v class="c0k"></v>
                                    <v class="d4">{{ captainData.position }}</v>
                                </v>
                            </v>
                            <v class="g12" v-if="!isSelf">
                                <bp
                                    @onSubscribeChange="handleSubscribeChange"
                                    :isFollow="captainData.subscribed"
                                    :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                    useExternal="0"
                                    :userNo="userNo"
                                >
                                    <v
                                        :class="
                                            'oc ' +
                                            (captainData.subscribed && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? 'co2' : 'ee')
                                        "
                                    >
                                        <v
                                            class="co1"
                                            v-if="!(captainData.subscribed && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true))"
                                        ></v>
                                        <text>
                                            {{
                                                captainData.subscribed && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? '已订阅' : '订阅'
                                            }}
                                        </text>
                                    </v>
                                </bp>
                            </v>
                        </v>
                        <v class="g10"></v>
                    </v>
                    <v class="c0z" v-else-if="currentTab === TAB.SELF">
                        <v class="bhv">
                            <a :src="captainData.avatar" vClass="h"></a>
                            <v class="amt">{{ captainData.userName }}</v>
                        </v>
                        <v class="g12" v-if="!isSelf">
                            <bp
                                @onSubscribeChange="handleSubscribeChange"
                                :isFollow="captainData.subscribed"
                                :locationSubscribeMessage="$gray.locationSubscribeMessage"
                                useExternal="0"
                                :userNo="userNo"
                            >
                                <v
                                    :class="
                                        'oc j5 ' + (captainData.subscribed && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? 'co2' : 'ee')
                                    "
                                >
                                    <v class="co1" v-if="!(captainData.subscribed && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true))"></v>
                                    <text>
                                        {{ captainData.subscribed && ($gray.locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true) ? '已订阅' : '订阅' }}
                                    </text>
                                </v>
                            </bp>
                        </v>
                    </v>
                    <v class="g2e" v-else>团长简介</v>
                    <v class="c10">
                        <block v-for="(item, index) in currentTab === TAB.SELF ? selfTextImg : textImg" :key="index">
                            <v class="g2f" v-if="item.type === IntroMediaType.DESCRIBE">
                                <text class="b7">{{ item.contentList[0] }}</text>
                            </v>

                            <v class="g2f" v-else-if="item.type === IntroMediaType.POSTER">
                                <a
                                    @tap.native="handlePreviewPoster($event, { src: item.contentList[0] })"
                                    :data-src="item.contentList[0]"
                                    mode="widthFix"
                                    :resizeMaxWidth="972"
                                    :src="item.contentList[0]"
                                    vClass="g2h"
                                ></a>
                            </v>

                            <v class="g2f g2g" v-else-if="item.type === IntroMediaType.THUMBNAIL">
                                <a
                                    @tap.native="handlePreviewImage($event, { index, src: imgItem })"
                                    :data-index="index"
                                    :data-src="imgItem"
                                    mode="aspectFill"
                                    :resizeWidth="306"
                                    :src="imgItem"
                                    vClass="g2i g2j"
                                    v-for="(imgItem, imgIndex) in item.contentList"
                                    :key="imgIndex"
                                ></a>
                                <v class="g2j" v-if="(item.contentList.length + 1) % 3 === 0"></v>
                            </v>

                            <v class="g2f iw" v-if="item.type === IntroMediaType.VIDEO">
                                <k
                                    @onPlayEnded="playEnded($event, { idx: index })"
                                    @onPlayVideo="playVideo($event, { idx: index })"
                                    :cover="item.cover"
                                    :data-idx="index"
                                    :playing="currentPlayingIdx === index"
                                    :url="item.contentList[0]"
                                ></k>
                            </v>

                            <v class="g2f" v-if="item.type === IntroMediaType.LABEL">
                                <v class="f9" v-for="(item, index1) in item.contentList" :key="index1">{{ item }}</v>
                            </v>
                        </block>
                    </v>
                </v>
                <v class="g2k" v-if="tabList.length > 1"></v>
                <t deltaHeight="138"></t>
            </v>
            <v class="ha">
                <v class="edm" v-if="tabList.length > 1">团长介绍仅团员可见，帮卖介绍仅团长可见</v>
                <v class="pg" v-if="isPreviewModify">
                    <v @tap.native="handleToEdit" class="btn u6">返回修改</v>
                    <v @tap.native="handleSubmit" class="btn lm">发布</v>
                </v>
                <v class="pg" v-else-if="isSelf">
                    <v @tap.native="handleToEdit" class="btn u6">编辑</v>
                    <button class="btn lm" :data-sn="trackingData.bSelfShareEle" :data-type="captainIntroScene" openType="share" v-if="currentTab === TAB.SELF">
                        <e @onImpr="handleImpr($event, { sn: trackingData.bSelfShareEle })" :data-sn="trackingData.bSelfShareEle">分享</e>
                    </button>
                    <v @tap.native="handleShare" class="btn lm" v-else>分享</v>
                </v>
                <e
                    @onImpr="handleImpr($event, { sn: trackingData.lookActSelfEle, sn2: trackingData.cSelfShareEle })"
                    :data-sn="trackingData.lookActSelfEle"
                    :data-sn2="trackingData.cSelfShareEle"
                    v-else-if="currentTab === TAB.SELF"
                >
                    <v class="pg">
                        <v @tap.native="handleViewGroup($event, { tracking: trackingData.lookActSelfEle })" class="btn u6" :data-tracking="trackingData.lookActSelfEle">
                            看看TA的团购
                        </v>
                        <button class="btn lm" :data-sn="trackingData.cSelfShareEle" :data-type="captainIntroScene" openType="share">分享给好友</button>
                    </v>
                </e>
                <v class="pg" v-else-if="showApplyHelpSell || isApplying">
                    <v @tap.native="handleViewGroup($event, { tracking: trackingData.lookActEle })" class="btn u6" :data-tracking="trackingData.lookActEle">查看团购</v>
                    <v @tap.native="e9($event, { tracking: trackingData.applyBtnEle })" class="btn lm" :data-tracking="trackingData.applyBtnEle" v-if="showApplyHelpSell">
                        申请成为帮卖团长
                    </v>
                    <v class="btn lm b" v-else>申请中</v>
                </v>
                <v class="pg" v-else-if="isHelpSell">
                    <block v-if="canRec && !hideRecommendBtn">
                        <v @tap.native="handleViewGroup" class="btn u6">去帮卖</v>
                        <v @tap.native="showRecommendHelpSellDialog($event, { path: 'recommendHelpSellDialogVisible' })" class="btn lm" data-path="recommendHelpSellDialogVisible">
                            推荐团长赚佣金
                        </v>
                    </block>
                    <v @tap.native="handleViewGroup" class="btn lm" v-else>去帮卖</v>
                </v>
                <v class="pg" v-else>
                    <v @tap.native="handleViewGroup($event, { tracking: trackingData.lookActEle })" class="btn lm" :data-tracking="trackingData.lookActEle">查看团购</v>
                </v>
                <t></t>
            </v>
            <ea isFromApplyHelpSell @close="bC" @submit="handleApplyHelpSellSubmit" :organizer="captainData" v-if="auditHelpSell"></ea>
            <en
                @close="setDataBooleanChange($event, { path: 'recommendHelpSellDialogVisible' })"
                @openRecommendHelpSellSharePanel="handleShareRecommend($event, { path: 'recommendHelpSellDialogVisible' })"
                data-path="recommendHelpSellDialogVisible"
                :owner="captainData"
                :recommendCommissionRate="recCommRate"
                :show="recommendHelpSellDialogVisible"
                v-if="recommendHelpSellDialogVisible"
            ></en>
            <eu newVersion @close="hideSharePanel" :shareParams="shareParams" :show="showSharePanel" :type="shareParams.shareScene"></eu>
            <eb @close="handleShowPublicPraise" :publicPraiseInfo="supplyRepuInfo" v-if="showPublicPraise"></eb>
            <c @close="close" :showClose="false" v-if="showXcDialog">
                <a mode="widthFix" :src="xcInfo.qrCode" vClass="ak0"></a>
                <v @tap.native="saveImg" class="akz">保存图片</v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var r = require('../../$/b8');
var i = require('../../$/a5');
var s = require('../../$/gx');
var n = require('../../$/gv');
var o = require('../../$/gw');
var l = require('../../$/ki');
var u = require('../../$/bh');
var c = (0, a._)(function (e) {
    return (0, a.b)({
        url: '/api/ktt_gateway/ws_user/mmxc_qr_code_check',
        $c: true,
        $s: true,
        data: {
            ownerUserNo: e
        }
    }).catch(a.e);
});
var h = {
    recommendBtnEle: 5333237,
    applyBtnEle: 5333236,
    lookActEle: 5333235,
    bSelfShareEle: 5580896,
    cSelfShareEle: 5581109,
    lookActSelfEle: 5580897
};
var p = {
    SELF: 1,
    HELPSELL: 2
};
var d = t(
    t({}, p.SELF, {
        label: '团长介绍'
    }),
    p.HELPSELL,
    {
        label: '帮卖介绍'
    }
);
var S = 'min-height: calc(100vh - ' + (0, a.H)().navBarHeight + 'px - 140rpx - env(safe-area-inset-bottom));';
(0, i.p)({
    mixins: [
        (function (t) {
            var { data: a, methods: r } = t;
            return e(
                {
                    data: a
                },
                r
            );
        })(r.b),
        a.gl,
        a.gf,
        a.gm,
        u.h,
        a.g0
    ],
    pageProperties: {
        page_sn: '87403',
        page_name: 'ktt_help_sell_introduce_to_c'
    },
    withTicket: true,
    data: {
        trackingData: h,
        introShowType: o.I.HELPSELL,
        SUBSCRIBE_STATUS: a.cl,
        TAB: p,
        TAB_MAP: d,
        tabList: [],
        currentTab: p.HELPSELL,
        IntroMediaType: s.I,
        isSelf: false,
        showSharePanel: false,
        isPreviewModify: false,
        $gray: {
            locationSubscribeMessage: false
        },
        captainData: {
            userName: ''
        },
        wordMouthInfo: {
            subType: 65
        },
        shareParams: {},
        captainIntroScene: '',
        MARK_OTHER_INFO: a.cp,
        isApplying: false,
        isHelpSell: false,
        recCommRate: 0,
        recommendHelpSellDialogVisible: false,
        showApplyHelpSell: false,
        canRec: false,
        textImg: [],
        supplyRepuInfo: {},
        selfTextImg: [],
        currentPlayingIdx: -1,
        hideRecommendBtn: false,
        showXcQR: false,
        xcInfo: {
            qrCode: 'https://promotion.pddpic.com/promo/ktt/wx/38b0.png.slim.png'
        },
        showXcDialog: false,
        lockSubStatusVal: '',
        FULL_HEIGHT: S
    },
    onLoad() {
        var { user_no: e, is_brand: t, avatar: a, is_preview_modify: r, intro_show_type: i, hide_recommend_btn: s } = this.$query;
        var n = +i || o.I.HELPSELL;
        this.setData({
            userNo: e,
            avatar: a,
            isBrand: t,
            isPreviewModify: r,
            introShowType: n,
            hideRecommendBtn: !!s
        });
        var l = r ? '介绍预览' : '介绍';
        switch (n) {
            case o.I.BOTH:
                this.setData({
                    tabList: [p.SELF, p.HELPSELL],
                    currentTab: p.SELF,
                    pageTitle: '团长/帮卖' + l
                });
                this.loadSelfIntroduce();
                this.loadHelpSellIntroduce();
                break;
            case o.I.SELF:
                this.setData({
                    tabList: [p.SELF],
                    currentTab: p.SELF,
                    pageTitle: '团长' + l
                });
                this.loadSelfIntroduce();
                break;
            case o.I.HELPSELL:
                this.setData({
                    tabList: [p.HELPSELL],
                    currentTab: p.HELPSELL,
                    pageTitle: '帮卖' + l
                });
                uni.setBackgroundColor({
                    backgroundColor: '#F5F5F5'
                });
                this.loadHelpSellIntroduce();
        }
        if (n !== o.I.HELPSELL) {
            this.markHasShowCount(e);
        }
    },
    onShow() {
        if (this.hasShow) {
            this.ax();
        }
    },
    markHasShowCount(e) {
        a.w
            .getStorage({
                key: '7_' + e
            })
            .then(function (t) {
                var { data: r } = void 0 === t ? {} : t;
                r++;
                a.w.setStorage({
                    key: '7_' + e,
                    data: r
                });
            })
            .catch(() => {
                a.w.setStorage({
                    key: '7_' + e,
                    data: 1
                });
            });
    },
    hideSharePanel() {
        this.setData({
            showSharePanel: false
        });
    },
    onShareAppMessage(t) {
        var { type: r } = (0, a.g)(t);
        var { user_no: i } = this.$query;
        var { currentTab: s, isSelf: n } = this;
        var l = s === p.SELF ? o.I.SELF : o.I.HELPSELL;
        var u = {
            path: a.L.helpSellIntroduceToC,
            params: {
                user_no: i,
                intro_show_type: l
            }
        };
        if (!r) {
            var c = 2;
            var h = 39;
            n || ((c = 3), (h = 20));
            r = s === p.SELF ? c : h;
        }
        return this.$share({
            type: r,
            defaultShareInfo: e(
                {
                    imageUrl: a.et,
                    title: '我发现了一个超好的商品，快来看看吧~'
                },
                u
            )
        });
    },
    initRecCommShare() {
        var { user_no: e } = this.$query;
        var { isSelf: t } = this;
        var r = {
            shareScene: 20,
            path: t ? a.L.helpSellIntroduceToC : a.L.captain,
            ownerUserNo: e,
            params: {
                user_no: e,
                paramsFromServer: ['ticket']
            }
        };
        this.setData({
            shareParams: r
        });
    },
    handleSubscribeChange(e) {
        var { captainData: t } = this;
        t.subscribed = !t.subscribed;
        this.setData({
            captainData: t
        });
    },
    initSelfShare() {
        var e = this.$query.user_no;
        var { currentTab: t, isSelf: r } = this;
        if (t === p.SELF) {
            var i = 2;
            r || (i = 3);
            this.setData({
                captainIntroScene: i
            });
            this.$prepareShare(
                {
                    cardMsgFromServer: {
                        shareScene: i,
                        ownerUserNo: e,
                        path: a.L.helpSellIntroduceToC,
                        params: {
                            user_no: e,
                            intro_show_type: o.I.SELF
                        }
                    }
                },
                i
            );
        } else {
            var s = {
                shareScene: 39,
                path: a.L.helpSellIntroduceToC,
                params: {
                    user_no: e,
                    intro_show_type: o.I.HELPSELL
                }
            };
            this.$prepareShare(
                {
                    cardMsgFromServer: s
                },
                s.shareScene
            );
            this.setData({
                shareParams: s
            });
        }
    },
    loadSelfIntroduce() {
        var { userNo: e, isPreviewModify: t } = this;
        this.$baseRequest({
            url: t ? '/api/ktt_gateway/user/setting/captain_intro/query' : '/api/ktt_gateway/user/business/captain_intro/query',
            convertToCamel: true,
            convertRequestToSnake: true,
            data: {
                userNo: e
            }
        })
            .then((r) => {
                var { textImg: i, nickname: s, position: n, isSelfVision: o, remark: l, avatar: u, mainCategory: c = [], subscribed: h } = (r || {}).result || {};
                t ? (0, a.g2)() : (this.initSelfShare(), (0, a.g4)());
                this.setData({
                    captainData: {
                        userName: s,
                        userNo: e,
                        subscribed: h,
                        position: n,
                        avatar: u,
                        mainCategory: c,
                        remark: l
                    },
                    selfTextImg: i,
                    isSelf: o
                });
                this.$impr({
                    page_el_sn: '5580892',
                    extParams: {
                        introduce_type: '团长介绍'
                    }
                });
            })
            .catch(this.catchIntroduceLoader);
    },
    loadHelpSellIntroduce() {
        var { userNo: t, isPreviewModify: r } = this;
        this.initAlbumQR();
        this.$baseRequest({
            url: r ? '/api/ktt_gateway/user/setting/supply_intro/query' : '/api/ktt_gateway/user/business/supply_intro/query',
            convertToCamel: true,
            convertRequestToSnake: true,
            data: {
                userNo: t
            }
        })
            .then((i) => {
                var {
                    result: {
                        supplyIntroDataOption: s = [],
                        textImg: n,
                        showApplyHelpSell: o,
                        applyAuditStatus: l,
                        nickname: u,
                        mainCategory: c,
                        isHelpSell: h,
                        position: p,
                        avatar: d,
                        subscribed: S,
                        recCommRate: m,
                        isSelfVision: g,
                        allowApplyHelpSellEnable: f,
                        supplyRepuInfo: _,
                        remark: y,
                        canRec: v
                    }
                } = i;
                g ? (this.initSelfShare(), (0, a.g4)()) : m && h ? (this.initRecCommShare(), (0, a.g2)()) : (0, a.g2)();
                var b = {};
                if (_ && _.marked) {
                    var { posEvalRto: L = 0, shpRto: w = 0, weightedCrtAfsRto: I = 0 } = _;
                    b.supplyRepuInfo = e(
                        e({}, _),
                        {},
                        {
                            posEvalRto: (100 * L).toFixed(1),
                            shpRto: (100 * w).toFixed(1),
                            weightedCrtAfsRto: parseFloat((100 * I).toFixed(1)),
                            isComputed: true,
                            nickname: u
                        }
                    );
                }
                this.cr(s);
                this.setData(
                    e(
                        {
                            captainData: {
                                userName: u,
                                userNo: t,
                                position: p,
                                avatar: d,
                                subscribed: S,
                                mainCategory: c,
                                remark: y
                            },
                            textImg: n,
                            isHelpSell: h,
                            recCommRate: m / 1000,
                            allowApplyHelpSellEnable: f,
                            isSelf: g,
                            isPreviewModify: r,
                            showApplyHelpSell: !r && o,
                            isApplying: !r && 0 === l,
                            canRec: v
                        },
                        b
                    )
                );
                this.$impr({
                    page_el_sn: '5580892',
                    extParams: {
                        introduce_type: '帮卖介绍'
                    }
                });
                this.addRecImpr();
            })
            .catch(this.catchIntroduceLoader);
    },
    addRecImpr() {
        var { isHelpSell: e, recCommRate: t, hideRecommendBtn: a, showRecEntry: r } = this;
        if (e && t && !a && r) {
            this.$impr({
                page_el_sn: h.recommendBtnEle
            });
        }
    },
    getShowHelpSellAlbumQR: function () {
        var that = this;
        return (0, a.f)(
            (0, a.o)(
                function () {
                    return (0, a.f)(that.getCloudStorage(71));
                },
                function () {
                    return null;
                }
            )
        );
    },
    initAlbumQR: (0, a._)(function () {
        var e;
        var t;
        var that = this;
        var { isSelf: i } = that;
        return (0, a.D)(function () {
            if (i) {
                that.setData({
                    isSelf: true
                });
                return (0, a.A)(l.c, function (t) {
                    return (0, a.D)(function () {
                        if (null === (e = null == t ? void 0 : t.result) || void 0 === e ? void 0 : e.isMmxcUser) {
                            return (0, a.f)(that.getShowHelpSellAlbumQR(), function (e) {
                                that.setData({
                                    hasRegisteredAlbum: true,
                                    showXcQR: e
                                });
                                that.initXcHelpSellShareInfo();
                            });
                        }
                    });
                });
            }
            var s = that.$query.user_no;
            return (0, a.D)(function () {
                if (s) {
                    return (0, a.f)(c(s), function (e) {
                        if (null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.canShow) {
                            that.initXcHelpSellShareInfo();
                            that.setData({
                                showXcQR: true
                            });
                        }
                    });
                }
            });
        });
    }),
    initXcHelpSellShareInfo: (0, a._)(function () {
        var t;
        var r;
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.jc),
                        {},
                        {
                            data: {
                                shareScene: 83,
                                shareType: 1,
                                ownerUserNo: that.$query.user_no
                            }
                        }
                    )
                )
                .catch(a.e),
            function (e) {
                if (null === (t = null == e ? void 0 : e.result) || void 0 === t ? void 0 : t.imageUrl) {
                    that.setData({
                        xcInfo: {
                            qrCode: null === (r = null == e ? void 0 : e.result) || void 0 === r ? void 0 : r.imageUrl
                        }
                    });
                }
            }
        );
    }),
    catchIntroduceLoader: (0, a._)(function (e) {
        var that = this;
        return (function () {
            if (e && [44012, 44013].includes(e.error_code)) {
                return (0, a.f)(
                    (0, a.aj)({
                        title: 44012 === e.error_code ? '抱歉该介绍仅' + (that.currentTab === p.SELF ? '普通团员（非帮卖）' : '团长') + '可见~' : '团长尚未发布介绍页',
                        duration: 1000
                    }),
                    function () {
                        that.$query.need_back
                            ? (0, a.dy)()
                            : (0, a.dz)({
                                  url: a.L.captain,
                                  params: {
                                      user_no: that.$query.user_no
                                  }
                              });
                    }
                );
            }
        })();
    }),
    handleTabSelect(e) {
        var { value: t } = (0, a.g)(e);
        if (t !== this.currentTab) {
            this.setData({
                currentTab: t
            });
            this.initSelfShare();
        }
    },
    handlePreviewPoster(e) {
        var { textImg: t, selfTextImg: r, currentTab: i } = this;
        var { src: n } = (0, a.g)(e);
        a.w.previewImage({
            current: (0, a.$)(n),
            urls: (i === p.SELF ? r : t)
                .filter((e) => e.type === s.I.POSTER)
                .map((e) => e.contentList[0])
                .map(a.$)
        });
    },
    handlePreviewImage(e) {
        var { textImg: t, selfTextImg: r, currentTab: i } = this;
        var { src: s, index: n } = (0, a.g)(e);
        a.w.previewImage({
            current: (0, a.$)(s),
            urls: (i === p.SELF ? r : t)[n].contentList.map(a.$)
        });
    },
    playEnded(e) {
        this.setData({
            currentPlayingIdx: -1
        });
    },
    playVideo(e) {
        var t = (0, a.g)(e, 'idx') || 0;
        this.setData({
            currentPlayingIdx: t
        });
    },
    handleToEdit() {
        var { currentTab: e } = this;
        (0, a.dz)({
            url: e === p.SELF ? a.L.selfIntroduceSet : a.L.helpSellIntroduce,
            params: {
                user_no: this.$query.user_no,
                is_brand: this.isBrand
            }
        });
    },
    handleShare() {
        this.setData({
            showSharePanel: true
        });
    },
    handleViewGroup(e) {
        var t = (0, a.go)() || {};
        var { tracking: r } = (0, a.g)(e);
        if (r) {
            this.$click({
                page_el_sn: r
            });
        }
        [a.f2.page_name, a.f1.page_name].indexOf((0, a.k)(t, 'pageProperties.page_name')) > -1
            ? (0, a.dy)()
            : (0, a.O)({
                  url: a.L.captain,
                  params: {
                      user_no: this.$query.user_no
                  }
              });
    },
    handleSubmit: (0, a._)(function () {
        var that = this;
        var { allowApplyHelpSellEnable: r, recCommRate: i, textImg: s, selfTextImg: o, currentTab: l } = that;
        var [u, c, h] =
            l === p.SELF
                ? [
                      '/api/ktt_gateway/user/setting/captain_intro/modify',
                      {
                          introStatus: n.E.COMPLETE,
                          textImg: o
                      },
                      that.loadSelfIntroduce
                  ]
                : [
                      '/api/ktt_gateway/user/setting/supply_intro/modify',
                      e(
                          e(
                              {
                                  allowApplyHelpSellEnable: r
                              },
                              that.cq()
                          ),
                          {},
                          {
                              recCommRate: Math.round(1000 * i),
                              supplyIntroStatus: n.E.COMPLETE,
                              textImg: s
                          }
                      ),
                      that.loadHelpSellIntroduce
                  ];
        return (0, a.f)(
            that
                .$baseRequest({
                    url: u,
                    convertToCamel: true,
                    convertRequestToSnake: true,
                    data: c
                })
                .catch(a.e),
            function (e) {
                if (e && e.result) {
                    (0, a.h)({
                        title: '发布成功'
                    });
                    that.setData({
                        isPreviewModify: false
                    });
                    if (h) {
                        h();
                    }
                }
            }
        );
    }),
    showRecommendHelpSellDialog(e) {
        this.$click({
            page_el_sn: h.recommendBtnEle
        });
        this.setDataBooleanChange(e);
    },
    handleApplyHelpSellSubmit() {
        this.setData({
            showApplyHelpSell: false,
            isApplying: true
        });
    },
    handleShareRecommend(e) {
        this.setDataBooleanChange(e);
        this.setData({
            showSharePanel: true
        });
    },
    handleImpr(e) {
        var { sn: t, sn2: r } = (0, a.g)(e);
        this.$impr({
            page_el_sn: t
        });
        if (r) {
            this.$impr({
                page_el_sn: r
            });
        }
    },
    handleShowPublicPraise() {
        this.setData({
            showPublicPraise: !this.showPublicPraise
        });
    },
    handleQrClick() {
        this.setData({
            showXcDialog: true
        });
    },
    close() {
        this.setData({
            showXcDialog: false
        });
    },
    saveImg() {
        var {
            xcInfo: { qrCode: e }
        } = this;
        (0, a.Q)(e, {
            successToast: '图片已保存至相册'
        })
            .then(() => {
                this.setData({
                    showXcDialog: false
                });
            })
            .catch(a.e);
    }
});
</script>
<style>
page {
    background-color: #f5f5f5;
}
.g10 {
    background-color: rgba(0, 0, 0, 0.03);
    height: 1px;
    margin: 0rpx 32rpx 8rpx;
    width: 686rpx;
}
.f8f {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 34rpx 24rpx;
}
.f8f .g11 {
    align-items: flex-start;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    max-width: 530rpx;
}
.f8f .g11 .oj {
    align-items: center;
    display: flex;
    flex-direction: row;
}
.f8f .g11 .oj .om {
    color: #151516;
    display: inline-block;
    font-size: 32rpx;
    font-weight: 600;
    line-height: 32rpx;
    max-width: 504rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.f8f .g11 .oj .adj {
    height: 32rpx;
    margin-left: 4rpx;
    margin-top: -2rpx;
    width: 56rpx;
}
.f8f .g11 .c0j {
    align-items: center;
    display: flex;
    justify-content: flex-start;
    margin-top: 16rpx;
}
.f8f .g11 .c0j .c0k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cc20.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #9c9c9c;
    height: 27rpx;
    margin-right: 4rpx;
    width: 26rpx;
}
.f8f .g11 .c0j .d4 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 32rpx;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.g12 .oc {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    height: 56rpx;
    justify-content: center;
    padding: 0 16rpx;
    right: 32rpx;
    top: 34rpx;
    width: 124rpx;
}
.g12 .oc.j5 {
    font-size: 24rpx;
    font-weight: 400;
    height: 44rpx;
    line-height: 24rpx;
    width: 108rpx;
}
.g12 .oc.ee .co1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8c72.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 20rpx;
    margin-right: 4rpx;
    width: 20rpx;
}
.g12 .oc.co2 {
    opacity: 0.3;
    padding: 10rpx 16rpx;
}
.w_ {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 10;
}
.w_ .tab-item {
    display: flex;
    flex: 1;
    justify-content: center;
}
.w_ .a97 {
    color: #58595b;
    font-size: 32rpx;
    height: 96rpx;
    line-height: 96rpx;
    position: relative;
}
.w_ .a97::after {
    bottom: 0;
    content: '';
    display: block;
    height: 2px;
    left: 0;
    position: absolute;
    right: 0;
}
.w_ .a97.lz {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
.w_ .a97.lz::after {
    background-color: var(--theme-color-green, #07c160);
}
.g13 {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.g1_ {
    padding: 32rpx 24rpx 24rpx;
}
.g1_ .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    margin-bottom: 16rpx;
    text-align: center;
}
.g1_ .buj {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.g1_ .g1- {
    color: #666;
    font-size: 28rpx;
    line-height: 44rpx;
    min-width: 476rpx;
    text-align: justify;
    white-space: nowrap;
}
.g1_ .g2a {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
    padding-left: 40rpx;
}
.g1_ .g2a .g2b {
    display: block;
    height: 84rpx;
    margin-bottom: 8rpx;
    width: 84rpx;
}
.g1_ .g2a {
    color: #9c9c9c;
    font-size: 20rpx;
    line-height: 20rpx;
    text-align: center;
}
.g1_ .g2c {
    padding-right: 14rpx;
}
.aiy {
    background-color: #fff;
}
.aiy.e0o {
    margin-bottom: 0;
}
.aiy.a3z {
    background-image: linear-gradient(180deg, #fff7e0, rgba(255, 251, 230, 0) 248rpx, #fff);
    border: 1px solid #fff;
}
.aiy:not(.g2d) {
    border-radius: 16rpx;
    margin: 20rpx 24rpx;
}
.aiy {
    margin-bottom: 16rpx;
}
.esu {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 32rpx;
    padding: 24rpx 0 30rpx;
}
.esu::after,
.esu::before {
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 40rpx;
    margin: 0 8rpx 4rpx;
    width: 28rpx;
}
.esu::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/aafb.png.slim.png');
}
.esu::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0e07.png.slim.png');
}
.c0z {
    align-items: center;
    justify-content: space-between;
    padding: 32rpx 24rpx 8rpx;
}
.c0z,
.c0z .bhv {
    display: flex;
    flex-wrap: nowrap;
}
.c0z .bhv {
    overflow: hidden;
}
.c0z .bhv .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 72rpx;
    margin-right: 16rpx;
    width: 72rpx;
}
.c0z .bhv .amt {
    color: #333;
    font-size: 30rpx;
    font-weight: 700;
    margin: auto 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c0z .g12 {
    margin-left: 40rpx;
}
.g2e {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
    padding: 32rpx;
    text-align: center;
}
.a3z .p3 {
    padding: 0 24rpx 32rpx;
}
.a3z .p3 .t:nth-child(1) {
    margin-top: 0;
}
.a3z .p3 .t {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 28rpx;
    margin-top: 64rpx;
}
.a3z .p3 .b9a {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    line-height: 1;
    padding-top: 32rpx;
}
.a3z .p3 .b9a .b9b:nth-child(1),
.a3z .p3 .b9a .b9b:nth-child(2) {
    margin-top: 0;
}
.a3z .p3 .b9a .b9b:nth-child(3n) {
    flex: 1;
    margin-top: 0;
    width: 162rpx;
}
.a3z .p3 .b9a .b9b {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 48rpx;
    width: 234rpx;
}
.a3z .p3 .b9a .ll {
    color: #151516;
    font-family: ktt-number;
    font-size: 32rpx;
    margin-right: 4rpx;
}
.a3z .p3 .b9a .b9c {
    margin-bottom: 20rpx;
}
.e0o .c10 {
    border-radius: 16rpx;
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 24rpx;
}
.e0o .g2f {
    margin-bottom: 32rpx;
    word-break: break-all;
}
.e0o .g2f .b7 {
    white-space: pre-wrap;
}
.e0o .g2f:last-child {
    margin-bottom: 0;
}
.e0o .g2g {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-bottom: 28rpx;
}
.e0o .iw {
    height: 470rpx;
    width: 100%;
}
.e0o .f9 {
    background-color: rgba(7, 193, 96, 0.12);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-block;
    font-size: 24rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin: 0 16rpx 16rpx 0;
    padding: 0 4rpx;
    width: auto;
}
.e0o .g2h {
    border-radius: 8rpx;
    width: 100%;
}
.e0o .g2i,
.e0o .g2j {
    border-radius: 8rpx;
    display: block;
    height: 204rpx;
    width: 204rpx;
}
.e0o .g2i {
    margin-bottom: 16rpx;
}
.e0o.g2d .g2i,
.e0o.g2d .g2j {
    height: 222rpx;
    width: 222rpx;
}
.ha {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 10;
}
.ha .pg {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx;
}
.ha .btn {
    align-items: center;
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    display: flex;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 86rpx;
    margin: 0;
    padding: 0;
}
.ha .btn::after {
    border: none;
}
.ha .btn.b {
    opacity: 0.5;
}
.ha .u6 {
    background-color: #fff;
    color: var(--theme-color-green, #07c160);
    margin-right: 24rpx;
}
.ha .lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.edm,
.g2k {
    height: 70rpx;
}
.edm {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    padding: 0 32rpx;
}
.ak0 {
    display: block;
}
.ak0,
.akz {
    border-radius: 12rpx;
    width: 630rpx;
}
.akz {
    align-items: center;
    background: #07c160;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    margin-top: 24rpx;
    text-align: center;
}
.dy {
    background: linear-gradient(#fff, hsla(0, 0%, 100%, 0));
    min-height: 132rpx;
    padding: 40rpx 24rpx 0;
}
.dy .b9i {
    color: #9c9c9c;
    display: flex;
    flex-direction: row;
    font-size: 22rpx;
    line-height: 30rpx;
    padding-left: 8rpx;
    width: 682rpx;
}
.dy .b9i .bsk {
    border-radius: 8rpx;
    height: 80rpx;
    margin-right: 16rpx;
    width: 80rpx;
}
.dy .b9i .b9j {
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.dy .b9i .b9k {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 586rpx;
}
.dy .b9i .b9l {
    align-items: center;
    display: flex;
    margin-top: 10rpx;
}
.dy .b9i .b9l .b9m {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-right: 8rpx;
    padding: 4rpx 8rpx;
}
.dy .b9n {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 40rpx;
}
.dy .b9n .b9o {
    height: 76rpx;
    justify-content: space-between;
    padding: 2rpx 24rpx 0;
}
.dy .b9n .b9o,
.dy .b9n .b9o .a81,
.dy .b9n .b9o .a81 .b9p {
    align-items: center;
    display: flex;
}
.dy .b9n .b9o .a81 .b9p {
    margin-right: 24rpx;
}
.dy .b9n .b9o .a81 .b9p:last-child {
    margin-right: 0;
}
.dy .b9n .b9o .a81 .b9p .gq {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 28rpx;
}
.dy .b9n .b9o .a81 .b9p .gq text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
    line-height: 1;
}
.dy .b9n .b9o .a81 .b9p .b9q {
    color: rgba(0, 0, 0, 0.66);
    font-size: 22rpx;
    line-height: 1;
}
.dy .b9n.b9r {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/88da.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    border-bottom: none;
    border-radius: 16rpx;
    height: 162rpx;
    width: 100%;
}
.dy .b9n.b9r .a3s {
    height: 32rpx;
    width: auto;
}
.dy .b9n.b9r .bww {
    align-items: center;
    display: flex;
    height: 86rpx;
    padding: 0 24rpx;
}
.dy .b9n.b9r .bww .b9t {
    align-items: center;
    color: rgba(0, 0, 0, 0.66);
    display: flex;
    flex-grow: 1;
    font-size: 24rpx;
    line-height: 28rpx;
    margin-left: 12rpx;
}
.dy .b9n.b9r .bww .b9t text {
    color: #151516;
    font-family: ktt-number;
    font-size: 28rpx;
}
.dy .b9n.b9r .bww .b9t .q3 {
    height: 28rpx;
    margin-right: 4rpx;
    width: 28rpx;
}
.dy .b9n.b9r .bww .a8z {
    flex-grow: 1;
    height: 28rpx;
}
</style>
