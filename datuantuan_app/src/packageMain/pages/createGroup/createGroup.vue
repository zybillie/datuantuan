<template>
    <view>
        <r style="display: contents">
            <el hideHeader hideHome :showHeader="false" :usePlace="!hadAcgTag"></el>
            <block v-if="hadAcgTag">
                <v class="e5i"></v>
                <g @tap.native="handleToAcgGoodsIntr" externalClass="a0r" src="https://promotion.pddpic.com/promo/ktt/wx/cfbd.png.slim.png"></g>
                <e useNew log="9796447">
                    <g @tap.native="LC" externalClass="e5j" src="https://promotion.pddpic.com/promo/ktt/wx/3a89.gif"></g>
                </e>
                <v @tap.native="handleShowAll" class="dp-" v-if="!showAllType">
                    其他团购类型
                    <g externalClass="e5k" src="https://promotion.pddpic.com/promo/ktt/wx/525a.png.slim.png"></g>
                </v>
            </block>
            <block v-else>
                <ej></ej>
                <v class="kc"></v>
                <v class="b9e">请选择开团类型</v>
                <v class="e5l">
                    <g @tap.native="Lz" externalClass="c2s" src="https://promotion.pddpic.com/promo/ktt/wx/2083.png.slim.png"></g>
                    <g @tap.native="lM" externalClass="e5m" src="https://promotion.pddpic.com/promo/ktt/wx/1a4d.png.slim.png" v-if="newbieEntranceMap[ENTRANCE_TYPE.NEW_BIZ]"></g>
                </v>
                <e useNew log="9435899" observerClass="e5n" v-if="showPointEntry">
                    <g @tap.native="EU" src="https://promotion.pddpic.com/promo/ktt/wx/7c41.png.slim.png"></g>
                </e>
            </block>
            <v :class="'e5o ' + (!hadAcgTag ? 'e5p' : '')" v-if="showAllType || !hadAcgTag">
                <o7
                    @createAcgGoods="LD"
                    :hasAcgPermission="hasAcgPermission"
                    :hasCommunityPublicPlus="hasCommunityPublicPlus"
                    :hotSuggestGuideEntry="hotSuggestGuideEntry"
                    :mallCheckType="mallCheckType"
                    :openTypeList="openTypeList"
                    :withThreeSubTypes="withThreeSubTypes"
                ></o7>
            </v>
            <v @tap.native="handleViewBanRule" class="e5t">《快团团禁发商品及信息管理规范》</v>
            <v class="cy5" v-if="showAuthTips">
                <v>完成实名认证，解锁全部功能</v>
                <v @tap.native="LF" class="cru">去认证</v>
            </v>
            <e7 :pageSn="pageSn"></e7>
            <p useCustomClose :show="hadNewbieGuideEntry" :showClose="false" title="请选择">
                <v class="e5q" slot="body">
                    <v @tap.native="LB" class="e5r">
                        <g src="https://promotion.pddpic.com/promo/ktt/wx/ca39.png.slim.png"></g>
                        <v class="e5s">我是新手，体验开团</v>
                        <v class="ewg"></v>
                    </v>
                    <v @tap.native="LA" class="e5r">
                        <g src="https://promotion.pddpic.com/promo/ktt/wx/fa28.png.slim.png"></g>
                        <v class="e5s">我有经验，自己开团</v>
                        <v class="ewg"></v>
                    </v>
                </v>
            </p>
            <c @close="LD" closeType="act" v-if="showAcgWxQrCodeDialog">
                <e useNew log="9796679">
                    <v class="e5u">
                        <g externalClass="e5v" showMenuByLongpress="" :src="acgWxQrCode"></g>
                    </v>
                </e>
            </c>
        </r>
    </view>
</template>

<script>
import el from '../../../e/b5/c';
import o7 from '../../../d/g/a';
import b4 from '../../../e/p/a';
import p from '../../../e/b7/c';
import ej from '../../../e/d7/a';
import __wtu_imp_e from '../../../e/b1/b';
import c from '../../../e/b4/e/a';
import e7 from '../../../d/e/c';
import g from '../../../e/bz/d';
import r from '../../../e/c2/a';
import a from '../../../e/bv/e';
e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = [
    e(
        {
            type: 1,
            can: true,
            desc: '创建普通团购'
        },
        t.iJ[1]
    )
];
(0, t.f_)({
    MAIN_TAB: true,
    behaviors: [t.g8, t.iE, t.c1, t.iF, t.ic, t.iG, t.eb, t.iH, t.cj],
    pageProperties: t.iI,
    data: {
        pageSn: t.iI.page_sn,
        hadNewbieGuideEntry: false,
        showPointEntry: false,
        openTypeList: i,
        withThreeSubTypes: false,
        hotSuggestGuideEntry: false,
        hasCommunityPublicPlus: false,
        showAllType: false,
        hasAcgPermission: false,
        acgWxQrCode: '',
        showAcgWxQrCodeDialog: false,
        hadAcgTag: false,
        mallCheckType: 0,
        freqShowStore: {
            createGroupAuth: {
                show: false,
                frequency: 2
            }
        },
        showAuthTips: false
    },
    initProperties: {
        proxyListenerCancel: () => {},
        lastCacheTimestamp: 0
    },
    methods: {
        onSign() {
            this.Ly();
            this.initData();
            this.proxyListenerCancel = t.J.listen(39, () => this.initData());
            this.cz();
            this.ET();
        },
        onUnload() {
            this.Lx();
            if (this.proxyListenerCancel) {
                this.proxyListenerCancel();
            }
        },
        onHide() {
            this.Lx();
        },
        onShow() {
            var e;
            var { hadAcgTag: t } = this;
            var { is_acg_landing: i } = this.$query;
            if (!t && 1 === Number(i) && this.$hasShow) {
                this.fetchData();
            }
            null === (e = this.updateStoreRedPoint) || void 0 === e || e.call(this);
            this.LE();
        },
        initData() {
            this.fetchData();
            this.Lw();
        },
        Lw: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/acg/group/check_acg_mark',
                        $c: true
                    })
                    .catch(t.e),
                function (t) {
                    if (null == t ? void 0 : t.result) {
                        var { permission: i, wxQrCode: s } = t.result;
                        that.s({
                            hasAcgPermission: 1 === i,
                            acgWxQrCode: s
                        });
                    }
                }
            );
        }),
        fetchData: (0, t._)(function () {
            var that = this;
            that.$showLoading({
                mask: true
            });
            return (0, t.f)(that.getHomeOpenType().catch(t.e), function (t) {
                var { openTypeList: s, hasCommunityPublicPlus: a, hadNewbieGuideEntry: r, hotSuggestGuideEntry: h, hadAcgTag: o } = t || {};
                var n = s || i;
                n = (n || []).filter((e) => {
                    var { type: t, subList: i } = e;
                    if (0 === e.type) {
                        e.subList = (i || []).filter((e) => 13 !== e.type);
                    }
                    return 13 !== t;
                });
                that.s({
                    openTypeList: n,
                    withThreeSubTypes: n.some((e) => e.subList && 3 === e.subList.length),
                    hotSuggestGuideEntry: h,
                    hasCommunityPublicPlus: a,
                    hadNewbieGuideEntry: r,
                    hadAcgTag: o
                });
                that.$hideLoading();
            });
        }),
        Lx() {
            var e;
            this._as('114', ['openTypeList', 'withThreeSubTypes', 'hadAcgTag'], {
                ownerUserNo: null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$getCurrentUserNo()
            });
        },
        Ly() {
            var t;
            var i = this._at('114');
            if (i) {
                var s = null === (t = this.$currentPage) || void 0 === t ? void 0 : t.$getCurrentUserNo();
                s && (null == i ? void 0 : i.ownerUserNo) === s ? this.s(e({}, i.renderCache)) : this._au('114');
            }
        },
        onTabItemTap() {
            t.J.triggerOnce(272);
            (0, t.ce)();
        },
        Lz() {
            (0, t.T)({
                pageName: 'ktt_chain_create_guide'
            });
        },
        LA() {
            this.s({
                hadNewbieGuideEntry: false
            });
        },
        LB() {
            this.LA();
            (0, t.O)({
                url: t.L.createChain,
                params: {
                    collection_activity_no: '04ii75g17-2jfVJ3NKKPiwYorkUWOOcA',
                    is_only_copy: 1,
                    is_need_new_guide: 1
                }
            });
        },
        lM() {
            (0, t.O)({
                url: t.L.newcomerStrategyNewVersion
            });
        },
        ET() {
            this.$baseRequest({
                url: '/api/ktt_gameplay/points_exchange/query_permission',
                $c: true,
                $e: true
            })
                .then((e) => {
                    var {
                        result: { permission: t }
                    } = e;
                    this.s({
                        showPointEntry: 1 === t
                    });
                })
                .catch(t.e);
        },
        EU() {
            this.$click({
                page_el_sn: 9435899
            });
            (0, t.O)({
                url: t.L.getRedpacketFromTask
            });
        },
        LC() {
            this.$click({
                page_el_sn: 9796447
            });
            (0, t.O)({
                url: t.L.createChain,
                params: {
                    sub_activity_type: t.S.ACG_GOODS
                }
            });
        },
        handleShowAll() {
            this.s({
                showAllType: true
            });
        },
        LD() {
            this.s({
                showAcgWxQrCodeDialog: !this.showAcgWxQrCodeDialog
            });
        },
        handleToAcgGoodsIntr() {
            (0, t.T)({
                pageName: 'ktt_acg_group_introduce'
            });
        },
        LE: (0, t._)(function () {
            var that = this;
            return (0, t.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_operate/owner_real_name/check',
                        $c: true
                    })
                    .catch(t.e),
                function (t) {
                    if (null == t ? void 0 : t.result) {
                        var { type: i, isRealName: s } = t.result;
                        that.s({
                            mallCheckType: i
                        });
                        that.$getCurrentProxyUserNo()
                            ? that.s({
                                  showAuthTips: false
                              })
                            : s ||
                              that.checkFrequencyShow('createGroupAuth').then(() => {
                                  if (that.freqShowStore.createGroupAuth.show) {
                                      that.hideFrequencyShow('createGroupAuth');
                                      that.s({
                                          showAuthTips: true
                                      });
                                  }
                              });
                    }
                }
            );
        }),
        LF() {
            (0, t.O)({
                url: t.L.authRealNameSelect
            });
        }
    }
});
</script>
<style></style>
