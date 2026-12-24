Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.$ = function (e) {
    return (0, r.b)(g, {
        video_url: e
    });
};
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
        void 0;
exports.T = function (e) {
    var t = (0, r.am)();
    var { year: a, month: o, date: s } = r.N.timeParams(t / 1000);
    var p = e.slice(6, 10);
    var i = e.slice(10, 12);
    var n = e.slice(12, 14);
    var u = a - Number(p);
    var c = o - Number(i);
    var d = s - Number(n);
    return c < 0 || (0 === c && d < 0) ? u - 1 : u || 0;
};
exports.a$ = exports.a = exports._ = exports.Z = exports.Y = exports.X = exports.W = exports.V = exports.U = void 0;
exports.a0 = function (e) {
    return (0, r.b)(y, e);
};
exports.a1 = function (e) {
    return (0, r.b)(m, e);
};
exports.a4 = exports.a3 = exports.a2 = void 0;
exports.a5 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_group/group_query/query_group_no_for_business'
                },
                e
            ),
            {},
            {
                $c: true,
                timeout: 5000
            }
        )
    );
};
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
        void 0;
exports.af = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt/user/info/personal_center/background/modify'
                },
                e
            ),
            {},
            {
                $e: true
            }
        )
    );
};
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
        void 0;
exports.b$ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_vip/user_vip_for_business/modify_member_level'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
exports.b4 = exports.b3 = exports.b2 = exports.b1 = exports.b0 = void 0;
exports.bH = exports.bG = exports.bF = exports.bE = exports.bD = exports.bC = exports.bB = exports.bA = exports.b9 = exports.b8 = exports.b7 = exports.b6 = exports.b5 = void 0;
exports.bI = function (e, t, a) {
    return t === S.EQUAL ? a : e.filter((e) => e.winRateDecimal).reduce((e, t) => e + Math.round(10000 * t.winRateDecimal), 0) / 10000;
};
exports.bR = exports.bQ = exports.bP = exports.bO = exports.bN = exports.bM = exports.bL = exports.bK = exports.bJ = void 0;
exports.bS = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            {
                url: '/api/ktt_vip/user_vip_query_for_business/query_all_member_info'
            },
            e
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
exports.bT = void 0;
exports.bU = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            {
                url: '/api/ktt_vip/user_vip_for_business/open_vip'
            },
            e
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
exports.bV = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_vip/user_vip_for_business/modify_vip_rule'
                },
                e
            ),
            L
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
exports.bY = exports.bX = exports.bW = void 0;
exports.bZ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_vip/user_vip_query_for_business/query_curr_vip_rule'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
exports.b_ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_gateway/business/follow/query_member_list'
                },
                e
            ),
            {},
            {
                $s: true,
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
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
        void 0;
exports.br = function (e, t) {
    var { prizeType: a, createdAt: o, couponPrize: { minAmount: s, discountAmount: p } = {} } = e;
    e.createdAtStr = r.N.timeSpan(o / 1000, t / 1000) + '前';
    if ([b.PFPNLC, b.PFPFRC, b.CTPNLC, b.CTPFRC].includes(a)) {
        e.couponPrize.discountAmountYuan = +r.N.price(p, 100) || 0;
    }
    if ([b.PFPFRC, b.CTPFRC].includes(a)) {
        e.couponPrize.minAmountYuan = +r.N.price(s, 100) || 0;
    }
    return e;
};
exports.c6 =
    exports.c5 =
    exports.c4 =
    exports.c3 =
    exports.c2 =
    exports.c1 =
    exports.c0 =
    exports.c$ =
    exports.c =
    exports.bz =
    exports.by =
    exports.bx =
    exports.bw =
    exports.bv =
    exports.bu =
    exports.bt =
    exports.bs =
        void 0;
exports.c7 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_gateway/message/query/ktt/user/msg/push/setting'
                },
                e
            ),
            {},
            {
                $s: true,
                $c: true
            }
        )
    );
};
exports.c8 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_gateway/message/update/ktt/user/msg/push/setting'
                },
                e
            ),
            {},
            {
                $s: true,
                $c: true
            }
        )
    );
};
exports.cc =
    exports.cb =
    exports.ca =
    exports.c_ =
    exports.cZ =
    exports.cY =
    exports.cX =
    exports.cW =
    exports.cV =
    exports.cU =
    exports.cT =
    exports.cS =
    exports.cR =
    exports.cQ =
    exports.cP =
    exports.cO =
    exports.cN =
    exports.cM =
    exports.cL =
    exports.cK =
    exports.cJ =
    exports.cI =
    exports.cH =
    exports.cG =
    exports.cF =
    exports.cE =
    exports.cD =
    exports.cC =
    exports.cB =
    exports.cA =
    exports.c9 =
        void 0;
exports.da =
    exports.d9 =
    exports.d8 =
    exports.d7 =
    exports.d6 =
    exports.d5 =
    exports.d4 =
    exports.d3 =
    exports.d2 =
    exports.d1 =
    exports.d0 =
    exports.d =
    exports.cz =
    exports.cy =
    exports.cx =
    exports.cw =
    exports.cv =
    exports.cu =
    exports.ct =
    exports.cs =
    exports.cr =
    exports.cq =
    exports.cp =
    exports.co =
    exports.cn =
    exports.cm =
    exports.cl =
    exports.ck =
    exports.cj =
    exports.ci =
    exports.ch =
    exports.cg =
    exports.cf =
    exports.ce =
    exports.cd =
        void 0;
exports.db = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_gateway/kttshare/custom/image/support/scene/get'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
exports.dc = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_gateway/user/setting/query',
                    method: 'GET'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    ).then((e) => e && e.result);
};
exports.de = exports.dd = void 0;
exports.df = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_vip/user_vip_query_for_business/query_member_info_with_level'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
exports.dg = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_vip/user_vip_for_business/modify_member_score'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
exports.p =
    exports.o =
    exports.n =
    exports.m =
    exports.l =
    exports.k =
    exports.j =
    exports.i =
    exports.h =
    exports.g =
    exports.f =
    exports.e =
    exports.ds =
    exports.dr =
    exports.dq =
    exports.dp =
    exports.dn =
    exports.dm =
    exports.dl =
    exports.dk =
    exports.dj =
    exports.di =
    exports.dh =
        void 0;
exports.q = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            {
                url: '/api/ktt_vip/user_vip_for_customer/query/received_vip_detail_list',
                $s: true,
                $c: true
            },
            e
        )
    ).catch(r.e);
};
exports.z = exports.y = exports.x = exports.w = exports.v = exports.u = exports.t = exports.s = exports.r = void 0;
var e = require('../@babel/runtime/y');
var t = require('../@babel/runtime/a');
var a = require('../@babel/runtime/w');
var r = require('../c');
require('../n/bh/a');
var o;
var s = require('./$/ar');
var p = require('./$/f8');
var i = require('./$/js');
var n = require('./$/gf');
var u = require('./$/lk');
var c = ['lotteryId', 'lotteryStatus', 'finishedAt', 'finishedReason', 'createdAt', 'statsData'];
var d = ['lotteryId'];
var l = {
    url: '/api/ktt/safe/with_draw/check',
    $c: true
};
exports.aO = {
    url: '/api/collection_activity/activity/withdraw/query_balance_ontheway',
    $e: true
};
exports.J = {
    url: '/api/ktt_gateway/user/update_user',
    $c: true,
    $s: true
};
exports.cG = {
    url: '/api/ktt_group/platform_subsidy/v2/red_packet/obtain/summary',
    $c: true
};
exports.cI = {
    url: '/api/ktt_group/platform_subsidy/v2/red_packet/sales_subsidy/last_month/receive',
    $c: true
};
exports.aF = {
    url: '/api/ktt_group/platform_subsidy/v2/exclusive_red_packet/add_exclusive_users',
    $c: true
};
exports.aE = {
    url: '/api/ktt_gateway/business/follow/red_envelope/search_follow',
    $c: true
};
exports.ax = {
    url: '/api/ktt_group/platform_subsidy/v2/exclusive_red_packet/query_packet_list',
    $c: true
};
exports.aD = {
    url: '/api/ktt_group/platform_subsidy/v2/exclusive_red_packet/query_single_packet',
    $c: true
};
exports.ay = {
    url: '/api/ktt_group/platform_subsidy/v2/exclusive_red_packet/query_user_list',
    $c: true
};
exports.cZ = {
    url: '/api/ktt_vip/user_vip_query_for_business/query_statistic_info',
    $c: true
};
exports.cc = {
    url: '/api/ktt_group/platform_subsidy/v2/global_first_discount/create',
    $c: true
};
exports.cd = {
    url: '/api/ktt_group/platform_subsidy/v2/global_first_discount/query_current_discount',
    $c: true
};
exports.aV = {
    url: '/api/ktt_group/platform_subsidy/v2/global_first_discount/query_list',
    $c: true
};
exports.cJ = {
    url: '/api/ktt_group/platform_subsidy/v2/red_packet/pullnew_subsidy/receive',
    $c: true
};
exports.c$ = {
    url: '/api/ktt_vip/user_vip_for_business/preview_vip',
    $c: true
};
exports.cH = {
    url: '/api/ktt_group/platform_subsidy/v2/red_packet/sales_subsidy/receive',
    $c: true
};
exports.di = {
    url: '/api/ktt_group/platform_subsidy/v2/subscribe_red_packet/list',
    $c: true
};
exports.d0 = {
    url: '/api/ktt_vip/user_vip_query_for_business/query_recommended_vip_rule',
    $c: true,
    $e: true
};
exports.d1 = {
    url: '/api/ktt_vip/user_vip_for_business/stop_vip',
    $c: true
};
exports.s = {
    url: '/api/ktt_group/platform_subsidy/v2/red_packet/stop',
    $c: true
};
exports.c_ = {
    url: '/api/ktt_vip/user_vip_query_for_business/query_all_member_info',
    $c: true
};
exports.dj = {
    url: '/api/ktt_group/platform_subsidy/v2/subscribe_red_packet/create',
    $c: true
};
exports.dr = {
    url: '/api/collection_activity/activity/withdraw/process_wx_withdraw'
};
exports.ca = {
    url: '/api/ktt_vip/user_vip_for_customer/query/vip_detail',
    $c: true,
    $e: true
};
exports.ae = {
    url: '/api/ktt/business/follower/admin/accept',
    $c: true,
    $e: true
};
exports.a8 = {
    url: '/api/ktt_gateway/rec_help_sell/accept_rec_help_sell',
    $c: true,
    $e: true
};
exports.a9 = {
    url: '/api/ktt_gateway/dedicated_help_sell/accept_invite',
    $c: true,
    $e: true
};
exports.a7 = {
    url: '/api/ktt_gateway/dedicated_help_sell/query_owner',
    $c: true,
    $e: true
};
exports.aL = {
    url: '/api/ktt/fee_back/status/v2',
    method: 'GET',
    $c: true,
    $e: true
};
var _ = {
    url: '/api/ktt_gateway/earth/cmall/send_verification_code',
    $c: true
};
var m =
    ((exports.Z = {
        url: '/api/ktt_gateway/earth/cmall/bind_mobile',
        $c: true
    }),
    {
        url: '/api/ktt_gateway/earth/cmall/update_with_liveness',
        $c: true
    });
var x =
    ((exports.Q = {
        url: '/api/ktt_gateway/earth/cmall/query_merchant_info',
        $c: true
    }),
    (exports._ = {
        url: '/api/ktt_gateway/earth/cmall/verify_name_and_id_card_number',
        $c: true
    }),
    {
        url: '/api/ktt_gateway/earth/identity/get_face_liveness_session',
        $c: true
    });
var g = {
    url: '/api/ktt_gateway/earth/identity/detect_face_liveness_apply',
    $c: true
};
var h = {
    url: '/api/ktt_gateway/earth/identity/detect_face_liveness_progress',
    $c: true
};
var y = {
    url: '/api/ktt_gateway/earth/cmall/person_face_verify_risk',
    $e: true,
    $c: true
};
var f =
    ((exports.d5 = {
        url: '/api/ktt_gateway/user/setting/common/modify',
        $c: true,
        $s: true,
        $e: true
    }),
    (exports.d4 = {
        url: '/api/ktt_gateway/user/setting/prize/option/query',
        $c: true,
        $e: true
    }),
    (exports.cC = {
        url: '/api/ktt_order/business/top_up/create_order',
        $c: true,
        $e: true
    }),
    (exports.cB = {
        url: '/api/ktt_order/business/top_up/get_ticket',
        $c: true,
        $s: true
    }),
    (exports.cn = {
        url: '/api/ktt_gateway/earth/cmall/create_hmt_real_name/v2',
        $c: true,
        $s: true
    }),
    (exports.aS = {
        url: '/api/ktt_gateway/earth/cmall/query_mall_change_status',
        $c: true
    }),
    (exports.aT = {
        url: '/api/ktt_gateway/earth/cmall/pre_check_mall_subject_change',
        $c: true
    }),
    (exports.cR = {
        url: '/api/ktt_group/activity_goods/query_goods_replenish_remind',
        $c: true
    }),
    (exports.cF = {
        url: '/api/ktt_group/platform_subsidy/v2/red_packet_center/homepage',
        $c: true
    }),
    (exports.cM = {
        url: '/api/ktt_group/platform_subsidy/v2/red_packet_center/budget_operate_detail/query',
        $c: true
    }),
    (exports.cN = {
        url: '/api/ktt_group/platform_subsidy/v2/red_packet_center/budget_validity_detail/query',
        $c: true
    }),
    (exports.o = {
        url: '/api/ktt/safe/mall/risk/account/query',
        $c: true
    }),
    (exports.r = {
        url: '/api/ktt/safe/mall/risk/account/related_mall/query',
        $c: true,
        $s: true
    }),
    (exports.d7 = {
        url: '/api/ktt_gateway/user/setting/non_delivery/modify',
        $c: true
    }),
    (exports.cx = {
        url: '/api/ktt_gateway/kttshare/mini/program/scheme/statistics',
        $c: true
    }),
    (exports.cz = {
        url: '/api/ktt_gateway/kttshare/mini/program/wecom_img/query_by_sn',
        $c: true
    }),
    (exports.cv = {
        url: '/api/ktt_gateway/kttshare/mini/program/scheme/page_query',
        $c: true
    }),
    (exports.cs = {
        url: '/api/ktt_gateway/kttshare/activity/feeds/scheme/query',
        $c: true
    }),
    (exports.bw = {
        url: '/api/ktt_gameplay/lottery/bis/get_unfinished_lottery',
        $c: true
    }),
    (exports.by = {
        url: '/api/ktt_gameplay/lottery/bis/page_history_lottery',
        $c: true
    }),
    (exports.bx = {
        url: '/api/ktt_gameplay/lottery/bis/finish',
        $c: true
    }),
    (exports.ao = {
        url: '/api/ktt_group/red_packet/input_method/create',
        $c: true
    }),
    (exports.b6 = {
        url: '/api/ktt_group/red_packet/input_method/close',
        $c: true
    }),
    (exports.b7 = {
        url: '/api/ktt_group/red_packet/input_method/query_red_packet_list',
        $c: true
    }),
    (exports.b8 = {
        url: '/api/ktt_group/red_packet/input_method/query_red_packet_user',
        $c: true
    }),
    (exports.ac = {
        url: '/api/ktt_gateway/user/get_widget',
        $c: true,
        $e: true
    }),
    (exports.aZ = {
        url: '/api/ktt_group/activity_category/query_category_list',
        $c: true,
        $s: true
    }),
    (exports.a_ = {
        url: '/api/ktt_group/activity_category/create_category',
        $c: true,
        $s: true
    }),
    (exports.a$ = {
        url: '/api/ktt_group/activity_category/modify_category',
        $c: true,
        $s: true
    }),
    (exports.b0 = {
        url: '/api/ktt_group/activity_category/delete_category',
        $c: true,
        $s: true
    }),
    (exports.b1 = {
        url: '/api/ktt_group/activity_category/sort_categorys',
        $c: true,
        $s: true
    }),
    (exports.p = {
        url: '/api/ktt/safe/complaint/frozen_order/list',
        $c: true,
        $s: true
    }),
    (exports.aP = {
        url: '/api/ktt/safe/complaint/frozen_order/has_new',
        $c: true,
        $s: true,
        $e: true
    }),
    (exports.ar = {
        url: '/api/ktt_open/erp/auth/list_authorized_erp',
        $c: true,
        $s: true,
        $e: true
    }),
    (exports.as = {
        url: '/api/ktt_open/erp/auth/cancel_auth',
        $c: true,
        $s: true
    }),
    (exports.b2 = {
        url: '/api/ktt_group/activity_query/query_top_activity_list',
        method: 'POST',
        $c: true,
        $s: true
    }),
    (exports.b3 = {
        url: '/api/ktt_group/activity_operate/rerank_top_group',
        method: 'POST',
        $c: true,
        $s: true
    }),
    (exports.cV = {
        url: '/api/ktt/safe/risk_user/audit/commit',
        method: 'POST',
        $c: true,
        $s: true
    }),
    (exports.cW = {
        url: '/api/ktt/safe/risk_user/audit/query',
        method: 'POST',
        $c: true,
        $s: true
    }),
    (exports.ad = {
        url: '/api/ktt_group/activity_feeds/query_topic_feeds_in_personal_page',
        method: 'POST',
        $c: true,
        $s: true
    }),
    (exports.ck = {
        url: '/api/ktt_gateway/user/pwd/query_update_log',
        $c: true,
        $s: true
    }),
    (exports.ch = {
        url: '/api/ktt_gateway/user/pwd/set_password',
        $c: true,
        $s: true
    }),
    (exports.av = {
        using: 0,
        end: 1
    }),
    (exports.aw = {
        wait: 0,
        received: 10,
        expired: 20
    }),
    (exports.ak = {
        normal: 29,
        reduce: 30
    }),
    (exports.D = {
        using: 0,
        end: 1,
        expired: 2
    }),
    (exports.bP = [
        {
            value: 1,
            label: '近1天'
        },
        {
            value: 3,
            label: '近3天'
        },
        {
            value: 7,
            label: '近7天'
        },
        {
            value: 30,
            label: '近30天'
        }
    ]));
var b =
    ((exports.bL = 5),
    (exports.L = {
        PFPNLC: 11,
        PFPFRC: 12,
        CTPNLC: 13,
        CTPFRC: 14,
        CUSTOM: 21
    }));
var k = (exports.bs = {
    anyone: 1,
    subscriber: 2,
    customer: 3,
    specify: 4,
    partCustomer: 5
});
var v = (exports.bO = {
    week: 1,
    month: 2,
    year: 3,
    day: 4,
    three: 5
});
var w = (exports.bv = t(
    t(
        t(
            t(
                t({}, v.day, {
                    value: '近1天',
                    id: v.day
                }),
                v.three,
                {
                    value: '近3天',
                    id: v.three
                }
            ),
            v.week,
            {
                value: '近7天',
                id: v.week
            }
        ),
        v.month,
        {
            value: '近30天',
            id: v.month
        }
    ),
    v.year,
    {
        value: '近一年',
        id: v.year
    }
));
var A =
    ((exports.bC = t(
        t(
            t(
                t({}, k.anyone, {
                    label: '任意用户可参与',
                    desc: '任意进入抽奖页面的用户，都可以参与抽奖'
                }),
                k.subscriber,
                {
                    label: '所有订阅团员可参与',
                    desc: '需成为您的快团团团员(订阅团长)，才能参与抽奖'
                }
            ),
            k.partCustomer,
            {
                label: '下单团员可参与',
                desc: '需在您的团购下单购买过，才能参与抽奖',
                range: [w[v.day], w[v.three], w[v.week], w[v.month]],
                rangeKey: 'value',
                rangeValue: 0
            }
        ),
        k.specify,
        {
            label: '指定微信群内成员可参与',
            desc: '需您主动分享抽奖至群聊，群聊成员才能参与抽奖，主页无抽奖入口'
        }
    )),
    (exports.bA = {
        shaking: 1,
        sudoku: 2
    }));
var S =
    ((exports.bu = {
        1: {
            label: '实时抽奖'
        },
        2: {
            label: '非实时抽奖'
        }
    }),
    (exports.bE = {
        SINGLE: 0,
        EQUAL: 1
    }));
var T =
    ((exports.bN = t(
        t({}, S.SINGLE, {
            label: '每个奖品单独设置中奖率'
        }),
        S.EQUAL,
        {
            label: '所有奖品中奖率相同'
        }
    )),
    (exports.bB = t(
        t({}, A.shaking, {
            label: '摇一摇抽奖'
        }),
        A.sudoku,
        {
            label: '九宫格抽奖'
        }
    )),
    (exports.bD = {
        none: 0,
        once: 1
    }));
var $ =
    ((exports.bF = t(
        t({}, T.none, {
            label: '不开启',
            desc: '团员分享抽奖，不会获得额外抽奖次数'
        }),
        T.once,
        {
            label: '分享抽奖给微信好友/群聊，可再抽1次',
            desc: '团员分享抽奖后，即可额外抽奖1次'
        }
    )),
    (exports.bq = {
        normal: 0,
        expired: 1,
        verify: 2
    }),
    (exports.t = {
        imprStep1: 3604603,
        imprStep2: 3604673,
        imprStep3: 4148202,
        clickBtn: 4148280,
        clickSubmitBtn: 4148230
    }),
    (exports.P = {
        ALL: 0,
        CAPTAIN: 5,
        ACTIVITY: 6,
        WORK_WECHAT: 11,
        LOCAL_LIFE: 12
    }),
    (exports.a = {
        ALL: 0,
        COMMON: 1,
        PIC_TEXT: 2,
        OUT_H5_LINK: 3,
        GROUP_PASSWORD: 4
    }),
    (exports.ct = {
        UNKNOWN: 0,
        WORK_WECHAT_LIVE_CODE: 1,
        WECHAT_GROUP: 2,
        WORK_WECHAT_GROUP: 3,
        WORK_WECHAT_PERSONAL_LIVE_CODE: 4,
        WORK_WECHAT_PERSONAL: 5,
        WECHAT_PERSONAL: 6
    }),
    (exports.K = {
        page_sn: 33351,
        page_name: 'ktt_authenticate'
    }),
    (exports.bR = {
        page_sn: 70537,
        page_name: 'ktt_member_dtribution_list'
    }),
    (exports.dm = {
        page_sn: 105193,
        page_name: 'ktt_vip_setting_for_help_sell'
    }),
    (exports.c4 = {
        page_sn: 53877,
        page_name: 'ktt_mp_article'
    }),
    (exports.cm = {
        page_sn: 93794,
        page_name: 'ktt_out_authenticate'
    }),
    (exports.c0 = {
        page_sn: 96082,
        page_name: 'ktt_modify_real_name'
    }),
    (exports.c9 = {
        page_sn: 70541,
        page_name: 'ktt_my_membership_cards'
    }),
    (exports.co = {
        page_sn: '55847',
        page_name: 'ktt_personal_page_setting'
    }),
    (exports.cA = {
        page_sn: '64932',
        page_name: 'recharge_finance'
    }),
    (exports.cY = {
        page_sn: 70536,
        page_name: 'ktt_set_members'
    }),
    (exports.d9 = {
        page_sn: 61513,
        page_name: 'ktt_homepage'
    }),
    (exports.de = {
        page_sn: 70538,
        page_name: 'ktt_special_member_level_list'
    }),
    (exports.dp = {
        page_sn: '55849',
        page_name: 'ktt_wechat_finance'
    }),
    (exports.bY = {
        page_sn: 77691,
        page_name: 'ktt_member_change'
    }),
    (exports.u = {
        page_sn: 76757,
        page_name: 'ktt_area_rank_label_set'
    }),
    (exports.cE = {
        page_sn: 71288,
        page_name: 'ktt_red_packet'
    }),
    (exports.cL = {
        page_sn: '102486',
        page_name: 'ktt_red_packet_detail'
    }),
    (exports.dh = {
        page_sn: '71289',
        page_name: 'ktt_subscribe_red_packet'
    }),
    (exports.aA = {
        page_sn: '90246',
        page_name: 'ktt_exclusive_red_packet'
    }),
    (exports.au = {
        page_sn: '90247',
        page_name: 'ktt_exclusive_history_record'
    }),
    (exports.aC = {
        page_sn: '90251',
        page_name: 'ktt_exclusive_members'
    }),
    (exports.cU = {
        page_sn: 86479,
        page_name: 'ktt_risk_review'
    }),
    (exports.ds = {
        page_sn: 123027,
        page_name: 'ktt_wholesaler_apply'
    }),
    (exports.dd = {
        page_sn: '86503',
        page_name: 'ktt_setting_skin'
    }),
    (exports.d3 = {
        page_sn: '99360',
        page_name: 'ktt_setting_feeds'
    }),
    (exports.d6 = {
        page_sn: '103445',
        page_name: 'setting_no_shipping'
    }),
    (exports.d8 = {
        page_sn: '103446',
        page_name: 'setting_no_shipping_city'
    }),
    (exports.aX = {
        page_sn: '99732',
        page_name: 'ktt_group_cate_show_setting'
    }),
    (exports.cX = {
        page_sn: '85296',
        page_name: 'ktt_activity_mall_entrance_setting'
    }),
    (exports.d2 = {
        page_sn: '84233',
        page_name: 'batch_set_water_mark'
    }),
    (exports.b4 = {
        page_sn: 86622,
        page_name: 'ktt_growth_benefit'
    }),
    (exports.c5 = {
        page_sn: '93141',
        page_name: 'ktt_mp_subscribe_settings'
    }),
    (exports.cQ = {
        page_sn: 96381,
        page_name: 'ktt_remind_user'
    }),
    (exports.n = {
        page_sn: '102919',
        page_name: 'ktt_amount_detail'
    }),
    (exports.cO = {
        page_sn: '102492',
        page_name: 'ktt_red_packet_statistics'
    }),
    (exports.dk = {
        page_sn: '100978',
        page_name: 'ktt_video_download_setting'
    }),
    (exports.ap = {
        page_sn: 102308,
        page_name: 'ktt_edit_poster'
    }),
    (exports.m = {
        page_sn: 103034,
        page_name: 'ktt_all_vip_cards'
    }),
    (exports.z = {
        page_sn: '104114',
        page_name: 'ktt_auth_real_name_result'
    }),
    (exports.dl = {
        page_sn: 103892,
        page_name: 'ktt_view_history'
    }),
    (exports.cw = {
        page_sn: '104299',
        page_name: 'ktt_promo_link_preview'
    }),
    (exports.cl = {
        page_sn: 105040,
        page_name: 'ktt_order_logistics_setting'
    }),
    (exports.cr = {
        page_sn: '104300',
        page_name: 'ktt_promo_link_create'
    }),
    (exports.cu = {
        page_sn: '104301',
        page_name: 'ktt_promo_link_history'
    }),
    (exports.cD = {
        page_sn: 105208,
        page_name: 'ktt_recycle_bin'
    }),
    (exports.bt = {
        page_sn: '105200',
        page_name: 'ktt_lucky_draw_manage'
    }),
    (exports.bJ = {
        page_sn: '105206',
        page_name: 'ktt_lucky_draw_set'
    }),
    (exports.bz = {
        page_sn: '105207',
        page_name: 'ktt_lucky_draw_records'
    }),
    (exports.bp = {
        page_sn: '106760',
        page_name: 'ktt_lucky_draw_confirm'
    }),
    (exports.al = {
        page_sn: '108237',
        page_name: 'ktt_create_input_coupon'
    }),
    (exports.b5 = {
        page_sn: '108238',
        page_name: 'ktt_input_coupon'
    }),
    (exports.cb = {
        page_sn: '108011',
        page_name: 'ktt_new_first_discount'
    }),
    (exports.aU = {
        page_sn: '108010',
        page_name: 'ktt_first_discount_record'
    }),
    (exports.cq = {
        page_sn: 109423,
        page_name: 'ktt_privacy_setting'
    }),
    (exports.aq = {
        page_sn: 118039,
        page_name: 'ktt_erp_auth_manage'
    }),
    (exports.l = {
        page_sn: 119459,
        page_name: 'ktt_admin_bank_finance'
    }),
    (exports.b9 = {
        page_sn: 68466,
        page_name: 'ktt_invite_to_make_money_v3'
    }),
    (exports.cP = {
        page_sn: '125226',
        page_name: 'ktt_red_packet_use_detail'
    }),
    (exports.cy = {
        page_sn: '125229',
        page_name: 'ktt_promo_link_work_wechat'
    }),
    (exports.ce = {
        page_sn: '125557',
        page_name: 'ktt_order_adjust_setting'
    }),
    (exports.cj = {
        page_sn: 129248,
        page_name: 'ktt_order_export_setting'
    }),
    (exports.cS = {
        page_sn: 130385,
        page_name: 'ktt_return_auto_close_setting'
    }),
    (exports.a6 = {
        page_sn: '136662',
        page_name: 'ktt_batch_person_center_activity'
    }),
    (exports.bQ = {
        page_sn: '138055',
        page_name: 'ktt_manage_stock_activity'
    }),
    (exports.cp = {
        page_sn: '138477',
        page_name: 'ktt_phone_number_authentication'
    }),
    (exports.a2 = {
        page_sn: '139211',
        page_name: 'ktt_auto_refund_setting'
    }),
    (exports.G = {
        page_sn: '141896',
        page_name: 'ktt_auth_real_name_select'
    }),
    (exports.w = {
        page_sn: '141897',
        page_name: 'ktt_auth_business_license_list'
    }),
    (exports.y = {
        page_sn: '142081',
        page_name: 'ktt_auth_real_name_guide'
    }),
    (exports.v = {
        page_sn: '142087',
        page_name: 'ktt_auth_business_license_guide'
    }),
    (exports.A = {
        page_sn: '143023',
        page_name: 'ktt_add_or_edit_license'
    }),
    (exports.a3 = {
        page_sn: '144765',
        page_name: 'ktt_batch_edit_center_activity'
    }),
    (exports.C = {
        auditing: 1,
        passed: 2,
        rejected: 3,
        expiresSoon: 5
    }),
    (exports.U = {
        waiting: 0,
        auditing: 1,
        passed: 2,
        rejected: 3
    }),
    (exports.e = {
        edit: 'edit',
        update: 'update',
        change: 'change'
    }),
    (exports.B = {
        foodBusiness: 2,
        publish: 3,
        foodSales: 4,
        foodProduction: 5,
        smallWordShop: 6,
        pesticideProductionLicense: 7,
        highRiskSports: 9,
        privateSchool: 8,
        entertainmentVenue: 10,
        fireSafety: 11,
        licenseGroupType: 12
    }));
var P =
    ((exports.b =
        (t(
            t(
                t(
                    t(
                        t(
                            t(
                                t(
                                    t(
                                        t(
                                            t((o = {}), $.foodBusiness, {
                                                key: '' + $.foodBusiness,
                                                title: '食品经营许可证',
                                                example: 'https://promotion.pddpic.com/promo/ktt/wx/7f15.png.slim.png'
                                            }),
                                            $.publish,
                                            {
                                                key: '' + $.publish,
                                                title: '出版物经营许可证',
                                                example: 'https://promotion.pddpic.com/promo/ktt/wx/8ef5.png.slim.png'
                                            }
                                        ),
                                        $.foodSales,
                                        {
                                            key: '' + $.foodSales,
                                            title: '仅销售预包装食品备案凭证',
                                            example: 'https://promotion.pddpic.com/promo/ktt/mht/abc142.png.slim.png'
                                        }
                                    ),
                                    $.foodProduction,
                                    {
                                        key: '' + $.foodProduction,
                                        title: '食品生产许可证',
                                        example: 'https://promotion.pddpic.com/promo/ktt/wx/8fbf.png.slim.png'
                                    }
                                ),
                                $.smallWordShop,
                                {
                                    key: '' + $.smallWordShop,
                                    title: '小作坊许可证',
                                    example: 'https://promotion.pddpic.com/promo/ktt/wx/fd5c2c.png.slim.png'
                                }
                            ),
                            $.pesticideProductionLicense,
                            {
                                key: '' + $.pesticideProductionLicense,
                                title: '农药经营许可证/农药生产许可证',
                                example: 'https://promotion.pddpic.com/promo/ktt/bn/89ba59.png.slim.png'
                            }
                        ),
                        $.highRiskSports,
                        {
                            key: '' + $.highRiskSports,
                            title: '高危险性体育项目经营许可证',
                            example: 'https://promotion.pddpic.com/promo/ktt/fsh/d441ad.jpeg.slim.jpeg'
                        }
                    ),
                    $.privateSchool,
                    {
                        key: '' + $.privateSchool,
                        title: '民办学校办学许可证',
                        example: 'https://promotion.pddpic.com/promo/ktt/fsh/bbea22.jpeg.slim.jpeg'
                    }
                ),
                $.entertainmentVenue,
                {
                    key: '' + $.entertainmentVenue,
                    title: '娱乐场所经营许可证',
                    example: 'https://promotion.pddpic.com/promo/ktt/fsh/3682c4.png.slim.png'
                }
            ),
            $.fireSafety,
            {
                key: '' + $.fireSafety,
                title: '消防安全检查合格证',
                example: 'https://promotion.pddpic.com/promo/ktt/fsh/b191b7.jpeg.slim.jpeg'
            }
        ),
        t(o, $.licenseGroupType, {
            key: '' + $.licenseGroupType,
            title: '食盐批发[含转(代)批发]许可证',
            example: 'https://promotion.pddpic.com/promo/ktt/mht/d6e0e2.png.slim.png'
        }))),
    (exports.E = {
        short: 0,
        long: 1
    }));
var D =
    ((exports.c = {
        packagingFood: 1,
        licenseContainsLiquor: 2
    }),
    (exports.h = {
        grainProducts: 7,
        edibleOilAndFatProducts: 8,
        condiments: 9,
        meatProducts: 10,
        dairyProducts: 11,
        beverages: 12,
        instantFood: 13,
        biscuits: 14,
        cannedFood: 15,
        frozenDrinks: 16,
        quickFrozenFood: 17,
        potatoAndPuffedFood: 18,
        candyProducts: 19,
        teaAndRelatedProducts: 20,
        vegetableProducts: 21,
        fruitProducts: 22,
        roastedFoodAndNutProducts: 23,
        eggProducts: 24,
        cocoaAndRoastedCoffeeProducts: 25,
        sugar: 26,
        aquaticProducts: 27,
        starchAndStarchProducts: 28,
        pastry: 29,
        soyProducts: 30,
        honeyProducts: 31,
        specialMedicalPurposeFormulaFood: 6,
        infantFormulaFood: 5,
        specialDietaryFood: 32,
        healthFood: 4,
        liquor: 3,
        otherFood: 33
    }));
var E =
    ((exports.d = [
        {
            type: D.grainProducts,
            name: '粮食加工品'
        },
        {
            type: D.edibleOilAndFatProducts,
            name: '食用油、油脂及其制品'
        },
        {
            type: D.condiments,
            name: '调味品'
        },
        {
            type: D.meatProducts,
            name: '肉制品'
        },
        {
            type: D.dairyProducts,
            name: '乳制品'
        },
        {
            type: D.beverages,
            name: '饮料'
        },
        {
            type: D.instantFood,
            name: '方便食品'
        },
        {
            type: D.biscuits,
            name: '饼干'
        },
        {
            type: D.cannedFood,
            name: '罐头'
        },
        {
            type: D.frozenDrinks,
            name: '冷冻饮品'
        },
        {
            type: D.quickFrozenFood,
            name: '速冻食品'
        },
        {
            type: D.potatoAndPuffedFood,
            name: '薯类和膨化食品'
        },
        {
            type: D.candyProducts,
            name: '糖果制品'
        },
        {
            type: D.teaAndRelatedProducts,
            name: '茶叶及相关制品'
        },
        {
            type: D.vegetableProducts,
            name: '蔬菜制品'
        },
        {
            type: D.fruitProducts,
            name: '水果制品'
        },
        {
            type: D.roastedFoodAndNutProducts,
            name: '炒货食品及坚果制品'
        },
        {
            type: D.eggProducts,
            name: '蛋制品'
        },
        {
            type: D.cocoaAndRoastedCoffeeProducts,
            name: '可可及焙烤咖啡产品'
        },
        {
            type: D.sugar,
            name: '食糖'
        },
        {
            type: D.aquaticProducts,
            name: '水产制品'
        },
        {
            type: D.starchAndStarchProducts,
            name: '淀粉及淀粉制品'
        },
        {
            type: D.pastry,
            name: '糕点'
        },
        {
            type: D.soyProducts,
            name: '豆制品'
        },
        {
            type: D.honeyProducts,
            name: '蜂产品'
        },
        {
            type: D.specialMedicalPurposeFormulaFood,
            name: '特殊医学用途配方食品'
        },
        {
            type: D.infantFormulaFood,
            name: '婴幼儿配方食品'
        },
        {
            type: D.specialDietaryFood,
            name: '特殊膳食食品'
        },
        {
            type: D.healthFood,
            name: '保健食品'
        },
        {
            type: D.liquor,
            name: '酒类'
        },
        {
            type: D.otherFood,
            name: '其他食品'
        }
    ]),
    (exports.i = [
        {
            type: 1,
            name: '仅销售预包装食品'
        },
        {
            type: 2,
            name: '保健食品'
        },
        {
            type: 3,
            name: '婴幼儿配方乳粉'
        },
        {
            type: 4,
            name: '特殊医学用途配方食品(特定全营养配方食品除外)'
        }
    ]));
var C = (exports.j = [
    {
        type: 1,
        name: '豆制品'
    },
    {
        type: 2,
        name: '调味料'
    },
    {
        type: 3,
        name: '肉制品'
    },
    {
        type: 4,
        name: '粮食加工品'
    },
    {
        type: 5,
        name: '糕点'
    },
    {
        type: 6,
        name: '果蔬制品'
    },
    {
        type: 7,
        name: '坚果制品'
    },
    {
        type: 8,
        name: '蛋制品'
    },
    {
        type: 9,
        name: '食用油'
    },
    {
        type: 10,
        name: '茶'
    },
    {
        type: 11,
        name: '水产制品'
    },
    {
        type: 12,
        name: '糖制品'
    },
    {
        type: 13,
        name: '蜂制品'
    }
]);
var R = (exports.F = {
    packagedFoodWithRefrigeration: 8,
    packagedFoodWithoutRefrigeration: 9,
    liquor: 7,
    infantFormulaMilkPowder: 4,
    healthFood: 3,
    catering: 6,
    specialMedicalPurposeFormulaFood: 5,
    bulkFoodWithRefrigeration: 10,
    bulkFoodWithoutRefrigeration: 11,
    bulkFoodWithCookedFood: 12,
    bulkFoodWithoutCookedFood: 13,
    rawFood: 14,
    hotFoodSales: 15,
    selfMadeDrinks: 16,
    coldFoodSales: 17,
    hotFoodSalesWithPastry: 18,
    selfMadeDrinksWithDairy: 19
});
var F = (exports.k = [
    {
        type: R.packagedFoodWithRefrigeration,
        name: '预包装食品（含冷藏冷冻食品）'
    },
    {
        type: R.packagedFoodWithoutRefrigeration,
        name: '预包装食品（不含冷藏冷冻食品）'
    },
    {
        type: R.liquor,
        name: '酒类'
    },
    {
        type: R.infantFormulaMilkPowder,
        name: '婴幼儿配方乳粉'
    },
    {
        type: R.healthFood,
        name: '保健食品'
    },
    {
        type: R.catering,
        name: '餐饮'
    },
    {
        type: R.specialMedicalPurposeFormulaFood,
        name: '特殊医学用途配方食品'
    },
    {
        type: R.bulkFoodWithRefrigeration,
        name: '散装食品（含冷藏冷冻食品）'
    },
    {
        type: R.bulkFoodWithoutRefrigeration,
        name: '散装食品（不含冷藏冷冻食品）'
    },
    {
        type: R.bulkFoodWithCookedFood,
        name: '散装食品（含散装熟食）'
    },
    {
        type: R.bulkFoodWithoutCookedFood,
        name: '散装食品（不含散装熟食）'
    },
    {
        type: R.rawFood,
        name: '生食类食品'
    },
    {
        type: R.hotFoodSales,
        name: '热食制售'
    },
    {
        type: R.selfMadeDrinks,
        name: '自制饮品'
    },
    {
        type: R.coldFoodSales,
        name: '冷食制售（含冷荤菜制售）'
    },
    {
        type: R.hotFoodSalesWithPastry,
        name: '热食制售（含热加工糕点）'
    },
    {
        type: R.selfMadeDrinksWithDairy,
        name: '自制饮品（含乳制品）'
    }
]);
var N =
    ((exports.S = t(t(t({}, $.foodBusiness, F), $.foodSales, E), $.smallWordShop, C)),
    (exports.g = {
        packagedFood: 'packagedFood',
        bulkFood: 'bulkFood',
        specialFood: 'specialFood'
    }));
var L =
    ((exports.f = [
        {
            key: N.packagedFood,
            name: '预包装食品',
            children: [
                {
                    type: R.packagedFoodWithRefrigeration,
                    name: '预包装食品（含冷藏冷冻食品）'
                },
                {
                    type: R.packagedFoodWithoutRefrigeration,
                    name: '预包装食品（不含冷藏冷冻食品）'
                }
            ]
        },
        {
            key: N.bulkFood,
            name: '散装食品',
            children: [
                {
                    type: R.bulkFoodWithRefrigeration,
                    name: '散装食品（含冷藏冷冻食品）'
                },
                {
                    type: R.bulkFoodWithoutRefrigeration,
                    name: '散装食品（不含冷藏冷冻食品）'
                },
                {
                    type: R.bulkFoodWithoutCookedFood,
                    name: '散装食品（不含散装熟食）'
                },
                {
                    type: R.bulkFoodWithCookedFood,
                    name: '散装食品（含散装熟食）',
                    desc: '证照有标注才可勾选，可加选',
                    extra: true
                }
            ]
        },
        {
            key: N.specialFood,
            name: '特殊食品',
            desc: '证照含预包装食品或明确标注特殊食品，即可勾选',
            children: [
                {
                    type: R.infantFormulaMilkPowder,
                    name: '婴幼儿配方乳粉'
                },
                {
                    type: R.healthFood,
                    name: '保健食品'
                },
                {
                    type: R.specialMedicalPurposeFormulaFood,
                    name: '特殊医学用途配方食品'
                }
            ]
        },
        {
            type: R.liquor,
            name: '酒类'
        },
        {
            type: R.catering,
            name: '餐饮'
        },
        {
            type: R.rawFood,
            name: '生食类食品'
        },
        {
            type: R.hotFoodSales,
            name: '热食制售'
        },
        {
            type: R.selfMadeDrinks,
            name: '自制饮品'
        },
        {
            type: R.coldFoodSales,
            name: '冷食制售（含冷荤菜制售）'
        },
        {
            type: R.hotFoodSalesWithPastry,
            name: '热食制售（含热加工糕点）'
        },
        {
            type: R.selfMadeDrinksWithDairy,
            name: '自制饮品（含乳制品）'
        }
    ]),
    {
        noErrorToast: true,
        convertToCamel: true
    });
function M(e) {
    var t = (0, r.am)();
    var { expireAt: o, submitAt: s, preExpiredDay: p, expireAtType: i } = e;
    return a(
        a({}, e),
        {},
        {
            isExpired: o && o < t,
            willExpired: 0 === p || !!p,
            expireAtStr: i === P.short ? r.N.formatTime(o / 1000, 'YYYY/MM/dd') : '长期',
            submitAtStr: s ? r.N.formatTime(s / 1000, 'YYYY/MM/dd hh:mm:ss') : ''
        }
    );
}
exports.dn = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        a(
            a(
                {
                    url: '/api/ktt_vip/user_vip_for_business/enable_vip_help_sell'
                },
                e
            ),
            {},
            {
                $s: true,
                $c: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result;
    });
};
class I extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: a(
                {
                    url: '/api/activity/permit_licence/list',
                    $c: true,
                    $s: true
                },
                e
            ),
            pageNumberKey: 'page_no',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'brandUid',
            name: 'LicenseListModel'
        });
        this.total = 0;
        this.total = 0;
    }
    formatList(e) {
        this.total = e.total;
        return ((null == e ? void 0 : e.supplierBrandCertifiedList) || []).map(M);
    }
}
exports.x = I;
class q extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: a(
                {
                    url: '/api/activity/permit_licence/flow',
                    $c: true,
                    $s: true
                },
                e
            ),
            pageNumberKey: 'page_no',
            pageSizeKey: 'page_size',
            pageSize: 10,
            name: 'RecordListModel'
        });
    }
    formatList(e) {
        return (e.brandFlowList || []).map((e) => {
            var { submitAt: t, certifiedAt: o } = e || {};
            return a(
                a({}, e),
                {},
                {
                    submitAtStr: r.N.formatTime(t / 1000, 'YYYY/MM/dd hh:mm:ss'),
                    certifiedAtStr: r.N.formatTime(o / 1000, 'YYYY/MM/dd hh:mm:ss')
                }
            );
        });
    }
}
exports.R = q;
var O = {
    LAND: 1,
    OUTSIDE: 2,
    OTHER: 3
};
var Y = [
    {
        type: O.LAND,
        name: '大陆团长'
    },
    {
        type: O.OUTSIDE,
        name: '港澳台团长'
    },
    {
        type: O.OTHER,
        name: '其他'
    }
];
var B = (exports.aQ = {
    card: 2,
    wx: 1
});
var U = (exports.aN = {
    WAIT: 0,
    PASS: 1,
    REJECT: 2
});
var W = (exports.aK = {
    PASS: 4,
    CHECKING: 2,
    REJECT: 3
});
var V = (exports.I = {
    PERSONAL: 'personal',
    COMPANY: 'company',
    BUSINESS: 'business'
});
var z = (exports.aM = [
    {
        type: V.PERSONAL,
        name: '个人',
        tips: '(适用于个人身份)'
    },
    {
        type: V.BUSINESS,
        name: '个体工商户',
        tips: '(适用于拥有营业执照的个体工商户)'
    },
    {
        type: V.COMPANY,
        name: '企业',
        tips: '(适用于拥有营业执照的企业)'
    }
]);
var G =
    ((exports.aJ = {
        PToP: 2,
        PToE: 3,
        EToE: 4,
        PToOldB: 5,
        PToNewB: 6,
        BToB: 7,
        BToE: 8
    }),
    (exports.aI = {
        PERSON: 1,
        COMPANY: 2,
        BUSINESS: 3
    }),
    (exports.c1 = {
        ACTIVE: 0,
        REVOKED: 1,
        CANCELLED: 2
    }));
var j =
    ((exports.c3 = t(t(t({}, G.ACTIVE, '企业-企业'), G.REVOKED, '撤销'), G.CANCELLED, '注销')),
    (exports.Y = {
        title: '快团团个人实名入驻年龄须满16岁',
        content:
            '快团团个人实名入驻年龄须满16周岁才可实名。16周岁以上不满18周岁的公民，以自己的劳动收入为主要生活来源的，视为完全民事行为能力人。快团团个人实名入驻可理解为“以自己的劳动收入为主要生活来源“的范畴，故自然人入驻要求满足16周岁以上'
    }),
    (exports.X = 18),
    (exports.c2 = 80),
    (exports.W = 16),
    (exports.aR = {
        CHECK: 1,
        SUCCESS: 2,
        FAIL: 3
    }),
    {
        showAuthPage: false,
        canAuthByGray: true,
        exemptStatus: 0,
        needSelectExempt: false
    });
var H = {
    fQ() {
        var { is_from_forward: e } = this.$query || {};
        var t = !!e;
        this.setData({
            showAuthPage: t
        });
        t ||
            ((0, r.az)({
                name: 'can_not_auth_by_gray',
                errorCode: 10000106
            }),
            this.handleDisableAuthModal());
    },
    fR: (0, r._)(function (e) {
        if (void 0 === e) {
            e = false;
        }
        var that = this;
        return (0, r.f)(
            (0, r.E)()
                .getStore({
                    forceUpdate: true
                })
                .catch(r.e),
            function (a) {
                var { shieldVersion: o } = a || {};
                var s = o !== r.aI.version.replaceAll('.', '');
                that.setData({
                    canAuthByGray: s
                });
                s ||
                    ((0, r.az)({
                        name: 'can_not_auth_by_gray',
                        errorCode: 10000106,
                        data: {
                            entry: true
                        }
                    }),
                    e && that.handleDisableAuthModal());
            }
        );
    }),
    handleDisableAuthModal() {
        uni.showModal({
            content: '暂时无法实名，请联系官方客服',
            confirmText: '去联系',
            success: (e) => {
                if (e.confirm) {
                    (0, r.es)();
                }
            }
        });
    },
    fS: (0, r._)(function () {
        var that = this;
        return (0, r.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/user/exempt/entry/query',
                    method: 'POST',
                    $c: true
                })
                .catch(r.e),
            function (t) {
                if (t) {
                    var { exemptStatus: a } = t.result || {};
                    that.setData({
                        exemptStatus: a || 0,
                        needSelectExempt: null == a
                    });
                }
            }
        );
    }),
    fT() {
        this.$addNextShowCallback(() => {
            this.fS();
        });
        var { exemptStatus: e } = this;
        (0, r.T)(
            e
                ? {
                      pageName: 'ktt_exemption_review_detail'
                  }
                : {
                      pageName: 'ktt_login_interface'
                  }
        );
    }
};
function K() {
    return (0, r.b)(h);
}
exports.aH = (0, r.b$)({
    d: j,
    m: H
});
exports.H = a(
    {
        data: j
    },
    H
);
var Q = (0, r._)(function (e, t, a, o) {
    return (0, r.f)((0, r.jG)(e), function (e) {
        return (function () {
            if (e) {
                var s = {};
                return (0, r.f)(
                    r.w.chooseMedia({
                        count: 1,
                        mediaType: ['video'],
                        maxDuration: 6,
                        sourceType: ['camera'],
                        camera: 'front'
                    }),
                    function (p) {
                        if (p && p.tempFiles) {
                            s = p.tempFiles[0];
                        }
                        if (s && s.tempFilePath) {
                            var i = s.tempFilePath;
                            if (o) {
                                o(i);
                            }
                            (0, r.i)({
                                title: '上传中',
                                mask: true
                            });
                            uni.uploadFile({
                                url: r.aC.fileDomain + '/general_file',
                                filePath: i,
                                name: 'file',
                                formData: {
                                    sign: e
                                },
                                success(e) {
                                    (0, r.j)();
                                    var a = JSON.parse(e.data);
                                    t(a);
                                },
                                fail() {
                                    (0, r.j)();
                                    (0, r.h)({
                                        title: '上传失败请重试',
                                        icon: 'none'
                                    });
                                    if (a) {
                                        a();
                                    }
                                },
                                complete() {}
                            });
                        }
                    }
                );
            }
        })();
    });
});
var J = {
    handleSeeDemo() {
        this.setData({
            showFaceDemo: true
        });
        if (this.seeDemo) {
            this.seeDemo();
        }
    },
    handleBackFace() {
        this.setData({
            showFaceDemo: false
        });
        if (this.backFace) {
            this.backFace();
        }
    },
    resetGetCode() {
        this.setData({
            faceNumber: [],
            faceDetectStatus: 'error'
        });
    },
    countdown() {
        if (this.readTime > 0) {
            setTimeout(() => {
                var e = this.readTime - 1;
                this.setData(
                    {
                        readTime: e
                    },
                    this.countdown
                );
            }, 1000);
        }
    },
    doFaceNumber: (0, r._)(function () {
        var that = this;
        that.setData({
            faceDetectStatus: 'getCode'
        });
        return (0, r.f)(
            (0, r.b)(x).catch(() => {
                that.resetGetCode();
            }),
            function (t) {
                var a = (t || {}).result;
                a
                    ? (that.setData({
                          faceNumber: a,
                          faceDetectStatus: 'ready',
                          readTime: 3
                      }),
                      that.countdown())
                    : that.resetGetCode();
            }
        );
    }),
    startFaceVideo() {
        'error' !== this.faceDetectStatus
            ? 'ready' === this.faceDetectStatus &&
              Q(
                  'pdd_ims',
                  (e) => {
                      if (e && e.url) {
                          this.setData({
                              faceVideoUrl: e.url,
                              faceDetectStatus: 'detecting'
                          });
                          this.detectFace(e.url);
                      }
                  },
                  () => {
                      this.resetGetCode();
                  },
                  () => {
                      this.setData({
                          faceDetectStatus: 'uploading'
                      });
                  }
              )
            : this.doFaceNumber();
    },
    pollingFaceResult: function () {
        var that = this;
        return (0, r.A)(K, function (t) {
            var a = false;
            var o = (t = t || {}).result;
            return (
                !(!o || !o.status) &&
                (0, r.d)(
                    function () {
                        return 'NOTREADY' === o.status
                            ? (0, r.f)((0, r.cP)(1000), function () {
                                  return (0, r.f)(that.pollingFaceResult(), function (e) {
                                      a = true;
                                      return e;
                                  });
                              })
                            : 'SUCCESS' === o.status
                            ? ((a = true), true)
                            : 'ABNORMAL' === o.status
                            ? (that.setData({
                                  faceErrorMsg: o.errorMsg || ''
                              }),
                              (a = true),
                              false)
                            : void 0;
                    },
                    function (e) {
                        return !!a && e;
                    }
                )
            );
        });
    }
};
var X =
    ((exports.M = a(
        {
            data: {
                FACE_1: 'https://promotion.pddpic.com/promo/ktt/wx/b90b.png.slim.png',
                FACE_2: 'https://promotion.pddpic.com/promo/ktt/wx/22aa.png.slim.png',
                FACE_3: 'https://promotion.pddpic.com/promo/ktt/wx/6748.png.slim.png',
                FACE_4: 'https://promotion.pddpic.com/promo/ktt/wx/53f8.png.slim.png',
                FACE_5: 'https://promotion.pddpic.com/promo/ktt/wx/214d.png.slim.png',
                faceNumber: [],
                faceDetectStatus: 'getCode',
                faceDetectStatusText: {
                    ready: '准备好了，开始录制',
                    uploading: '准备好了，开始录制',
                    detecting: '准备好了，开始录制',
                    error: '请重试',
                    getCode: '准备好了，开始录制'
                },
                faceResult: '',
                faceErrorMsg: '',
                readTime: 3,
                faceNumberArray: [],
                faceVideoUrl: '',
                showFaceDemo: false,
                noShowFaceBtn: false
            }
        },
        J
    )),
    {
        countDownTime() {
            var e = setInterval(() => {
                this.countDownTime > 0
                    ? this.setData({
                          countDownTime: this.countDownTime - 1
                      })
                    : clearInterval(e);
            }, 1000);
        },
        _sendPhoneCode: (0, r._)(function (e) {
            var that = this;
            var o = new r.bN();
            o.add('required', e, '请输入手机号');
            o.add('mobilePhone', e, '请输入正确的手机号码');
            var s = o.validate();
            if (!s) {
                var p = that.verifyAuthToken;
                var i = p
                    ? a(
                          a({}, _),
                          {},
                          {
                              header: {
                                  VerifyAuthToken: p
                              }
                          }
                      )
                    : _;
                return (0, r.f)(
                    that
                        .$baseRequest(
                            a(
                                a({}, i),
                                {},
                                {
                                    data: {
                                        mobile: e
                                    }
                                }
                            )
                        )
                        .catch((e) => {
                            if (e && e.result && e.result.verifyAuthToken) {
                                that.verifyAuthToken = e.result.verifyAuthToken;
                            }
                        }),
                    function (e) {
                        if (e && true === e.success) {
                            that.verifyAuthToken = '';
                            that.$showToast({
                                title: '验证码已发送',
                                icon: 'none'
                            });
                            that.setData({
                                countDownTime: 60
                            });
                            that.countDownTime();
                        }
                    }
                );
            }
            that.$showToast({
                title: s
            });
        })
    });
exports.N = a(
    {
        data: {
            countDownTime: 0
        },
        verifyAuthToken: ''
    },
    X
);
exports.O = {
    url: '/api/ktt_gateway/withdraw/can_withdraw',
    $c: true
};
class Z extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: a(
                {
                    url: '/api/ktt_group/activity_feeds/query_for_personal_center_old',
                    $c: true
                },
                e
            ),
            pageNumberKey: 'page_number',
            pageSizeKey: 'page_size',
            pageSize: 10,
            key: 'activityNo',
            name: 'GroupGoodsModel'
        });
    }
    formatData(e) {
        var { activityFeeds: t } = e.result;
        return t.map(r.fV);
    }
}
exports.a4 = Z;
var ee = (exports.aa = {
    DEFAULT: 4,
    NEW: 5,
    SALE: 7,
    DOUBLE_11: -11
});
var te =
    ((exports.ah = [
        {
            id: ee.DEFAULT,
            name: '默认',
            track: s.c.default
        },
        {
            id: ee.NEW,
            name: '上新',
            track: s.c.new
        },
        {
            id: ee.SALE,
            name: '销量',
            track: s.c.sale
        }
    ]),
    (exports.ag = [
        {
            id: ee.DEFAULT,
            name: '默认',
            track: s.c.default
        },
        {
            id: ee.DOUBLE_11,
            image: 'https://promotion.pddpic.com/promo/ktt/wx/617d.png.slim.png',
            style: 'width: 80rpx;height:28rpx;'
        },
        {
            id: ee.NEW,
            name: '上新',
            track: s.c.new
        },
        {
            id: ee.SALE,
            name: '销量',
            track: s.c.sale
        }
    ]),
    (exports.aj = {
        LAST_30_DAYS: 7,
        LAST_7_DAYS: 6
    }));
exports.ai = [
    {
        id: te.LAST_30_DAYS,
        name: '近30天',
        track: s.c.saleLast30Days
    },
    {
        id: te.LAST_7_DAYS,
        name: '近7天',
        track: s.c.saleLast7Days
    }
];
exports.ab = {
    NORMAL: 1,
    HIDE_PERSONAL_DES: 2
};
exports.am = {
    data: {
        SERVER_SHARE_SCENE: {
            INPUT_COUPON: 69
        }
    },
    _handleShare: (0, r._)(function (e) {
        var { eventNo: t = '', period: a = '', activityNo: o = '' } = void 0 === e ? {} : e;
        var that = this;
        var p = {
            shareType: 0,
            shareScene: 114,
            ownerUserNo: that.$getCurrentUserNo()
        };
        if (o) {
            p.collectionActivityNo = o;
        }
        return (0, r.f)(
            that
                .$generalShareTicket({
                    data: p
                })
                .then((e) => {
                    var t = e ? e.result : {};
                    var { imageUrl: a, shareText: r } = t || {};
                    return {
                        imageUrl: a,
                        title: r
                    };
                })
                .catch(() => null),
            function (e) {
                var { imageUrl: p, title: i } = e || {};
                var n = that.$getCurrentProxyUserNo() || (0, r.ae)() || '';
                return (0, r.f)(
                    that.$prepareShare(
                        {
                            card: {
                                imageUrl: p || 'https://promotion.pddpic.com/promo/ktt/wx/3a96.png.slim.png',
                                title: i || '快来领取超值优惠券，数量有限，先到先得！',
                                path: o ? r.L.activity : r.L.inputCouponToC,
                                params: {
                                    event_no: t,
                                    owner_user_no: n,
                                    collection_activity_no: o,
                                    activity_style: ''
                                }
                            },
                            poster: {
                                shareScene: 69,
                                collectionActivityNo: o,
                                transparentParams: {
                                    expired_day: a,
                                    event_no: t,
                                    activity_style: ''
                                }
                            }
                        },
                        69
                    ),
                    function () {
                        that.$showShare();
                    }
                );
            }
        );
    }),
    onShareAppMessage(e) {
        var { scene: t } = (0, r.g)(e);
        return this.$share({
            type: t || 69
        });
    }
};
class ae extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: a(
                {
                    url: '/api/ktt_group/activity_feeds/query_can_be_coupon_designated_feeds',
                    auth: false,
                    $e: true,
                    $c: true,
                    $s: true
                },
                e
            ),
            pageSize: 5,
            key: 'activityNo',
            name: 'CouponListModel'
        });
    }
    formatList(e) {
        return (e.activityFeeds || []).map((e) =>
            a(
                a({}, (0, r.fX)(e)),
                {},
                {
                    createTime: r.N.formatTime(e.createdAt, 'MM月dd日')
                }
            )
        );
    }
}
exports.an = a(
    {
        data: {
            couponRange: p.C.ALL,
            COUPON_RANGE: p.C,
            couponActivity: null
        }
    },
    {
        handleSelectActivity() {
            var e;
            var t;
            var a;
            var { activityNo: o } = this.couponActivity || {};
            null === (e = this.$currentPage) ||
                void 0 === e ||
                e.$eventChannel.emitPromise(263, {
                    activityNoList: o ? [o] : [],
                    ListModel: ae,
                    showOneOnlyHint: true
                });
            null === (t = this.$currentPage) || void 0 === t || t.$eventChannel.cancel(264);
            null === (a = this.$currentPage) ||
                void 0 === a ||
                a.$eventChannel.once(264, (e) => {
                    var { activityList: t = [] } = e;
                    if (t[0]) {
                        this.setData({
                            couponActivity: t[0]
                        });
                    }
                });
            (0, r.O)({
                url: r.L.crmSelectActivity
            });
        },
        handleChangeRange(e) {
            var { option: t } = (0, r.g)(e);
            this.setData({
                couponRange: t
            });
        }
    }
);
exports.az = {
    inviteNewGroupBtnEle: 6022875,
    redPacketTypeData: 4607509,
    suprisePreviewLook: 4607535,
    surpriseDetail: 4607536,
    clickToCreateActEle: 4607537,
    subscribePreviewLook: 4607539,
    subscribeDetail: 4607540,
    clickSetSubscribeEle: 4607541,
    exclusiveSendPacketEle: 4681505,
    exclusivePreviewEle: 4681504,
    endSubscribeRedBtnEle: 3674040,
    createSubscribeRedBtnEle: 3673957,
    obtainMoreRedBtnEle: 3673954,
    continueAddSubRedBtnEle: 3673953,
    viewHowToUseGrowthBenefit: 4481276,
    closeHowToUseGrowthBenefit: 4481277,
    gotoGrowthBenefit: 4481274,
    memberAllSelectBtnEle: 4681206,
    memberSubmitBtnEle: 4681207,
    memberSearchBtnEle: 4680963,
    memberSortAmountEle: 4680744,
    memberSortFollowEle: 4680745,
    selectedMembersImpr: 4681095,
    remindMemberBtnEle: 4680613,
    receiveDetailBtnEle: 4680568,
    endExclusivePacketEle: 4680567,
    addMemberBtnEle: 4680566,
    normalPacketImpr: 4680563,
    reducePacketImpr: 4680564
};
var re = (e) => {
    var t = e;
    var { supplyTypeList: a } = t;
    t.goodsInfo.displayImageList = t.goodsPicList || [];
    t.isFreePricing = Array.isArray(a) && a.includes(r.j4.DISTRIBUTION_FREE_PRICING);
    t.status = t.activityStatus;
    t.title = t.activityTitle;
    return t;
};
var oe =
    ((exports.at = {
        data: {
            showActivityDetail: false,
            activityInfo: {}
        },
        handleViewActivity: (0, r._)(function (e) {
            var that = this;
            var { activityNo: a } = (0, r.g)(e);
            that.$showLoading();
            return (0, r.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_feeds/query_single_feed',
                        $c: true,
                        $s: true,
                        useGlobalProxy: true,
                        data: {
                            activityNo: a
                        }
                    })
                    .then((e) => {
                        var {
                            result: { activityFeed: a }
                        } = e;
                        that.setData({
                            activityInfo: re((0, r.fV)(a)),
                            showActivityDetail: true
                        });
                    })
                    .catch(r.e),
                function () {
                    that.$hideLoading();
                }
            );
        })
    }),
    (exports.aB = {
        data: {
            type: n.R.MALL,
            RED_TYPE: n.R,
            remainBudgetAmountDesc: '',
            remainBudgetAmount: null
        },
        onLoad() {
            this.queryAmountData();
        },
        changeAccountType(e) {
            var { type: t } = (0, r.g)(e);
            var { mallPacketEle: a, kttPacketEle: o } = this.trackingInfo || {};
            t === n.R.MALL && a
                ? this.$click({
                      page_el_sn: a
                  })
                : t === n.R.NORMAL &&
                  o &&
                  this.$click({
                      page_el_sn: o
                  });
            this.setData({
                type: t
            });
        },
        queryAmountData: (0, r._)(function () {
            var that = this;
            return (0, r.f)((0, r.b)(i.q).catch(r.e), function (t) {
                if (t && t.result) {
                    var { remainBudgetAmount: a } = t.result || {};
                    that.setData({
                        remainBudgetAmountDesc: r.N.price(a, 100),
                        remainBudgetAmount: a
                    });
                }
            });
        })
    }),
    {
        WAIT: 0,
        PASS: 1,
        REFUSE: 2,
        NEED_FILE: 4,
        PENDING: 5
    });
var se = {
    COMP: 1,
    PER: 2,
    RISK: 3,
    LIMIT: 4
};
var pe = t(
    t(
        t(
            t({}, se.COMP, {
                btnText: '如何处理售后',
                textUrl: 'https://mp.weixin.qq.com/s/OId4hyAruXVXLJfg8rJofg'
            }),
            se.PER,
            {
                btnText: '如何发货及引导团员确认收货',
                textUrl: 'https://mp.weixin.qq.com/s/fyTFA9Frd2bTf-y5OSVyYQ'
            }
        ),
        se.RISK,
        {
            btnText: '如何操作退款',
            textUrl: 'https://mp.weixin.qq.com/s/AhW-Cr8c1pnq7KRu_GJZBA'
        }
    ),
    se.LIMIT,
    {
        btnText: '如何操作退款',
        textUrl: 'https://mp.weixin.qq.com/s/AhW-Cr8c1pnq7KRu_GJZBA'
    }
);
var ie = {
    showSelectAuth: false,
    authType: V.PERSONAL,
    AUTH_TYPE: O,
    LIVENESS_STATUS: U,
    AUDIT_STATUS: W,
    showRiskReview: false,
    riskViewInfo: {},
    showPersonalAuth: false,
    authList: z,
    showManualReview: false,
    approvalStatus: null,
    auditReject: {},
    APPROVAL_STATUS: oe,
    REJECT_TYPE: se,
    auditStatus: 0,
    livenessStatus: null,
    needLiveness: false,
    hasApply: false,
    backAfterAuth: false,
    isBandCard: false,
    canBindCard: false,
    amount: '0',
    contactQrCode: '',
    needContactCustomer: false,
    showAdviserModal: false,
    AUTH_BODY_TYPE: V
};
var ne = {
    fU: (0, r._)(function () {
        var that = this;
        return (0, r.f)(that.getCloudStorage(59).catch(r.e), function (t) {
            that.setData({
                isSHCovidRiskReview: t
            });
        });
    }),
    fV() {
        var e;
        var { userInfo: t, canAuthByGray: a } = this;
        false !== a
            ? (null == t ? void 0 : t.isAcgCapt)
                ? this.setData({
                      showSelectAuth: true,
                      showPersonalAuth: true,
                      authList: Y,
                      authType: O.LAND
                  })
                : this.setData({
                      showSelectAuth: true,
                      showPersonalAuth: false,
                      authList: z,
                      authType: V.PERSONAL
                  })
            : null === (e = this.handleDisableAuthModal) || void 0 === e || e.call(this);
    },
    fW() {
        this.setData({
            showSelectAuth: false
        });
    },
    fX(e) {
        var { type: t } = (0, r.g)(e);
        this.setData({
            authType: t
        });
    },
    handleNext() {
        var { authType: e, AUTH_TYPE: t, backAfterAuth: a } = this;
        this.fW();
        e === t.LAND
            ? a
                ? (0, r.O)({
                      url: r.L.auth,
                      params: {
                          is_live: 1,
                          is_from_forward: 1
                      }
                  })
                : (0, r.dz)({
                      url: r.L.auth,
                      params: {
                          is_from_forward: 1
                      }
                  })
            : e === t.OUTSIDE
            ? (0, r.O)({
                  url: r.L.outAuthenticate,
                  params: {
                      is_from_forward: 1
                  }
              })
            : (0, r.es)();
    },
    fY: (0, r._)(function (e) {
        if (void 0 === e) {
            e = {};
        }
        var that = this;
        var { isJump: a, needRisk: o } = e;
        var { isBandCard: s, canBindCard: p } = that;
        var i = e.scope || (s ? 1001 : 2001);
        if (p || s || (1001 !== i && 2001 !== i)) {
            if (that.withdrawStatus(a)) {
                return (0, r.f)(
                    o && that.fZ(B.card),
                    function (e) {
                        (o && !e) ||
                            (0, r.c0)({
                                scope: i
                            });
                    },
                    !o
                );
            }
        } else {
            that.$showToast({
                title: '实名更换审批中，不支持银行卡提现'
            });
        }
    }),
    withdrawStatus(e) {
        var { auditStatus: t, livenessStatus: a, needLiveness: o, hasApply: s } = this;
        var p = t === W.PASS && o && a !== U.PASS;
        return !(
            (t < W.PASS || p) &&
            !e &&
            (t === W.CHECKING || a === U.WAIT || s
                ? ((0, r.h)({
                      title: '实名认证审核中, 请稍后再试',
                      icon: 'none'
                  }),
                  1)
                : (p
                      ? this.$showModal({
                            content: '需要完成人脸认证',
                            cancelText: '再想想',
                            confirmText: '去认证'
                        })
                            .then((e) => {
                                if (e.confirm) {
                                    (0, r.dz)({
                                        url: r.L.auth,
                                        params: {
                                            is_from_forward: 1
                                        }
                                    });
                                }
                            })
                            .catch(r.e)
                      : this.fV(),
                  1))
        );
    },
    fZ: (0, r._)(function (e) {
        var that = this;
        var o = (that.amount || '-').replace('-', '0');
        var s = Math.round(100 * parseFloat(o));
        return (0, r.f)(
            that
                .$baseRequest(
                    a(
                        a({}, l),
                        {},
                        {
                            data: {
                                amount: s,
                                type: e
                            }
                        }
                    )
                )
                .catch(r.e),
            function (e) {
                if (!e) {
                    return false;
                }
                var {
                    status: a,
                    tipInfo: o,
                    hasProof: s,
                    hasManualReview: p,
                    approvalStatus: i,
                    auditReject: n,
                    contactQrCode: u,
                    needContactCustomer: c,
                    meetBlack: d,
                    showBlackDetail: l
                } = e || {};
                return p
                    ? (that.setData({
                          showManualReview: true,
                          approvalStatus: i,
                          auditReject: n ? Object.assign({}, n, pe[n.rejectType]) : {}
                      }),
                      false)
                    : d
                    ? (that
                          .$showModal({
                              title: '提示',
                              content: o,
                              cancelText: '取消',
                              confirmText: l ? '查看详情' : '确认'
                          })
                          .then((e) => {
                              if ((null == e ? void 0 : e.confirm) && l) {
                                  (0, r.T)({
                                      pageName: 'ktt_withdraw_risk_notice'
                                  });
                              }
                          }),
                      false)
                    : !!a ||
                      (that.setData({
                          contactQrCode: u,
                          needContactCustomer: c,
                          riskViewInfo: {
                              hasProof: s,
                              tipInfo: o
                          },
                          showRiskReview: true
                      }),
                      false);
            }
        );
    }),
    f0() {
        var { contactQrCode: e, showRiskReview: t } = this;
        if (t && e) {
            this.$impr({
                page_el_sn: 8907207
            });
        }
        this.setData({
            showRiskReview: false,
            showManualReview: false
        });
    },
    f1() {
        (0, r.eC)({
            path: 'https://mp.weixin.qq.com/s/oiQAZ_9md4kWMovwLZ8dQg'
        });
    },
    f2() {
        var { authType: e } = this;
        e === V.PERSONAL
            ? this.setData({
                  showPersonalAuth: true,
                  authList: Y,
                  authType: O.LAND
              })
            : (this.fW(),
              (0, r.O)({
                  url: r.L.modifyRealName,
                  params: {
                      is_create_new: 1,
                      auth_type: e,
                      is_from_forward: 1
                  }
              }));
    },
    f3() {
        this.f0();
        if (this.approvalStatus === oe.NEED_FILE) {
            (0, r.O)({
                url: r.L.riskCaptainReview,
                params: {
                    is_manual_review: 1
                }
            });
        }
    },
    handleViewBanRule() {
        (0, r.T)({
            pageName: 'ktt_create_chain_ban_rule'
        });
    },
    f4() {
        (0, r.a5)(r.a6.ktt);
    },
    f5() {
        var { textUrl: e } = this.auditReject;
        this.f0();
        (0, r.eC)({
            path: e
        });
    },
    f6() {
        var { contactQrCode: e } = this;
        e
            ? (this.setData({
                  showAdviserModal: true
              }),
              this.$impr({
                  page_el_sn: 8907208
              }))
            : (0, r.es)();
    },
    f7() {
        this.setData({
            showAdviserModal: false
        });
    }
};
var ue =
    ((exports.dq = a(
        {
            data: ie,
            mixins: [r.gm]
        },
        ne
    )),
    (exports.aG = (0, r.b$)({
        d: ie,
        m: ne,
        b: [r.x]
    })),
    function (e) {
        if (void 0 === e) {
            e = {};
        }
        var { sendAmount: t, mallCouponSendAmount: o, platformCouponSendAmount: s, usedAmount: p, orderAmount: i, mallCouponUsedAmount: n, platformCouponUsedAmount: u } = e;
        return a(
            a({}, e),
            {},
            {
                sendAmountYuan: r.N.price(t, 100),
                mallCouponSendAmountYuan: r.N.price(o, 100),
                platformCouponSendAmountYuan: r.N.price(s, 100),
                usedAmountYuan: r.N.price(p, 100),
                orderAmountYuan: r.N.price(i, 100),
                mallCouponUsedAmountYuan: r.N.price(n, 100),
                platformCouponUsedAmountYuan: r.N.price(u, 100)
            }
        );
    });
exports.aY = {
    NO_SHOW: 0,
    SHOW_CATE: 1
};
exports.bf = {
    url: '/api/ktt/driver/activity/info/v2',
    method: 'GET',
    $e: true,
    $c: true
};
exports.be = {
    url: '/api/ktt/driver/query/bind/reward/top',
    method: 'POST',
    $e: true,
    $c: true
};
exports.bg = {
    url: '/api/ktt/driver/activity/detail/v2',
    method: 'GET',
    $e: true,
    $c: true
};
exports.bo = {
    url: '/api/ktt/driver/activity/bonus/detail',
    method: 'GET',
    $e: true,
    $c: true
};
exports.bn = {
    url: '/api/ktt/driver/activity/bonus/flow',
    method: 'GET',
    $e: true,
    $c: true
};
exports.aW = function (e) {
    if (void 0 === e) {
        e = {};
    }
    var { couponAmount: t, createdTime: o, totalNum: s = 0, remainNum: p = 0 } = e;
    return a(
        a({}, e),
        {},
        {
            couponAmountYuan: r.N.price(t, 100),
            createdTime: r.N.formatTime(o / 1000, 'YYYY/M/d'),
            receivedNum: s - p
        }
    );
};
exports.cK = function (e) {
    if (void 0 === e) {
        e = {};
    }
    var {
        remainBudgetAmount: t,
        expiringBudgetAmount: o,
        totalStatInfo: s = {},
        groupRdStatInfo: p = {},
        globalFirstDiscountStatInfo: i = {},
        subscribeRdStatInfo: n = {},
        exclusiveRdStatInfo: u = {},
        inputMethodRdStatInfo: c = {}
    } = e;
    return a(
        a({}, e),
        {},
        {
            remainBudgetAmountYuan: r.N.price(t, 100),
            expiringBudgetAmountYuan: r.N.price(o, 100),
            groupRdStatInfo: ue(p),
            globalFirstDiscountStatInfo: ue(i),
            subscribeRdStatInfo: ue(n),
            exclusiveRdStatInfo: ue(u),
            totalStatInfo: ue(s),
            inputMethodRdStatInfo: ue(c)
        }
    );
};
r.L.newInviteToMakeMoneyFromC;
(0, r.u)('wx/33fa');
r.L.newInviteToMakeMoneyFromC;
(0, r.u)('wx/0129');
r.L.newInviteToMakeMoneyFromC;
exports.bj = {
    INCREASE: 1,
    DECREASE: 2
};
exports.bi = {
    INCOME: {
        id: 2,
        text: '按月度贡献排序'
    },
    TOTAL_INCOME: {
        id: 3,
        text: '按总贡献排序'
    },
    TIME: {
        id: 1,
        text: '按绑定时间排序'
    }
};
exports.ba = {
    EFFECTIVE: {
        id: 1,
        text: '已生效'
    },
    INEFFECTIVE: {
        id: 2,
        text: '未生效'
    },
    EXPIRED: {
        id: 3,
        text: '已失效'
    }
};
exports.bl = {
    DOING: 1,
    FINISHED: 2,
    EXPIRED: 3
};
exports.bm = {
    UNFINISHED: 1,
    FINISHED: 2
};
exports.bh = 10;
exports.bb = {
    BOUNDED: true,
    EMPTY: false
};
exports.bc = {
    EMPTY: 0,
    NOT_START: 1,
    START: 2
};
exports.bd = {
    shareScene: 11,
    dataOnly: 0
};
exports.bk = (e, t, a) => {
    var o = 604799;
    return a - e <= o
        ? {
              type: 'protected',
              tag: '保护期',
              text: '未产生订单，保护期还剩' + r.N.timeSpan(a, e + o)
          }
        : t - a <= o
        ? {
              type: 'will_expire',
              tag: '即将解绑',
              text: '未产生订单，' + r.N.timeSpan(a, t) + '后将自动解绑'
          }
        : {
              type: 'not_protected',
              tag: '非保护期',
              text: '未产生订单，随时会被别人抢绑'
          };
};
var ce = {
    sourceToView(e) {
        var {
            drawMethod: t,
            lotteryName: a,
            playStyle: o,
            participateUserType: s,
            expiredAt: p = 0,
            enableShareChance: i = false,
            participateMaxLimit: n,
            totalWinRateDecimal: u,
            winRateType: c = S.SINGLE,
            orderTimeType: d,
            lotteryWeightedRule: { code: l, daysConsumptionAmount: _ = {}, daysConsumptionAmount: { timeDiff: m = 30, consumptionAmount: x } = {} } = {}
        } = e || {};
        var g = Date.now() + 259200000;
        var h = u / 10000;
        _.ruleDayIndex = Math.max(
            f.findIndex((e) => e.value === m),
            0
        );
        _.consumptionAmountYuan = void 0 !== x ? r.N.price(x, 100) : '';
        var y = {
            drawMethod: t || 1,
            lotteryName: a,
            playStyle: o || A.shaking,
            participateUserType: (s === k.customer ? k.partCustomer : s) || k.subscriber,
            expiredAtStr: r.N.formatTime(p || g, 'YYYY-MM-dd hh:mm'),
            shareChanceType: i ? T.once : T.none,
            lotteryWeightedRuleCode: l,
            daysConsumptionAmount: _,
            winRateType: c,
            totalWinRateDecimal: h,
            participateUserTimeType: Object.values(v).indexOf(d) > -1 ? d : v.week,
            participateMaxLimit: n
        };
        if (c === S.EQUAL) {
            var b = Math.max(0, h);
            var w = 100;
            if (b > 0) {
                for (; b < 1; ) {
                    b *= 10;
                    w *= 10;
                }
            }
            Object.assign(y, {
                molecular: b,
                denominator: w
            });
        }
        return y;
    },
    viewToSource(e) {
        var {
            drawMethod: t,
            lotteryName: a,
            winRateType: r,
            playStyle: o,
            participateUserType: s,
            expiredAtStr: p,
            lotteryWeightedRuleCode: i,
            totalWinRateDecimal: n,
            participateUserTimeType: c,
            participateMaxLimit: d,
            daysConsumptionAmount: { ruleDayIndex: l, consumptionAmountYuan: _ }
        } = e || {};
        var m = {
            drawMethod: t,
            lotteryName: a,
            participateMaxLimit: d,
            playStyle: o,
            participateUserType: s,
            expiredAt: (0, u.f)(p),
            winRateType: r,
            enableShareChance: false
        };
        if (r === S.EQUAL) {
            Object.assign(m, {
                totalWinRateDecimal: Math.round(10000 * n)
            });
        }
        if (s === k.partCustomer) {
            Object.assign(m, {
                orderTimeType: w[c].id
            });
        }
        if (i) {
            Object.assign(m, {
                lotteryWeightedRule: {
                    code: i,
                    daysConsumptionAmount: {
                        timeDiff: f[l].value,
                        consumptionAmount: Math.round(100 * _),
                        multiple: 5
                    }
                }
            });
        }
        return m;
    }
};
var de =
    ((exports.bH = {
        sourceToView(e) {
            var {
                prizeId: t,
                prizeType: a,
                couponDiscountAmount: o,
                couponMinAmount: s,
                customPrizeName: p,
                couponDurationDays: i,
                couponRedPacketStatus: n,
                redeemDays: u,
                totalQuantity: c,
                winQuantity: d,
                redeemWx: l,
                winRateDecimal: _,
                prizeLevel: m,
                prizePics: x = []
            } = e || {};
            var g = Math.max(0, _ / 10000);
            var h = 100;
            if (g > 0) {
                for (; g < 1; ) {
                    g *= 10;
                    h *= 10;
                }
            }
            var y = a || b.PFPNLC;
            return {
                prizeId: t,
                prizeType: y,
                couponDiscountAmountYuan: +r.N.price(o, 100),
                couponMinAmountYuan: +r.N.price(s, 100),
                customPrizeName: p || '',
                couponDurationDays: +i || ([b.PFPNLC, b.PFPFRC].includes(y) ? 3 : 0),
                couponRedPacketStatus: n || 0,
                redeemDays: +u || 0,
                totalQuantity: +c || 0,
                winQuantity: +d || 0,
                redeemWx: l || '',
                prizePics: x.map((e) => ({
                    url: e
                })),
                winRateDecimal: _ / 10000,
                denominator: h,
                molecular: g,
                prizeLevel: m
            };
        },
        viewToSource(e) {
            var {
                prizeId: t,
                prizeType: a,
                couponDiscountAmountYuan: r,
                couponMinAmountYuan: o,
                customPrizeName: s,
                couponDurationDays: p,
                redeemDays: i,
                totalQuantity: n,
                redeemWx: u,
                winRateDecimal: c,
                prizePics: d = []
            } = e || {};
            var l = {
                prizeId: t || void 0,
                prizeType: a,
                totalQuantity: +n,
                winRateDecimal: Math.round(10000 * c) || ''
            };
            if ([b.PFPNLC, b.PFPFRC, b.CTPNLC, b.CTPFRC].includes(a)) {
                Object.assign(l, {
                    couponDiscountAmount: Math.round(100 * r),
                    couponDurationDays: +p
                });
            }
            if ([b.PFPFRC, b.CTPFRC].includes(a)) {
                Object.assign(l, {
                    couponMinAmount: Math.round(100 * o)
                });
            }
            if (a === b.CUSTOM) {
                Object.assign(l, {
                    customPrizeName: s,
                    redeemDays: +i,
                    redeemWx: u,
                    prizePics: d.map((e) => e.url)
                });
            }
            return l;
        }
    }),
    (exports.bG = {
        sourceToView(t) {
            var o = t || {};
            var { lotteryId: s, lotteryStatus: p, finishedAt: i, finishedReason: n, createdAt: u, statsData: d } = o;
            var l = e(o, c);
            return a(
                a({}, t),
                {},
                {
                    lotteryStatus: p || 1,
                    finishedAtStr: r.N.formatTime(i, 'YYYY-MM-dd hh:mm'),
                    finishedReason: n || 0
                },
                ce.sourceToView(l)
            );
        },
        viewToSource(t) {
            var r = t || {};
            var { lotteryId: o } = r;
            var s = e(r, d);
            return a(
                {
                    lotteryId: o || void 0
                },
                ce.viewToSource(s)
            );
        }
    }),
    (exports.bT = {
        adjustMemberRule: 4014508,
        addOrChangeMember: 4014507,
        searchMember: 3994032,
        submitBtn: 3994762,
        secondSubmitDialog: 3993988,
        adjustRuleDialog: 4251450
    }),
    (exports.cT = {
        DEFAULT: 0,
        NO_SHIP_AFTER_7_DAY: 1
    }));
exports.da = t(t({}, de.DEFAULT, '未设置'), de.NO_SHIP_AFTER_7_DAY, '7天未上传退货单号关闭售后');
exports.c6 = {
    ALL: 0,
    GROUP_MEMBER: 1,
    GROUP_COMMANDER: 2
};
exports.V = {
    0: 'wx/26d5.png',
    1: 'wx/efba.png',
    2: 'wx/42b4.png',
    3: 'wx/4710.png',
    4: 'wx/77ab.png',
    5: 'wx/5c43.png',
    6: 'wx/9f77.png',
    7: 'wx/81ec.png',
    8: 'wx/591e.png',
    9: 'wx/71b2.png',
    10: 'wx/9f87.png'
};
exports.ci = {
    ORDER_EXPORT: 1
};
exports.cg = /^[0-9]{4}$/;
exports.cf = {
    EDIT_DIALOG_CANCEL_BTN: 8357139,
    EDIT_DIALOG_CONFIRM_BTN: 8357138,
    EDIT_BTN: 8352447
};
exports.bM = (0, r.b$)({
    m: {
        gl(e, t) {
            e.add('required', t, '请选择抽奖玩法');
        },
        gm(e, t) {
            e.add('required', t, '请选择抽奖资格');
        },
        gn(e, t) {
            e.add('required', t, '请输入抽奖截止时间');
            e.add('isBeforeReferenceTime', t, r.N.formatTime(Date.now(), 'YYYY-MM-dd hh:mm'), '抽奖截止时间不能早于当前时间');
            e.add('isBeforeReferenceTime', r.N.formatTime(Date.now() + 1296000000, 'YYYY-MM-dd hh:mm'), t, '抽奖截止时间不能晚于15天后');
        }
    }
});
({
    methods: {
        addCouponDiscountAmountRule(e, t, a) {
            e.add('required', t, '请输入立减金额');
            e.add('shouldBePrice', t, '请输入正确的立减金额');
            e.add('minValue', t, 0.01, '立减金额不能小于0.01元');
            e.add('maxValue', t, a || 50, '立减金额不能大于' + (a || 50) + '元');
        },
        addCouponMinAmountRule(e, t, a) {
            e.add('required', t, '请输入满减券门槛金额');
            e.add('shouldBePrice', t, '请输入正确的满减券门槛金额');
            e.add('minValue', t, 0.01, '满减券的门槛金额不能小于0.01元');
            e.add('maxValue', t, 99999.99, '满减券的使用门槛不能大于99999.99元');
            if (a) {
                e.add('minValue', t, a, '满减券的立减金额需小于门槛金额');
                e.add('minValue', 100 * parseFloat(a), t, '满减券的立减金额需高于使用门槛的1%');
            }
        },
        addCustomPrizeNameRule(e, t) {
            e.add('required', t, '请输入自定义奖品名称');
            e.add('maxLength', t, 12, '奖品名称不能超过12个字符');
        },
        addCouponDurationDaysRule(e, t, a) {
            e.add('required', t, '请输入使用期限');
            e.add('onlyNumber', t, '使用期限需为整数');
            e.add('minValue', t, 1, '使用期限不能少于1天');
            e.add('maxValue', t, a || 30, '使用期限不能多于' + (a || 30) + '天');
        },
        addRedeemDaysRule(e, t) {
            e.add('required', t, '请输入兑换期限');
            e.add('onlyNumber', t, '兑换期限需为整数');
            e.add('minValue', t, 1, '兑换期限不能少于1天');
            e.add('maxValue', t, 99, '兑换期限不能多于99天');
        },
        addTotalQuantityRule(e, t) {
            e.add('required', t, '请输入奖品数量');
            e.add('onlyNumber', t, '奖品数量需为整数');
            e.add('minValue', t, 1, '奖品数量不能小于1');
            e.add('maxValue', t, 1000, '奖品数量不能大于1000');
        },
        addRedeemWxRule(e, t) {
            e.add('required', t, '请输入兑换微信号');
        }
    }
});
exports.bK = (0, r.b$)({
    m: {
        go(e, t) {
            e.add('required', t, '请设置至少1个奖品');
        }
    }
});
exports.bW = {
    vipLevel: 0,
    fmtDiscount: '不享会员权益',
    vipTagImg: (0, r.h4)(0, {
        showNotVip: true
    })
};
exports.bX = {
    vipLevel: -1,
    fmtDiscount: '不享会员权益、不累计成长值',
    vipTagImg: (0, r.h4)(-1, {
        showBlacklist: true
    })
};
