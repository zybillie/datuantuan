<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleBack" title="推荐赚佣金设置"></el>
            <v class="set-reco-com">
                <v class="e1a" v-if="showReady">
                    <v class="de0">
                        设置推荐佣金比例
                        <v @tap.native="handleShowIntro" class="e0_">规则说明</v>
                    </v>
                    <v class="e1b">比例>0%后开启推荐，快速获取更多帮卖团长哦！</v>
                    <block v-if="!isModify">
                        <v class="e1c">
                            <input @blur="Gw" @input="inputChange" class="ctk" cursorSpacing="20" placeholder="请输入" placeholderClass="c" type="digit" :value="inputRate" />
                            <v class="di">%</v>
                        </v>
                        <v class="e0-" v-if="inputRate && inputRate < 1">
                            <a src="wx/5bb4" vClass="aio" :webp="false"></a>
                            佣金设置过低，建议设置佣金比例≥1%，获取更多曝光与关注
                        </v>
                        <e useNew log="8223962">
                            <v class="x2">
                                <v @tap.native="handleChangeRate($event, { log: '8223962', value: 3 })" class="btn b30" data-log="8223962" :data-value="3">
                                    <text class="ka">3</text>
                                    <text class="def">%</text>
                                    (更多曝光)
                                </v>
                                <v @tap.native="handleChangeRate($event, { log: '8223963', value: 1 })" class="btn b30" data-log="8223963" :data-value="1">
                                    <text class="ka">1</text>
                                    <text class="def">%</text>
                                    (基础门槛)
                                </v>
                            </v>
                        </e>
                        <v @tap.native="handleConfirm" class="btn x4">保存设置</v>
                    </block>
                    <v class="bzx" v-else>
                        <v class="gq">{{ curRate }}%</v>
                        <v @tap.native="handleModify" class="e1d">修改</v>
                    </v>
                </v>
                <v class="a3z">
                    <v class="e1e">累计数据</v>
                    <v class="e1f">
                        <v class="ac3">
                            <v class="e1g">
                                {{ recommendUserCnt }}
                                <text>人</text>
                            </v>
                            <v class="ct2">带来帮卖团长数</v>
                        </v>
                        <v class="h9"></v>
                        <v class="ac3">
                            <v class="e1g">
                                <text v-if="recoCommOrderAmtYuan !== '-'">￥</text>
                                {{ recoCommOrderAmtYuan }}
                            </v>
                            <v class="ct2">带来帮卖总额</v>
                        </v>
                        <v class="h9"></v>
                        <v class="ac3">
                            <v class="e1g">
                                <text v-if="recoCommOutYuan !== '-'">￥</text>
                                {{ recoCommOutYuan }}
                            </v>
                            <v class="ct2">支出推荐佣金总额</v>
                        </v>
                    </v>
                </v>
                <v class="e0t">
                    <v class="reco-info">
                        <v class="a-n">
                            推荐人管理
                            <v @tap.native="KB" class="e0_">
                                管理说明
                                <v class="nl" v-if="freqShowStore[FREQUENCY_SHOW_KEY.setRecoIntrRedPoint]"></v>
                            </v>
                        </v>
                        <v class="e1h">点击推荐人可查看推荐佣金支出详情</v>
                    </v>
                    <v @tap.native="KC" class="btn aim" v-if="hasPtkList && curRate > 0">
                        <e useNew log="8223965">邀请推荐人</e>
                    </v>
                </v>
            </v>
            <v class="vc">
                <eg @onSearch="handleSearch" exClsSearchClass="bys" placeholder="请输入推荐人昵称" placeholderStyle="color: #9C9C9C" :searchValue="searchValue"></eg>
                <v class="tab-wrap">
                    <v @tap.native.stop.prevent="handleChangeTab($event, { key: item.key })" class="tab-item" :data-key="item.key" v-for="(item, index) in TAB_LIST" :key="index">
                        <v :class="'a1f ' + (activeTab === item.key ? 'a0l' : '')">{{ item.name }}</v>
                    </v>
                </v>
                <s @loadMore="Ky" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="300" v-if="recoList.length || hasMore">
                    <v class="a30" v-for="(item, index) in recoList" :key="index">
                        <v @tap.native="goToDetail($event, { index })" class="h" :data-index="index">
                            <j externalClass="h" :src="item.avatar"></j>
                            <v class="ab" v-if="item.banRec">禁止推荐</v>
                        </v>

                        <v @tap.native="goToDetail($event, { index })" class="bkw" :data-index="index">
                            <v class="ahj">
                                <v class="j2">{{ ownSellRecord.nickname }}</v>
                                <a @tap.native.stop.prevent="goChat($event, { userNo: item.userNo })" :data-user-no="item.userNo" src="wx/7aa8" vClass="a13" :webp="false"></a>
                            </v>
                            <v class="e1i">支出推荐佣金 ¥{{ item.totalCommission }}</v>
                        </v>

                        <a @tap.native.stop.prevent="KA($event, { index })" :data-index="index" src="wx/2548" vClass="e1j" :webp="false"></a>
                    </v>
                </s>
            </v>
            <v class="tt" v-if="!recoList.length && !isLoading && !hasMore">
                <bw hintText="暂无推荐人数据"></bw>
            </v>
            <p @close="handleShowIntro" :show="showIntroModal" title="推荐佣金发放说明">
                <v class="e1m" slot="body">
                    <v class="e1o">
                        <v class="e1p">1. 推荐佣金规则说明</v>
                        <v class="e0o">
                            <a src="/static/packageHelpSell/pages/setRecoCommison/wx/eca9.png" vClass="d3t" :webp="false"></a>
                            <v class="b0w"></v>
                            <a src="/static/packageHelpSell/pages/setRecoCommison/wx/353f.png" vClass="d3t" :webp="false"></a>
                            <v class="b0w"></v>
                            <a src="/static/packageHelpSell/pages/setRecoCommison/wx/256a.png" vClass="d3t" :webp="false"></a>
                        </v>
                        <v class="e1q">
                            <text class="e1r">推荐人邀新团长成你的帮卖团长</text>
                            <text class="e1s">新团长开团卖货</text>
                            <text class="e1t">你发放推荐佣金给推荐人</text>
                        </v>
                        <v class="e1p">2. 推荐佣金计算说明</v>
                        <v class="b_c">推荐佣金= 新团长帮卖金额 * 推荐佣金比例</v>
                        <v class="x2">例：推荐人A邀请新团长B加入成为你的帮卖团长，B作为你的帮卖团长卖货共2000元，若你设置的推荐佣金比例为2%，则你需要给推荐人A发放40元的推荐佣金</v>
                        <v class="e1p">3. 推荐佣金注意事项</v>
                        <v class="x2">
                            <v>
                                当推荐人成功推荐新团长成为你的帮卖团长后，以推荐生效时间为起点，你需要按照推荐生效时的推荐佣金比例发放365天推荐佣金给到推荐人，有效期内不受佣金比例调整影响，不受供货-帮卖关系调整影响，保护期外则以实时三方关系的推荐佣金比例发放推荐佣金给到推荐人。
                            </v>
                            <v>推荐佣金比例≥1%时，更有机会出现在推荐人的批量推荐池里，推荐佣金越高获取的关注度越高哦～</v>
                        </v>
                    </v>
                    <v class="jr">
                        <v @tap.native="handleShowIntro" class="e1n">知道了</v>
                    </v>
                    <t></t>
                </v>
            </p>
            <an id="_wxModal"></an>
            <e7 :pageSn="pageSn"></e7>
            <c @close="handleCancel" closeType="inner" v-if="showModifyModal">
                <v class="c9s">
                    <v class="e1k">设置推荐佣金比例</v>
                    <v class="bhw">
                        <input @blur="Gw" @input="inputChange" class="e1l" placeholder="请输入" placeholderClass="c" type="digit" :value="inputRate" />
                        <v class="di">%</v>
                    </v>
                    <v class="e0-" v-if="inputRate && inputRate < 1">
                        <a src="wx/5bb4" vClass="aio" :webp="false"></a>
                        佣金设置过低，建议设置佣金比例≥1%，获取更多曝光与关注
                    </v>
                    <v @tap.native="handleConfirm" class="btn cxn">保存设置</v>
                </v>
            </c>
            <d2 haveBefore @cancel="handleCancel" @chooseChange="onChooseChange" :haveBeforeBorder="false" :options="operateList" :show="chooseMaskVisible">
                <v class="euo" slot="before">{{ recoList[curIndex].banRec ? '允许推荐后，推荐人可向其他团长推荐你' : '禁止推荐后，推荐人不可向其他团长推荐你' }}</v>
            </d2>
            <c @close="handleCancel" closeType="inner" v-if="showManageModal">
                <scroll-view scrollY class="drn" style="height: 800rpx">
                    <v class="dro">推荐人管理说明</v>
                    <v class="ck9">
                        <text>推荐人展示说明：</text>
                        当推荐人成功推荐新团长成为你的帮卖团长后，即会展示在列表中。
                    </v>
                    <v class="ck9">
                        <text>推荐人操作说明：</text>
                        推荐人默认允许推荐，若你想取消该推荐人的推荐能力则点击“···”设置“禁止推荐”，即会关闭该推荐人为你推荐新团长的入口。
                    </v>
                    <v class="ck9">
                        <text>禁止推荐：</text>
                        关闭推荐能力后，该推荐人将无法为你推荐更多新团长，但不影响已经给你推荐的新团长关系。若该推荐人给你推荐的关系仍在保护期内，正常发放推荐佣金；若该推荐人给你推荐的关系在保护期外，停止发放推荐佣金。
                    </v>
                    <v class="ck9">
                        <text>允许推荐：</text>
                        打开推荐能力后，该推荐人可以给你推荐更多新团长，同步支持给推荐人发放推荐佣金。
                    </v>
                    <v class="ck9">
                        <text>邀请推荐人操作说明：</text>
                        供货团长gmv达到一定程度，可以解锁“邀请推荐人”模块。若当前需要更多帮卖团长，你可以点击“邀请推荐人”，通过发送邀请链接或者站内信消息的方式主动向有推荐能力的团长发起邀请，可以提高效率。可邀请推荐人是和你有关注关系，同时已经有一定推荐能力的团长哦
                    </v>
                </scroll-view>
            </c>
            <b0 @end="KD" :imgList="guideImgList" :visible="freqShowStore[FREQUENCY_SHOW_KEY.setRecoCommKey] && guideImgList[0]"></b0>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var o = require('../../../c');
var a = require('../../c');
var i = require('../../$/j7');
var s = require('../../$/j6');
class r extends o.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/rec_help_sell/query_recommender_list',
                    $c: true,
                    $s: true
                },
                e
            ),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'userNo',
            name: 'RecommenderModel'
        });
    }
    formatData(e) {
        var { recommenderVolist: t = [] } = null == e ? void 0 : e.result;
        return t;
    }
}
var n = /^\d+(\.\d{0,})?$/;
var c = [
    'https://promotion.pddpic.com/promo/ktt/wx/7b0a.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/bb1d.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/3075.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/7f67.png.slim.png'
];
var h = [
    'https://promotion.pddpic.com/promo/ktt/wx/7b0a.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/4578.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/3075.png.slim.png',
    'https://promotion.pddpic.com/promo/ktt/wx/7f67.png.slim.png'
];
(0, o.f_)({
    behaviors: [o.cj, o.cd, o.c1],
    pageProperties: a.bM,
    initProperties: {
        recommenderModel: null
    },
    data: {
        recoCommOutYuan: '-',
        recoCommOrderAmtYuan: '-',
        recommendUserCnt: 0,
        isQuerying: true,
        isLoading: true,
        searchValue: '',
        pageSn: a.bM.page_sn,
        recoList: [],
        hasMore: false,
        inputRate: '',
        maxRecRate: s.M,
        operateList: [],
        chooseMaskVisible: false,
        isModify: false,
        showModifyModal: false,
        showManageModal: false,
        TAB_LIST: [
            {
                name: '全部',
                key: 2
            },
            {
                name: '允许推荐',
                key: 0
            },
            {
                name: '禁止推荐',
                key: 1
            }
        ],
        activeTab: 2,
        curIndex: 0,
        showReady: false,
        hasPtkList: false,
        curRate: '',
        freqShowStore: {
            91: false,
            setRecoIntrRedPoint: false
        },
        FREQUENCY_SHOW_KEY: {
            setRecoCommKey: 91,
            setRecoIntrRedPoint: 'setRecoIntrRedPoint'
        },
        guideImgList: [],
        showIntroModal: false
    },
    methods: {
        onSign() {
            this.Kw();
            this.Ky();
            (0, i.g)().then((e) => {
                var { maxRecRate: t } = e;
                this.s({
                    maxRecRate: t
                });
            });
            this.queryPtkList();
            this.checkFrequencyShow();
            this.aC('facePopup');
        },
        handleShowIntro() {
            this.s({
                showIntroModal: !this.showIntroModal
            });
        },
        Kw: (0, o._)(function () {
            var that = this;
            return (0, o.f)(that.$baseRequest(a.b3).catch(o.e), function (t) {
                t = t || {};
                var { recommendCommissionOut: a, recommendCommissionOrderAmt: i, recommendUserCnt: s, recCommissionRate: r = 0 } = t.result || {};
                var n = r / 1000;
                var d = n > 0 ? String(n) : '';
                that.s({
                    recoCommOutYuan: a ? o.N.price(a, 100) : '-',
                    recoCommOrderAmtYuan: i ? o.N.price(i, 100) : '-',
                    recommendUserCnt: s || 0,
                    inputRate: d,
                    isQuerying: false,
                    isModify: n > 0,
                    showReady: true,
                    curRate: d,
                    guideImgList: (n > 0 ? c : h).map((e) => ({
                        url: e
                    }))
                });
            });
        }),
        Kx() {
            this.recommenderModel || (this.recommenderModel = new r());
            return this.recommenderModel;
        },
        Ky() {
            var { searchValue: e, activeTab: t } = this;
            var o = this.Kx();
            this.s({
                isLoading: true
            });
            o.getNextPage({
                data: {
                    keyword: e,
                    tag: t
                }
            })
                .then((e) => {
                    var { list: t, pageNumber: o, abort: a, originList: i = [] } = e;
                    a ||
                        this.s({
                            hasMore: i.length > 0,
                            recoList: 1 === o ? t : this.recoList.concat(t),
                            isLoading: false
                        });
                })
                .catch(() => {
                    this.s({
                        isLoading: false,
                        hasMore: false
                    });
                });
        },
        handleSearch(e) {
            var { value: t } = (0, o.g)(e);
            this.s({
                searchValue: t
            });
            this.Kx().reset();
            this.Ky();
        },
        inputChange(e) {
            var { value: t } = e.detail;
            this.s({
                inputRate: t
            });
        },
        Gw(e) {
            var t = e.detail.value;
            if (t && n.test(t)) {
                t = parseFloat(t || 0).toFixed(1);
                t = String(parseFloat(t));
            }
            this.s({
                inputRate: t
            });
        },
        Gx(e) {
            var { maxRecRate: t } = this;
            if (e && n.test(e)) {
                var o = e.indexOf('.');
                return o >= 0 && e.slice(o + 1).length > 1
                    ? (this.$showToast({
                          title: '最多只能输入到小数点后1位哦'
                      }),
                      false)
                    : !(
                          parseFloat(e) > t &&
                          (this.$showToast({
                              title: '佣金比例不能大于' + t + '%'
                          }),
                          1)
                      );
            }
            this.$showToast({
                title: '请输入佣金比例'
            });
            return false;
        },
        Kz: (0, o._)(function (e) {
            var that = this;
            var a = parseFloat(e);
            var { curRate: i } = that;
            return a > 10 && a > parseFloat(i)
                ? (that.handleCancel(),
                  (0, o.f)(
                      that.$showModal({
                          title: '当前佣金比例较高，是否确认设置？',
                          content: '当前佣金比例有可能会导致部分商品亏本，请谨慎操作；',
                          cancelText: '再想想',
                          confirmText: '确认'
                      }),
                      function (e) {
                          if (e.confirm) {
                              return true;
                          }
                      }
                  ))
                : !(0 === a && parseFloat(i) > 0) ||
                      (that.handleCancel(),
                      (0, o.f)(
                          that.$showModal({
                              title: '确定设置佣金比例为0%吗？',
                              content: '设置推荐佣金为0%会关闭推荐入口，推荐人将无法继续推荐帮卖团长给你哦',
                              cancelText: '确定设置',
                              confirmText: '暂不设置'
                          }),
                          function (e) {
                              if (e && e.cancel) {
                                  return true;
                              }
                              that.s({
                                  inputRate: i
                              });
                          }
                      ));
        }),
        handleConfirm: (0, o._)(function () {
            var that = this;
            var { inputRate: i, curRate: s } = that;
            var r = String(i || '')
                .trim()
                .replace(/(\.)+/g, '.');
            if (s !== r) {
                if (that.Gx(r) && !that.isConfirm) {
                    return (0, o.f)(that.Kz(r), function (i) {
                        if (i) {
                            return (0, o.f)(
                                that
                                    .$baseRequest(
                                        t(
                                            t({}, a.bN),
                                            {},
                                            {
                                                data: {
                                                    rec_commission_rate: 1000 * parseFloat(r)
                                                }
                                            }
                                        )
                                    )
                                    .catch(o.e),
                                function (t) {
                                    if ((t = t || {}).success) {
                                        that.$showToast({
                                            title: '设置成功'
                                        });
                                        that.s({
                                            curRate: r,
                                            inputRate: r,
                                            isModify: parseFloat(r) > 0,
                                            showModifyModal: false
                                        });
                                        return true;
                                    }
                                }
                            );
                        }
                    });
                }
            } else {
                that.s({
                    showModifyModal: false
                });
            }
        }),
        goToDetail(e) {
            var { index: t } = (0, o.g)(e);
            var { recoList: a } = this;
            var { userNo: i } = a[t] || {};
            (0, o.O)({
                url: o.L.recoCommDetail,
                params: {
                    user_no: i
                }
            });
        },
        handleChangeRate(e) {
            this.standardLogClick(e);
            var { value: t } = (0, o.g)(e);
            this.s({
                inputRate: t
            });
        },
        handleBack: (0, o._)(function () {
            var that = this;
            var { inputRate: t, curRate: a, isModify: i } = that;
            if (!i && t !== a && t) {
                return (0, o.f)(
                    that.$showModal({
                        title: '佣金比例未保存，确定退出吗？',
                        content: '你设置的佣金比例尚未保存，是否保存后再退出？',
                        cancelText: '直接退出',
                        confirmText: '保存并退出'
                    }),
                    function (t) {
                        return (0, o.D)(function () {
                            if (!t.cancel) {
                                return (0, o.D)(function () {
                                    if (t.confirm) {
                                        return (0, o.f)(that.handleConfirm(), function (e) {
                                            if (e) {
                                                (0, o.dy)();
                                            }
                                        });
                                    }
                                });
                            }
                            (0, o.dy)();
                        });
                    }
                );
            }
            (0, o.dy)();
        }),
        handleModify() {
            this.s({
                showModifyModal: true
            });
        },
        handleCancel() {
            this.s({
                showModifyModal: false,
                chooseMaskVisible: false,
                showManageModal: false
            });
        },
        KA(e) {
            var { index: t } = (0, o.g)(e);
            var { banRec: a } = this.recoList[t] || {};
            this.s({
                chooseMaskVisible: true,
                curIndex: t,
                operateList: a
                    ? [
                          {
                              title: '允许推荐',
                              key: 0
                          }
                      ]
                    : [
                          {
                              title: '禁止推荐',
                              key: 1,
                              color: '#FF6722'
                          }
                      ]
            });
        },
        KB() {
            this.hideFrequencyShow('setRecoIntrRedPoint');
            this.s({
                showManageModal: true
            });
        },
        handleChangeTab(e) {
            var { key: t } = (0, o.g)(e);
            if (t !== this.activeTab) {
                this.s({
                    activeTab: t
                });
                this.Kx().reset();
                this.Ky();
            }
        },
        onChooseChange: (0, o.bM)(
            (0, o._)(function (t) {
                var that = this;
                var { key: i } = (0, o.g)(t);
                var { curIndex: s, recoList: r } = that;
                var { userNo: n } = r[s] || {};
                var c = 0 === i;
                return (0, o.f)(
                    that
                        .$baseRequest({
                            url: '/api/ktt_gateway/user_target_setting/set_ban_rec',
                            $c: true,
                            $s: true,
                            data: {
                                targetUserNo: n,
                                op: i
                            }
                        })
                        .catch(o.e),
                    function (t) {
                        if (null == t ? void 0 : t.success) {
                            that.s(e(e(e({}, 'recoList[' + s + '].banRec', !c), 'chooseMaskVisible', false), 'operateList', []));
                            that.$showToast({
                                title: '设置成功'
                            });
                        }
                    }
                );
            })
        ),
        goChat(e) {
            var { userNo: t } = (0, o.g)(e);
            (0, o.Y)({
                toUserNo: t
            });
        },
        queryPtkList: (0, o._)(function () {
            var that = this;
            return (0, o.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/rec_help_sell/query_can_invite_ptk',
                        $c: true,
                        $s: true
                    })
                    .catch(o.e),
                function (t) {
                    if (null == t ? void 0 : t.result) {
                        var { userBaseInfoVolist: o = [] } = t.result;
                        that.s({
                            hasPtkList: o.length > 0
                        });
                    }
                }
            );
        }),
        KC() {
            this.$click({
                page_el_sn: 8223965
            });
            (0, o.O)({
                url: o.L.invitationRecommender
            });
        },
        KD() {
            this.hideFrequencyShow(91);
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
}
.e0_,
.tt {
    position: relative;
}
.e0_ {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.24);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 36rpx;
    margin-left: 12rpx;
    padding: 0 8rpx;
}
.e0_ .nl {
    background-color: #ff6722;
    border-radius: 50%;
    color: #fff;
    height: 16rpx;
    position: absolute;
    right: 0;
    top: 0;
    transform: translate(50%, -50%);
    width: 16rpx;
}
.e0- {
    align-items: flex-start;
    color: #fa5151;
    display: flex;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 16rpx;
}
.e0- .aio {
    flex-shrink: 0;
    height: 30rpx;
    margin-right: 8rpx;
    width: 30rpx;
}
.e1a {
    background: #fff;
    padding: 32rpx;
}
.e1a .de0 {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
}
.e1a .e1b {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.e1a .e1c {
    align-items: center;
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 84rpx;
    justify-content: space-between;
    margin-top: 24rpx;
    padding: 0 24rpx;
    width: 686rpx;
}
.e1a .e1c .ctk {
    font-family: ktt-number;
    height: 84rpx;
    line-height: 84rpx;
    width: 500rpx;
}
.e1a .e1c .ctk,
.e1a .e1c .di {
    color: #151516;
    font-size: 34rpx;
}
.e1a .e1c .di {
    font-weight: 700;
    line-height: 1;
}
.e1a .x2 {
    margin-top: 20rpx;
}
.e1a .bzx,
.e1a .x2 {
    align-items: center;
    display: flex;
}
.e1a .bzx {
    margin-top: 24rpx;
}
.e1a .bzx .gq {
    color: #151516;
    font-family: ktt-number;
    font-size: 36rpx;
    line-height: 40rpx;
}
.e1a .bzx .e1d {
    font-size: 26rpx;
    margin-left: 24rpx;
}
.btn,
.e1a .bzx .e1d {
    color: var(--theme-color-green, #07c160);
}
.btn {
    align-items: center;
    background: rgba(7, 193, 96, 0.1);
    border-radius: 8rpx;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
}
.btn.b30 {
    font-size: 24rpx;
    height: 72rpx;
    margin-right: 16rpx;
    width: 230rpx;
}
.btn.b30 .ka {
    font-family: ktt-number;
    font-size: 28rpx;
}
.btn.b30 .def {
    font-size: 28rpx;
    font-weight: 700;
    margin-right: 8rpx;
}
.btn.x4 {
    background: var(--theme-color-green, #07c160);
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin-top: 24rpx;
    width: 686rpx;
}
.btn.aim {
    background: #fff;
    border: 2rpx solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx;
    width: 172rpx;
}
.btn.cxn {
    background: var(--theme-color-green, #07c160);
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    margin-top: 40rpx;
    width: 500rpx;
}
.a3z {
    background: #fff;
    margin: 24rpx 0;
}
.a3z .e1e {
    color: #151516;
    font-size: 30rpx;
    height: 96rpx;
    padding: 0 32rpx;
}
.a3z .e1e,
.a3z .e1f {
    align-items: center;
    display: flex;
}
.a3z .e1f {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.a3z .e1f .h9 {
    background: rgba(0, 0, 0, 0.03);
    height: 42rpx;
    width: 2rpx;
}
.a3z .e1f .ac3 {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 150rpx;
    justify-content: center;
    width: 248rpx;
}
.a3z .e1f .ac3 .e1g {
    color: #151516;
    font-family: ktt-number;
    font-size: 32rpx;
    line-height: 44rpx;
}
.a3z .e1f .ac3 .e1g text {
    font-size: 26rpx;
}
.a3z .e1f .ac3 .ct2 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 34rpx;
    margin-top: 8rpx;
}
.e0t {
    background: #fff;
    justify-content: space-between;
    padding: 32rpx;
}
.e0t,
.e0t .a-n {
    align-items: center;
    display: flex;
}
.e0t .a-n {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.e0t .e1h {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.vc {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    flex-grow: 1;
}
.vc .bys {
    padding: 16rpx 32rpx !important;
}
.vc .tab-wrap {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
}
.vc .tab-wrap .tab-item {
    width: 250rpx;
}
.vc .tab-wrap .a1f,
.vc .tab-wrap .tab-item {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: center;
}
.vc .tab-wrap .a1f {
    color: #58595b;
    font-size: 32rpx;
}
.vc .tab-wrap .a1f.a0l {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    position: relative;
}
.vc .tab-wrap .a1f.a0l::after {
    background: var(--theme-color-green, #07c160);
    bottom: 0;
    content: '';
    height: 4rpx;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 100%;
}
.vc .a30 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
}
.vc .a30:first-child {
    border-top: none;
}
.vc .a30 .h {
    border-radius: 8rpx;
    height: 76rpx;
    overflow: hidden;
    position: relative;
    width: 76rpx;
}
.vc .a30 .h .ab {
    background: rgba(0, 0, 0, 0.48);
    bottom: 0;
    color: #fff;
    font-size: 16rpx;
    height: 28rpx;
    left: 0;
    line-height: 28rpx;
    position: absolute;
    text-align: center;
    width: 76rpx;
}
.vc .a30 .bkw {
    flex: 1;
    margin-left: 20rpx;
}
.vc .a30 .bkw .ahj {
    align-items: center;
    display: flex;
}
.vc .a30 .bkw .ahj .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 40rpx;
    max-width: 440rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.vc .a30 .bkw .ahj .a13 {
    height: 48rpx;
    margin-left: 12rpx;
    width: 48rpx;
}
.vc .a30 .bkw .e1i {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 42rpx;
}
.vc .a30 .e1j {
    height: 48rpx;
    width: 48rpx;
}
.c9s {
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.c9s .e1k {
    font-size: 34rpx;
    line-height: 46rpx;
    text-align: center;
}
.c9s .bhw,
.c9s .e1k {
    color: #151516;
    font-weight: 700;
}
.c9s .bhw {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: space-between;
    margin-top: 40rpx;
    padding: 0 24rpx;
    width: 500rpx;
}
.c9s .bhw .e1l {
    height: 90rpx;
    line-height: 90rpx;
    width: 400rpx;
}
.e1m {
    background: #fff;
}
.e1m .jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.e1m .e1n {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 702rpx;
}
.e1o {
    padding: 32rpx 32rpx 28rpx;
    position: relative;
}
.e1o .e1p {
    color: #151516;
    font-size: 32rpx;
    line-height: 1;
    margin-top: 48rpx;
}
.e1o .e1p:first-child {
    margin-top: 0;
}
.e1o .e0o {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 32rpx;
    padding: 0 48rpx;
}
.e1o .e0o .d3t {
    height: 84rpx;
    width: 84rpx;
}
.e1o .e0o .b0w {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0ffa.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 10rpx;
    width: 46rpx;
}
.e1o .e1q {
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 34rpx;
    margin-top: 16rpx;
    text-align: center;
}
.e1o .e1q .e1r {
    width: 212rpx;
}
.e1o .e1q .e1s {
    width: 134rpx;
}
.e1o .e1q .e1t {
    padding-left: 52rpx;
    width: 212rpx;
}
.e1o .b_c {
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    line-height: 34rpx;
    margin-top: 24rpx;
}
.e1o .x2 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 12rpx;
}
.drn {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 40rpx 40rpx;
    width: 580rpx;
}
.drn .dro {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.drn .ck9 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
}
.drn .ck9 text {
    color: #151516;
    font-weight: 700;
}
.drn .ck9:first-child {
    margin-top: 24rpx;
}
.euo {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    justify-content: center;
    line-height: 28rpx;
    padding: 34rpx 0;
}
.tt {
    background: #fff;
}
</style>
