Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a1 =
    exports.a0 =
    exports.a$ =
    exports.a =
    exports._ =
    exports.Z =
    exports.Y =
    exports.X =
    exports.W =
    exports.V =
    exports.U =
    exports.T =
    exports.S =
    exports.R =
    exports.Q =
    exports.P =
    exports.O =
    exports.N =
    exports.M =
    exports.L =
    exports.K =
    exports.J =
    exports.I =
    exports.H =
    exports.G =
    exports.F =
    exports.E =
    exports.D =
    exports.C =
    exports.B =
    exports.A =
    exports.$ =
        void 0;
exports.a2 = function (e) {
    return (function (e) {
        var { memberNum: a, supplyOrderCnt: p } = e;
        return t(
            t({}, e),
            {},
            {
                memberNumStr: a > 10 ? a + '+' : a,
                supplyOrderCntStr: p > 10 ? p + '+' : p,
                desensitiMemberNumStr: (0, r.fJ)(a),
                desensitiSupplyOrderCntStr: (0, r.fJ)(p)
            }
        );
    })(
        (function (e) {
            var { markExtInfo: t } = e;
            if (t && t.length) {
                var a = t.filter((e) => 66 === e.markId && [62, 65, 64, 63].indexOf(e.subType) > -1)[0];
                if (a) {
                    e.userTagVolist = [
                        {
                            imgUrl: (0, r.k)(r.cp[a.subType], 'icon'),
                            style: 'height: 32rpx;width: 136rpx;'
                        }
                    ].concat(e.userTagVolist || []);
                }
            }
            return e;
        })(e)
    );
};
exports.b3 =
    exports.b2 =
    exports.b1 =
    exports.b0 =
    exports.b$ =
    exports.b =
    exports.az =
    exports.ay =
    exports.ax =
    exports.aw =
    exports.av =
    exports.au =
    exports.at =
    exports.as =
    exports.ar =
    exports.aq =
    exports.ap =
    exports.ao =
    exports.an =
    exports.am =
    exports.al =
    exports.ak =
    exports.aj =
    exports.ai =
    exports.ah =
    exports.ag =
    exports.af =
    exports.ae =
    exports.ad =
    exports.ac =
    exports.ab =
    exports.aa =
    exports.a_ =
    exports.aZ =
    exports.aY =
    exports.aX =
    exports.aW =
    exports.aV =
    exports.aU =
    exports.aT =
    exports.aS =
    exports.aR =
    exports.aQ =
    exports.aP =
    exports.aO =
    exports.aN =
    exports.aM =
    exports.aL =
    exports.aK =
    exports.aJ =
    exports.aI =
    exports.aH =
    exports.aG =
    exports.aF =
    exports.aE =
    exports.aD =
    exports.aC =
    exports.aB =
    exports.aA =
    exports.a9 =
    exports.a8 =
    exports.a7 =
    exports.a6 =
    exports.a5 =
    exports.a4 =
    exports.a3 =
        void 0;
exports.b4 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    var { commissionTotal: t, helpSellCommDetail: a, extSupplyCommDetail: p, recCommDetail: s } = e;
    var { extSupplyCommIn: o, recHelpSellCommIn: i, helpSellCommIn: l } = t || {};
    var { helpSellOrderAmount: n, orderCnt: _ } = a || {};
    var { maxExtSupplyRate: c = '-', minExtSupplyRate: u = '-' } = p || {};
    var { maxRecHelpSellCommRate: g = '-', minRecHelpSellCommRate: m = '-', recHelpSellTotCnt: x = '-' } = s || {};
    var d = '-' === c ? '-' : c / 1000;
    var h = '-' === u ? '-' : u / 1000;
    var b = '-' === g ? '-' : g / 1000;
    var y = '-' === m ? '-' : m / 1000;
    return {
        extSupplyCommIn: r.N.price(o, 100),
        recHelpSellCommIn: r.N.price(i, 100),
        helpSellCommIn: r.N.price(l, 100),
        helpSellOrderAmount: r.N.price(n, 100),
        orderCnt: _,
        extSupplyRate: d === h ? h : h + '-' + d,
        recHelpSellCommRate: y === b ? y : y + '-' + b,
        recHelpSellTotCnt: x
    };
};
exports.bU =
    exports.bT =
    exports.bS =
    exports.bR =
    exports.bQ =
    exports.bP =
    exports.bO =
    exports.bN =
    exports.bM =
    exports.bL =
    exports.bK =
    exports.bJ =
    exports.bI =
    exports.bH =
    exports.bG =
    exports.bF =
    exports.bE =
    exports.bD =
    exports.bC =
    exports.bB =
    exports.bA =
    exports.b9 =
    exports.b8 =
    exports.b7 =
    exports.b6 =
    exports.b5 =
        void 0;
exports.bV = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/user/info/user_base/query'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    )
        .then(function (e) {
            if (void 0 === e) {
                e = {};
            }
            return e.result;
        })
        .catch(() => {});
};
exports.d =
    exports.c0 =
    exports.c =
    exports.bz =
    exports.by =
    exports.bx =
    exports.bw =
    exports.bv =
    exports.bu =
    exports.bt =
    exports.bs =
    exports.br =
    exports.bq =
    exports.bp =
    exports.bo =
    exports.bn =
    exports.bm =
    exports.bl =
    exports.bk =
    exports.bj =
    exports.bi =
    exports.bh =
    exports.bg =
    exports.bf =
    exports.be =
    exports.bd =
    exports.bc =
    exports.bb =
    exports.ba =
    exports.b_ =
    exports.bZ =
    exports.bY =
    exports.bX =
    exports.bW =
        void 0;
exports.e = h;
exports.f = void 0;
exports.g = function (e) {
    var { supplierActivityUserScoreDtl: a, totalHelpAmt: p, helpAmt: s, replyMessageList: o = [] } = e;
    var { score: i, scoreUrl: l, updatedAt: n } = a;
    return t(
        t({}, a),
        {},
        {
            totalHelpAmtYuan: p >= 0 ? r.N.price(p, 100) : '',
            helpAmtYuan: s >= 0 ? r.N.price(s, 100) : '',
            totalScore: (i || {}).totalScore,
            scoreUrl: (l || []).slice(0, 3),
            updatedAtStr: r.N.formatTime(n, 'YYYY/MM/dd hh:mm'),
            activity: h(e.activity),
            replyMessageList: o
        }
    );
};
exports.z =
    exports.y =
    exports.x =
    exports.w =
    exports.v =
    exports.u =
    exports.t =
    exports.s =
    exports.r =
    exports.q =
    exports.p =
    exports.o =
    exports.n =
    exports.m =
    exports.l =
    exports.k =
    exports.j =
    exports.i =
    exports.h =
        void 0;
var e = require('../@babel/runtime/y');
var t = require('../@babel/runtime/w');
var a = require('../@babel/runtime/a');
var r = require('../c');
var p = require('./$/kz');
require('../n/bh/a');
exports.M = 4;
var s = {
    levelMap: {
        total: 0,
        quality: 0,
        speed: 0,
        afterSale: 0
    },
    imageList: [],
    inputText: '',
    isAnonymous: true
};
var o = {
    handleTotalLevelChange(e) {
        var t = e.detail;
        var a = (0, r.g)(e, 'key');
        this.changeValue(a, t);
        this.$emit('updateCommentsLength');
    },
    handleDetailLevelChange(e) {
        var { key: t, value: a } = e.detail;
        this.changeValue(t, a);
    },
    changeValue(e, t) {
        'total' === e ? this.setTotalLevel(t) : this.setData(a({}, 'levelMap.' + e, t));
    },
    setTotalLevel(e) {
        this.setData({
            levelMap: {
                total: e,
                quality: e,
                speed: e,
                afterSale: e
            }
        });
    },
    handleTextChange(e) {
        var { value: t } = e.detail;
        this.setData({
            inputText: t
        });
    },
    handleImageChange(e) {
        var { imageList: t } = e.detail;
        this.setData({
            imageList: t
        });
    },
    handleDeleteImage(e) {
        var { index: t } = e.detail;
        var { imageList: a } = this;
        a.splice(t, 1);
        this.setData({
            imageList: a
        });
    },
    handleAddImage: (0, r._)(function () {
        var that = this;
        var { imageList: t } = that;
        return (0, r.f)(
            (0, r.as)({
                count: 3 - t.length,
                sizeType: ['original', 'compressed'],
                sourceType: ['album', 'camera']
            }).catch(() => ({})),
            function (a) {
                var { tempFilePaths: p = [] } = a;
                (0, r.i)({
                    mask: true
                });
                return (0, r.n)(
                    (0, r.fv)(p, function (e) {
                        return (0, r.f)(
                            (0, r.at)({
                                filePath: e,
                                anti: false
                            }).catch((e) => {}),
                            function (e) {
                                var { originUrl: a = '' } = e || {};
                                if (a) {
                                    t.push({
                                        url: a
                                    });
                                }
                            }
                        );
                    }),
                    function () {
                        (0, r.j)();
                        that.setData({
                            imageList: t
                        });
                    }
                );
            }
        );
    })
};
var i =
    ((exports.b = {
        data() {
            return s;
        },
        mixins: [r.a],
        methods: o
    }),
    (exports.bU = t(
        {
            mixins: [r.gl],
            data: s
        },
        o
    )),
    (exports.bD = {
        page_sn: 98024,
        page_name: 'ktt_reco_comm_detail'
    }),
    (exports.bM = {
        page_sn: 98025,
        page_name: 'ktt_set_reco_commision'
    }),
    (exports.z = {
        page_sn: 84920,
        page_name: 'ktt_help_sell_activity'
    }),
    (exports.I = {
        page_sn: 96799,
        page_name: 'ktt_invite_supply_comments'
    }),
    (exports.E = {
        page_sn: 104770,
        page_name: 'ktt_evaluate_single_supply'
    }),
    (exports.bT = {
        page_sn: 96797,
        page_name: 'ktt_supply_comments'
    }),
    (exports.bQ = {
        page_sn: 108338,
        page_name: 'ktt_supply_comment_feeds'
    }),
    (exports.a7 = {
        page_sn: 95658,
        page_name: 'ktt_help_sell_records'
    }),
    (exports.ar = {
        page_sn: '95093',
        page_name: 'ktt_help_sell_wait_review'
    }),
    (exports.K = {
        page_sn: 86588,
        page_name: 'ktt_commission_detail'
    }),
    (exports.n = {
        page_sn: 67683,
        page_name: 'ktt_commission_manager'
    }),
    (exports.bC = {
        page_sn: '77550',
        page_name: 'ktt_rec_help_seller_manage'
    }),
    (exports.O = {
        page_sn: 95087,
        page_name: 'ktt_helpsell_autocheck_settings'
    }),
    (exports.W = {
        page_sn: 95088,
        page_name: 'ktt_helpsell_autocheck_preview'
    }),
    (exports.aJ = {
        page_sn: 71917,
        page_name: 'ktt_help_seller_extra_bonus'
    }),
    (exports.aO = {
        page_sn: 96213,
        page_name: 'ktt_helpseller_filter'
    }),
    (exports.aR = {
        page_sn: 80142,
        page_name: 'ktt_help_seller_group'
    }),
    (exports.b0 = {
        page_sn: '69300',
        page_name: 'ktt_help_seller_manage'
    }),
    (exports.ba = {
        page_sn: 93653,
        page_name: 'ktt_helpsell_promotion'
    }),
    (exports.bp = {
        page_sn: 54665,
        page_name: 'ktt_manage_help_sellers'
    }),
    (exports.bd = {
        page_sn: 96214,
        page_name: 'ktt_helpseller_selection'
    }),
    (exports.by = {
        page_sn: '55844',
        page_name: 'ktt_part_commission_manage'
    }),
    (exports.bH = {
        page_sn: 82684,
        page_name: 'ktt_set_bonus_list'
    }),
    (exports.b_ = {
        page_sn: 94804,
        page_name: 'ktt_today_star_captains'
    }),
    (exports.az = {
        page_sn: '100331',
        page_name: 'ktt_help_seller_batch_manager'
    }),
    (exports.b7 = {
        page_sn: '100332',
        page_name: 'ktt_help_seller_message'
    }),
    (exports.aZ = {
        page_sn: '100333',
        page_name: 'ktt_help_seller_group_select'
    }),
    (exports.bI = {
        page_sn: '104202',
        page_name: 'ktt_set_help_sell_reward'
    }),
    (exports.ab = {
        page_sn: '104203',
        page_name: 'ktt_help_sell_reward_detail'
    }),
    (exports.aj = {
        page_sn: '104204',
        page_name: 'ktt_help_sell_reward_list'
    }),
    (exports.ah = {
        page_sn: '104205',
        page_name: 'ktt_help_sell_reward_record'
    }),
    (exports.an = {
        page_sn: '104206',
        page_name: 'ktt_help_sell_reward_to_c'
    }),
    (exports.aA = {
        page_sn: '104006',
        page_name: 'ktt_help_seller_batch_rec'
    }),
    (exports.au = {
        page_sn: '104005',
        page_name: 'ktt_help_seller_batch_apply'
    }),
    (exports.Y = {
        page_sn: '106759',
        page_name: 'ktt_help_sell_change_history'
    }),
    (exports.bm = {
        page_sn: '105757',
        page_name: 'ktt_lhb_record_to_c'
    }),
    (exports.h = {
        page_sn: '105536',
        page_name: 'ktt_choose_join_activity'
    }),
    (exports.bu = {
        page_sn: '105537',
        page_name: 'ktt_no_participate_lhb'
    }),
    (exports.H = {
        page_sn: '107308',
        page_name: 'ktt_hs_all_comments'
    }),
    (exports.bg = {
        page_sn: '107309',
        page_name: 'ktt_hs_activity_comments'
    }),
    (exports.ay = {
        page_sn: '109615',
        page_name: 'ktt_help_seller_batch_apply_report'
    }),
    (exports.aG = {
        page_sn: '110301',
        page_name: 'ktt_help_seller_batch_rec_group'
    }),
    (exports.bP = {
        page_sn: '113210',
        page_name: 'ktt_star_activity_zone'
    }),
    (exports.bA = {
        page_sn: '114668',
        page_name: 'ktt_rec_help_seller_commission_detail'
    }),
    (exports.bF = {
        page_sn: 116681,
        page_name: 'ktt_recommend_star_activity'
    }),
    (exports.bt = {
        page_sn: '117869',
        page_name: 'ktt_new_reply_message'
    }),
    (exports.C = {
        page_sn: '117870',
        page_name: 'ktt_comment_detail'
    }),
    (exports.a8 = {
        page_sn: '119787',
        page_name: 'ktt_help_sell_relation_introduce'
    }),
    (exports.a0 = {
        page_sn: '119789',
        page_name: 'ktt_help_sell_circle'
    }),
    (exports.a3 = {
        page_sn: '119790',
        page_name: 'ktt_help_sell_circle_center'
    }),
    (exports.a5 = {
        page_sn: '119791',
        page_name: 'ktt_help_sell_circle_intro'
    }),
    (exports.G = {
        page_sn: '119792',
        page_name: 'ktt_grouping_manager'
    }),
    (exports.bn = {
        page_sn: '121519',
        page_name: 'ktt_lhb_reward_pay'
    }),
    (exports.bX = {
        page_sn: '121056',
        page_name: 'ktt_supply_group_recycle_list'
    }),
    (exports.bY = {
        page_sn: '122158',
        page_name: 'ktt_supplyer_manage'
    }),
    (exports.bs = {
        page_sn: '125074',
        page_name: 'ktt_new_relation_list'
    }),
    (exports.bi = {
        page_sn: '128347',
        page_name: 'ktt_invitation_recommender'
    }),
    (exports.b8 = {
        page_sn: '129510',
        page_name: 'ktt_help_seller_operation_grouper'
    }),
    (exports.o = {
        page_sn: '129511',
        page_name: 'ktt_create_operation_plan'
    }),
    (exports.bw = {
        page_sn: '129512',
        page_name: 'ktt_operation_plan_detail'
    }),
    (exports.b9 = {
        page_sn: '129513',
        page_name: 'ktt_operation_plan_preview'
    }),
    (exports.b$ = {
        page_sn: '129268',
        page_name: 'advantage_description'
    }),
    (exports.bO = {
        page_sn: '129388',
        page_name: 'ktt_set_star_mark'
    }),
    (exports.c0 = {
        page_sn: '129655',
        page_name: 'ktt_today_star_qr'
    }),
    (exports.A = {
        page_sn: '129846',
        page_name: 'ktt_auto_batch_plan'
    }),
    (exports.aq = {
        page_sn: '130639',
        page_name: 'ktt_help_sell_user_detail_to_c'
    }),
    (exports.$ = {
        page_sn: '11111',
        page_name: 'ktt_help_sell_channel_list'
    }),
    (exports._ = {
        page_sn: '11111',
        page_name: 'ktt_help_sell_channel_data'
    }),
    (exports.a6 = {
        page_sn: '145027',
        page_name: 'ktt_help_sell_migrate'
    }),
    (exports.F = {
        canTab: '1',
        alreadyTab: '2'
    }),
    (exports.j = {
        COPY_HELP_SELL: 1,
        MENTION: 2,
        SHARE_HELP_SELL: 3
    }),
    (exports.a1 = {
        CODE: 2,
        PROMISE: 3,
        PERSONAL: 4,
        HELPSELL: 5
    }),
    (exports.S = {
        FIXED: 1,
        FREE: 2
    }),
    (exports.b2 = {
        HELP_SELL: '1',
        RECOMMEND: '2',
        EXCLUSIVE: '3'
    }),
    (exports.aL = {
        amountUp: 1,
        amountDown: 2,
        orderUp: 3,
        orderDown: 4
    }),
    (exports.b1 = {
        HELP_SELLER_MANAGE: 'help_seller_manager',
        HELP_SELL_MEMBER: 'help_sell_member'
    }),
    (exports.J = {
        comprehensive: 3,
        new: 0,
        sold: 1,
        commission: 2,
        wordMouth: 100,
        brand: 200,
        SUBSIDY: 1000003,
        ofenSell: 300,
        support: 400
    }));
var l =
    ((exports.L = a(
        a(
            a(
                a(
                    a(
                        a(
                            a(
                                a({}, i.comprehensive, {
                                    tracking: 5213717
                                }),
                                i.brand,
                                {
                                    tracking: 7686827,
                                    impr: 7686827,
                                    iconStyle: 'width: 48rpx;height: 51rpx;margin-right: 2rpx;'
                                }
                            ),
                            i.wordMouth,
                            {
                                tracking: 6682467,
                                impr: 6682467,
                                icon: (0, r.u)('wx/7e3f'),
                                iconStyle: 'width: 28rpx;height: 28rpx;margin-right: 10rpx;'
                            }
                        ),
                        i.new,
                        {
                            tracking: 5213718
                        }
                    ),
                    i.sold,
                    {
                        tracking: 5213719
                    }
                ),
                i.commission,
                {
                    impr: 5213720,
                    tracking: 5213720
                }
            ),
            i.ofenSell,
            {
                impr: 9661058,
                tracking: 9661058
            }
        ),
        i.support,
        {
            icon: (0, r.u)('wx/60c02b'),
            iconStyle: 'width: 28rpx;height: 28rpx;margin-right: 10rpx;'
        }
    )),
    (exports.U = {
        CHECK_ONE: 0,
        CHECK_ALL: 1
    }),
    (exports.T = [
        {
            text: '近30天',
            type: 3
        },
        {
            text: '全部',
            type: 0
        },
        {
            text: '前日',
            type: 4
        },
        {
            text: '昨日',
            type: 5
        },
        {
            text: '上周',
            type: 6
        },
        {
            text: '本周',
            type: 7
        },
        {
            text: '上月',
            type: 8
        },
        {
            text: '本月',
            type: 9
        }
    ]));
var n = (exports.P = [
    {
        text: '不限'
    }
]);
var _ = (exports.D = '帮卖金额不限');
var c = (exports.d = {
    limitText: _,
    priceLimitIndex: 0,
    timeLimitIndex: 0,
    minPriceYuan: '',
    maxPriceYuan: '',
    hasFilter: false,
    visible: false
});
var u =
    ((exports.bx = {
        INIT: 0,
        SENDING: 1,
        SUCCESS: 2
    }),
    (exports.r = {
        NOTICE: 2,
        CHAT: 3
    }),
    (exports.p = {
        TOPIC: 1,
        NORMAL: 0
    }),
    (exports.f = (0, r.b$)({
        b: [r.cd],
        d: {
            showFilterSelector: t({}, c)
        },
        m: {
            getPriceLimit(e) {
                var { minPriceYuan: t = '', maxPriceYuan: a = '' } = e;
                var r = {};
                t
                    ? Object.assign(r, {
                          amountMin: Math.round(100 * parseFloat(t))
                      })
                    : Object.assign(r, {
                          amountMin: ''
                      });
                a
                    ? Object.assign(r, {
                          amountMax: Math.round(100 * parseFloat(a))
                      })
                    : Object.assign(r, {
                          amountMax: ''
                      });
                return r;
            },
            getLimitText(e, t) {
                if (void 0 === e) {
                    e = c;
                }
                if (void 0 === t) {
                    t = '帮卖金额';
                }
                var { minPriceYuan: a, maxPriceYuan: r, timeLimitIndex: p } = e;
                var s = '' + (l[p].type ? l[p].text : '') + t;
                return '' === a && '' === r ? '' + s + n[0].text : '' === a ? '' + s + r + '以下' : '' === r ? '' + s + a + '以上' : '' + s + a + '-' + r;
            },
            gx: (e) => {
                var { timeLimitIndex: t = 0 } = e;
                return {
                    dateType: l[t].type
                };
            },
            gy(e) {
                var { visible: t } = this.showFilterSelector;
                this.standardLogClick(e);
                this.setData({
                    'showFilterSelector.visible': !t
                });
            }
        }
    })),
    (exports.bo = {
        url: '/api/ktt_gameplay/dragon_tiger_billboard/redeem/reward',
        $c: true,
        $s: true
    }),
    (exports.Q = {
        url: '/api/ktt_gateway/user/rec/help_sell_cfg_info',
        $c: true
    }),
    (exports.V = {
        url: '/api/ktt_gateway/help_sell/modify_owner_audit_switch',
        $c: true
    }),
    (exports.X = {
        url: '/api/ktt_gateway/rec_help_sell/page_query_audit_rec_help_sell',
        $c: true
    }),
    (exports.at = {
        url: '/api/ktt_gateway/rec_help_sell/batch_audit',
        $c: true
    }),
    (exports.as = {
        url: '/api/ktt_gateway/rec_help_sell/owner_audit',
        $c: true
    }),
    (exports.bc = {
        url: '/api/ktt/papeete/help_sell/ranklist',
        method: 'GET',
        $c: true
    }),
    (exports.bB = {
        url: '/api/ktt_gateway/rec_help_sell/query_rec_help_sell_comm/list',
        $c: true,
        $s: true
    }),
    (exports.b5 = {
        url: '/api/ktt_gateway/business/statistics/supply_comm/stat',
        $c: true
    }),
    (exports.aT = {
        url: '/api/ktt_gateway/follower_group/query_group_overview',
        $c: true
    }));
var g =
    ((exports.aM = {
        url: '/api/ktt_gateway/help_sell/query_overview_stat',
        $c: true
    }),
    (exports.aN = {
        url: '/api/ktt_gateway/help_sell/query_deleted_help_sell_log',
        $c: true,
        $s: true,
        $e: true
    }),
    (exports.aP = {
        url: '/api/ktt_gateway/help_sell/undo_delete_help_sell',
        $c: true,
        $s: true
    }),
    (exports.aY = {
        url: '/api/ktt_gateway/follower_group/create',
        $c: true
    }),
    (exports.aX = {
        url: '/api/ktt_gateway/follower_group/modify',
        $c: true
    }),
    (exports.aW = {
        url: '/api/ktt_gateway/follower_group/delete',
        $c: true
    }),
    (exports.aV = {
        url: '/api/ktt_gateway/follower_group/page_query_group_follower',
        $c: true,
        $s: true
    }),
    (exports.a_ = {
        url: '/api/ktt_gateway/rec_help_sell/page_query_supply_owner',
        $c: true,
        $s: true
    }),
    (exports.x = {
        url: '/api/ktt_gateway/rec_owner_group/query_group',
        $c: true
    }),
    (exports.a4 = {
        url: '/api/ktt_gateway/rec_owner_group/create_group',
        $c: true
    }),
    (exports.aI = {
        url: '/api/ktt_gateway/rec_owner_group/modify_group',
        $c: true
    }),
    (exports.aH = {
        url: '/api/ktt_gateway/rec_owner_group/delete_group',
        $c: true
    }),
    (exports.av = {
        url: '/api/ktt_gateway/rec_help_sell/query_owner_info_batch_rec',
        $c: true
    }),
    (exports.ax = {
        url: '/api/ktt_gateway/rec_help_sell/batch_accept_rec_help_sell',
        $c: true,
        $e: true
    }),
    (exports.aw = {
        url: '/api/ktt_gateway/help_sell/check_help_sell',
        $c: true,
        $e: true
    }),
    (exports.b6 = {
        url: '/api/ktt/driver/activity/check/need/guide',
        $c: true
    }),
    (exports.bb = {
        url: '/api/ktt_gateway/rec_help_sell/promotion_auto_be_helpsell',
        $c: true
    }),
    (exports.bq = {
        url: '/api/ktt/papeete/statistics/activity/help_sell/detail',
        method: 'GET',
        $c: true
    }),
    (exports.br = {
        url: '/api/ktt_gateway/help_sell/query_not_help_sell',
        $c: true
    }),
    (exports.be = {
        url: '/api/ktt_gateway/help_sell/query_help_sell_by_condition',
        $c: true,
        $s: true,
        $e: true
    }),
    (exports.bf = {
        url: '/api/ktt_gateway/help_sell/batch_delete_help_sell',
        $c: true,
        $s: true
    }),
    (exports.w = {
        url: '/api/ktt_gateway/business/statistics/supply/detail',
        $c: true
    }),
    (exports.bz = {
        url: '/api/ktt/business/follower/help_sell/quit',
        $c: true
    }),
    (exports.b3 = {
        url: '/api/ktt_gateway/rec_help_sell/query_rec_commission_overview',
        $c: true
    }),
    (exports.bE = {
        url: '/api/ktt_gateway/rec_help_sell/query_single_recommender_detail',
        $c: true
    }),
    (exports.bN = {
        url: '/api/ktt_gateway/user/rec/modify_rec_commission_rate',
        $c: true
    }),
    (exports.bL = {
        url: '/api/ktt_gateway/helpsell/award/create_activity',
        $c: true
    }),
    (exports.ag = {
        url: '/api/ktt_gateway/helpsell/award/modify_activity',
        $c: true
    }),
    (exports.ac = {
        url: '/api/ktt_gateway/helpsell/award/query_my_award_activity',
        $c: true
    }),
    (exports.a9 = {
        url: '/api/ktt_gateway/helpsell/award/page_query_award_list',
        $c: true,
        $s: true,
        $e: true
    }),
    {
        url: '/api/ktt_gateway/helpsell/award/query_supply_activity',
        $c: true
    });
exports.ao = {
    url: '/api/ktt_gateway/helpsell/award/query_specific_award_detail',
    $c: true,
    $e: true
};
exports.a$ = {
    url: '/api/ktt_mall/supply_migration/query_migration_invite_notice',
    $c: true,
    $e: true
};
exports.i = {
    url: '/api/ktt_group/activity_feeds/query_supply_feed',
    $c: true
};
exports.bv = {
    url: '/api/ktt_group/activity_feeds/query_feed_without_hide',
    $c: true
};
exports.q = {
    url: '/api/ktt_gateway/helpsell/award/query_last_prohibit_activity_no_list',
    $c: true,
    $e: true
};
exports.v = {
    url: '/api/supplier/batch_score',
    $c: true,
    $s: true,
    $e: true
};
exports.bl = {
    url: '/api/supplier/score_feeds',
    $c: true
};
exports.bW = {
    url: '/api/supplier/score',
    $c: true,
    $s: true
};
exports.bR = {
    url: '/api/supplier/show_score',
    $c: true,
    $s: true,
    $e: true
};
exports.bS = {
    url: '/api/supplier/query_score',
    $c: true,
    $s: true,
    $e: true
};
exports.u = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/supplier/supplier_no_score_list'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(() => {});
};
exports.m = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt/papeete/query_site_commission_overview',
                method: 'GET',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.k = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt/papeete/query_help_sell_commission_overview',
                method: 'GET',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.l = {
    url: '/api/supplier/query_help_score',
    $c: true,
    $s: true
};
var m = {
    url: '/api/ktt_scm/message_box/supply/score_reply_msg_num',
    $c: true
};
var x =
    ((exports.a = {
        url: '/api/score/reply/del',
        $c: true
    }),
    (exports.c = {
        url: '/api/score/reply/add',
        $c: true,
        $s: true
    }),
    (exports.bZ = {
        url: '/api/ktt_gateway/help_sell/query_rela_cnt_with_limit',
        $c: true,
        $s: true
    }),
    (exports.bK = {
        url: '/api/ktt_gameplay/dragon_tiger_billboard/create',
        $c: true,
        $s: true
    }),
    (exports.bJ = {
        url: '/api/ktt_gameplay/dragon_tiger_billboard/update',
        $c: true,
        $s: true
    }),
    (exports.am = {
        url: '/api/ktt_gameplay/dragon_tiger_billboard/page_query/by_supplier',
        $c: true,
        $s: true
    }),
    (exports.ap = {
        url: '/api/ktt_gameplay/dragon_tiger_billboard/detail/by_seller',
        $c: true,
        $e: true,
        $s: true
    }),
    {
        url: '/api/ktt_gameplay/dragon_tiger_billboard/page_query/by_seller',
        $c: true,
        $s: true
    });
var d = {
    url: '/api/ktt_gameplay/dragon_tiger_billboard/simple_stats/by_seller',
    $c: true,
    $s: true
};
function h(e) {
    if (e) {
        var {
            activityNo: t,
            activityTitle: a,
            ownerUserNo: p,
            goodsPicList: s,
            goodsMaxPrice: o,
            goodsMinPrice: i,
            participateCount: l,
            cancelCount: n,
            visitCount: _,
            actualIncome: c,
            totalRefundAmount: u,
            activityType: g
        } = e;
        return {
            activityNo: t,
            activityTitle: a,
            ownerUserNo: p,
            goodsPicList: s || [],
            goodsPriceRangeYuan: o === i ? r.N.price(i, 100) : r.N.price(i, 100) + '-' + r.N.price(o, 100),
            participateCount: l,
            cancelCount: n,
            visitCount: _,
            actualIncomeYuan: c || '',
            totalRefundAmountYuan: r.N.price(u, 100),
            activityType: g
        };
    }
}
exports.ae = {
    url: '/api/ktt_gameplay/dragon_tiger_billboard/detail/by_supplier',
    $c: true,
    $s: true
};
exports.aa = {
    url: '/api/ktt_gameplay/dragon_tiger_billboard/page_query/reward_user',
    $c: true,
    $s: true
};
exports.af = {
    url: '/api/ktt_gameplay/dragon_tiger_billboard/cancel',
    $c: true,
    $s: true
};
exports.Z = {
    url: '/api/ktt_gateway/dedicated_help_sell/page_query_op_record',
    $c: true
};
exports.bj = {
    url: '/api/ktt_gateway/rec_help_sell/query_can_invite_ptk',
    $c: true
};
var b = (exports.R = {
    unStart: 0,
    start: 1,
    close: 2,
    cacnel: 3,
    end: 4
});
var y = (exports.ad = {
    CASH: 1,
    CUSTOM: 0
});
var k = {
    showPublicPraise: false,
    publicPraiseInfo: {}
};
var w = {
    onLoad() {
        var e;
        ((null === (e = this.pageProperties) || void 0 === e ? void 0 : e.page_name) === r.bA.page_name && this.checkIsJump && this.checkIsJump()) ||
            this.onHelpSellPublicPraiseLoadLogic();
    },
    onHelpSellPublicPraiseLoadLogic() {
        this.checkFrequencyShow([27]);
    },
    onUnload() {
        if (this.timer) {
            clearTimeout(this.timer);
        }
    },
    cL: (0, r._)(function (e) {
        var that = this;
        var { showPublicPraise: a, freqShowStore: s = {} } = that;
        var o = {};
        that.standardLogClick(e);
        return (0, r.d)(
            function () {
                if (!a && !s[27]) {
                    var { userNo: t } = (0, r.g)(e);
                    return (0, r.f)((0, p.g)(t), function (e) {
                        o = e;
                    });
                }
            },
            function () {
                (Object.hasOwnProperty.call(o, 'success') && !o.success) ||
                    (s[27] && a && that.hideFrequencyShow(27),
                    that.setData({
                        showPublicPraise: !a,
                        publicPraiseInfo: o.result || {}
                    }));
            }
        );
    })
};
var { onLoad: v, onUnload: $ } =
    ((exports.B = t(
        {
            mixins: [r.hh, r.gZ],
            data: t({}, k)
        },
        w
    )),
    w);
var S = e(w, ['onLoad', 'onUnload']);
var f =
    ((exports.s = (0, r.b$)({
        b: [r.cd, r.cj],
        onSign() {
            var e;
            ((null === (e = this.pageProperties) || void 0 === e ? void 0 : e.page_name) === r.bA.page_name && this.checkIsJump && this.checkIsJump()) ||
                this.onHelpSellPublicPraiseLoadLogic();
        },
        detached() {
            if (this.timer) {
                clearTimeout(this.timer);
            }
        },
        d: t({}, k),
        m: t({}, S)
    })),
    {
        helpNotReadNum: '',
        supplyNotReadNum: ''
    });
var N = {
    getScoreReplyMsgNum: (0, r._)(function (e) {
        if (void 0 === e) {
            e = '';
        }
        var that = this;
        return (0, r.f)(
            that
                .$baseRequest(
                    t(
                        t({}, m),
                        {},
                        {
                            data: {
                                from_uin: e
                            }
                        }
                    )
                )
                .catch(r.e),
            function (e) {
                var { result: t } = e || {};
                var { helpNotReadNum: r = 0, supplyNotReadNum: p = 0 } = t || {};
                that.setData({
                    helpNotReadNum: r,
                    supplyNotReadNum: p
                });
            }
        );
    }),
    gJ(e, t) {
        var { isHelpSeller: a = false, userNo: p = '' } = void 0 === e ? {} : e;
        var { log: s } = (0, r.g)(t || {});
        if (s) {
            this.$click({
                page_el_sn: s
            });
        }
        this.$addNextShowCallback(() => {
            this.getScoreReplyMsgNum(p);
        });
        (0, r.O)({
            url: r.L.newReplyMessage,
            params: {
                is_help_seller: a ? 1 : '',
                user_no: p
            }
        });
    }
};
function L(e) {
    var a;
    var {
        helpSellAmount: p = 0,
        nextDiffDmv: s = 0,
        currentAwardName: o,
        nextAwardName: i,
        status: l,
        awardIndex: n = 0,
        rewardType: _,
        alreadyReward: c,
        helpSellAwardRuleDetailVolist: u = []
    } = e;
    var g = _ === y.CASH;
    var m = p / (p + s);
    var x = (l === b.end || l === b.close) && 0 !== n;
    a = s && o ? 0.5 + m / 2 : m;
    return t(
        t({}, e),
        {},
        {
            helpSellAmountYuan: r.N.price(p, 100),
            startTime: r.N.formatTime(e.startTime, 'YYYY/MM/dd'),
            endTime: r.N.formatTime(e.endTime, 'YYYY/MM/dd'),
            hasReceiveCashReward: c,
            progressWidthPercent: x ? 100 : Math.floor(100 * a),
            nextDiffDmvYuan: r.N.price(s, 100),
            hasReward: x,
            currentAwardName: g ? r.N.price(o, 100) + '元' : o,
            nextAwardName: g ? r.N.price(i, 100) + '元' : i,
            isEndStatus: l === b.end && !n,
            helpSellAwardRuleDetailVolist: u.map((e) =>
                t(
                    t({}, e),
                    {},
                    {
                        ladderAmountYuan: r.N.price(e.ladderAmount, 100),
                        currentAwardName: g ? '¥' + r.N.price(e.ladderAwardAmount, 100) + '元' : e.ladderAward
                    }
                )
            )
        }
    );
}
exports.bh = t(
    {
        data: f
    },
    N
);
exports.t = (0, r.b$)({
    d: f,
    m: N
});
exports.y = {
    SALES: 1,
    CREATE_GROUP: 2,
    CREATE_GROUP_COUNT: 3,
    GROUP_UV: 4
};
class C extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(t({}, g), e),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'awardActId',
            name: 'RewardModel'
        });
        this.total = 0;
    }
    formatData(e) {
        var { awardActivityProcessVolist: t, total: a } = e.result;
        this.total = a;
        return t.map(L);
    }
}
function A(e) {
    var {
        curHelpSellGmv: a = 0,
        missions: p,
        activityFeedVo: s,
        curRewardDesc: o,
        nextStageGmv: i = 0,
        nextRewardDesc: l,
        status: n,
        rewardType: _,
        dragonTigerSn: c,
        startTimestamp: u,
        endTimestamp: g
    } = e;
    var m = 1 === _;
    var x = 1;
    var d = n === b.end;
    var h = (n === b.end || n === b.close) && o;
    if (i) {
        var y = a / (i + a);
        x = y < 1 && o ? 0.5 + y / 2 : Math.min(y, 1);
    }
    return t(
        t({}, e),
        {},
        {
            activityFeedVo: (0, r.dO)(s),
            startTime: r.N.formatTime(u / 1000, 'YYYY/MM/dd'),
            endTime: r.N.formatTime(g / 1000, 'YYYY/MM/dd'),
            curHelpSellGmvYuan: r.N.price(a, 100),
            nextDiffDmvYuan: r.N.price(i, 100),
            curRewardDesc: m ? r.N.price(o, 100) + '元' : o,
            nextRewardDesc: m ? r.N.price(l, 100) + '元' : l,
            hasReward: h,
            unStart: n === b.unStart,
            starting: n === b.start,
            cancel: n === b.cacnel,
            awardActId: c,
            hasReceiveCashReward: d,
            waitPay: m && n === b.close && o,
            progressWidthPercent: h ? 100 : 100 * x,
            missions:
                null == p
                    ? void 0
                    : p.map((e) =>
                          t(
                              t({}, e),
                              {},
                              {
                                  ladderAmountYuan: r.N.price(e.targetGmv, 100),
                                  currentAwardName: m ? '¥' + r.N.price(e.rewardAmount, 100) + '元' : e.rewardDesc
                              }
                          )
                      )
        }
    );
}
exports.ak = C;
class R extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(t({}, x), e),
            pageNumberKey: 'page',
            pageSizeKey: 'size',
            pageSize: 20,
            key: 'dragonTigerSn',
            name: 'GroupLhbRewardModel'
        });
        this.total = 0;
    }
    formatData(e) {
        var { billboardList: t = [], total: a } = e.result;
        this.total = a;
        return t.map(A);
    }
}
function T(e) {
    var { recCommissionRate: a = 0, userBaseInfoVo: r, ptkSetOwnerRecStatus: p } = e;
    return t(
        t(t({}, e), r),
        {},
        {
            recCommissionRate: parseFloat((a / 1000).toFixed(1)),
            isMarkStar: 1 === p,
            isHide: 2 === p
        }
    );
}
exports.al = R;
exports.ai = {
    data: {
        lhbList: [],
        hasMore: true,
        isLoading: false,
        total: 0,
        isGroupLhbTab: true
    },
    getModel() {
        return this.isGroupLhbTab ? this.getGroupRewardModel() : this.getRewardModel();
    },
    loadSupplyReward() {
        var e = this.getModel();
        this.setData({
            isLoading: true
        });
        return e
            .getNextPage()
            .then((t) => {
                var { originList: a = [], list: r = [], pageNumber: p } = t;
                var s = e.total;
                this.setData({
                    hasMore: a.length > 0,
                    lhbList: 1 === p ? r : this.lhbList.concat(r),
                    isLoading: false,
                    total: s
                });
            })
            .catch(() => {
                this.setData({
                    isLoading: false,
                    hasMore: false
                });
            });
    },
    tabReload: (0, r._)(function () {
        var that = this;
        that.getModel().reset();
        that.$showLoading({
            title: '加载中...'
        });
        return (0, r.f)(that.loadSupplyReward(), function () {
            that.$hideLoading();
        });
    }),
    changeTab(e) {
        var { value: t } = (0, r.g)(e);
        if (t !== this.isGroupLhbTab) {
            this.setData({
                hasMore: true,
                lhbList: [],
                isGroupLhbTab: t
            });
            return this.tabReload();
        }
    }
};
class M extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/rec_help_sell/page_query_can_rec_owner',
                    $c: true,
                    $s: true
                },
                e
            ),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 20,
            key: 'userNo',
            name: 'RecSupplyModel'
        });
    }
    formatData(e) {
        var { canRecOwnerInfoVos: t = [] } = e.result;
        return t.map(T);
    }
}
exports.aE = M;
var P = (exports.aB = {
    AMOUNT: 0,
    CNT: 1,
    RATE: 2
});
function E(e) {
    return t(
        t({}, e),
        {},
        {
            helpSellOrderAmt: r.N.price(e.helpSellOrderAmt, 100),
            helpSellOrderAmtYuan: r.N.price(e.helpSellOrderAmt, 100),
            extCommAmtYuan: r.N.price(e.extCommAmt, 100),
            groupId: e.groupId || -1,
            extraRate: e.extraSupplyRate / 1000 || ''
        }
    );
}
exports.aF = {
    DOWN: 0,
    UP: 1
};
exports.aC = a(
    a(
        a({}, P.RATE, {
            icon: 'https://promotion.pddpic.com/promo/ktt/wx/5aa9.png.slim.png',
            activeIcon: 'https://promotion.pddpic.com/promo/ktt/wx/5444.png.slim.png'
        }),
        P.AMOUNT,
        {
            icon: 'https://promotion.pddpic.com/promo/ktt/wx/78d5.png.slim.png',
            activeIcon: 'https://promotion.pddpic.com/promo/ktt/wx/5989.png.slim.png'
        }
    ),
    P.CNT,
    {
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/4c1b.png.slim.png',
        activeIcon: 'https://promotion.pddpic.com/promo/ktt/wx/ec4b.png.slim.png'
    }
);
exports.aD = [
    {
        name: '佣金比例',
        key: P.RATE,
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/7cfb.png.slim.png',
        activeIcon: 'https://promotion.pddpic.com/promo/ktt/wx/5444.png.slim.png'
    },
    {
        name: '累计获得佣金',
        key: P.AMOUNT,
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/e145.png.slim.png',
        activeIcon: 'https://promotion.pddpic.com/promo/ktt/wx/5989.png.slim.png'
    },
    {
        name: '累计跟团人次',
        key: P.CNT,
        icon: 'https://promotion.pddpic.com/promo/ktt/wx/a72c.png.slim.png',
        activeIcon: 'https://promotion.pddpic.com/promo/ktt/wx/ec4b.png.slim.png'
    }
];
class q extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt/statistics/activity/follower/help_sell/list',
                    $c: true,
                    $s: true
                },
                e
            ),
            pageNumberKey: 'page',
            pageSizeKey: 'size',
            pageSize: 10,
            key: 'userNo',
            name: 'HelpSellListModel'
        });
        this.total = 0;
    }
    formatData(e) {
        var { list: t, total: a } = e;
        this.total = a;
        return t.map(E);
    }
}
function D(e) {
    var { activity: a, supplyAvatar: p, supplyNickName: s, supplyActivityNo: o, uin: i, avatar: l, nickName: n } = e;
    var { goodsMinPrice: _, goodsMaxPrice: c, activityNo: u, activityTitle: g, participateCount: m, actualIncome: x, goodsPicList: d, createdAt: h, activityStatus: b } = a;
    var y = _ === c ? r.N.price(_, 100) : r.N.price(_, 100) + '-' + r.N.price(c, 100);
    var k = t(
        t({}, a),
        {},
        {
            fmtPrice: y,
            participateCount: m,
            isOver: b === r.M.STOPPED,
            isPreview: b === r.M.PREVIEW,
            notStarted: b === r.M.NOT_STARTED,
            timeSpan: h ? (0, r.ao)(parseFloat(h)) : '',
            displayImageList: d,
            title: g,
            ownerAvatar: l,
            ownerNickName: n
        }
    );
    return t(
        t({}, e),
        {},
        {
            activity: k,
            activityNo: u,
            activityTitle: g,
            goodsPriceRangeStr: y,
            participateCount: m,
            actualIncome: x,
            goodsPic: (0, r.k)(d, '[0].picUrl') || (0, r.ed)(),
            avatar: p,
            nickName: s,
            supplyActivityNo: o,
            supplyUserNo: i
        }
    );
}
exports.aK = (0, r.b$)({
    initProperties: {
        model: null
    },
    d: {
        listData: [],
        hasMore: false,
        isLoading: false,
        groupList: []
    },
    m: {
        getModel() {
            this.model || (this.model = new q());
            return this.model;
        },
        fo() {
            this.s({
                isLoading: true
            });
            var e = this.getModel();
            return e
                .getNextPage()
                .then((a) => {
                    var { abort: r, list: p = [], originList: s = [], pageNumber: o } = a;
                    if (!r) {
                        this.s({
                            hasMore: s.length > 0,
                            listData: 1 === o ? p : this.listData.concat(p),
                            isLoading: false
                        });
                        return t(
                            t({}, a),
                            {},
                            {
                                total: e.total
                            }
                        );
                    }
                })
                .catch(() => {
                    this.s({
                        hasMore: false,
                        isLoading: false
                    });
                });
        },
        loadFollowerGroup: (0, r._)(function () {
            var that = this;
            return (0, r.f)(that.$baseRequest(u).catch(r.e), function (t) {
                if (t && t.result) {
                    var { ownerGroupVolist: a = [] } = t.result;
                    that.s({
                        groupList: (a || []).map((e) => ((e.inputRate = ''), e))
                    });
                }
            });
        })
    }
});
exports.aS = {
    DEL: 1,
    ADD: 2,
    RECOVER: 3
};
exports.aU = {
    createEle: 5216794,
    lookEle: 5216844
};
exports.aQ = (0, r.b$)({
    d: {
        curSelectMap: {},
        curSelectSize: 0
    },
    m: {
        handleSelectChange(e) {
            var { curSelectMap: t } = (0, r.g)(e);
            this.s({
                curSelectMap: t,
                curSelectSize: Object.keys(t).length
            });
        }
    }
});
exports.N = (0, r.b$)({
    d: {
        newAddAwardCnt: 0,
        waitingRewardCount: 0,
        pkAwardCnt: 0,
        lhbAvatarList: []
    },
    m: t(
        {},
        {
            loadSupplyReward: (0, r._)(function () {
                var that = this;
                return (0, r.f)(
                    Promise.all([
                        that.$baseRequest(d).catch(r.e),
                        that
                            .$baseRequest(
                                t(
                                    t({}, g),
                                    {},
                                    {
                                        data: {
                                            page_number: 1,
                                            page_size: 5,
                                            history: true
                                        }
                                    }
                                )
                            )
                            .catch(r.e)
                    ]),
                    function (t) {
                        var [a, p] = t;
                        var { leaderAvatarList: s = [], todayAddCount: o = 0, onGoingCount: i = 0, waitingRewardCount: l = 0 } = (0, r.k)(a, 'result') || {};
                        var { newAddAwardCnt: n = 0, soonRewardCnt: _ = 0, awardActivityProcessVolist: c = [], pkAwardCnt: u = 0 } = (0, r.k)(p, 'result') || {};
                        that.setData({
                            newAddAwardCnt: n + o,
                            waitingRewardCount: l + _,
                            pkAwardCnt: u + i,
                            lhbAvatarList: (c || [])
                                .map((e) => e.ownerAvatar)
                                .concat(s)
                                .filter((e) => e)
                                .slice(0, 3)
                        });
                    }
                );
            })
        }
    )
});
class I extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/supplier/suppy_score_feeds_list',
                    $s: true,
                    $c: true
                },
                e
            ),
            pageNumberKey: 'page_no',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'activityNo',
            name: 'CommentFeedsModel'
        });
    }
    formatData(e) {
        var { feedList: t = [], hasMore: a } = e.result || {};
        this.hasMore = !!a;
        return t.map(D);
    }
}
exports.bk = I;
exports.bG = (0, r.b$)({
    m: {
        fO(e) {
            var { helpSellCopyActivity: p = {}, collectionActivityNo: s } = (0, r.g)(e);
            var { activityList: o } = this;
            var { status: i } = p;
            var l = (o || []).findIndex((e) => e.activityNo === s);
            if (l >= 0) {
                var n = o[l] || {};
                this.setData(
                    a(
                        {},
                        'activityList[' + l + ']',
                        t(
                            t({}, n),
                            {},
                            {
                                helpSellCopyActivity: p,
                                hasHelpSell: i === r.cn.HAS_SELL,
                                canHelpSell: i === r.cn.CAN_SELL
                            }
                        )
                    )
                );
            }
        }
    }
});
