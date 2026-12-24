<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="activity-section" v-if="false">
            <v class="dah nr">
                <v class="right">
                    <v class="dai">
                        <v class="b3l">
                            <v>{{ '个人主页' }}</v>
                            <v @tap.native.stop.prevent="openActivitySelector" class="dao" v-if="activityData.activityNo">更换团购</v>
                        </v>
                        <v class="b3n">{{ type === LINK_TYPE.OUT_H5_LINK ? '支持站内跳转H5页面落地页对应团详页' : '支持站外一键跳转具体团购详情页' }}</v>
                    </v>
                    <v class="daj">
                        <v class="dak" v-if="activityData.activityNo">
                            <j class="s7" :src="activityData.activityCover"></j>
                            <v class="right">
                                <v class="j2">{{ activityData.activityTitle }}</v>
                            </v>
                        </v>
                        <v @tap.native="openActivitySelector" class="dak a9p" v-else>
                            <v class="dap"></v>
                            <v class="acs">添加团购</v>
                        </v>
                    </v>
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="captain-section" v-if="false">
            <v class="dah nr">
                <v class="right">
                    <v class="dai">
                        <v class="b3l">{{ '个人主页' }}</v>
                        <v class="b3n">支持站外一键跳转个人主页</v>
                    </v>
                    <v class="daj">
                        <v class="dak" v-if="captainData.userNo">
                            <j class="h" imgClass="g3" :src="captainData.avatar"></j>
                            <v class="right">
                                <v class="j2">{{ captainData.nickName }}</v>
                                <v class="c06" v-if="captainData.followerCount || captainData.orderCount">
                                    <v class="hkb" v-if="captainData.followerCount">
                                        成员 {{ captainData.followerCount }}
                                        <text class="ka" v-if="captainData.followerCount >= 10 && !isSelf && !isAdmin">+</text>
                                    </v>
                                    <block v-if="captainData.orderCount">
                                        <v class="_w"></v>
                                        <v class="hka">
                                            跟团人次 {{ captainData.orderCount }}
                                            <text class="ka" v-if="captainData.orderCount >= 10 && !isSelf && !isAdmin">+</text>
                                        </v>
                                    </block>
                                </v>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
        </block>
        <r style="display: contents">
            <el
                usePlace
                :title="schemeData.scheme ? PROMO_SCENE_TEXT[promoScene + '' + (type || '')] : TITLE_NO_SCHEME_MAP[type] ? TITLE_NO_SCHEME_MAP[type] : '创建推广链接'"
            ></el>
            <v class="promo-link-create">
                <v class="dad">
                    <v class="dah dal" v-if="schemeData.scheme">
                        <v class="apm"></v>
                        <v class="cvo">{{ type === LINK_TYPE.GROUP_PASSWORD ? '团口令' : '链接' }}生成成功</v>
                        <v :class="'dam ' + (type === LINK_TYPE.GROUP_PASSWORD ? 'dan' : '')">
                            <v class="h9" v-if="schemeData.schemeName">
                                <v class="left">{{ type === LINK_TYPE.GROUP_PASSWORD ? '团口令内容' : '链接内容' }}</v>
                                <v class="right">{{ (type === LINK_TYPE.OUT_H5_LINK ? 'H5落地页 ' : '') + schemeData.schemeName }}</v>
                            </v>
                            <v class="h9">
                                <v class="left">{{ type === LINK_TYPE.GROUP_PASSWORD ? '团口令' : '链接' }}</v>
                                <v @tap.native="copyScheme" class="right ve">{{ schemeData.scheme }}</v>
                            </v>
                            <v class="h9">
                                <v class="left">有效期至</v>
                                <v class="right">{{ schemeData.dateText }}</v>
                            </v>
                        </v>
                    </v>
                    <block v-else>
                        <v class="dah nr" v-if="promoScene === PROMO_SCENE.WORK_WECHAT">
                            <v class="right">
                                <v class="dai">
                                    <v class="b3l">{{ PROMO_SCENE_TEXT[promoScene + '' + (type || '')] }}</v>
                                    <v class="b3n">支持站外一键跳转含企微二维码的页面</v>
                                </v>
                                <v class="daq">
                                    <cr
                                        anti
                                        noProcessUrl
                                        addBgImg="https://promotion.pddpic.com/promo/ktt/wx/51a7.png.slim.png"
                                        @onImgChange="handleImgChange"
                                        :data="workWechatData"
                                        :itemHeight="212"
                                        :itemWidth="212"
                                    ></cr>
                                    <v class="v1">仅支持上传企业微信个人二维码</v>
                                </v>
                                <v class="dar">
                                    <v class="das"></v>
                                    <v class="cpu">
                                        链接落地页
                                        <text>(效果预览)</text>
                                    </v>
                                    <v class="dat">
                                        <v class="aiy" v-if="captainData.userNo">
                                            <j class="h" :src="captainData.avatar"></j>
                                            <v class="j2">
                                                <v class="dau">{{ captainData.nickName }}</v>
                                                邀请你
                                            </v>
                                            <v class="dl">长按识别二维码，添加团长企业微信</v>
                                            <v class="bar" v-if="workWechatData.url">
                                                <a :src="workWechatData.url"></a>
                                            </v>
                                            <v class="bar" v-else>尚未上传</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <v v-if="type === LINK_TYPE.OUT_H5_LINK || type === LINK_TYPE.GROUP_PASSWORD">
                            <v class="dae">
                                <v class="t">{{ type === LINK_TYPE.GROUP_PASSWORD ? '团口令' : 'H5落地页' }}</v>
                                <v class="h1">{{ type === LINK_TYPE.GROUP_PASSWORD ? '复制团口令至外部渠道，支持个人主页/团购页' : '支持站内跳转H5页面对应个人主页/团购页' }}</v>
                            </v>
                            <v class="daf">
                                <v class="dag">
                                    <m
                                        @tap.native="switchPromoScene($event, { promoScene: PROMO_SCENE.CAPTAIN })"
                                        :data-promo-scene="PROMO_SCENE.CAPTAIN"
                                        :select="promoScene === PROMO_SCENE.CAPTAIN"
                                        style="width: 36rpx; height: 36rpx"
                                    ></m>
                                </v>
                                <!-- parse <template is="captain-section" :data="{title:'个人主页',promoScene:promoScene,type:type,captainData:captainData,isSelf:isSelf,isAdmin:isAdmin}" v-if="promoScene===PROMO_SCENE.CAPTAIN"></template> -->
                                <block name="captain-section" v-if="promoScene === PROMO_SCENE.CAPTAIN">
                                    <v class="dah nr">
                                        <v class="right">
                                            <v class="dai">
                                                <v class="b3l">{{ '个人主页' }}</v>
                                                <v class="b3n">支持站外一键跳转个人主页</v>
                                            </v>
                                            <v class="daj">
                                                <v class="dak" v-if="captainData.userNo">
                                                    <j class="h" imgClass="g3" :src="captainData.avatar"></j>
                                                    <v class="right">
                                                        <v class="j2">{{ captainData.nickName }}</v>
                                                        <v class="c06" v-if="captainData.followerCount || captainData.orderCount">
                                                            <v class="hkb" v-if="captainData.followerCount">
                                                                成员 {{ captainData.followerCount }}
                                                                <text class="ka" v-if="captainData.followerCount >= 10 && !isSelf && !isAdmin">+</text>
                                                            </v>
                                                            <block v-if="captainData.orderCount">
                                                                <v class="_w"></v>
                                                                <v class="hka">
                                                                    跟团人次 {{ captainData.orderCount }}
                                                                    <text class="ka" v-if="captainData.orderCount >= 10 && !isSelf && !isAdmin">+</text>
                                                                </v>
                                                            </block>
                                                        </v>
                                                    </v>
                                                </v>
                                            </v>
                                        </v>
                                    </v>
                                </block>
                                <v @tap.native="switchPromoScene($event, { promoScene: PROMO_SCENE.CAPTAIN })" class="dah" :data-promo-scene="PROMO_SCENE.CAPTAIN" v-else>
                                    <v class="right">
                                        <v class="dai">
                                            <v class="b3l">个人主页</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                            <v class="b3q"></v>
                            <v class="daf">
                                <v class="dag">
                                    <m
                                        @tap.native="switchPromoScene($event, { promoScene: PROMO_SCENE.ACTIVITY })"
                                        :data-promo-scene="PROMO_SCENE.ACTIVITY"
                                        :select="promoScene === PROMO_SCENE.ACTIVITY"
                                        style="width: 36rpx; height: 36rpx"
                                    ></m>
                                </v>
                                <!-- parse <template is="activity-section" :data="{title:'团购页',promoScene:promoScene,type:type,activityData:activityData,LINK_TYPE:LINK_TYPE}" v-if="promoScene===PROMO_SCENE.ACTIVITY"></template> -->
                                <block name="activity-section" v-if="promoScene === PROMO_SCENE.ACTIVITY">
                                    <v class="dah nr">
                                        <v class="right">
                                            <v class="dai">
                                                <v class="b3l">
                                                    <v>{{ '个人主页' }}</v>
                                                    <v @tap.native.stop.prevent="openActivitySelector" class="dao" v-if="activityData.activityNo">更换团购</v>
                                                </v>
                                                <v class="b3n">{{ type === LINK_TYPE.OUT_H5_LINK ? '支持站内跳转H5页面落地页对应团详页' : '支持站外一键跳转具体团购详情页' }}</v>
                                            </v>
                                            <v class="daj">
                                                <v class="dak" v-if="activityData.activityNo">
                                                    <j class="s7" :src="activityData.activityCover"></j>
                                                    <v class="right">
                                                        <v class="j2">{{ activityData.activityTitle }}</v>
                                                    </v>
                                                </v>
                                                <v @tap.native="openActivitySelector" class="dak a9p" v-else>
                                                    <v class="dap"></v>
                                                    <v class="acs">添加团购</v>
                                                </v>
                                            </v>
                                        </v>
                                    </v>
                                </block>
                                <v @tap.native="switchPromoScene($event, { promoScene: PROMO_SCENE.ACTIVITY })" class="dah" :data-promo-scene="PROMO_SCENE.ACTIVITY" v-else>
                                    <v class="right">
                                        <v class="dai">
                                            <v class="b3l">团购页</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                        <!-- parse <template is="captain-section" :data="title:PROMO_SCENE_TEXT[ promoScene+''+(type||'') ],promoScene:promoScene,type:type,captainData:captainData,isSelf:isSelf,isAdmin:isAdmin" v-else-if="promoScene===PROMO_SCENE.CAPTAIN"></template> -->
                        <block name="captain-section" v-if="false" v-else-if="promoScene === PROMO_SCENE.CAPTAIN">
                            <v class="dah nr">
                                <v class="right">
                                    <v class="dai">
                                        <v class="b3l">{{ '个人主页' }}</v>
                                        <v class="b3n">支持站外一键跳转个人主页</v>
                                    </v>
                                    <v class="daj">
                                        <v class="dak" v-if="captainData.userNo">
                                            <j class="h" imgClass="g3" :src="captainData.avatar"></j>
                                            <v class="right">
                                                <v class="j2">{{ captainData.nickName }}</v>
                                                <v class="c06" v-if="captainData.followerCount || captainData.orderCount">
                                                    <v class="hkb" v-if="captainData.followerCount">
                                                        成员 {{ captainData.followerCount }}
                                                        <text class="ka" v-if="captainData.followerCount >= 10 && !isSelf && !isAdmin">+</text>
                                                    </v>
                                                    <block v-if="captainData.orderCount">
                                                        <v class="_w"></v>
                                                        <v class="hka">
                                                            跟团人次 {{ captainData.orderCount }}
                                                            <text class="ka" v-if="captainData.orderCount >= 10 && !isSelf && !isAdmin">+</text>
                                                        </v>
                                                    </block>
                                                </v>
                                            </v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </block>
                        <!-- parse <template is="activity-section" :data="title:PROMO_SCENE_TEXT[ promoScene+''+(type||'') ],promoScene:promoScene,type:type,activityData:activityData,LINK_TYPE:LINK_TYPE" v-else-if="promoScene===PROMO_SCENE.ACTIVITY"></template> -->
                        <block name="activity-section" v-if="false" v-else-if="promoScene === PROMO_SCENE.ACTIVITY">
                            <v class="dah nr">
                                <v class="right">
                                    <v class="dai">
                                        <v class="b3l">
                                            <v>{{ '个人主页' }}</v>
                                            <v @tap.native.stop.prevent="openActivitySelector" class="dao" v-if="activityData.activityNo">更换团购</v>
                                        </v>
                                        <v class="b3n">{{ type === LINK_TYPE.OUT_H5_LINK ? '支持站内跳转H5页面落地页对应团详页' : '支持站外一键跳转具体团购详情页' }}</v>
                                    </v>
                                    <v class="daj">
                                        <v class="dak" v-if="activityData.activityNo">
                                            <j class="s7" :src="activityData.activityCover"></j>
                                            <v class="right">
                                                <v class="j2">{{ activityData.activityTitle }}</v>
                                            </v>
                                        </v>
                                        <v @tap.native="openActivitySelector" class="dak a9p" v-else>
                                            <v class="dap"></v>
                                            <v class="acs">添加团购</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </block>
                </v>
                <t deltaHeight="138"></t>
                <v class="fe">
                    <v class="by5" v-if="schemeData.scheme">
                        <v @tap.native="copyScheme" class="daw">复制{{ type === LINK_TYPE.GROUP_PASSWORD ? '团口令' : '链接' }}</v>
                    </v>
                    <v class="by5" v-else>
                        <v @tap.native="goNext" class="daw">{{ type === LINK_TYPE.GROUP_PASSWORD ? '生成团口令' : '生成链接' }}</v>
                    </v>
                    <t></t>
                </v>
            </v>
            <p slow @close="closeActivitySelector" :show="showActivitySelector" title="选择团购">
                <v class="dax" slot="body">
                    <v class="aea">
                        <cq
                            backStyle="background-color: rgba(0,0,0,0.03);"
                            @onSearch="handleSearch"
                            externalClass="cp3"
                            placeholder="搜索团购名称/关键词"
                            placeholderStyle="color: #9C9C9C"
                            :searchValue="searchValue"
                        ></cq>
                    </v>
                    <v class="a9p" v-if="activityList.length <= 0 && !actHasMore">
                        <v class="bl4"></v>
                        <v class="acs">没有找到相关团购</v>
                    </v>
                    <scroll-view scrollY class="acj" v-else>
                        <s @loadMore="loadMoreActivity" :hasMore="actHasMore" noMoreText="">
                            <v
                                @tap.native="selectAct($event, { activityNo: item.activityNo })"
                                class="mw"
                                :data-activity-no="item.activityNo"
                                v-for="(item, index) in activityList"
                                :key="index"
                            >
                                <m :select="item.activityNo === selectedActicityNo"></m>

                                <v class="item">
                                    <j class="e_" :src="item.activityCover"></j>
                                    <v class="gn">
                                        <v class="apx">
                                            <v class="j2">{{ item.activityTitle }}</v>
                                        </v>
                                        <v class="x1">
                                            <v class="m2" v-if="item.hasValidScheme">近30天生成过链接</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </s>
                    </scroll-view>
                    <v class="pg">
                        <v @tap.native="confirmAct" class="btn">确定</v>
                        <t></t>
                    </v>
                </v>
            </p>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var a = require('../../../@babel/runtime/a');
var e = require('../../../c');
var i = require('../../$/a5');
var r = require('../../c');
var s = require('../../$/jp');
var c = {
    url: '/api/ktt_gateway/qr_code/analysis',
    $c: true,
    $e: true,
    $s: true
};
var o = a({}, r.a.GROUP_PASSWORD, '创建团口令');
(0, i.p)({
    pageProperties: r.cr,
    data: {
        PROMO_SCENE: r.P,
        TITLE_NO_SCHEME_MAP: o,
        PROMO_SCENE_TEXT: a(
            a(
                a(
                    a(
                        a(a(a({}, r.P.CAPTAIN, '个人主页推广链接'), '' + r.P.ACTIVITY + r.a.COMMON, '团购页推广链接'), r.P.WORK_WECHAT, '添加企微页推广链接'),
                        '' + r.P.ACTIVITY + r.a.OUT_H5_LINK,
                        'H5落地页推广链接'
                    ),
                    '' + r.P.CAPTAIN + r.a.OUT_H5_LINK,
                    'H5落地页推广链接'
                ),
                '' + r.P.CAPTAIN + r.a.GROUP_PASSWORD,
                '创建团口令'
            ),
            '' + r.P.ACTIVITY + r.a.GROUP_PASSWORD,
            '创建团口令'
        ),
        promoScene: r.P.ALL,
        userInfo: {
            userNo: ''
        },
        schemeData: {},
        showActivitySelector: false,
        showPositionPanel: false,
        captainData: {},
        activityData: {},
        workWechatData: {},
        actHasMore: true,
        actLoading: false,
        activityList: [],
        LINK_TYPE: r.a,
        type: r.a.COMMON,
        selectedActicityNo: '',
        searchValue: ''
    },
    page: 1,
    pending: false,
    onLoad() {
        var a = parseInt(this.$query.promo_scene, 10);
        var i = this.$query.type || '';
        this.setData({
            promoScene: a,
            type: +i
        });
        if (+i === r.a.OUT_H5_LINK || a !== r.P.ACTIVITY) {
            var c = (0, e.ae)();
            var o = (0, e.h8)() || {};
            this.$baseRequest(
                t(
                    t({}, s.p),
                    {},
                    {
                        data: {
                            userNo: o.userNo || c
                        }
                    }
                )
            )
                .then((a) => {
                    this.setData({
                        captainData: t(
                            {
                                userNo: c
                            },
                            a.result || {}
                        )
                    });
                })
                .catch(e.e);
        }
    },
    copyScheme() {
        (0, e.P)({
            data: this.schemeData.scheme
        });
    },
    goNext: (0, e.t)(
        (0, e._)(function () {
            var a = false;
            var that = this;
            var { promoScene: s, activityData: c, workWechatData: o, type: n, userInfo: h } = that;
            var u = {
                scene: s
            };
            if (s !== r.P.ACTIVITY || c.activityNo) {
                if (s !== r.P.WORK_WECHAT || o.url) {
                    that.$showLoading({
                        title: (n === r.a.GROUP_PASSWORD ? '团口令' : '链接') + '生成中',
                        mask: true
                    });
                    return (0, e.d)(
                        function () {
                            if (s !== r.P.ACTIVITY) {
                                return (function () {
                                    if (s === r.P.WORK_WECHAT) {
                                        return (0, e.f)(
                                            that
                                                .$generalSharePoster({
                                                    data: {
                                                        shareScene: 102,
                                                        mainImgUrl: that.workWechatData.url
                                                    }
                                                })
                                                .catch(e.e),
                                            function (t) {
                                                var r = (0, e.k)((t = t || {}), 'result.imageUrl');
                                                if (!r) {
                                                    that.$hideLoading();
                                                    that.$showToast({
                                                        title: '链接生成失败，请重试'
                                                    });
                                                    return void (a = true);
                                                }
                                                (0, e.c5)(u, 'params.img_url', r);
                                            }
                                        );
                                    }
                                    if (s === r.P.CAPTAIN && n === r.a.GROUP_PASSWORD) {
                                        (0, e.c5)(u, 'params.user_no', that.$getCurrentUserNo());
                                    }
                                })();
                            }
                            (0, e.c5)(u, 'params.activity_no', c.activityNo);
                        },
                        function (r) {
                            if (a) {
                                return r;
                            }
                            if (n) {
                                (0, e.c5)(u, 'type', n);
                            }
                            (0, e.c5)(u, 'params._x_ref_share_src', 'promo-link-create');
                            (0, e.c5)(u, 'params.ref_share_user_no', h.userNo);
                            that.$baseRequest(
                                t(
                                    t({}, e.ad),
                                    {},
                                    {
                                        data: u
                                    }
                                )
                            )
                                .then((t) => {
                                    var a = (0, e.k)(t, 'result.scheme') || '';
                                    if (a) {
                                        that.$hideLoading();
                                        var r = (0, e.k)(t, 'result.serverTime') || '';
                                        var s = (0, e.k)(t, 'result.expiredAt') || '';
                                        that.setSuccessData(a, s, r);
                                    }
                                })
                                .catch(() => {
                                    that.$hideLoading();
                                });
                        }
                    );
                }
                that.$showToast({
                    title: '请添加企业微信二维码',
                    mask: true
                });
            } else {
                that.$showToast({
                    title: '请添加团购',
                    mask: true
                });
            }
        }),
        1000
    ),
    setSuccessData(t, a, i) {
        this.$eventChannel.emit(302);
        var s = '';
        switch (this.promoScene) {
            case r.P.CAPTAIN:
                s = this.captainData.nickName + '的个人主页';
                break;
            case r.P.ACTIVITY:
                s = this.activityData.activityTitle;
                break;
            case r.P.WORK_WECHAT:
                s = this.captainData.nickName + '的添加企微页';
        }
        this.setData({
            schemeData: {
                scheme: t,
                dateText: e.N.formatTime(a, 'YYYY/MM/dd hh:mm:ss') + ' (' + Math.floor((a - i) / 86400000) + '天后失效)',
                schemeName: s
            }
        });
    },
    openActivitySelector: (0, e._)(function () {
        var that = this;
        that.$showLoading({
            delay: 500
        });
        return (0, e.f)(that.loadMoreActivity(), function () {
            that.$hideLoading();
            that.setData({
                showActivitySelector: true
            });
        });
    }),
    closeActivitySelector() {
        this.setData({
            showActivitySelector: false,
            activityList: [],
            searchValue: '',
            actHasMore: true
        });
        this.page = 1;
    },
    loadMoreActivity: (0, e._)(function () {
        var that = this;
        if (!that.pending) {
            that.pending = true;
            return (0, e.n)(
                (0, e.o)(
                    function () {
                        var i = 1 === that.page;
                        return (0, e.f)(
                            that.$baseRequest(
                                t(
                                    t({}, r.cs),
                                    {},
                                    {
                                        data: {
                                            page_number: that.page,
                                            page_size: 10,
                                            keyword: that.searchValue,
                                            query_type: 1
                                        }
                                    }
                                )
                            ),
                            function (r) {
                                that.page++;
                                var s = (0, e.k)(r, 'result.activityWithSchemeFeeds') || [];
                                that.setData({
                                    activityList: (i ? s : that.activityList.concat(s)).map((a) =>
                                        t(
                                            t({}, a),
                                            {},
                                            {
                                                activityCover: (0, e.k)(a, 'goodsPicList[0].picUrl') || e.ar
                                            }
                                        )
                                    ),
                                    actHasMore: s.length > 0
                                });
                            }
                        );
                    },
                    function () {
                        that.setData({
                            actHasMore: false
                        });
                    }
                ),
                function () {
                    that.pending = false;
                }
            );
        }
    }),
    handleSearch(t) {
        var { value: a } = (0, e.g)(t);
        this.setData({
            searchValue: a,
            activityList: [],
            actHasMore: true
        });
        this.page = 1;
        this.loadMoreActivity();
    },
    selectAct(t) {
        var { activityNo: a } = (0, e.g)(t);
        this.setData({
            selectedActicityNo: a
        });
    },
    confirmAct() {
        var { selectedActicityNo: t, activityList: a } = this;
        if (t) {
            this.setData({
                activityData: a.filter((a) => a.activityNo === t)[0]
            });
            this.closeActivitySelector();
        }
    },
    handleImgChange: (0, e._)(function (a) {
        var that = this;
        var { url: s } = (0, e.g)(a);
        if (s) {
            return (0, e.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, c),
                            {},
                            {
                                data: {
                                    url: s
                                }
                            }
                        )
                    )
                    .catch(e.e),
                function (t) {
                    var a = (0, e.k)((t = t || {}), 'result.qrCodeVo.qrCodeUrlType');
                    var s = (0, e.k)(t, 'result.qrCodeVo.url');
                    a === r.ct.WORK_WECHAT_PERSONAL || a === r.ct.WORK_WECHAT_PERSONAL_LIVE_CODE
                        ? that.setData({
                              workWechatData: {
                                  url: s
                              }
                          })
                        : that.$showToast({
                              title: '二维码不合规，请重新上传'
                          });
                }
            );
        }
        that.setData({
            workWechatData: {
                url: ''
            }
        });
    }),
    switchPromoScene(t) {
        var { promoScene: a } = (0, e.g)(t);
        this.setData({
            promoScene: a
        });
    }
});
</script>
<style>
.dad {
    background-color: #fff;
}
.dad .dae {
    box-shadow: inset 0rpx -1rpx 0rpx 0rpx rgba(0, 0, 0, 0.06);
    padding: 32rpx;
}
.dad .dae .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.dad .dae .h1,
.dad .dae .t {
    font-family: PingFangSC-Regular;
}
.dad .dae .h1 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 16rpx;
}
.dad .b3q {
    background: rgba(0, 0, 0, 0.03);
    height: 2rpx;
    margin: 0 0 0 auto;
    width: 658rpx;
}
.dad .daf {
    display: flex;
    flex-wrap: nowrap;
}
.dad .daf .dag {
    align-items: center;
    display: flex;
    flex-grow: 0;
    flex-shrink: 0;
    height: 30rpx;
    margin: 32rpx 0 auto 32rpx;
}
.dad .daf .dah {
    border-top: none;
    flex: 1;
}
.dad .daf .dah .dai {
    padding: 32rpx 32rpx 32rpx 24rpx;
}
.dad .daf .dah .dai .b3l {
    height: 30rpx;
    line-height: 1;
}
.dad .daf .dah .dai .b3n {
    display: none;
}
.dad .daf .dah .daj {
    padding-left: 24rpx;
}
.dad .daf .dah .daj .dak .h {
    height: 96rpx;
    width: 96rpx;
}
.dad .daf .dah .daj .dak .g3 {
    border-radius: 8rpx;
}
.dad .daf .dah .daj .dak .right {
    height: 96rpx;
    padding: 8rpx 0;
}
.dad .daf .dah .daj .dak .right .j2 {
    font-weight: 700;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dad .daf .dah .daj .dak .h ~ .right .j2 {
    width: 440rpx;
}
.dad .daf .dah .daj .dak .s7 ~ .right .j2 {
    width: 380rpx;
}
.dad .dah {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 30rpx;
    position: relative;
}
.dad .dah.dal {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding: 24rpx 32rpx 32rpx;
}
.dad .dah .apm {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fc4c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 96rpx;
    margin-top: 44rpx;
    width: 96rpx;
}
.dad .dah .cvo {
    color: #333;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 48rpx;
}
.dad .dah .dam {
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 72rpx;
    width: 100%;
}
.dad .dah .dam.dan .h9 .left {
    flex-basis: 164rpx;
}
.dad .dah .dam .h9 {
    align-items: flex-start;
    display: flex;
    justify-content: flex-start;
    margin-bottom: 32rpx;
}
.dad .dah .dam .h9 .left {
    color: #9c9c9c;
    flex-basis: 144rpx;
    flex-shrink: 0;
}
.dad .dah .dam .h9 .right {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.dad .dah .dam .h9 .right.ve {
    -webkit-line-clamp: 1;
}
.dad .dah.nr {
    align-items: flex-start;
    display: flex;
    justify-content: flex-start;
}
.dad .dah .right {
    flex: 1;
}
.dad .dah .dai {
    padding: 24rpx 32rpx;
}
.dad .dah .b3l {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
}
.dad .dah .b3l .dao {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    width: 128rpx;
}
.dad .dah .b3n {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: flex-start;
    margin-top: 16rpx;
}
.dad .dah .daj {
    padding: 0 32rpx 32rpx;
}
.dad .dah .dak {
    align-items: flex-start;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    justify-content: flex-start;
    padding: 32rpx;
}
.dad .dah .dak .h,
.dad .dah .dak .s7 {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 168rpx;
    margin-right: 24rpx;
    width: 168rpx;
}
.dad .dah .dak > .right {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    height: 154rpx;
    justify-content: space-between;
}
.dad .dah .dak .j2 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.dad .dah .dak .c06 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
    line-height: 1;
    margin-top: 18rpx;
}
.dad .dah .dak .c06 ._w {
    background-color: rgba(0, 0, 0, 0.16);
    height: 16rpx;
    margin: 0 16rpx;
    width: 1px;
}
.dad .dah .dak.a9p {
    align-items: center;
    flex-direction: column;
    height: 232rpx;
    justify-content: center;
}
.dad .dah .dak.a9p .dap {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e844.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 52rpx;
    margin-bottom: 16rpx;
    width: 52rpx;
}
.dad .dah .dak.a9p .acs {
    color: #9c9c9c;
    font-size: 30rpx;
}
.dad .dah .daq {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.dad .dah .daq .v1 {
    color: #ff6722;
    font-size: 24rpx;
    margin-top: 28rpx;
}
.dad .dah .dar .das {
    background-color: #f0f0f0;
    height: 26rpx;
}
.dad .dah .dar .cpu {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    padding: 32rpx;
}
.dad .dah .dar .cpu text {
    color: #9c9c9c;
    font-weight: 400;
}
.dad .dah .dar .dat .aiy {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/824c.png.slim.png');
    background-position: top;
    background-repeat: no-repeat;
    background-size: contain;
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 12rpx;
    display: flex;
    flex-direction: column;
    height: 594rpx;
    justify-content: flex-start;
    margin: 30rpx auto;
    width: 460rpx;
}
.dad .dah .dar .dat .aiy .h {
    background-color: aqua;
    border: 2rpx solid #fff;
    border-radius: 12rpx;
    height: 72rpx;
    margin-top: 52rpx;
    overflow: hidden;
    width: 72rpx;
}
.dad .dah .dar .dat .aiy .j2 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    justify-content: center;
    margin: 24rpx 8rpx 0;
    white-space: nowrap;
}
.dad .dah .dar .dat .aiy .j2 .dau {
    max-width: 308rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dad .dah .dar .dat .aiy .dl {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 14rpx;
}
.dad .dah .dar .dat .aiy .bar {
    align-items: center;
    background-color: #f6f6f6;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    height: 260rpx;
    justify-content: center;
    margin-top: 42rpx;
    width: 260rpx;
}
.dad .dah .dar .dat .aiy .bar image {
    height: 100%;
    width: 100%;
}
.fe {
    background-color: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
}
.fe .by5,
.fe .by5 .daw {
    align-items: center;
    display: flex;
    justify-content: center;
}
.fe .by5 .daw {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    width: 100%;
}
.dax {
    background-color: #fff;
}
.dax .aea {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 16rpx 0;
}
.dax .a9p,
.dax .acj {
    height: 722rpx;
}
.dax .a9p {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
}
.dax .a9p .bl4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6a96.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 260rpx;
    margin-top: 204rpx;
    width: 260rpx;
}
.dax .a9p .acs {
    color: #9c9c9c;
    font-size: 26rpx;
}
.dax .mw {
    padding-left: 32rpx;
}
.dax .mw,
.dax .mw .item {
    align-items: center;
    display: flex;
    justify-content: flex-start;
}
.dax .mw .item {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    flex-grow: 1;
    height: 232rpx;
    padding: 32rpx;
}
.dax .mw .item .e_ {
    border-radius: 4rpx;
    flex-shrink: 0;
    height: 168rpx;
    margin-right: 16rpx;
    width: 168rpx;
}
.dax .mw .item .gn {
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
    width: 100%;
}
.dax .mw .item .gn .apx .j2 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.dax .mw .item .gn .x1 {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    width: 100%;
}
.dax .mw .item .gn .x1 .m2 {
    color: #9c9c9c;
    font-size: 24rpx;
}
.dax .pg {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.dax .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.cp3 {
    margin-bottom: 0 !important;
}
@import '@/packageCenter/pages/promoLinkCreate/promoLinkCreate.css';
</style>
