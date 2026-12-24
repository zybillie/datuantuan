<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="redPacket" v-if="false">
            <v @tap.native.stop.prevent="ls" class="ii">
                <v class="apb">设置订阅</v>
                <a src="wx/2ce8" vClass="ij"></a>
                <v class="ik">可提高订阅率哦</v>
                <v class="il">
                    设置
                    <text>{{ '>' }}</text>
                </v>
            </v>
        </block>
        <v @touchmove.native.stop.prevent="emptyFunction" :class="'h3 ' + (show ? 'h4' : '')">
            <v @tap.native.stop.prevent="close" class="h5">
                <a @tap.native.stop.prevent="close" src="wx/67fb" vClass="bq"></a>
                <v class="dl">邀请团员订阅，开团消息及时通知</v>
                <v class="h6">
                    <v class="item-wrap" v-for="(item, index) in tabs" :key="index">
                        <v @tap.native.stop.prevent="select($event, { idx: index })" :class="'item ' + (item.select ? 'h7' : 'h8')" :data-idx="index">{{ item.title }}</v>

                        <v class="h9" v-if="item.select"></v>
                    </v>
                </v>
                <v style="height: 968rpx" v-if="selectTabId === TAB_ID.INVITATION_CARD">
                    <v class="h_">
                        <v class="h-">
                            <a src="wx/7896" vClass="ia"></a>
                            <v class="t">快团团</v>
                        </v>
                        <v class="ic">{{ shareCard.title }}</v>
                        <a @onError="lr" :src="shareCard.imageUrl" vClass="id"></a>
                        <v class="ie"></v>
                        <v class="if">
                            <a src="wx/9c61" vClass="ia"></a>
                            <v class="t">小程序</v>
                        </v>
                        <v class="ig" style="opacity: 1"></v>
                        <button @tap.stop.prevent="lt" class="ib" data-share-position="subscription" :data-type="type" openType="share"></button>
                    </v>
                    <button @tap.stop.prevent="lt" class="b-" data-share-position="subscription" :data-type="type" openType="share">分享至微信</button>
                    <!-- parse <template is="redPacket" data></template> -->
                    <block name="redPacket">
                        <v @tap.native.stop.prevent="ls" class="ii">
                            <v class="apb">设置订阅</v>
                            <a src="wx/2ce8" vClass="ij"></a>
                            <v class="ik">可提高订阅率哦</v>
                            <v class="il">
                                设置
                                <text>{{ '>' }}</text>
                            </v>
                        </v>
                    </block>
                </v>
                <v @tap.native.stop.prevent="emptyFunction" v-else-if="selectTabId === TAB_ID.SUBSCRIPTION_TUTORIAL">
                    <a lazyLoad :src="poster.imageUrl" vClass="ih"></a>
                    <button @tap.stop.prevent="saveImage" class="b-" style="width: 536rpx">保存图片</button>
                </v>
                <v @tap.native.stop.prevent="emptyFunction" style="height: 968rpx" v-else-if="selectTabId === TAB_ID.INVITE_LINK">
                    <v class="io">
                        <v class="ip">
                            <a src="wx/f94c" vClass="iq"></a>
                            微信内部链接
                        </v>
                        <v class="ir">用于微信回话，朋友圈等，链接有效期30天</v>
                        <v @tap.native.stop.prevent="lu" class="in">复制链接</v>
                    </v>
                    <v class="io">
                        <v class="ip">
                            <a src="wx/ed2c" vClass="iq"></a>
                            微信外部链接
                        </v>
                        <v class="ir">短信、网页、邮件等场景，链接有效期30天</v>
                        <v @tap.native.stop.prevent="lv" class="in">复制链接</v>
                    </v>
                    <!-- parse <template is="redPacket" data></template> -->
                    <block name="redPacket" v-if="false">
                        <v @tap.native.stop.prevent="ls" class="ii">
                            <v class="apb">设置订阅</v>
                            <a src="wx/2ce8" vClass="ij"></a>
                            <v class="ik">可提高订阅率哦</v>
                            <v class="il">
                                设置
                                <text>{{ '>' }}</text>
                            </v>
                        </v>
                    </block>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var s = {
    INVITATION_CARD: 0,
    SUBSCRIPTION_TUTORIAL: 1,
    INVITE_LINK: 2
};
var a = {
    card: 8140132,
    poster: 8140133,
    redPacketSet: 8302520
};
(0, t.p)({
    p: {
        show: [
            2,
            false,
            function (e, t) {
                if (e && e !== t) {
                    this.reset();
                    this.lq();
                    this.$impr({
                        page_el_sn: a.card
                    });
                }
            }
        ],
        shareCard: [3, {}]
    },
    d: {
        TAB_ID: s,
        tabs: [
            {
                id: s.INVITATION_CARD,
                title: '邀请卡片',
                select: true
            },
            {
                id: s.INVITE_LINK,
                title: '邀请链接',
                select: false
            },
            {
                id: s.SUBSCRIPTION_TUTORIAL,
                title: '订阅教程',
                select: false
            }
        ],
        selectTabId: s.INVITATION_CARD,
        poster: {},
        type: 104,
        tracking: a
    },
    lastTabIdx: 0,
    lifetimes: {
        created() {
            this.lastTabIdx = 0;
        }
    },
    m: {
        reset() {
            var { tabs: e } = this;
            e[this.lastTabIdx].select = false;
            e[0].select = true;
            this.lastTabIdx = 0;
            this.s({
                selectTabId: s.INVITATION_CARD,
                tabs: e
            });
        },
        select(e) {
            var { idx: r } = (0, t.g)(e);
            var { tabs: i } = this;
            if (this.lastTabIdx !== r) {
                i[r].select = true;
                i[this.lastTabIdx].select = false;
                this.lastTabIdx = r;
                var l = i[r].id;
                this.s({
                    tabs: i,
                    selectTabId: l
                });
                this.$impr({
                    page_el_sn: l === s.INVITATION_CARD ? a.card : a.poster
                });
            }
        },
        lq: (0, t._)(function () {
            var e;
            var that = this;
            return (0, t.f)(
                null === (e = that.$currentPage) || void 0 === e
                    ? void 0
                    : e.$prepareShare(
                          {
                              posterMsgFromServer: {
                                  path: t.L.captain,
                                  shareScene: 104
                              }
                          },
                          104
                      ),
                function (e) {
                    var { nextPoster: t } = e || {};
                    that.s({
                        poster: t
                    });
                }
            );
        }),
        lr() {
            (0, t.K)({
                type: 'share_image_preload',
                tags: {
                    type: 'fail'
                }
            });
        },
        close() {
            this.t('close');
        },
        ls() {
            (0, t.O)({
                url: t.L.subscribeRedPacket
            });
            this.$click({
                page_el_sn: a.redPacketSet
            });
        },
        saveImage() {
            var { poster: e } = this;
            if (e && e.imageUrl) {
                (0, t.Q)(e.imageUrl, {
                    needDownload: true,
                    successToast: '图片保存成功，可以去朋友圈分享啦'
                })
                    .then(() => {
                        this.t('close');
                    })
                    .catch((t) => {
                        this.$errorV2({
                            name: '保存海报到相册失败: subscribeSharePanel',
                            data: {
                                imageUrl: e.imageUrl,
                                errMsg: t
                            },
                            errorCode: 17723201
                        });
                    });
            }
            this.$click({
                page_el_sn: a.poster
            });
        },
        lt() {
            this.t('close');
            this.$click({
                page_el_sn: a.card
            });
        },
        emptyFunction() {},
        lu() {
            var e;
            var that = this;
            var a = (0, t.k)(this, '$currentPage.pageProperties.page_sn') + '_subscription_shorLink';
            var r =
                null === (e = this.$currentPage) || void 0 === e
                    ? void 0
                    : e.$share({
                          type: 104,
                          extUrlParams: {
                              _x_ref_share_src: a
                          }
                      });
            if (r && r.path) {
                var i = r.path.substr(1);
                i = i.replace('ref_share_channel=message', 'ref_share_channel=shortLink');
                return (0, t.ac)({
                    data: {
                        pageUrl: i,
                        pageTitle: r.title || ''
                    }
                })
                    .then(function (e) {
                        var { result: a = {} } = void 0 === e ? {} : e;
                        var { shortLink: r } = a;
                        r
                            ? (0, t.P)({
                                  data: r
                              }).catch(t.e)
                            : that.$showToast({
                                  title: '生成链接失败，请稍后重试'
                              });
                    })
                    .catch(() => {
                        this.$showToast({
                            title: '复制失败，请稍后重试'
                        });
                    });
            }
            this.$showToast({
                title: '生成路径失败，请稍后重试'
            });
        },
        lv: (0, t._)(function () {
            var that = this;
            var a = (0, t.k)(that, '$currentPage.pageProperties.page_sn') + '_subscription_outshortlink';
            return (0, t.f)(
                that.$baseRequest(
                    e(
                        e({}, t.ad),
                        {},
                        {
                            data: {
                                scene: 5,
                                params: {
                                    user_no: that.$getCurrentUserNo(),
                                    _x_ref_share_src: a,
                                    ref_share_user_no: (0, t.ae)(),
                                    is_auto_subscribe: 1
                                }
                            }
                        }
                    )
                ),
                function (e) {
                    var a = (0, t.k)(e, 'result.scheme') || '';
                    a
                        ? (0, t.P)({
                              data: a
                          }).catch(t.e)
                        : that.$showToast({
                              title: '生成链接失败，请稍后重试'
                          });
                }
            );
        })
    }
});
</script>
<style>
.h3 {
    align-items: center;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: center;
    left: 0;
    opacity: 0;
    position: fixed;
    top: 0;
    transition: opacity 0.3s;
    visibility: hidden;
    width: 100%;
    z-index: 10005;
}
.h3.h4 {
    opacity: 1;
    visibility: visible;
}
.h3 .h5 {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
}
.h3 .h5 .bq {
    align-self: flex-end;
    height: 48rpx;
    margin: 40rpx 122rpx 20rpx 0;
    width: 48rpx;
}
.h3 .h5 .dl {
    border: 1px solid #fff;
    border-radius: 16px;
    color: #fff;
    font-size: 28rpx;
    line-height: 1;
    opacity: 0.6;
    padding: 18rpx 42rpx;
}
.h3 .h5 .h6 {
    align-items: flex-end;
    display: flex;
    line-height: 1;
    margin-top: 24rpx;
}
.h3 .h5 .h6 .item-wrap {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-right: 40rpx;
}
.h3 .h5 .h6 .item-wrap:last-of-type {
    margin-right: 0;
}
.h3 .h5 .h6 .item-wrap .item {
    align-items: center;
    color: #fff;
    display: flex;
    flex-direction: column;
    font-size: 28rpx;
    opacity: 0.88;
}
.h3 .h5 .h6 .item-wrap .item.h7 {
    font-size: 32rpx;
    font-weight: 500;
    opacity: 1;
}
.h3 .h5 .h6 .item-wrap .item.h8 {
    padding-bottom: 22rpx;
}
.h3 .h5 .h6 .item-wrap .h9 {
    background-color: var(--theme-color-green, #07c160);
    height: 6rpx;
    margin-top: 16rpx;
    width: 48rpx;
}
.h3 .h5 .h_ {
    align-items: flex-start;
    background-color: #fff;
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin-top: 24rpx;
    padding: 20rpx 24rpx;
    position: relative;
    width: 520rpx;
}
.h3 .h5 .h_ .h- {
    align-items: center;
    display: flex;
    flex-direction: row;
    margin-bottom: 16rpx;
}
.h3 .h5 .h_ .h- .ia {
    height: 40rpx;
    margin-right: 10rpx;
    width: 40rpx;
}
.h3 .h5 .h_ .h- .t {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    color: #151516;
    color: #9c9c9c;
    display: -webkit-box;
    font-size: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.h3 .h5 .h_ .ib {
    background: transparent;
    height: 378rpx;
    position: absolute;
    top: 172rpx;
    width: 472rpx;
}
.h3 .h5 .h_ .ib::after {
    border: none;
}
.h3 .h5 .h_ .ic {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #151516;
    display: -webkit-box;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 36rpx;
    margin-bottom: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    width: 472rpx;
    word-break: break-all;
}
.h3 .h5 .h_ .id {
    height: 378rpx;
    width: 472rpx;
}
.h3 .h5 .h_ .ie {
    background: #e2dee2;
    height: 2rpx;
    margin-top: 16rpx;
    width: 472rpx;
}
.h3 .h5 .h_ .if {
    align-items: center;
    display: flex;
    flex-direction: row;
    margin-top: 10rpx;
}
.h3 .h5 .h_ .if .ia {
    height: 22rpx;
    margin-right: 10rpx;
    width: 24rpx;
}
.h3 .h5 .h_ .if .t {
    color: #9c9c9c;
    font-size: 20rpx;
    font-weight: 400;
    height: 24rpx;
    line-height: 24rpx;
}
.h3 .h5 .h_ .ig {
    border-radius: 8rpx;
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.h3 .h5 .b- {
    flex: 1;
    margin-top: 40rpx;
}
.h3 .h5 .ih {
    height: 814rpx;
    margin-top: 24rpx;
    width: 536rpx;
}
.h3 .ii {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 28rpx;
    height: 36rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 520rpx;
}
.h3 .ii .ij {
    height: 32rpx;
    margin: 0 4rpx;
    width: 24rpx;
}
.h3 .ii .ik {
    margin-right: 16rpx;
}
.h3 .ii .il {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    text-align: center;
}
.h3 .ii .il text {
    margin-left: 6rpx;
}
.h3 .b-,
.h3 .in {
    background: var(--theme-color-green, #07c160);
    border-radius: 12rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
}
.h3 .b-,
.h3 .in,
.h3 .io {
    align-items: center;
    display: flex;
    width: 520rpx;
}
.h3 .io {
    background: #fff;
    border-radius: 16rpx;
    flex-direction: column;
    margin-top: 16rpx;
    padding: 40rpx;
}
.h3 .io:first-child {
    margin-top: 24rpx;
}
.h3 .io .ip {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.h3 .io .ip .iq {
    height: 46rpx;
    margin-right: 8rpx;
    width: 46rpx;
}
.h3 .io .ir {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-top: 8rpx;
    text-align: center;
}
.h3 .io .in {
    margin-top: 32rpx;
    width: 440rpx;
}
@keyframes breathe-subscribeSharePanel {
    0% {
        transform: scale(0.9);
    }
    50% {
        transform: scale(0.96);
    }
    100% {
        transform: scale(0.9);
    }
}
@import '@/activityAsy/a/x.css';
</style>
