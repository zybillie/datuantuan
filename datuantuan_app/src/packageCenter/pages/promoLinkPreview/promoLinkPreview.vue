<template>
    <view>
        <r style="display: contents">
            <block v-if="showIntro">
                <el :showHeader="false"></el>
                <v class="da1"></v>
                <v class="da2"></v>
                <hw @confirm="hideIntro" okText="立即创建推广链接"></hw>
            </block>
            <block v-else>
                <el usePlace title="推广链接"></el>
                <v class="promo-link-preview">
                    <v class="lq">
                        <text v-if="canGenerate">单条链接有效期为30天</text>
                        <text v-else>今日生成链接已达上限，暂不支持，请明日再来</text>
                    </v>
                    <v class="dad">
                        <v class="t">
                            <v>创建推广链接</v>
                            <v @tap.native="goTutor" class="ak1">
                                使用说明/分享样式
                                <v class="c7s"></v>
                                <v class="da3" v-if="!promoLinkDYClicked">抖音分享链接新样式</v>
                            </v>
                        </v>
                        <e useNew @onImpr="doImpr($event, { elsn: '5532560' })" data-elsn="5532560">
                            <v
                                @tap.native="goPromoCreate($event, { elsn: 5532561, promoScene: PROMO_SCENE.ACTIVITY, type: LINK_TYPE.COMMON })"
                                :class="'dah ' + (canGenerate ? '' : 'ab')"
                                :data-elsn="5532561"
                                :data-promo-scene="PROMO_SCENE.ACTIVITY"
                                :data-type="LINK_TYPE.COMMON"
                            >
                                <v class="gp da4"></v>
                                <v class="j2">
                                    <v>团购页</v>
                                    <v class="dl">支持站外一键跳转具体团购详情页</v>
                                </v>
                                <v class="d"></v>
                            </v>
                            <v
                                @tap.native="goPromoCreate($event, { elsn: 5532562, promoScene: PROMO_SCENE.CAPTAIN })"
                                :class="'dah ' + (canGenerate ? '' : 'ab')"
                                :data-elsn="5532562"
                                :data-promo-scene="PROMO_SCENE.CAPTAIN"
                            >
                                <v class="gp da5"></v>
                                <v class="j2">
                                    <v>个人主页</v>
                                    <v class="dl">支持站外一键跳转个人主页</v>
                                </v>
                                <v class="d"></v>
                            </v>
                            <v
                                @tap.native="goPromoCreate($event, { promoScene: PROMO_SCENE.WORK_WECHAT })"
                                :class="'dah ' + (canGenerate ? '' : 'ab')"
                                :data-promo-scene="PROMO_SCENE.WORK_WECHAT"
                            >
                                <v class="gp da6"></v>
                                <v class="j2">
                                    <v>添加企微页</v>
                                    <v class="dl">支持站外一键跳转含企微二维码的页面</v>
                                </v>
                                <v class="d"></v>
                            </v>
                            <v
                                @tap.native="goPromoCreate($event, { promoScene: PROMO_SCENE.CAPTAIN, type: LINK_TYPE.OUT_H5_LINK })"
                                :class="'dah ' + (canGenerate ? '' : 'ab')"
                                :data-promo-scene="PROMO_SCENE.CAPTAIN"
                                :data-type="LINK_TYPE.OUT_H5_LINK"
                            >
                                <v class="gp da7"></v>
                                <v class="j2">
                                    <v>H5落地页</v>
                                    <v class="dl">支持站内跳转H5页面对应个人主页/团购页</v>
                                </v>
                                <v class="d"></v>
                            </v>
                            <v
                                @tap.native="goPromoCreate($event, { promoScene: PROMO_SCENE.CAPTAIN, type: LINK_TYPE.GROUP_PASSWORD })"
                                :class="'dah ' + (canGenerate ? '' : 'ab')"
                                :data-promo-scene="PROMO_SCENE.CAPTAIN"
                                :data-type="LINK_TYPE.GROUP_PASSWORD"
                            >
                                <v class="gp da8"></v>
                                <v class="j2">
                                    <v>团口令</v>
                                    <v class="dl">复制团口令至外部渠道，支持个人主页/团购</v>
                                </v>
                                <v class="d"></v>
                            </v>
                        </e>
                    </v>
                    <v class="list-container">
                        <v class="da9">
                            <v>当前可用链接({{ totalCount }})</v>
                            <v @tap.native="goHistory" class="c-c">历史生成记录</v>
                        </v>
                        <block v-if="totalCount > 0">
                            <s @loadMore="loadMoreScheme" :hasMore="schemeHasMore" noMoreText="">
                                <ks :schemeData="item" v-for="(item, index) in schemeList" :key="index"></ks>
                            </s>
                            <v class="c7i"></v>
                            <t></t>
                        </block>
                    </v>
                </v>
                <v class="tt" v-if="totalCount <= 0">
                    <bw hintText="暂无数据"></bw>
                </v>
                <c :showClose="false" v-if="showDYIntro">
                    <v class="da_">
                        <v @tap.native="hideDYIntro" class="fp"></v>
                        <a src="wx/134a" vClass="da-"></a>
                        <v @tap.native="jumpDYVideo" class="dba"></v>
                    </v>
                </c>
            </block>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var a = require('../../$/a5');
var s = require('../../c');
(0, a.p)({
    pageProperties: s.cw,
    data: {
        canGenerate: true,
        personalLimit: 0,
        personalLimitVideo: 0,
        schemeList: [],
        totalCount: 0,
        LINK_TYPE: s.a,
        schemeHasMore: true,
        showIntro: false,
        showDYIntro: false,
        promoLinkDYClicked: true,
        PROMO_SCENE: s.P
    },
    page: 1,
    pending: false,
    onLoad() {
        if (this.$query.from_banner) {
            this.setData({
                showIntro: true
            });
        } else {
            this.checkStorage().then((e) => {
                var [a, s, o] = e;
                if (a) {
                    s ||
                        (this.setData({
                            showDYIntro: true
                        }),
                        t.w.setStorage({
                            key: '132',
                            data: true
                        }));
                } else {
                    this.setData({
                        showIntro: true
                    });
                    t.w.setStorage({
                        key: '94',
                        data: true
                    });
                }
                this.setData({
                    promoLinkDYClicked: !!o
                });
            });
        }
        this.initData();
    },
    checkStorage: () =>
        Promise.all([
            t.w
                .getStorage({
                    key: '94'
                })
                .catch(() => false),
            t.w
                .getStorage({
                    key: '132'
                })
                .catch(() => false),
            t.w
                .getStorage({
                    key: '133'
                })
                .catch(() => false)
        ]),
    initData() {
        this.$baseRequest(
            e(
                e({}, s.cx),
                {},
                {
                    data: {
                        type: s.a.COMMON
                    }
                }
            )
        )
            .then((e) => {
                var a = (0, t.k)(e, 'result.personalLimit') || 0;
                var s = (0, t.k)(e, 'result.personalCount') || 0;
                var o = !(0, t.k)(e, 'result.reachTodayTotalLimit') && s < a;
                this.setData({
                    canGenerate: o,
                    personalLimit: a
                });
            })
            .catch(t.e);
        this.page = 1;
        this.setData(
            {
                schemeList: [],
                totalCount: 0,
                schemeHasMore: true
            },
            this.loadMoreScheme
        );
    },
    loadMoreScheme: (0, t._)(function () {
        var that = this;
        if (!that.pending) {
            that.pending = true;
            return (0, t.n)(
                (0, t.o)(
                    function () {
                        var o = 1 === that.page;
                        return (0, t.f)(
                            that.$baseRequest(
                                e(
                                    e({}, s.cv),
                                    {},
                                    {
                                        data: {
                                            page: that.page,
                                            size: 10,
                                            is_valid: true
                                        }
                                    }
                                )
                            ),
                            function (s) {
                                that.page++;
                                var r = (0, t.k)(s, 'result.schemeList') || [];
                                var i = (0, t.k)(s, 'result.totalCount') || 0;
                                var n = (0, t.k)(s, 'result.serverTime') || 0;
                                if (r.length > 0) {
                                    that.setData({
                                        schemeList: (o ? r : that.schemeList.concat(r)).map((t) =>
                                            e(
                                                e({}, t),
                                                {},
                                                {
                                                    serverTime: n
                                                }
                                            )
                                        ),
                                        totalCount: i,
                                        schemeHasMore: r.length > 0
                                    });
                                } else {
                                    that.setData({
                                        schemeHasMore: false
                                    });
                                }
                            }
                        );
                    },
                    function () {
                        that.setData({
                            schemeHasMore: false
                        });
                    }
                ),
                function () {
                    that.pending = false;
                }
            );
        }
    }),
    doImpr(e) {
        var { elsn: a } = (0, t.g)(e);
        if (a) {
            this.$impr({
                page_el_sn: a
            });
        }
    },
    goPromoCreate(e) {
        var { elsn: a, promoScene: s, type: o = '' } = (0, t.g)(e);
        if (a) {
            this.$click({
                page_el_sn: a
            });
        }
        this.canGenerate
            ? (this.$eventChannel.cancel(302),
              this.$eventChannel.on(302, this.initData.bind(this)),
              (0, t.O)({
                  url: t.L.promoLinkCreate,
                  params: {
                      promo_scene: s,
                      type: o
                  }
              }))
            : this.$showToast({
                  title: '已达当天创建次数上限'
              });
    },
    goHistory() {
        (0, t.O)({
            url: t.L.promoLinkHistory
        });
    },
    goTutor() {
        this.setData({
            promoLinkDYClicked: true
        });
        t.w.setStorage({
            key: '133',
            data: true
        });
        (0, t.T)({
            pageName: 'ktt_promo_link_tutor'
        });
    },
    hideIntro() {
        this.setData({
            showIntro: false
        });
    },
    hideDYIntro() {
        this.setData({
            showDYIntro: false
        });
    },
    jumpDYVideo() {
        this.hideDYIntro();
        (0, t.T)({
            pageName: 'ktt_promo_link_tutor'
        });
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
.btn,
.da1,
.da2 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    width: 100%;
}
.da1 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/58d9.png.slim.png');
    height: 1220rpx;
}
.da2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8d2a.png.slim.png');
    height: 946rpx;
}
.lq {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 32rpx;
}
.dad {
    background-color: #fff;
}
.dad .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.dad .t,
.dad .t .ak1 {
    align-items: center;
    display: flex;
}
.dad .t .ak1 {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    justify-content: flex-end;
    position: relative;
}
.dad .t .c7s {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/529a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.dad .t .da3 {
    background-color: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    color: #fff;
    font-size: 24rpx;
    left: 4rpx;
    line-height: 1;
    padding: 8rpx;
    position: absolute;
    top: -54rpx;
}
.dad .t .da3::after {
    border-color: rgba(0, 0, 0, 0.8) transparent transparent;
    border-style: solid;
    border-width: 6rpx 8rpx 0;
    bottom: -6rpx;
    content: '';
    height: 0;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 0;
}
.dad .dah {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 140rpx;
    justify-content: flex-start;
    padding-left: 24rpx;
    position: relative;
}
.dad .dah.ab {
    opacity: 0.3;
}
.dad .dah .gp {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 76rpx;
    margin-right: 24rpx;
    width: 76rpx;
}
.dad .dah .da4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d59b.png.slim.png');
}
.dad .dah .da5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/18c8.png.slim.png');
}
.dad .dah .da6 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7d79.png.slim.png');
}
.dad .dah .da7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9ea3.png.slim.png');
}
.dad .dah .da8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/317a.png.slim.png');
}
.dad .dah .j2 {
    color: #151516;
    font-size: 32rpx;
}
.dad .dah .j2 .dl {
    color: #9c9c9c;
    font-size: 28rpx;
}
.dad .dah .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    position: absolute;
    right: 36rpx;
    top: 50%;
    transform: translateY(-50%);
    width: 24rpx;
}
.list-container {
    margin-top: 24rpx;
}
.list-container .da9 {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.list-container .da9 .c-c {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
}
.list-container .c7i {
    height: 32rpx;
    transform: translateY(-2rpx);
    width: 100%;
}
.list-container .c7i,
.tt {
    background-color: #fff;
}
.da_ {
    height: 996rpx;
    position: relative;
    width: 580rpx;
}
.da_ .fp {
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.da_ .da- {
    height: 100%;
    width: 100%;
}
.da_ .dba {
    bottom: 40rpx;
    height: 90rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 500rpx;
}
</style>
