<template>
    <view>
        <v @tap.native.stop.prevent="move" class="m8">
            <e useNew log="8705581" v-if="hotSuggestGuideEntry">
                <v @tap.native="m2($event, { log: '8705581' })" class="m9" data-log="8705581">
                    <v class="m_">近期热点全知道</v>
                    <v class="m-">看热点轻松打造爆品团</v>
                    <v class="d na"></v>
                </v>
            </e>
            <e useNew @onImpr="handleImpr($event, { type: 'createBlock' })" data-type="createBlock">
                <v :class="'nb ' + (withThreeSubTypes ? 'nn' : '')">
                    <block v-for="(item, index) in openTypeList" :key="index">
                        <v :class="'nc ' + (item.subList.length === 1 ? '' : 'nm')" v-if="item.type === OPEN_TYPE.LIST">
                            <e useNew @onImpr="handleImpr($event, { type: subItem.type })" :data-type="subItem.type" v-for="(subItem, index1) in item.subList" :key="index1">
                                <v
                                    @tap.native="handleClick($event, { interceptToast: subItem.interceptToast, type: subItem.type })"
                                    class="nd"
                                    :data-intercept-toast="subItem.interceptToast"
                                    :data-type="subItem.type"
                                >
                                    <v class="nf" v-if="subItem.type == 13">新</v>
                                    <v class="ni">
                                        <a :src="subItem.icon" :vClass="'gp __' + subItem.iconClass"></a>
                                    </v>
                                    <v class="nj">
                                        <v class="dl">{{ subItem.desc }}</v>
                                        <v class="nk" v-if="!withThreeSubTypes && !!subItem.subInfo">{{ subItem.subInfo }}</v>
                                    </v>
                                    <v class="d" v-if="item.subList.length === 1"></v>
                                </v>
                            </e>
                        </v>

                        <e useNew @onImpr="handleImpr($event, { type: item.type })" :data-type="item.type" v-else>
                            <v
                                @tap.native="handleClick($event, { interceptToast: item.interceptToast, type: item.type })"
                                class="nd ne"
                                :data-intercept-toast="item.interceptToast"
                                :data-type="item.type"
                            >
                                <a src="wx/2a77" vClass="ng" v-if="item.type === OPEN_TYPE.LOCAL_LIFE && !!showCreateLocalLifeNewPoint"></a>
                                <a :src="item.cornerTag" vClass="nh" v-if="item.cornerTag"></a>
                                <v class="ni">
                                    <a :src="item.icon" :vClass="'gp __' + item.iconClass"></a>
                                </v>
                                <v class="nj">
                                    <v class="dl">{{ item.desc }}</v>
                                    <v class="nk" v-if="!!item.subInfo">{{ item.subInfo }}</v>
                                </v>
                                <v class="nl" v-if="item.redPoint"></v>
                                <v class="d"></v>
                            </v>
                        </e>
                    </block>
                </v>
            </e>
        </v>
        <an id="_wxModal"></an>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import an from '../../e/ep/b';
import __wtu_imp_a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
var r = {
    1: t.bC.createDialogCommon,
    2: t.bC.createDialogCopy,
    3: t.bC.createDialogLive,
    5: t.bC.createDialogSupply,
    6: t.bC.createDialogSign,
    7: t.bC.createDialogLottery,
    9: t.bC.createDialogCommunityPublic,
    11: t.bC.createDialogLocalLife,
    createBlock: t.bC.createBlock,
    13: 9796447
};
(0, t.p)({
    b: [t.cb, t.cc, t.cd, t.a4],
    p: {
        openTypeList: [4, []],
        withThreeSubTypes: [2, false],
        hotSuggestGuideEntry: [2, false],
        hasCommunityPublicPlus: [2, false],
        hasAcgPermission: [2, false],
        mallCheckType: [1, 0]
    },
    d: {
        OPEN_TYPE: {
            LIST: 0,
            LOCAL_LIFE: 11,
            DEFAULT: 1
        }
    },
    retryTimeout: 0,
    retry: 0,
    lifetimes: {
        attached() {
            this.queryMyAdminPerm();
        }
    },
    m: {
        handleClick: (0, t._)(function (e) {
            var that = this;
            var i = that.m1(e);
            if (i) {
                that.$click(i);
            }
            return (0, t.f)(that.al('create_modify_group', true, false), function (i) {
                if (!i) {
                    return that.$showToast({
                        title: '无权限，请联系团长开通'
                    });
                }
                var { type: a, interceptToast: o } = (0, t.g)(e);
                if (o) {
                    that.$showToast({
                        title: o
                    });
                } else {
                    var { hasAcgPermission: n, mallCheckType: c } = that;
                    if (c && 1 !== c) {
                        var s = that.$getCurrentProxyUserNo();
                        return s && !(0, t.cf)(s)
                            ? void that.$showModal({
                                  content: 2 === c ? '该账号资质（身份证/营业执照）已过期，请联系团长更新后开团' : '该账号暂未完成实名认证，请联系团长实名认证后开团',
                                  showCancel: false,
                                  confirmText: '知道了'
                              })
                            : void (3 === c
                                  ? that.$showToast({
                                        title: '入驻审核中，请耐心等待'
                                    })
                                  : 2 === c
                                  ? that
                                        .$showModal({
                                            content: '您的账号资质（身份证/营业执照）已过期，请更新后开团',
                                            cancelText: '取消',
                                            confirmText: '去更新'
                                        })
                                        .then((e) => {
                                            if (e && e.confirm) {
                                                (0, t.O)({
                                                    url: t.L.editRealName
                                                });
                                            }
                                        })
                                  : (0, t.O)({
                                        url: t.L.authRealNameSelect
                                    }));
                    }
                    1 === a
                        ? that.goToCreate()
                        : 2 === a
                        ? that.mW()
                        : 3 === a
                        ? that.m0()
                        : 4 === a
                        ? that.mY()
                        : 5 === a
                        ? that.mZ()
                        : 6 === a
                        ? (0, t.O)({
                              url: t.L.createChain,
                              params: {
                                  sub_activity_type: t.S.SIGN_UP
                              }
                          })
                        : 7 === a
                        ? (0, t.O)({
                              url: t.L.createChain,
                              params: {
                                  sub_activity_type: t.S.LOTTERY
                              }
                          })
                        : 9 === a || 10 === a
                        ? that.mV()
                        : 600 === a
                        ? that.mX()
                        : 11 === a
                        ? that.mU()
                        : 12 === a
                        ? (0, t.O)({
                              url: t.L.createChain,
                              params: {
                                  is_pre_sale_chain: 1
                              }
                          })
                        : 13 === a &&
                          (n
                              ? (0, t.O)({
                                    url: t.L.createChain,
                                    params: {
                                        sub_activity_type: t.S.ACG_GOODS
                                    }
                                })
                              : that.t('createAcgGoods'));
                    (0, t.K)({
                        type: 'activity_create',
                        tags: {
                            cp: 'entryClick',
                            activityType: a
                        }
                    });
                }
            });
        }),
        mU() {
            (0, t.O)({
                url: t.L.createChain,
                params: {
                    sub_activity_type: t.S.LOCAL_LIFE
                }
            });
        },
        move() {},
        goToCreate: (0, t._)(function () {
            var e = false;
            var that = this;
            return (0, t.d)(
                function () {
                    if (that.hasCommunityPublicPlus) {
                        return (0, t.f)(
                            that.$showModal({
                                content: '是否创建小区团？支持按小区凑单，还可以批量退款、免费发短信',
                                confirmText: '创建小区团购',
                                cancelText: '仍然创建普通团'
                            }),
                            function (t) {
                                if (t.confirm) {
                                    var i = that.mV();
                                    e = true;
                                    return i;
                                }
                            }
                        );
                    }
                },
                function (r) {
                    if (e) {
                        return r;
                    }
                    (0, t.ce)();
                    (0, t.O)({
                        url: t.L.createChain
                    });
                }
            );
        }),
        mV() {
            (0, t.O)({
                url: t.L.createChain,
                params: {
                    sub_activity_type: t.S.COMMUNITY_PUBLIC
                }
            });
        },
        mW() {
            (0, t.ce)();
            (0, t.O)({
                url: t.L.copyHistoryActivity,
                params: {
                    from_index: true
                }
            });
        },
        mX() {
            (0, t.O)({
                url: t.L.personal,
                params: {
                    postion_to_activity_list: true
                }
            });
        },
        mY() {
            (0, t.O)({
                url: t.L.createChain,
                params: {
                    is_supply_chain: 1
                }
            });
        },
        mZ() {
            (0, t.O)({
                url: t.L.officialHelpSellActivityList
            });
        },
        m0() {
            this.auth();
        },
        authPassed() {
            this.prepare();
        },
        prepare: (0, t._)(function () {
            var e = false;
            var that = this;
            that.$showLoading({
                title: '加载中',
                mask: true
            });
            var i = {};
            return (0, t.n)(
                (0, t.o)(
                    function () {
                        return (0, t.A)(t.cg, function (e) {
                            i = e;
                        });
                    },
                    function () {
                        that.retryTimeout = setTimeout(() => {
                            if (that.retry > 3) {
                                that.$hideLoading();
                                return void (0, t.h)({
                                    title: '系统繁忙，请稍后尝试开播',
                                    icon: 'none',
                                    duration: 1500,
                                    mask: false
                                });
                            }
                            that.retry = that.retry || 0;
                            that.retry += 1;
                            that.prepare();
                        }, 1000);
                        e = true;
                    }
                ),
                function (a) {
                    if (e) {
                        return a;
                    }
                    var o = (i.info.showInfoNow || {}).image || (i.info.showInfo || {}).image || (0, t.u)('wx/31b5');
                    var n = (i.info.showInfoNow || {}).title || (i.info.showInfo || {}).title || '快来看我直播吧';
                    that.$hideLoading();
                    i.info.showInfoNow
                        ? uni.showModal({
                              title: '您有一场直播未结束，是否为您续播？',
                              content: '',
                              showCancel: true,
                              cancelText: '重新开播',
                              cancelColor: '#000000',
                              confirmText: '续播',
                              confirmColor: '#3CC51F',
                              success: (0, t._)(function (e) {
                                  return (0, t.D)(function () {
                                      if (!e.confirm) {
                                          return (0, t.f)(
                                              (0, t.ci)({
                                                  showId: i.info.showInfoNow.showId
                                              }),
                                              function () {
                                                  (0, t.O)({
                                                      url: t.L.createChain,
                                                      params: {
                                                          is_livestream: 1
                                                      }
                                                  });
                                              }
                                          );
                                      }
                                      var a = {
                                          image: o,
                                          title: n,
                                          showId: i.info.showInfoNow.showId,
                                          externalSourceId: i.info.showInfoNow.externalSourceId
                                      };
                                      that.started(a, i.info.showInfoNow.externalSourceId, i.info.roomId, true);
                                  });
                              })
                          })
                        : (0, t.O)({
                              url: t.L.createChain,
                              params: {
                                  is_livestream: 1
                              }
                          });
                }
            );
        }),
        started: (0, t._)(function (r, i, a, o) {
            if (void 0 === o) {
                o = false;
            }
            var n = false;
            var c = {};
            return (0, t.n)(
                (0, t.o)(
                    function () {
                        return (0, t.f)((0, t.ch)(r), function (e) {
                            c = e;
                        });
                    },
                    function () {
                        n = true;
                    }
                ),
                function (s) {
                    if (n) {
                        return s;
                    }
                    var { image: u, title: l } = r;
                    (0, t.O)({
                        url: t.L.livePush,
                        success: () => {
                            t.J.trigger(71, {
                                showInfo: e(
                                    e({}, c),
                                    {},
                                    {
                                        roomId: a
                                    }
                                ),
                                externalSourceId: i,
                                liveImage: u,
                                title: l,
                                isContinue: o
                            });
                        }
                    });
                }
            );
        }),
        handleImpr(e) {
            var t = this.m1(e);
            if (t) {
                this.$impr(t);
            }
        },
        m1(e) {
            var { type: i } = (0, t.g)(e);
            var a = (0, t.k)(r, '' + i);
            if (a) {
                var o = {
                    page_el_sn: a
                };
                if (1 === i) {
                    o.extParams = {
                        redpacket_id: 0
                    };
                }
                return o;
            }
        },
        m2(e) {
            this.standardLogClick(e);
            (0, t.O)({
                url: t.L.hotTopicArea
            });
        }
    }
});
</script>
<style></style>
