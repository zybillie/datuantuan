<template>
    <view>
        <block v-if="subscribeInfo.guideContent">
            <slot v-if="!hasSubscribed || (showBar && showBarLimited)"></slot>
            <v class="external-class" v-if="publicNumber.action === ACTION.BAR && showBar && showBarLimited && isBrandHeader">
                <v @tap.native="subscribe" class="baz public-bg">
                    <v class="ba0">{{ subscribeInfo.guideContent }}</v>
                    <v class="ba1 button-class">
                        <e useNew @onImpr="vi">{{ text.displayText(subscribeInfo.action, ACTION_TYPE, null, isSubscribed) }}</e>
                    </v>
                    <e useNew @onImpr="vj">
                        <v @tap.native.stop.prevent="handleClose($event, { log: '7854239' })" class="ba2" data-log="7854239"></v>
                    </e>
                </v>
            </v>
            <v class="external-class" v-else-if="publicNumber.action === ACTION.BAR && showBar && showBarLimited">
                <v @tap.native="subscribe" class="acd container-class" :style="guideContainerStyle">
                    <v class="ba0 text-class">{{ subscribeInfo.guideContent }}</v>
                    <v class="ba1 button-class">
                        <e useNew @onImpr="vi">{{ text.displayText(subscribeInfo.action, ACTION_TYPE, null, isSubscribed) }}</e>
                    </v>
                    <e useNew @onImpr="vj">
                        <v @tap.native.stop.prevent="handleClose($event, { log: '7854239' })" class="ba2 delete-class" data-log="7854239"></v>
                    </e>
                </v>
            </v>
            <c
                :showClose="false"
                v-if="publicNumber.action === ACTION.DIALOG && !(hasSubscribed && (locationSubscribeMessage ? lockSubStatusVal === SUBSCRIBE_STATUS.ACCEPT : true))"
            >
                <v @tap.native.stop.prevent="move" :class="'ba3 ' + (newStyle ? 'bax' : '')">
                    <v @tap.native="close" class="bq"></v>
                    <e useNew @onImpr="vi" v-if="newStyle">
                        <v @tap.native="subscribe" class="bay"></v>
                    </e>
                    <block v-else>
                        <v class="aw2" :style="subscribeInfo.mockDialog ? 'margin-bottom:40rpx;' : ''">
                            <v class="ba4">{{ subscribeInfo.guideTitle }}</v>
                            <v :class="'gr ' + (subscribeInfo.mockDialog ? 'dn' : '')">{{ subscribeInfo.guideContent }}</v>
                            <v class="alu" v-if="subscribeInfo.mockDialog">
                                <g lazyLoad externalClass="h" :src="captainInfo.avatar"></g>
                                <v class="j">{{ formate.ellipsisStr(captainInfo.nickName, 10) }}</v>
                            </v>
                        </v>
                        <v class="ha">
                            <v @tap.native="subscribe($event, { subscribeType: 'dialog' })" class="lf" data-subscribe-type="dialog">
                                <e useNew @onImpr="vi">{{ text.displayText(subscribeInfo.action, ACTION_TYPE, 1) }}</e>
                            </v>
                        </v>
                    </block>
                </v>
            </c>
        </block>
        <ej subscribeBarClass="ba5" v-else-if="showData && publicNumber.action === ACTION.BAR && publicNumber.pageName === 'ktt_newpersonal'"></ej>
        <bp @onSubscribeChange="onSubscribeChange($event, { tagId: 'follow' })" id="follow" :locationSubscribeMessage="locationSubscribeMessage" useExternal="0"></bp>
        <ek
            @changeSubscribeGuide="changeSubscribeGuide($event, { tagId: 'authRejectSubscribeGuide' })"
            :guideSrc="imgUtil.getCDNImgURL('wx/4c7a')"
            id="authRejectSubscribeGuide"
            :show="showRejectGuide"
        ></ek>
    </view>
</template>

<script>
import __wtu_imp_c from '../../e/b4/e/a';
import __wtu_imp_e from '../../e/b1/b';
import bp from '../../e/bf/a';
import g from '../../e/bz/d';
import ej from '../../e/d7/a';
import ek from './b4';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var i = require('../../@babel/runtime/a');
var t = require('../../c');
var s = 'test' === t.aC.env ? [t.fA.ORDER_STATUS_REMINDER[0]] : [t.fA.ORDER_STATUS_REMINDER[1]];
var a = [t.bJ.INDEX_ORDER_SUBSCRIBR.pageName, t.bJ.ORDER_DETAIL_NORMAL_SUBSCRIBE.pageName];
var c = [t.bJ.CAPTAIN.pageName, t.bJ.ORDER_MANAGE.pageName, t.bJ.ALL_ORDER_MANAGE.pageName, t.bJ.PART_COMMISSION_MANAGER.pageName];
var n = i({}, t.bJ.ORDER_DETAIL_NORMAL_SUBSCRIBE.pageName, 'permanentBarOrderDetail');
(0, t.p)({
    externalClasses: ['external-class', 'public-bg', 'container-class', 'text-class', 'delete-class', 'button-class'],
    b: [
        (0, t.bI)({
            mapState: {
                hasSubscribed: t.fG
            }
        }),
        t.v,
        t.cd,
        t.dF
    ],
    showBarTimeMap: {},
    cancelOnSignIn: void 0,
    p: {
        publicNumber: [
            3,
            {
                pageName: '',
                userNo: '',
                action: 0,
                expectShowCd: ''
            }
        ],
        refresh: [
            2,
            false,
            function (e) {
                if (e) {
                    this.getSubscribeInfo();
                }
            }
        ],
        userNo: [
            0,
            '',
            function (e) {
                if (e) {
                    this.getSubscribeInfo();
                }
            }
        ],
        collectionActivityNo: [0, ''],
        orderSn: [0, ''],
        notClose: [2, false],
        trackingData: [3, null],
        subscribeScene: [3, {}],
        isBrandHeader: [2, false],
        guideContainerStyle: [0, ''],
        onShowRefresh: [2, true],
        locationSubscribeMessage: [2, false],
        useCaptainSubscribe: [2, false],
        captainInfo: [3, {}]
    },
    d: {
        ACTION: t.fB,
        ACTION_TYPE: t.fC,
        subscribeInfo: {},
        isSubscribed: true,
        showBar: true,
        showBarLimited: false,
        publicNumber: void 0,
        templateList: [],
        isOrderSubscribeGuide: false,
        showRejectGuide: false,
        showData: false
    },
    currentPageName: '',
    showedSubscribeGroupDialog: false,
    followComponent: null,
    subscribeGuideComp: null,
    pageLifetimes: {
        show() {
            var e;
            var i;
            if (this.cancelOnSignIn) {
                this.cancelOnSignIn();
            }
            this.cancelOnSignIn = t.J.listen('signIn', () => {
                var { onShowRefresh: e } = this;
                if (e && !this.showedSubscribeGroupDialog) {
                    this.getSubscribeInfo();
                }
            });
            if (
                (null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$hasShow) &&
                (null === (i = this.publicNumber) || void 0 === i ? void 0 : i.pageName) === t.bJ.ORDER_DETAIL_NORMAL_SUBSCRIBE.pageName
            ) {
                this.checkSettingBackCaptainSubscribe();
            }
        },
        hide() {
            if (this.cancelOnSignIn) {
                this.cancelOnSignIn();
            }
        }
    },
    lifetimes: {
        ready() {
            this.currentPageName = (0, t.k)(this, '$currentPage.pageProperties.page_name') || '';
        },
        detached() {
            if (this.cancelOnSignIn) {
                this.cancelOnSignIn();
            }
        }
    },
    m: {
        getSubscribeGuideComp() {
            this.subscribeGuideComp || (this.subscribeGuideComp = this.zpSelectComponent('#authRejectSubscribeGuide'));
            return this.subscribeGuideComp;
        },
        checkSettingBackCaptainSubscribe: (0, t._)(function () {
            var e;
            var that = this;
            return (0, t.f)(that.settingBackSubscribeStatusChange([s]), function (t) {
                var [s] = t;
                var { showRejectGuide: a } = that;
                if (s && a) {
                    that.$showToast({
                        title: '设置成功，请点击订阅'
                    });
                    var c = that.getSubscribeGuideComp();
                    if (c && (null === (e = null == c ? void 0 : c.data) || void 0 === e ? void 0 : e.show)) {
                        null == c || c.switchGuidePanel();
                    }
                }
            });
        }),
        getSubscribeInfo: (0, t._)(function () {
            var that = this;
            var { publicNumber: s, userNo: a, useCaptainSubscribe: c, SUBSCRIBE_STATUS: n } = that;
            return (0, t.n)(
                (0, t.o)(
                    function () {
                        return (0, t.f)(
                            that.$baseRequest(
                                e(
                                    e({}, t.ai),
                                    {},
                                    {
                                        data: e(
                                            e({}, s),
                                            {},
                                            {
                                                userNo: a
                                            }
                                        )
                                    }
                                )
                            ),
                            function (e) {
                                var { result: s } = e;
                                var a = (null == s ? void 0 : s.action) === t.fC.NONE;
                                return (0, t.d)(
                                    function () {
                                        if (a) {
                                            return (0, t.D)(function () {
                                                if (c) {
                                                    return (0, t.A)(t.F, function () {
                                                        var { store: e = {} } = getApp();
                                                        var {
                                                            biz: { lockSubStatusVal: a }
                                                        } = e.getState && e.getState();
                                                        return (0, t.f)((0, t.E)().getStore().catch(t.e), function (e) {
                                                            var { locationSubscribeMessage: c } = e || {};
                                                            c && a !== n.ACCEPT
                                                                ? ((that.showedSubscribeGroupDialog = true),
                                                                  Object.assign(s, {
                                                                      guideTitle: '订阅该团长',
                                                                      guideContent: '团购福利抢先通知',
                                                                      BTN_TEXT: '立即订阅',
                                                                      action: t.fC.GROUP_DIALOG,
                                                                      mockDialog: true
                                                                  }))
                                                                : that.t('closeDialog');
                                                        });
                                                    });
                                                }
                                                that.t('closeDialog');
                                            });
                                        }
                                        if ((null == s ? void 0 : s.action) === t.fC.GROUP_DIALOG && c) {
                                            Object.assign(s, {
                                                guideContent: '团购福利抢先通知',
                                                mockDialog: true
                                            });
                                        }
                                    },
                                    function () {
                                        that.s({
                                            subscribeInfo: s,
                                            isSubscribed: 1 === s.subscribeStatus,
                                            showBarLimited: that.tc(),
                                            showData: true
                                        });
                                        (0, t.b5)((0, t.fD)(a));
                                        that.t('update');
                                    }
                                );
                            }
                        );
                    },
                    function (e) {
                        that.$error({
                            e: e,
                            msg: 'getSubscribeInfo fail publicNumberGuide'
                        });
                    }
                ),
                function () {
                    that.getSubscribeData();
                }
            );
        }),
        handleAddSubscribe: (0, t._)(function () {
            var that = this;
            var { userNo: s } = that;
            return s
                ? (0, t.G)(
                      (0, t.o)(function () {
                          return (0, t.f)(
                              that.$baseRequest(
                                  e(
                                      e({}, t.z),
                                      {},
                                      {
                                          data: {
                                              user_no: s,
                                              type: 1
                                          }
                                      }
                                  )
                              ),
                              function () {
                                  (0, t.h)({
                                      title: '订阅成功',
                                      icon: 'none'
                                  });
                                  var {
                                      subscribeInfo: { mpArticleUrl: e, subscribeStatus: s }
                                  } = that;
                                  return (0, t.d)(
                                      function () {
                                          if (0 === s) {
                                              return (0, t.a8)(that.jumpArticle(e));
                                          }
                                      },
                                      function () {
                                          that.close();
                                      }
                                  );
                              }
                          );
                      }, t.q)
                  )
                : ((0, t.h)({
                      title: '订阅失败，请稍后再试',
                      icon: 'none'
                  }),
                  void that.close({
                      isSuccess: false
                  }));
        }),
        vi() {
            var {
                publicNumber: { id: e }
            } = this;
            if (e) {
                this.$impr({
                    page_el_sn: e,
                    extParams: {
                        popid: 1
                    }
                });
            }
        },
        vj() {
            var {
                publicNumber: { closePageElSn: e }
            } = this;
            if (e) {
                this.$impr({
                    page_el_sn: e,
                    extParams: {
                        popid: 1
                    }
                });
            }
        },
        handleClose(e) {
            this.standardLogClick(e);
            this.close({
                isSuccess: false
            });
        },
        close(e) {
            var { isSuccess: s = true } = void 0 === e ? {} : e;
            var {
                subscribeInfo: n,
                notClose: r,
                publicNumber: { pageName: o, action: u, closePageElSn: b }
            } = this;
            n.action = t.fC.NONE;
            this.s({
                subscribeInfo: n,
                showBar: false,
                showBarLimited: false
            });
            r || (0, t.b5)((0, t.fD)(true));
            this.t('closeDialog');
            if (
                s &&
                u === t.fC.BAR &&
                (b &&
                    this.$click({
                        page_el_sn: b,
                        extParams: {
                            popid: 1
                        }
                    }),
                a.concat(c).includes(o))
            ) {
                var l = a.includes(o) ? 259200000 : 2592000000;
                Object.assign(this.showBarTimeMap || {}, i({}, o, (0, t.fE)() + l));
                t.w.setStorageSync('64', this.showBarTimeMap);
            }
        },
        triggerFollowSubscribe(e, i) {
            this.followComponent || (this.followComponent = this.zpSelectComponent('#follow'));
            if (this.followComponent) {
                this.followComponent.s({
                    userNo: e,
                    isFollow: i,
                    hasFollow: i
                });
                var t = this.followComponent.getSubscribeMsgComp();
                if (t) {
                    t.s({
                        bizData: {
                            groupUserNo: e
                        }
                    });
                }
                this.followComponent.handleFollow();
            }
        },
        subscribe: (0, t.bX)(function (e) {
            var {
                subscribeInfo: { mpArticleUrl: i, action: s },
                isSubscribed: a,
                locationSubscribeMessage: c,
                lockSubStatusVal: n,
                userNo: r,
                hasSubscribed: o,
                SUBSCRIBE_STATUS: u
            } = this;
            if (c && n !== u.ACCEPT) {
                this.triggerFollowSubscribe(r, o);
            } else {
                var { subscribeType: b } = (0, t.g)(e);
                this.$click({
                    page_el_sn: this.publicNumber.id,
                    extParams: {
                        popid: s === t.fC.DIALOG || s === t.fC.BAR ? 1 : 0
                    }
                });
                s === t.fC.BAR && a ? this.guideSubscribe() : s === t.fC.GROUP_BAR || s === t.fC.GROUP_DIALOG ? this.handleAddSubscribe() : this.jumpArticle(i);
                this.doClickLog();
                if (b) {
                    this.t('closeDialog', {
                        subscribe: true
                    });
                }
            }
        }, 1000),
        move() {},
        doClickLog() {
            var { trackingData: e } = this;
            if (e) {
                this.$click({
                    page_el_sn: e.subscribeMessageBtn
                });
            }
        },
        jumpArticle: (0, t._)(function (e) {
            return (0, t.f)(this.vk(), function () {
                (0, t.O)({
                    url: t.L.web,
                    params: {
                        src: e
                    }
                });
            });
        }),
        changeSubscribeGuide(e) {
            var { showSubscribeGuide: i } = (0, t.g)(e);
            this.s({
                showRejectGuide: i
            });
        },
        guideSubscribe: (0, t._)(function () {
            var that = this;
            var { templateList: i = [], isOrderSubscribeGuide: a } = that;
            return i.length
                ? (0, t.f)((0, t.F)(i), function (c) {
                      var { canUseRequestSubscribeFunc: n, mainSwitch: r, allAuth: o, itemSettings: u } = c;
                      var b = that.zpSelectComponent('#authRejectSubscribeGuide');
                      var l = (0, t.fF)(u[s[0]]);
                      if (((o && !l) || (!r && b)) && a) {
                          b.setTemplateList(i);
                          return void that.s({
                              showRejectGuide: true
                          });
                      }
                      (0, t.dK)({
                          canUseRequestSubscribeFunc: n,
                          mainSwitch: r
                      });
                      if (n && r) {
                          (0, t.cz)({
                              templateList: that.templateList,
                              scene: 'subscribeBar ' + that.publicNumber.pageName,
                              someAceeptSuccess: true,
                              directLog: !a,
                              onSuccess(e) {
                                  var { allAuth: i } = e;
                                  i || (0, t.by)();
                              },
                              onCheckSubscribeAllow: (i) => {
                                  var { allAuth: t } = i;
                                  t || that.t('clickSubscribeButton');
                              },
                              onComplete: () => {
                                  that.t('onCompleteSbuscribe');
                              },
                              onAcceptSuccess: () => {
                                  (0, t.h)({
                                      title: '订阅成功',
                                      icon: 'none'
                                  });
                                  that.close();
                                  that.t('subscribeSuccess', {
                                      success: true
                                  });
                              },
                              onSomeAceeptSuccess: () => {
                                  if (l) {
                                      (0, t.h)({
                                          title: '部分订阅成功，可前往小程序设置查看消息订阅详情',
                                          icon: 'none'
                                      });
                                      that.close();
                                      that.t('subscribeSuccess', {
                                          success: true
                                      });
                                  }
                              },
                              onBeforeCheckReject: () => {
                                  that.t('subscribeSuccess', {
                                      success: false
                                  });
                                  (0, t.h)({
                                      title: '操作失败，请前往小程序设置勾选消息类型',
                                      icon: 'none'
                                  });
                              }
                          });
                      }
                  })
                : that.$infoByBatch({
                      msg: 'publicNumberGuide guideSubscribe templateList empty'
                  });
        }),
        vk: (0, t._)(function () {
            var that = this;
            var { collectionActivityNo: s, userNo: a, orderSn: c } = that;
            return (0, t.a8)(
                that
                    .$baseRequest({
                        url: '/api/ktt_extopen/wx/official/account/prepare_subscribe',
                        $s: true,
                        $c: true,
                        data: e(
                            e({}, that.publicNumber),
                            {},
                            {
                                userNo: a,
                                activityNo: s,
                                parentOrderSn: c,
                                pageName: that.currentPageName
                            }
                        )
                    })
                    .catch(t.e)
            );
        }),
        getSubscribeData: (0, t._)(function () {
            var that = this;
            return (0, t.f)(t.cA.getInstance(), function (i) {
                i = i || {};
                var { publicNumber: s = {} } = that;
                var a = n[null == s ? void 0 : s.pageName] || 'permanentBar';
                var c = false;
                if (a === n[t.bJ.ORDER_DETAIL_NORMAL_SUBSCRIBE.pageName]) {
                    c = true;
                }
                var r = (0, t.k)(i, 'templateVoMap.' + a) || [];
                that.s({
                    templateList: r,
                    isOrderSubscribeGuide: c
                });
            });
        }),
        tc() {
            var e = true;
            var { publicNumber: i } = this;
            var t = Date.now();
            this.showBarTimeMap = uni.getStorageSync('64') || {};
            a.includes(i.pageName)
                ? (e = (this.showBarTimeMap[i.pageName] || t) <= t)
                : c.includes(i.pageName) &&
                  (e =
                      c.reduce((e, i) => {
                          var t = this.showBarTimeMap[i];
                          if (t && t >= e) {
                              e = t;
                          }
                          return e;
                      }, t) <= t);
            return e;
        },
        onSubscribeChange(e) {
            var { isFollow: i } = (0, t.g)(e);
            if (i) {
                this.$click({
                    page_el_sn: this.publicNumber.id,
                    extParams: {
                        popid: 1
                    }
                });
                this.doClickLog();
                this.t('closeDialog', {
                    subscribe: true
                });
            }
        }
    }
});
</script>
<style>
.baz {
    align-items: center;
    background: #fff;
    border-radius: 8rpx;
    display: flex;
    height: 80rpx;
    margin: 0 24rpx;
    padding: 0 4rpx 0 12rpx;
}
.baz .ba0 {
    color: #151516;
    flex-grow: 1;
    font-size: 26rpx;
    overflow: hidden;
    padding-left: 12rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.baz .ba1 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 24rpx;
    font-weight: 500;
    height: 44rpx;
    justify-content: center;
    margin-left: 16rpx;
    width: 96rpx;
}
.baz .ba2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4388.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    background-size: 32rpx 32rpx;
    flex-shrink: 0;
    height: 32rpx;
    margin-left: 8rpx;
    margin-right: 16rpx;
    width: 32rpx;
}
.acd {
    align-items: center;
    background: #fff9e4;
    border-radius: 16rpx;
    display: flex;
    height: 72rpx;
    padding: 0 4rpx 0 12rpx;
    width: 100%;
}
.acd .ba0 {
    color: #ff6722;
    flex-grow: 1;
    font-size: 26rpx;
    overflow: hidden;
    padding-left: 12rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.acd .ba1 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex-shrink: 0;
    font-size: 24rpx;
    height: 44rpx;
    justify-content: center;
    margin-left: 24rpx;
    width: 88rpx;
}
.acd .ba2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/daba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    background-size: 26rpx 26rpx;
    flex-shrink: 0;
    height: 72rpx;
    width: 66rpx;
}
.ba3 {
    background: #fff;
    border-radius: 16rpx;
    line-height: 1;
    padding: 48rpx 40rpx 40rpx;
    width: 580rpx;
}
.ba3 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dee.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 24rpx;
    top: 24rpx;
    width: 48rpx;
}
.ba3 .aw2 {
    color: #151516;
    margin: 0 16rpx 60rpx;
    text-align: center;
}
.ba3 .aw2 .ba4 {
    font-size: 34rpx;
    font-weight: 500;
}
.ba3 .aw2 .gr {
    font-size: 28rpx;
    line-height: 30rpx;
    margin-top: 16rpx;
}
.ba3 .aw2 .gr.dn {
    color: #58595b;
}
.ba3 .aw2 .alu {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 40rpx;
}
.ba3 .aw2 .alu .h {
    border-radius: 2px;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.ba3 .aw2 .alu .j {
    color: #58595b;
    font-size: 28rpx;
}
.ba3 .ha .lf {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
}
.bax {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7247.png.slim.png');
    background-size: 580rpx 678rpx;
    height: 678rpx;
    width: 580rpx;
}
.bax,
.bax .bay {
    background-repeat: no-repeat;
}
.bax .bay {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fb.gif');
    background-size: 480rpx 89rpx;
    bottom: 48rpx;
    height: 89rpx;
    left: 50rpx;
    position: absolute;
    width: 480rpx;
}
.ba5 {
    border-radius: 16rpx;
    width: 702rpx;
}
</style>
