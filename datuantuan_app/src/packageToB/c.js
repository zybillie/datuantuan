Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.H = exports.G = exports.F = exports.E = exports.D = exports.C = exports.B = exports.A = exports.$ = void 0;
exports.I = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_group/group_query/query_user_group_role'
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
        .catch(() => []);
};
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
        void 0;
exports.a = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/business/after_sales/acg_reject'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    );
};
exports.a$ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/business/logistics/query_trace'
                },
                e
            ),
            {},
            {
                $e: true,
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
        .catch(() => []);
};
exports.a7 = exports.a6 = exports.a5 = exports.a4 = exports.a3 = exports.a2 = exports.a1 = exports.a0 = void 0;
exports.a8 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/crm/get/user/base/config'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.a9 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_group/activity_feeds/query_recommended_feeds'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.aA = function (e) {
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_export/order/last_order_billing_config'
                },
                e
            ),
            {},
            {
                $e: true
            }
        )
    ).then((e) => e.result);
};
exports.aB = void 0;
exports.aC = function (e) {
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_export/order/send_order_billing_email'
            },
            e
        )
    );
};
exports.aP = exports.aO = exports.aN = exports.aM = exports.aL = exports.aK = exports.aJ = exports.aI = exports.aH = exports.aG = exports.aF = exports.aE = exports.aD = void 0;
exports.aQ = function (e) {
    var { vipLevel: s } = e;
    return t(
        t({}, e),
        {},
        {
            activityText: a.M[e.activeType || -1] || a.M[i.M.VISIT],
            formattedTime: e.recentVisitAt && e.recentVisitAt > 0 ? (0, r.ao)(e.recentVisitAt) : '最近',
            vipTagImg: (0, r.h4)(s)
        }
    );
};
exports.aa = exports.a_ = exports.aZ = exports.aY = exports.aX = exports.aW = exports.aV = exports.aU = exports.aT = exports.aS = exports.aR = void 0;
exports.ab = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/message/paid/sms/paid/sms/open/account'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.ac = void 0;
exports.ad = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/crm/query/user/group/digest'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.ae = void 0;
exports.af = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/crm/create/operation/plan'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.al = exports.ak = exports.aj = exports.ai = exports.ah = exports.ag = void 0;
exports.am = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/crm/query/operation/plan'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.an = void 0;
exports.ao = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/crm/query/user/group/v2'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.as = exports.ar = exports.aq = exports.ap = void 0;
exports.at = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/crm/query/operation/plan/result'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.au = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/crm/query/operation/plan/detail'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.av = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/crm/query/user/use/detail'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.aw = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/message/paid/sms/re/prepare/recharge'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.ax = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/crm/delete/operation/plan'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.az = exports.ay = void 0;
exports.b = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/business/cancel/acg_approve_cancel'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    );
};
exports.b$ = void 0;
exports.b0 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/customer/logistics/query_trace'
                },
                e
            ),
            {},
            {
                $e: true,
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
        .catch(() => []);
};
exports.b4 = exports.b3 = exports.b2 = exports.b1 = void 0;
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
    exports.bV =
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
exports.bn = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt/statistics/activity/site/bonus/detail',
                    method: 'GET'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true,
                $s: true
            }
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e;
    });
};
exports.bz = exports.by = exports.bx = exports.bw = exports.bv = exports.bu = exports.bt = exports.bs = exports.br = exports.bq = exports.bp = exports.bo = void 0;
exports.c = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/business/statistics/express'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    )
        .then((e) => e.result)
        .catch(() => {});
};
exports.c5 = exports.c4 = exports.c3 = exports.c2 = exports.c1 = exports.c0 = exports.c$ = void 0;
exports.c6 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_order/business/query/order_detail',
                $c: true,
                $s: true
            },
            e
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result || {};
    });
};
exports.c8 = exports.c7 = void 0;
exports.c9 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/business/query/single_order_identity'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    );
};
exports.cB = exports.cA = void 0;
exports.cC = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_export/order/sent_order_excel_to_email'
            },
            e
        )
    );
};
exports.cN = exports.cM = exports.cL = exports.cK = exports.cJ = exports.cI = exports.cH = exports.cG = exports.cF = exports.cE = exports.cD = void 0;
exports.cO = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_export/order/last_export_config'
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
        void 0;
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
exports.cw = oe;
exports.d = exports.cz = exports.cy = exports.cx = void 0;
exports.d$ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/query_wait_comments_group',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.d1 = exports.d0 = void 0;
exports.d2 = function (e) {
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
exports.dM =
    exports.dL =
    exports.dK =
    exports.dJ =
    exports.dI =
    exports.dH =
    exports.dG =
    exports.dF =
    exports.dE =
    exports.dD =
    exports.dC =
    exports.dB =
    exports.dA =
    exports.d9 =
    exports.d8 =
    exports.d7 =
    exports.d6 =
    exports.d5 =
    exports.d4 =
    exports.d3 =
        void 0;
exports.dN = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt/statistics/activity/follow/follower/list',
                $e: true,
                $c: true
            },
            e
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return r.N.toCamel(e || {});
    });
};
exports.dO = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt/business/follower/admin',
                $c: true
            },
            e
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e || {};
    });
};
exports.dP = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt/business/follower/help_sell',
                $c: true
            },
            e
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e || {};
    });
};
exports.dQ = void 0;
exports.dR = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return Object.keys(e)
        .filter((t) => e[t].selected)
        .sort();
};
exports.dS = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_gateway/user_permission/update',
                $c: true,
                $s: true,
                $e: true
            },
            e
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e || {};
    });
};
exports.dT = void 0;
exports.dU = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/user/setting/modify'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    );
};
exports.dY = exports.dX = exports.dW = exports.dV = void 0;
exports.dZ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/query_order_comments_config',
                method: 'GET',
                $c: true
            },
            e
        )
    );
};
exports.d_ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/order_manage_page',
                method: 'GET',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.di = exports.dh = exports.dg = exports.df = exports.de = exports.dd = exports.dc = exports.db = exports.da = void 0;
exports.dj = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_order/business/refund/query_info_before_refund',
                $c: true,
                $s: true
            },
            e
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result || {};
    });
};
exports.dz =
    exports.dy =
    exports.dx =
    exports.dw =
    exports.dv =
    exports.du =
    exports.dt =
    exports.ds =
    exports.dr =
    exports.dq =
    exports.dp =
    exports.dn =
    exports.dm =
    exports.dl =
    exports.dk =
        void 0;
exports.e = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/business/refund/calculate_amount'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    );
};
exports.e0 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/switch_comments_material',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.e1 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/switch_comments_sync',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.e2 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/switch_auto_invite_comments',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.e3 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/query_order_comments_config',
                method: 'GET',
                $e: true,
                $c: true
            },
            e
        )
    );
};
exports.e8 = exports.e7 = exports.e6 = exports.e5 = exports.e4 = void 0;
exports.e9 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/modify_order_comments_award',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.ea = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/modify_order_comments_require',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.eb = void 0;
exports.el = exports.ek = exports.ej = exports.ei = exports.eh = exports.eg = exports.ef = exports.ee = exports.ed = exports.ec = void 0;
exports.em = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt/papeete/activity/user/behavior/log',
                    method: 'GET'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    );
};
exports.er = exports.eq = exports.ep = exports.eo = exports.en = void 0;
exports.es = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/delete_order_comments',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.et = function (e) {
    var { commentsId: t, replyContent: s } = e;
    return (0, r.b)(
        s
            ? {
                  url: '/api/order_comments/owner/reply_comments',
                  $c: true,
                  $s: true,
                  data: {
                      commentsId: t,
                      replyModifyInfo: {
                          replyContent: s
                      }
                  }
              }
            : {
                  url: '/api/order_comments/owner/delete_comments_reply',
                  $c: true,
                  $s: true,
                  data: {
                      commentsId: t
                  }
              }
    );
};
exports.eu = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/order_comments/owner/deal_order_comments',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.f = exports.ev = void 0;
exports.g = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/business/statistics/self_site'
                },
                e
            ),
            {},
            {
                $e: true,
                $c: true
            }
        )
    )
        .then(function (e) {
            if (void 0 === e) {
                e = {};
            }
            return e.result;
        })
        .catch(() => []);
};
exports.h = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/business/refund/suggest_refund'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(() => []);
};
exports.i = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/business/after_sales/reject'
                },
                e
            ),
            {},
            {
                $c: true
            }
        )
    );
};
exports.k = exports.j = void 0;
exports.l = function (e) {
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_order/business/logistics/query_all_ship_name',
                $e: true,
                $c: true
            },
            e
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e.result || [];
    });
};
exports.t = exports.s = exports.r = exports.q = exports.p = exports.o = exports.n = exports.m = void 0;
exports.u = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/message/paid/sms/paid/sms/template/query'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.v = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            t(
                {
                    url: '/api/ktt_gateway/message/paid/sms/paid/sms/estimate/cost'
                },
                e
            ),
            {},
            {
                $c: true,
                $s: true
            }
        )
    ).catch(r.e);
};
exports.z = exports.y = exports.x = exports.w = void 0;
var e = require('../@babel/runtime/a');
var t = require('../@babel/runtime/w');
var r = require('../c');
require('../n/bh/a');
var s;
var o = require('./$/f3');
var a = require('./$/fo');
var i = require('./$/fp');
var n = require('./$/hf');
var p = require('./$/h4');
var c = require('./$/hi');
var _ = require('./$/f2');
var l = (exports.n = {
    url: '/api/ktt_gameplay/order/group/check/join_record',
    $c: true,
    $e: true
});
exports.H = {
    url: '/api/ktt_order/business/search/search_order_in_activity',
    $c: true,
    $s: true
};
exports.F = {
    url: '/api/ktt_order/business/query/order_detail',
    $c: true,
    $s: true
};
exports.bY = {
    url: '/api/ktt_order/customer/after_sales/revoke',
    $c: true,
    $s: true
};
exports.cZ = {
    url: '/api/ktt/papeete/activity/order/statistics',
    $c: true,
    $s: true
};
exports.cY = {
    url: '/api/ktt_order/business/search/search_order_in_group',
    $c: true,
    $s: true
};
exports.dp = {
    url: '/api/ktt_order/business/refund/voluntary_refund',
    useModal: true,
    $c: true,
    $s: true
};
exports.dq = {
    url: '/api/ktt_order/business/refund/approve_refund',
    useModal: true,
    $c: true,
    $s: true
};
exports.cf = {
    url: '/api/ktt_order/business/logistics/query_parent_order_trace',
    $c: true,
    $s: true
};
exports.cg = {
    url: '/api/ktt_order/customer/logistics/query_parent_order_trace',
    $c: true,
    $s: true
};
exports.cd = {
    url: '/api/ktt_order/business/after_sales/return_goods_express_trace',
    $c: true,
    $s: true
};
exports.ce = {
    url: '/api/ktt_order/customer/after_sales/return_goods_express_trace',
    $c: true,
    $s: true
};
exports.ch = {
    url: '/api/ktt_order/business/logistics/query_sub_order_trace',
    $c: true,
    $s: true
};
exports.d3 = {
    url: '/api/ktt_order/business/search/none_shipped',
    $c: true
};
exports.ci = {
    url: '/api/ktt_order/customer/logistics/query_sub_order_trace',
    $c: true,
    $s: true
};
exports.d0 = {
    url: '/api/supplier/show_score',
    $c: true,
    $s: true,
    $e: true
};
exports.d7 = {
    url: '/api/supplier/score',
    $c: true,
    $s: true
};
exports.B = {
    url: '/api/ktt_gateway/return_goods_address/query',
    $c: true,
    $s: true
};
exports.x = {
    url: '/api/ktt_gateway/return_goods_address/add',
    $c: true,
    $s: true
};
exports.w = {
    url: '/api/ktt_gateway/return_goods_address/modify',
    $c: true,
    $s: true
};
exports.y = {
    url: '/api/ktt_gateway/return_goods_address/delete',
    $c: true,
    $s: true
};
exports.V = {
    url: '/api/ktt_order/business/after_sales/get_recent_return_goods_address',
    $c: true,
    $s: true
};
exports.X = {
    url: '/api/ktt_order/business/after_sales/approve_return_goods',
    $c: true,
    $s: true
};
exports.W = {
    url: '/api/ktt_gateway/return_goods_address/single/query',
    $c: true,
    $s: true
};
exports.ca = {
    url: '/api/activity/purchase/order/parent_item_simple',
    $c: true,
    $s: true
};
exports.dl = {
    url: '/api/supply/purchase/afs/ktt_afs/predict',
    $c: true,
    $s: true
};
exports.a_ = {
    url: '/api/ktt_order/customer/query/order_profile',
    $c: true,
    $s: true
};
exports.cr = {
    url: '/api/purchase/red_point',
    $c: true,
    $s: true,
    $e: true
};
exports.cV = {
    url: '/api/ktt_order/business/statistics/query_sku_order_statistics',
    $c: true,
    $s: true
};
exports.cF = {
    url: '/api/ktt_export/order/logistics/logistics_template_email',
    $c: true
};
exports.cD = {
    url: '/api/ktt_export/order/send_file_to_email',
    $c: true
};
exports.cE = {
    url: '/api/ktt_export/order/send_file_to_email_json',
    $c: true
};
exports.cG = {
    url: '/api/ktt_export/order/send_goods_summary_email',
    $c: true
};
exports.cH = {
    url: '/api/ktt_export/order/send_site_goods_email',
    $c: true
};
exports.c4 = {
    url: '/api/ktt_order/business/goods/query_sku_goods',
    $c: true,
    $s: true
};
exports.s = {
    url: '/api/ktt_order/business/search/search_help_user_list',
    $c: true,
    $s: true
};
exports.cz = {
    url: '/api/ktt_export/order/config/password_config',
    $c: true,
    $s: true
};
exports.D = '全部团长订单';
var u = (exports.bA = {
    ALL: 'all',
    ADMIN: 'admin',
    BLACK_LIST: 'black_list',
    SUBSCRIBED: 'subscribed'
});
exports.bB = u.ALL;
exports.bE = [
    {
        tabKey: u.ALL,
        tabName: '全部',
        type: null,
        tracking: 3432514
    },
    {
        tabKey: u.SUBSCRIBED,
        tabName: '已订阅',
        type: 4,
        tracking: 3432515
    },
    {
        tabKey: u.ADMIN,
        tabName: '管理员',
        type: 1,
        tracking: 3432516
    },
    {
        tabKey: u.BLACK_LIST,
        tabName: '屏蔽',
        type: 3,
        tracking: 3432709
    }
];
exports.S = {
    RECENTLY_VIEWED: {
        text: '查看时间',
        key: 1
    },
    VIEWS: {
        text: '查看次数',
        key: 2
    },
    FOLLOW_UP: {
        text: '跟团次数',
        key: 3
    },
    TOTAL_SPENDING: {
        text: '消费总额',
        key: 4
    },
    BRING_PEOPLE: {
        text: '带来人数',
        key: 5
    }
};
exports.bC = false;
exports.bD = 'RECENTLY_VIEWED';
exports.bH = {
    searchTimeBtnEle: 3497103,
    searchInputEle: 3497102,
    subscribeBtnEle: 5081666,
    exclusiveRedPacket: 7894743,
    recommendCrowd: 7894744
};
exports.G = {
    GROUP_BUYING: 1,
    GROUP_BUY_SUCCESS: 2,
    GROUP_BUY_FAIL: 3
};
exports.f = (e) =>
    e.map((e) =>
        t(
            t({}, e),
            {},
            {
                siteNo: e.selfSiteNo,
                siteName: e.selfSiteName
            }
        )
    );
exports.bP = {
    url: '/api/ktt/papeete/activity/statistics',
    method: 'GET',
    $c: true,
    $s: true
};
exports.bO = {
    url: '/api/ktt/papeete/activity/query_activity_customs_statistics',
    method: 'GET',
    $c: true,
    $s: true
};
exports.bQ = {
    url: '/api/ktt/papeete/visitor/list/v2',
    method: 'GET',
    $c: true
};
exports.bS = {
    url: '/api/ktt/papeete/coupon/statistics',
    method: 'GET',
    $c: true,
    $e: true
};
exports.$ = {
    url: '/api/ktt/papeete/commission_briefly',
    $c: true,
    $e: true
};
exports.bR = {
    url: '/api/ktt/papeete/help_sell/ranklist',
    method: 'GET',
    $c: true
};
var d = (exports.d = {
    url: '/api/ktt_order/business/search/search_order_for_verification',
    $c: true,
    $s: true
});
var E = {
    url: '/api/ktt_order/business/verification/batch_verify_order',
    $s: true,
    $c: true
};
var x =
    ((exports.du = {
        url: '/api/ktt_order/business/verification/verify_parent_order',
        $s: true,
        $c: true
    }),
    (exports.dd = {
        url: '/api/ktt_order/business/verification/verify_activity_all_order',
        $s: true,
        $c: true
    }),
    (exports.d9 = {
        url: '/api/ktt_export/order/gen_all_site_verify_page',
        $c: true
    }),
    (exports.da = {
        url: '/api/ktt_export/order/gen_site_verify_page',
        $c: true
    }),
    (exports.o = {
        url: '/api/ktt_order/business/logistics/create',
        $s: true
    }),
    (exports.r = {
        url: '/api/ktt_order/business/logistics/remove'
    }),
    (exports.p = {
        url: '/api/ktt_order/business/logistics/modify',
        $s: true
    }),
    (exports.bU = {
        url: '/api/ktt_group/group_query/batch_query_modify_logs',
        $s: true,
        $c: true
    }),
    (exports.bg = {
        url: '/api/ktt_gateway/activity/site/delete',
        $s: true,
        $c: true
    }),
    (exports.bh = {
        url: '/api/ktt_gateway/user/site/reuse',
        $e: false
    }),
    (exports.en = {
        url: '/api/ktt/statistics/activity/visitor/from/share/list/v2',
        method: 'GET',
        $c: true
    }),
    (exports.aM = {
        url: '/api/ktt/papeete/commission_list',
        $c: true
    }),
    (exports.a1 = {
        url: '/api/ktt_group/activity_operate/dispatch_commission'
    }),
    (exports.a0 = {
        url: '/api/ktt/papeete/commission_pre_out'
    }),
    (exports.d5 = {
        url: '/api/ktt_export/order/logistics/generate_logistic_template',
        $c: true,
        $e: true
    }),
    (exports.j = {
        url: '/api/ktt_export/task/query_task_process',
        $c: true
    }),
    (exports.aR = {
        url: '/api/ktt/statistics/activity/order/user/list',
        method: 'GET',
        $c: true
    }),
    (exports.b6 = {
        url: '/api/ktt/statistics/activity/follow/follower/info',
        method: 'GET',
        $c: true,
        $e: true
    }),
    (exports.b7 = {
        url: '/api/ktt_order/business/search/member_order',
        $c: true
    }),
    (exports.ek = {
        url: '/api/ktt/papeete/activity/user_profile/info',
        method: 'GET',
        $c: true
    }),
    (exports.m = {
        url: '/api/ktt_order/business/logistics/query_company',
        $c: true,
        $s: true
    }),
    (exports.bj = {
        url: '/api/ktt_gateway/activity/site/query_site_info_of_manager',
        $c: true,
        $s: true
    }),
    (exports.bk = {
        url: '/api/ktt_group/activity_feeds/query_for_self_pick_site',
        $c: true
    }),
    (exports.bI = {
        url: '/api/ktt_gateway/business/statistics/follower/detail',
        $c: true,
        $s: true,
        $e: true
    }),
    (exports.bd = {
        url: '/api/ktt/papeete/follower/goods/stats',
        method: 'GET',
        $c: true,
        $s: true
    }),
    (exports.dt = {
        url: '/api/ktt_order/business/query/single_order_identity_with_admin',
        $e: true,
        $c: true,
        $s: true
    }),
    (exports.cp = {
        url: '/api/purchase/activity/can_purchase',
        $c: true,
        $s: true
    }),
    (exports.d4 = {
        url: '/api/activity/purchase/parent_item/query_purchased_activity_info',
        $c: true,
        $s: true
    }),
    (exports.c1 = {
        url: '/api/ktt_order/business/search/search_batch_refund_order',
        $c: true,
        $s: true
    }),
    (exports.c2 = {
        url: '/api/ktt_order/business/batch_refund/calculate_refund_amount',
        useModal: true,
        $c: true,
        $s: true
    }),
    (exports.c3 = {
        url: '/api/ktt_order/business/batch_refund/submit_task',
        useModal: true,
        $c: true,
        $s: true
    }),
    (exports.ck = {
        url: '/api/ktt_order/business/query/after_sales_nearly_expired',
        $c: true,
        $s: true
    }),
    (exports.dx = {
        url: '/api/ktt_export/penalty/add_export_task',
        $c: true,
        $s: false
    }),
    (exports.eg = {
        url: '/api/ktt_gateway/message/paid/sms/query/transaction',
        $c: true,
        $s: true
    }),
    (exports.ei = {
        url: '/api/ktt_gateway/message/paid/sms/query/transaction/detail',
        $c: true,
        $s: true
    }),
    (exports.b2 = {
        url: '/api/ktt_order/business/search/acg/search_can_merge_order',
        $c: true,
        $s: true
    }),
    (exports.b3 = {
        url: '/api/ktt_order/business/modify/acg/merge_order',
        $c: true,
        $s: true
    }),
    (exports.k = {
        page_sn: 55820,
        page_name: 'ktt_add_express'
    }),
    (exports.Z = {
        page_sn: 67682,
        page_name: 'commission_to_be_pay'
    }),
    (exports.az = {
        page_sn: 67906,
        page_name: 'ktt_custom_print'
    }),
    (exports.aJ = {
        page_sn: 62686,
        page_name: 'ktt_guide_follow'
    }),
    (exports.aL = {
        page_sn: 67684,
        page_name: 'had_delivered_commission'
    }),
    (exports.aP = {
        page_sn: '55834',
        page_name: 'ktt_user_statistic'
    }),
    (exports.dB = {
        page_sn: '95491',
        page_name: 'ktt_potential_user'
    }),
    (exports.aZ = {
        page_sn: '55835',
        page_name: 'ktt_logistic'
    }),
    (exports.b4 = {
        page_sn: '57660',
        page_name: 'ktt_member_order_list'
    }),
    (exports.bi = {
        page_sn: '63430',
        page_name: 'ktt_mention_address'
    }),
    (exports.ej = {
        page_sn: 74516,
        page_name: 'ktt_user_profile'
    }),
    (exports.bo = {
        page_sn: '70402',
        page_name: 'ktt_mention_category_library'
    }),
    (exports.by = {
        page_sn: 51992,
        page_name: 'ktt_group_member'
    }),
    (exports.bN = {
        page_sn: '55832',
        page_name: 'ktt_income_statistic'
    }),
    (exports.bT = {
        page_sn: 61825,
        page_name: 'ktt_operation_log'
    }),
    (exports.dc = {
        page_sn: '55841',
        page_name: 'ktt_order_manger_search'
    }));
var g = (exports.eb = {
    page_sn: 129615,
    page_name: 'ktt_site_order_manage_by_search'
});
exports.dM = {
    page_sn: 61398,
    page_name: 'ktt_set_admin'
};
exports.dT = {
    page_sn: '71601',
    page_name: 'ktt_class_oriente_setting'
};
exports.bl = {
    page_sn: 72208,
    page_name: 'ktt_pickup_reward'
};
exports.dQ = {
    page_sn: 72436,
    page_name: 'ktt_set_admin_perm'
};
exports.dE = {
    page_sn: 72849,
    page_name: 'ktt_select_info_templates'
};
exports.dA = {
    page_sn: 72848,
    page_name: 'ktt_pick_up_notify_list'
};
exports.aV = {
    page_sn: 72845,
    page_name: 'ktt_inform_notice'
};
exports.ec = {
    page_sn: 130997,
    page_name: 'ktt_sms_recharge'
};
exports.aG = {
    page_sn: 72846,
    page_name: 'ktt_express_notify_list'
};
exports.bt = {
    page_sn: 86945,
    page_name: 'ktt_message_group_send'
};
exports.bw = {
    page_sn: 90848,
    page_name: 'ktt_msg_group_send_landing'
};
exports.dg = {
    page_sn: 87663,
    page_name: 'ktt_order_refund'
};
exports.cc = {
    page_sn: 90900,
    page_name: 'ktt_order_express_detail'
};
exports.cb = {
    page_sn: 88955,
    page_name: 'order_details_page'
};
exports.dV = {
    page_sn: 93276,
    page_name: 'ktt_share_order_manage'
};
exports.er = {
    page_sn: 102682,
    page_name: 'ktt_wait_audit_share_order_list'
};
exports.e4 = {
    page_sn: 93277,
    page_name: 'ktt_share_order_settings'
};
exports.el = {
    page_sn: '95492',
    page_name: 'ktt_user_statistic_page'
};
exports.ap = {
    page_sn: 99570,
    page_name: 'ktt_crm_member_marketing'
};
exports.an = {
    page_sn: 99571,
    page_name: 'ktt_crm_member_detail'
};
exports.aj = {
    page_sn: 99572,
    page_name: 'ktt_crm_history'
};
exports.a3 = {
    page_sn: 99573,
    page_name: 'ktt_create_crm_project'
};
exports.aq = {
    page_sn: 99574,
    page_name: 'ktt_crm_project_detail'
};
exports.bZ = {
    page_sn: 98356,
    page_name: 'ktt_order_after_sales'
};
exports.dr = {
    page_sn: 100844,
    page_name: 'ktt_order_scan_confirm'
};
exports.z = {
    page_sn: 102956,
    page_name: 'ktt_address_manage'
};
exports.C = {
    page_sn: 102662,
    page_name: 'ktt_after_sales_list'
};
exports.Y = {
    page_sn: 139269,
    page_name: 'ktt_check_acg_order_pay'
};
exports.A = {
    page_sn: 139273,
    page_name: 'ktt_acg_order_bill_upload'
};
exports.U = {
    page_sn: 102957,
    page_name: 'ktt_agree_return_goods'
};
exports.ay = {
    page_sn: 104771,
    page_name: 'ktt_crm_select_activity'
};
exports.t = {
    page_sn: 104773,
    page_name: 'ktt_add_msg'
};
exports.bx = {
    page_sn: 104774,
    page_name: 'ktt_msg_template'
};
exports.dz = {
    page_sn: 114137,
    page_name: 'ktt_pick_up_explanation'
};
exports.aN = {
    page_sn: 106921,
    page_name: 'ktt_help_sell_people_select'
};
exports.dy = {
    page_sn: 106169,
    page_name: 'ktt_pending_pay_list'
};
exports.c0 = {
    page_sn: 113730,
    page_name: 'ktt_order_batch_refund'
};
exports.cj = {
    page_sn: 115121,
    page_name: 'ktt_order_handle_list'
};
exports.dv = {
    page_sn: 117506,
    page_name: 'enterprise_wechat_application_applet_order_new'
};
exports.dw = {
    page_sn: '119449',
    page_name: 'ktt_un_appointment_order_list'
};
exports.bJ = {
    page_sn: '120174',
    page_name: 'ktt_my_group_member_search'
};
exports.a2 = {
    page_sn: '124940',
    page_name: 'ktt_continue_help_sell'
};
exports.ev = {
    page_sn: 127627,
    page_name: 'ktt_with_draw_permission_notice'
};
exports.ed = {
    page_sn: 131046,
    page_name: 'ktt_sms_recharge_log'
};
exports.eh = {
    page_sn: 131047,
    page_name: 'ktt_sms_recharge_log_detail'
};
exports.ai = {
    page_sn: 134761,
    page_name: 'ktt_create_sticker_poster'
};
exports.de = {
    page_sn: '136754',
    page_name: 'ktt_order_modify_address'
};
exports.b1 = {
    page_sn: '139040',
    page_name: 'ktt_make_goods_merge_order'
};
exports.bv = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_gateway/business/statistics/activity/help_list/stat/query',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.dC = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt/papeete/potential/user/list',
                method: 'GET',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.cA = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_export/logistics/supplier_share_token',
                $c: true
            },
            e
        )
    );
};
exports.bu = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_gateway/help_sell/query_help_sell_number',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.dL = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, r.b)(
        t(
            {
                url: '/api/ktt_gateway/message/operate/custom/notice/template',
                $c: true,
                $s: true
            },
            e
        )
    );
};
class S extends r.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_group/activity_feeds/query_acg_feeds',
                    auth: false,
                    $e: true,
                    $c: true,
                    $s: true
                },
                e
            ),
            pageSize: 5,
            key: 'activityNo',
            name: 'QueryAcgFeedsModel'
        });
    }
    formatList(e) {
        return (e.activityFeeds || []).map((e) =>
            t(
                t({}, (0, r.fX)(e)),
                {},
                {
                    createTime: r.N.formatTime(e.createdAt, 'MM月dd日')
                }
            )
        );
    }
}
exports.Q = S;
exports.aa = {
    url: '/api/ktt_group/activity_topic/query_topic_list',
    $c: true,
    $s: true
};
exports.q = {
    url: '/api/ktt_order/business/after_sales/list_in_activity',
    $c: true,
    $s: true
};
var m = (exports.O = {
    TO_REFUND: 'TO_REFUND',
    TO_REFUND_ALL: 'TO_REFUND_ALL',
    TO_REFUND_HANDLE: 'TO_REFUND_HANDLE',
    TO_B_RECEIVE: 'TO_B_RECEIVE',
    TO_C_HANDLE: 'TO_C_HANDLE',
    REFUNDED: 'REFUNDED',
    CANCEL: 'CANCEL',
    ACG_TO_SCHEDULING: 'ACG_TO_SCHEDULING'
});
var h = (exports.P = e(
    e(
        e(
            e(
                e(
                    e(e(e({}, m.TO_REFUND, {}), m.TO_REFUND_ALL, {}), m.TO_REFUND_HANDLE, {
                        queryRole: 4
                    }),
                    m.TO_B_RECEIVE,
                    {
                        queryRole: 3
                    }
                ),
                m.TO_C_HANDLE,
                {
                    queryRole: 2
                }
            ),
            m.REFUNDED,
            {
                orderStatus: 2,
                sortOrder: true
            }
        ),
        m.CANCEL,
        {
            orderStatus: 3,
            sortOrder: true
        }
    ),
    m.ACG_TO_SCHEDULING,
    {
        queryRole: 7
    }
));
var N = [
    {
        subId: m.TO_REFUND_ALL,
        id: m.TO_REFUND,
        title: '全部',
        pageElSn: 6667922
    },
    {
        subId: m.TO_REFUND_HANDLE,
        id: m.TO_REFUND,
        title: '退款待处理',
        pageElSn: ''
    },
    {
        subId: m.TO_B_RECEIVE,
        id: m.TO_REFUND,
        title: '待团长收货',
        pageElSn: 6667923
    },
    {
        subId: m.TO_C_HANDLE,
        id: m.TO_REFUND,
        title: '待团员处理',
        pageElSn: 6667921
    }
];
var O = [
    {
        subId: m.TO_REFUND_ALL,
        id: m.TO_REFUND,
        title: '全部',
        pageElSn: 6667922
    },
    {
        subId: m.ACG_TO_SCHEDULING,
        id: m.TO_REFUND,
        title: '撤排待处理',
        pageElSn: ''
    },
    {
        subId: m.TO_REFUND_HANDLE,
        id: m.TO_REFUND,
        title: '退款待处理',
        pageElSn: ''
    },
    {
        subId: m.TO_B_RECEIVE,
        id: m.TO_REFUND,
        title: '待团长收货',
        pageElSn: 6667923
    },
    {
        subId: m.TO_C_HANDLE,
        id: m.TO_REFUND,
        title: '待团员处理',
        pageElSn: 6667921
    }
];
var f = (exports.T = [
    {
        id: m.TO_REFUND,
        title: '待退款',
        hasSubTab: true,
        subTabList: N
    },
    {
        id: m.REFUNDED,
        title: '已退款'
    },
    {
        id: m.CANCEL,
        title: '已取消'
    }
]);
var b = (exports.L = [
    {
        id: m.TO_REFUND,
        title: '待退款',
        hasSubTab: true,
        subTabList: O
    },
    {
        id: m.REFUNDED,
        title: '已退款'
    },
    {
        id: m.CANCEL,
        title: '已取消'
    }
]);
var C =
    ((exports.N = N.concat([
        {
            id: m.REFUNDED,
            title: '已退款',
            subId: m.REFUNDED
        },
        {
            id: m.CANCEL,
            title: '已取消',
            subId: m.CANCEL
        }
    ])),
    (exports.K = O.concat([
        {
            id: m.REFUNDED,
            title: '已退款',
            subId: m.REFUNDED
        },
        {
            id: m.CANCEL,
            title: '已取消',
            subId: m.CANCEL
        }
    ])),
    (exports.J = t(
        t({}, f[0]),
        {},
        {
            subId: m.TO_REFUND_HANDLE,
            fetchParams: h[m.TO_REFUND_HANDLE]
        }
    )),
    (exports.M = t(
        t({}, b[0]),
        {},
        {
            subId: m.ACG_TO_SCHEDULING,
            fetchParams: h[m.ACG_TO_SCHEDULING]
        }
    )),
    (exports.b_ = {
        MODIFY_APPLY: 1,
        ADD_EXPRESS: 2,
        MODIFY_EXPRESS: 3,
        CAN_APPROVE_REFUND: 4,
        CAN_VOLUNTARY_REFUND: 5,
        CAN_REVOKE_APPLY: 6,
        CAN_REJECT: 7,
        CAN_REFUND_AGAIN: 8,
        CAN_APPROVE_CANCEL: 9,
        CAN_APPLY_CANCEL: 10
    }));
var A = (exports.aD = {
    ORDER: 1,
    EXPRESS: 2,
    ORDER_RECEIPT: 3,
    MENTION_ORDER: 4,
    GOODS: 5,
    MENTION_GOODS: 6,
    GOODS_LOGISTICS_TEMPLATE: 14
});
var R =
    ((exports.cB = e(
        e(
            e(
                e(e(e(e({}, A.ORDER, r.ag.ORDER), A.EXPRESS, r.ag.LOGISTICS_TEMPLATE), A.ORDER_RECEIPT, r.ag.RECEIPT), A.MENTION_ORDER, r.ag.MENTION_ORDER),
                A.GOODS,
                r.ag.GOODS_SUMMARY
            ),
            A.MENTION_GOODS,
            r.ag.MENTION_GOODS_SUMMARY
        ),
        A.GOODS_LOGISTICS_TEMPLATE,
        r.ag.LOGISTICS_TEMPLATE
    )),
    (exports.c7 = {
        STAR_GROUP_TIMEOUT: 0
    }),
    (exports.c5 = {
        LOCAL_LIFE: 1,
        WHOLESALER: 3,
        HEAD_CAPTAIN: 4,
        HIGH_AMOUNT_RISK_CAPTAIN: 5,
        PRE_SALE: 6
    }));
var T =
    ((exports.c8 = e(
        e(e(e(e({}, R.HEAD_CAPTAIN, '订单保护期生效中'), R.HIGH_AMOUNT_RISK_CAPTAIN, '资金保护中'), R.LOCAL_LIFE, '资金保护中'), R.PRE_SALE, '资金保护中'),
        R.WHOLESALER,
        '资金保护中'
    )),
    (exports.bq = {
        url: '/api/ktt_gateway/activity/site/category/create',
        $c: true
    }),
    (exports.bp = {
        url: '/api/ktt_gateway/activity/site/category/delete',
        $c: true
    }),
    (exports.bs = {
        url: '/api/ktt_gateway/activity/site/category/topping',
        $c: true
    }),
    (exports.br = {
        url: '/api/ktt_gateway/activity/site/category/update',
        $c: true
    }),
    (exports.cx = {
        url: '/api/ktt_export/logistics/batch_upload_logistics'
    }),
    (exports.ct = {
        url: '/api/ktt_export/logistics/query_upload_logistics',
        $e: true
    }),
    (exports.bM = {
        NORMAL_OWNER: 0,
        COPY_HS_SUPPLY_OWNER: 1,
        COPY_HS_COPY_OWNER: 2,
        SHARE_HS_SUPPLY_OWNER: 3,
        SHARE_HS_PARTNER: 4,
        SELF_SITE_BONUS_OWNER: 5,
        SELF_SITE_BONUS_MANAGER: 6,
        COPY_HS_COPY_OWNER_SHARE_HS_OWNER: 7,
        COPY_HS_SHARE_HS_PARTNER: 8,
        ABNORMAL: 99999,
        COPY_COPY_MIDDLE_OWNER: 9,
        COPY_COPY_PARTNER: 10
    }),
    (exports.bK = {
        FIXED: 1,
        FREE: 2
    }),
    (exports.bm = {
        COPY_HELP_SELL: 1,
        MENTION: 2,
        SHARE_HELP_SELL: 3
    }),
    (exports.bz = {
        HELP_SELLER_MANAGE: 'help_seller_manager',
        HELP_SELL_MEMBER: 'help_sell_member'
    }),
    (exports.aO = {
        NEW: 1,
        OLD: 2,
        RETURN: 3
    }),
    (exports.bL = {
        NON_ACTIVATE_USER_CNT: 2,
        HIGH_POTENTIAL_USER_CNT: 3,
        REPEAT_ORDER_USER_CNT: 5
    }),
    (exports.R = e(
        e(
            e(e(e(e({}, o.R.ALLOW, '允许申请退款'), o.R.BAN, '不允许'), o.R.BAN_AFTER_OVER, '团购结束后不允许申请'), o.R.BAN_AFTER_7_DAY, '订单确认收货7天后不允许申请'),
            o.R.BAN_AFTER_RECEIVE,
            '确认收货15天后不允许申请'
        ),
        o.R.BAN_AFTER_180_DAY,
        '支付180天后不允许申请'
    )));
var y = {
    showCanRefundPopup: false,
    refundType: 0,
    REFUND_TEXT_MAP: T,
    refundOptions: [o.R.ALLOW, o.R.BAN_AFTER_OVER, o.R.BAN_AFTER_7_DAY, o.R.BAN_AFTER_RECEIVE, o.R.BAN_AFTER_180_DAY].map((e) => ({
        type: e,
        text: T[e]
    }))
};
var D = {
    iu() {
        this.setData({
            showCanRefundPopup: true
        });
    },
    iv() {
        this.setData({
            showCanRefundPopup: false
        });
    },
    iw: (0, r._)(function (e) {
        var that = this;
        var { option: o } = (0, r.g)(e);
        var { refundType: a, collectionActivityNo: i } = that;
        if (a !== o.type) {
            return (0, r.f)(
                (function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    return (0, r.b)(
                        t(
                            t(
                                {
                                    url: '/api/ktt_group/activity_operate/modify_can_refund_v2'
                                },
                                e
                            ),
                            {},
                            {
                                $c: true,
                                $s: true
                            }
                        )
                    );
                })({
                    data: {
                        activityNo: i,
                        refundType: o.type
                    }
                }).catch(() => {}),
                function (e) {
                    if (e && e.success) {
                        (0, r.h)({
                            title: '修改成功'
                        });
                        return void that.setData({
                            refundType: o.type,
                            showCanRefundPopup: false
                        });
                    }
                    that.setData({
                        showCanRefundPopup: false
                    });
                }
            );
        }
        that.setData({
            showCanRefundPopup: false
        });
    })
};
var I =
    ((exports.d1 = t(
        {
            data: t({}, y)
        },
        D
    )),
    (exports.E = (0, r.b$)({
        d: t({}, y),
        m: D
    })),
    (exports._ = {
        HELP_SELL: 1,
        SITE_SELL: 2,
        REC_SELL: 3,
        CAPTAIN_SELL: 4,
        FREE_HELP_SELL: 5
    }),
    (exports.a6 = {
        DISCOUNT_COUPON: 1,
        CASH_COUPON: 2
    }),
    (exports.ag = {
        OWNER: 0
    }),
    (exports.ah = {
        OWNER_COUPON: 0,
        OWNER_COUPON_MINA: 1
    }),
    (exports.ar = e(e(e({}, 1, '未使用'), 2, '已使用'), 3, '已过期')),
    (exports.as = (0, r.u)('wx/7d0d')),
    (exports.ak = {
        INIT: 0,
        SENDING: 1,
        SUCCESS: 2,
        PAYING: 3,
        PAY_FAILED: 4,
        INIT_CROWD: 5
    }));
var v =
    ((exports.al = e(e(e(e(e(e({}, I.INIT, '待发送'), I.SENDING, '发送中'), I.SUCCESS, '发送成功'), I.PAYING, '待支付'), I.PAY_FAILED, '发送失败'), I.INIT_CROWD, '人群包创建中')),
    (exports.a4 = {
        SYSTEM_INFORM: 0,
        SMS: 1,
        SERVICE_MESSAGE: 3
    }));
var k =
    ((exports.a5 = e(e(e({}, v.SYSTEM_INFORM, '快团团默认通知'), v.SMS, '短信通知'), v.SERVICE_MESSAGE, '快团团客服消息')),
    (exports.a7 = 8),
    (exports.aS = {
        url: '/api/ktt_gateway/message/paid/sms/paid/sms/estimate/cost/for/admin',
        $c: true,
        $s: true
    }),
    (exports.ac = {
        url: '/api/ktt_gateway/message/paid/sms/paid/sms/prepare/recharge',
        $c: true,
        $s: true
    }));
var L = (exports.ae = r.aC.cashierDomain + '/mobile-site/auth.html');
var $ = (exports.co = {
    ONLINE: 1,
    COPY: 2
});
var G = (exports.cQ = {
    HELP_SELL: 'helpSell',
    EXPRESS: 'express',
    SKU_ITEM: 'skuItem',
    ORDER_STATUS: 'orderStatus',
    SEARCH_VALUE: 'searchValue'
});
var P = (exports.cm = {
    ONGOING: 0,
    SUCCESS: 1,
    FAIL: 2
});
var U =
    ((exports.c_ = {
        SUM: {
            title: '有效订单',
            content: '有效订单：全部订单-已取消订单',
            showCancel: false,
            confirmText: '知道了',
            confirmColor: '#07c160'
        },
        MONEY: {
            title: '订单总金额',
            content: '订单总金额：所有订单金额的加总(包含已取消订单)',
            showCancel: false,
            confirmText: '知道了',
            confirmColor: '#07c160'
        },
        REFUND: {
            title: '退款金额',
            content: '退款金额：所有订单的退款金额(包含已取消订单)',
            showCancel: false,
            confirmText: '知道了',
            confirmColor: '#07c160'
        },
        ACG_MONEY: {
            title: '订单总金额',
            content: '订单总金额：所有订单金额的加总，包含已取消订单。',
            tips: '注：针对拼谷团购，平台当前仅提供金额统计，不提供团员支付、团长收款、售后退款等服务。',
            showCancel: false,
            confirmText: '知道了',
            confirmColor: '#07c160'
        },
        ACG_CANCEL: {
            title: '取消金额',
            content: '取消金额：所有取消订单的金额加总。',
            tips: '注：针对拼谷团购，平台当前仅提供金额统计，不提供团员支付、团长收款、售后退款等服务。',
            showCancel: false,
            confirmText: '知道了',
            confirmColor: '#07c160'
        }
    }),
    (exports.cX = 90001),
    (exports.cq = (0, r._)(function (e, t) {
        if (void 0 === t) {
            t = '';
        }
        if (void 0 === e) {
            e = $.ONLINE;
        }
        return (0, r.G)(
            (0, r.c3)(e, [
                [
                    function () {
                        return $.ONLINE;
                    },
                    function () {
                        (0, r.i)({
                            mask: true,
                            title: ''
                        });
                        return (0, r.f)(
                            (0, r.eF)(t).catch((e) => {
                                (0, r.j)();
                                var t = (0, r.k)(e, 'errMsg') || '';
                                if (t.match('url not in domain list')) {
                                    (0, r.aJ)({
                                        e: {
                                            errMsg: t
                                        },
                                        msg: 'order export view online fail: downloadFile url not in domain list'
                                    });
                                }
                                (0, r.h)({
                                    title: '下载文件失败',
                                    icon: 'none'
                                });
                            }),
                            function (e) {
                                return (0, r.d)(
                                    function () {
                                        if (e && 200 === e.statusCode) {
                                            var t = e.tempFilePath;
                                            return (0, r.G)(
                                                (0, r.o)(
                                                    function () {
                                                        return (0, r.f)(
                                                            r.w.openDocument({
                                                                filePath: t,
                                                                fileType: 'xlsx',
                                                                showMenu: true
                                                            }),
                                                            function () {
                                                                (0, r.j)();
                                                            }
                                                        );
                                                    },
                                                    function () {
                                                        (0, r.j)();
                                                        (0, r.h)({
                                                            title: '打开文件失败',
                                                            icon: 'none'
                                                        });
                                                    }
                                                )
                                            );
                                        }
                                        (0, r.j)();
                                        (0, r.h)({
                                            title: '下载文件失败',
                                            icon: 'none'
                                        });
                                    },
                                    function () {}
                                );
                            }
                        );
                    }
                ],
                [
                    function () {
                        return $.COPY;
                    },
                    function () {
                        return (0, r.d)(
                            function () {
                                if (t) {
                                    return (0, r.a8)(
                                        (0, r.P)({
                                            data: t
                                        })
                                    );
                                }
                                (0, r.h)({
                                    title: '复制失败',
                                    icon: 'none'
                                });
                            },
                            function () {}
                        );
                    }
                ]
            ])
        );
    })));
var w = (e) => {
    var t = {};
    (e || []).forEach((e) => {
        var { originalData: s } = e;
        switch (e.type) {
            case G.HELP_SELL:
                t.helpSellUserNo = s.helpSellUserNo || '';
                break;
            case G.EXPRESS:
                var { expressType: o = '', siteNo: a = '' } = s;
                if (o) {
                    t.expressType = o;
                    if (o === r.bE.mention && a) {
                        t.selfSiteNo = a;
                    }
                }
                break;
            case G.SKU_ITEM:
                var { skuId: i } = s;
                var { skuIdList: n } = t;
                n && n.length > 0 ? n.push(i) : (t.skuIdList = [i]);
                break;
            case G.ORDER_STATUS:
                Object.assign(t, s.fetchParams);
                break;
            case G.SEARCH_VALUE:
                t.keyword = s;
        }
    });
    return t;
};
var M =
    ((exports.aH = {
        SERVICE: 1,
        MESSAGE: 2
    }),
    (exports.dF = {
        UNSHIPPED: 0,
        SHIPPED: 1
    }),
    (exports.aX = 'rdgsms'),
    (exports.aW = {
        SERVICE_NOTIFICATION_TIPS: [
            '1.根据微信规则，小程序通知需用户主动订阅。为确保通知到位，请引导用户订阅团长和关注快团团公众号；',
            '2.团长自定义消息同时会发送到团员和团长在小程序的客服聊天中；',
            '3.若用户没有订阅团长，可尝试发送短信通知对方；',
            '4.最多可向每个订单用户发送5条服务通知；'
        ],
        MESSAGE_NOTIFICATION_TIPS: ['1、快团团团长限时福利，短信免费发；', '2、最多可向每个订单用户发送1条短信通知；', '3、订单内未留手机号的用户无法发送短信；'],
        NEED_FEE_MESSAGE_NOTIFICATION_TIPS: [
            '1、短信成本由团长自行承担，费用为0.05元/条（具体价格以实际购买时为准）；',
            '2、最多可向每个订单用户发送1条短信通知；',
            '3、订单内未留手机号的用户无法发送短信；'
        ]
    }),
    {
        showToast(e) {
            var { title: t = '' } = e;
            (0, r.h)({
                title: t,
                icon: 'none',
                duration: 2000
            });
        },
        showSelectGoodsPanel() {
            if (this.goodsList.length > 0) {
                (0, r.y)({
                    page_el_sn: this.trackingInfo.SELECT_GOODS
                });
                this.setData({
                    showGoodsListPanle: true
                });
            }
        },
        hideSelectGoodsPanel() {
            this.setData({
                showGoodsListPanle: false
            });
        },
        checkSelectedList() {
            if (this.goodsList.filter((e) => !!e.isGoodsSelected).length <= 0) {
                this.showToast({
                    title: '请选择商品'
                });
                return true;
            }
        },
        getGoodsList: (0, r._)(function (e) {
            if (void 0 === e) {
                e = {};
            }
            var that = this;
            var { isInit: o = true } = e;
            var { collectionNo: a, goodsSearchInput: i, isSiteCommission: n } = that;
            var p = {};
            return (0, r.f)(
                (function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    return (0, r.b)(
                        t(
                            {
                                url: '/api/ktt_order/business/goods/query_sku_order_statistics',
                                $e: true,
                                $c: true,
                                $s: true
                            },
                            e
                        )
                    ).then(function (e) {
                        if (void 0 === e) {
                            e = {};
                        }
                        return e.result || {};
                    });
                })({
                    data: {
                        activityNo: a,
                        keyword: i,
                        querySelfSiteManagerOrder: n,
                        pageSize: 1,
                        pageNumber: 1
                    }
                }),
                function (e) {
                    var { goodsOrderStatisticsList: t = [] } = e;
                    if (o) {
                        t.forEach((e) => {
                            p[e.skuId] = true;
                            e.isGoodsSelected = true;
                        });
                        that.setData({
                            showGoodsIdMap: Object.keys(p).length > 0 ? p : null,
                            goodsList: t
                        });
                    } else {
                        var r = true;
                        var { goodsList: a } = that;
                        p = {};
                        t.forEach((e) => {
                            p[e.skuId] = true;
                            var t = a.find((t) => t.skuId === e.skuId);
                            r = t.isGoodsSelected && r;
                        });
                        that.setData({
                            showGoodsIdMap: Object.keys(p).length > 0 ? p : null,
                            selectAllShowGoods: r
                        });
                    }
                }
            );
        }),
        handleGoodsSelect(e) {
            var { skuId: t } = e.detail;
            var { goodsList: r, showGoodsIdMap: s } = this;
            var o = Object.keys(s || {});
            var a = true;
            var i = true;
            r.forEach((e) => {
                if (e.skuId === t) {
                    e.isGoodsSelected = !e.isGoodsSelected;
                }
                a = a && e.isGoodsSelected;
                if (o.indexOf('' + e.skuId) > -1) {
                    i = i && e.isGoodsSelected;
                }
            });
            this.setData({
                goodsList: r,
                selectAllGoods: a,
                selectAllShowGoods: i
            });
        },
        handleSelectAllGoods() {
            var { goodsList: e, selectAllGoods: t } = this;
            var r = e.filter((e) => ((e.isGoodsSelected = !t), !!e.isGoodsSelected)).length === e.length;
            this.setData({
                goodsList: e,
                selectAllGoods: r,
                selectAllShowGoods: r
            });
        },
        handleTapSelectAllShowGoods() {
            var { selectAllShowGoods: e, goodsList: t, showGoodsIdMap: r } = this;
            var s = Object.keys(r || {});
            var o = true;
            t.forEach((t) => {
                if (s.indexOf('' + t.skuId) > -1) {
                    t.isGoodsSelected = !e;
                }
                o = o && t.isGoodsSelected;
            });
            this.setData({
                goodsList: t,
                selectAllShowGoods: !e,
                selectAllGoods: o
            });
        },
        handleSearchGoods(e) {
            var { value: t } = e.detail;
            var { goodsSearchInput: r } = this;
            this.setData({
                goodsSearchInput: t
            });
            if (r !== t) {
                this.getGoodsList({
                    isInit: false
                });
            }
        },
        showSelectDateTime() {
            (0, r.y)({
                page_el_sn: this.trackingInfo.SELECT_DATE
            });
            this.setData({
                showDateTimeContainer: true
            });
        },
        hideDateTimeContainer() {
            this.setData({
                showDateTimeContainer: false
            });
        },
        getSelectedGoodsCellText() {
            var { goodsList: e } = this;
            var t = e.filter((e) => e.isGoodsSelected);
            var r = t.length > 1 ? '等' + t.length + '件商品' : '';
            this.setData({
                goodsDisplayLabel: t.length === e.length ? '全部' : '' + t[0].goodsName.slice(0, 8) + r
            });
        },
        initGroupBuyStatus: (0, r._)(function () {
            var that = this;
            var { collectionNo: s } = that;
            return (0, r.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, l),
                            {},
                            {
                                data: {
                                    activity_no: s
                                }
                            }
                        )
                    )
                    .catch((e) => e),
                function (t) {
                    if (t && t.success) {
                        var {
                            result: { isJoinOrderRecordExist: r = false }
                        } = t;
                        var s = {
                            isJoinOrderRecordExist: r
                        };
                        that.setData(s);
                    }
                }
            );
        }),
        onLoadNoLogin() {
            this.onSwitchFilterGroupBuyOrder = (0, r.bV)(this.onSwitchFilterGroupBuyOrder);
        },
        onSwitchFilterGroupBuyOrder(t) {
            var { value: s } = (0, r.g)(t);
            var o = [r.bE.mention, r.bE.noLogistics].includes(this.expressType);
            var a = o ? this.currentVerificationStatus : this.shipStatus;
            var i = o ? 'pageNo' : 'pageNumber';
            Object.assign(
                this.buyersListMap[a],
                e(
                    e(
                        e(
                            e(
                                e(
                                    {
                                        membersList: [],
                                        banMembersList: []
                                    },
                                    i,
                                    1
                                ),
                                'hasMore',
                                true
                            ),
                            'loading',
                            false
                        ),
                        'hasLoad',
                        false
                    ),
                    'curNoticeCount',
                    0
                )
            );
            this.setData({
                filterGroupingOrder: s,
                buyersListMap: this.buyersListMap
            });
            o ? this.getPickUpInformList() : this.getDeliveryInformList();
        },
        formatOrderInform: (e, t) => ((e.checked = t && e.parentOrderSn && e.noticeCount < e.maxNoticeCount), e),
        showSelectOrderTypePanel() {
            this.setData({
                selectOrderStatusPanelVisible: true
            });
        },
        hideSelectOrderTypePanel() {
            this.setData({
                selectOrderStatusPanelVisible: false
            });
        }
    });
exports.aF = t(
    {
        data: {
            selectOrderStatusPanelVisible: false
        }
    },
    M
);
exports.aI = {
    url: '/api/ktt_gateway/order/inform/list',
    $c: true,
    $s: true
};
exports.aY = {
    url: '/api/ktt_gateway/order/inform/send',
    $c: true,
    $s: true
};
exports.aE = [
    {
        id: 'unshipped',
        text: '待发货',
        fetchParams: {
            shippingAggregateStatus: 1
        }
    },
    {
        id: 'part_shipped',
        text: '部分发货',
        fetchParams: {
            shippingAggregateStatus: 6
        }
    },
    {
        id: 'shipped',
        text: '已发货',
        fetchParams: {
            shippingAggregateStatus: 2
        }
    },
    {
        id: 'not_verify',
        text: '待提货',
        fetchParams: {
            shippingAggregateStatus: 3
        }
    },
    {
        id: 'part_verify',
        text: '部分提货',
        fetchParams: {
            shippingAggregateStatus: 4
        }
    },
    {
        id: 'all_verify',
        text: '已提货',
        fetchParams: {
            shippingAggregateStatus: 5
        }
    }
];
exports.aK = (0, r._)(function (e, t, s) {
    if (void 0 === s) {
        s = false;
    }
    var that = this;
    var a = t || {
        shareScene: 2
    };
    return (0, r.o)(
        function () {
            return (0, r.f)(
                that.$generalShareTicket(
                    {
                        data: a
                    },
                    s
                ),
                function (t) {
                    var { result: s } = t || {};
                    return {
                        title: s.shareText,
                        imageUrl: s.imageUrl,
                        path: r.L.captain,
                        params: {
                            userNo: e,
                            ticket: s.ticket || ''
                        }
                    };
                }
            );
        },
        function () {
            return {
                imageUrl: p.D,
                title: '快来加入我的团长主页，超多优质好货～',
                path: r.L.captain,
                params: {
                    userNo: e
                }
            };
        }
    );
});
exports.cn = () => new Date().getTime() - 7689600000;
exports.cu = (e, t) => {
    var r = t === $.ONLINE ? '在线查看订单数据' : '下载链接';
    switch (e) {
        case _.E.SUCCESS:
            return r + '已生成';
        case _.E.ONGOING:
            return '正在生成' + r + '\n请耐心等待';
    }
};
exports.cs = (e) => {
    switch (e) {
        case P.ONGOING:
            return '正在上传运单号，请耐心等待';
        case P.SUCCESS:
            return '运单号上传成功，顾客将在微信收到发货通知';
    }
    return '';
};
exports.cy = (e, t, r) => ({
    uploadStartTime: t.toISOString(),
    uploadEndTime: e.toISOString(),
    duration: e.getTime() - t.getTime(),
    fileSize: r
});
exports.aB = w;
exports.aU = {
    CRM: 1,
    ORDER_NOTICE: 2
};
exports.aT = (0, r._)(function (e) {
    var s;
    var o;
    var { estimateSign: a, templateId: i, expectRechargeNum: p, expectSendUserNum: c, rechargeScene: _ } = e;
    var that = this;
    null === (s = that.$showLoading) ||
        void 0 === s ||
        s.call(that, {
            mask: true
        });
    return (0, r.f)(
        that
            .$baseRequest(
                t(
                    t({}, k),
                    {},
                    {
                        data: {
                            estimateSign: a,
                            templateId: i,
                            expectRechargeNum: p,
                            expectSendUserNum: c,
                            rechargeScene: _,
                            clientType: 8
                        }
                    }
                )
            )
            .catch(r.e),
        function (e) {
            null === (o = that.$hideLoading) || void 0 === o || o.call(that);
            var { finTicket: t } = (null == e ? void 0 : e.result) || {};
            return t
                ? new Promise((e, s) => {
                      var o;
                      var a;
                      var i;
                      var p = false;
                      null === (o = that.$currentPage) || void 0 === o || o.$eventChannel.off(178);
                      null === (a = that.$currentPage) ||
                          void 0 === a ||
                          a.$eventChannel.once(178, (e) => {
                              if (e && e.cashier && e.cashier.status === n.M.SUCCESS) {
                                  p = true;
                              }
                          });
                      null === (i = that.$currentPage) ||
                          void 0 === i ||
                          i.$addNextShowCallback(() => {
                              p ? e({}) : s({});
                          });
                      (0, r.O)({
                          url: r.L.mallPay,
                          params: {
                              jump_src: L + '?ticket=' + t
                          }
                      });
                  })
                : Promise.reject({});
        }
    );
});
exports.b8 = {
    PAY: 1,
    SHIP: 2,
    PICK: 3,
    PART_PICK: 4,
    CANCEL: 5
};
exports.b5 = {
    NONE: 0,
    REFUNDING: 1,
    REFUND_SUCCESS: 2,
    TO_REFUND: 3,
    REFUSE: 4
};
var F = (exports.be = {
    value: 0,
    label: '动态'
});
var Y = (exports.bb = {
    value: 1,
    label: '订单记录'
});
var V = (exports.bc = {
    value: 2,
    label: '常买商品'
});
var H = (exports.b9 = {
    value: 3,
    label: '优惠券'
});
exports.bf = [F, Y, H, V];
exports.ba = {
    SET_ADMIN: 4353420,
    CANCEL_ADMIN: 4353448,
    SET_HELPSELL: 4353421,
    CANCEL_HELPSELL: 4353449,
    SET_BLACKLIST: 4353450,
    CANCEL_BLACKLIST: 4353451,
    GOTO_AUTHPERMS: 4353441,
    MORE_OPERATION: 4353422,
    SET_REMARK: 4353465,
    SHOW_ACTIVITY: 4353473,
    SHOW_ORDER: 4353474,
    COUPONS: 5446407,
    SHOW_GOODS: 4353481
};
class B extends r.B {
    constructor(e) {
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/business/follow/query_admin_follower_list',
                    $c: true,
                    $s: true
                },
                e
            ),
            pageSizeKey: 'pageSize',
            pageNumberKey: 'pageNumber',
            pageSize: 10,
            key: 'userNo',
            name: 'AdminFollowListModel'
        });
    }
    formatData(e) {
        var { list: t, total: s } = e.result || {};
        var o = t.length;
        this.hasMore = o && Object.keys(this.listMap).length + o < s;
        t.forEach((e) => {
            e.vipTagImg = (0, r.h4)(e.vipLevel);
        });
        return t;
    }
}
exports.bF = B;
class q extends r.B {
    constructor(e) {
        super({
            requestConfig: t(
                {
                    url: '/api/collection_activity/user/query_follower_list',
                    $c: true
                },
                e
            ),
            pageSizeKey: 'pageSize',
            pageNumberKey: 'pageNumber',
            pageSize: 10,
            key: 'userNo',
            name: 'UserFollowWithSortModel'
        });
    }
    formatData(e) {
        var { list: s, hasMore: o } = e.result || {};
        this.hasMore = o;
        return ((e) => {
            if (!e) {
                return [];
            }
            var s = parseInt((new Date().getTime() / 1000).toString(), 10);
            return e.map((e) =>
                t(
                    t({}, e),
                    {},
                    {
                        recentVisitStr: e.recentVisitAt ? r.N.timeSpan(parseInt((e.recentVisitAt / 1000).toString(), 10), s) : '',
                        activeText: a.M[e.activeType] || '查看',
                        orderAmtStr: r.N.price(e.orderAmt, 100),
                        vipTagImg: (0, r.h4)(e.vipLevel)
                    }
                )
            );
        })(s);
    }
}
exports.bG = q;
var j = (0, r.u)('wx/efd7');
var K = (exports.bW = {
    MORE: 'more',
    COPY_INFO: 'copy_info',
    AGREE_REFUND: 'agree_refund',
    REFUND_MONEY: 'refund_money',
    REVOKE_APPLY: 'revoke_apply',
    MODIFY_APPLY: 'modify_apply',
    REFUSE: 'refuse',
    ADD_EXPRESS: 'add_express',
    MODIFY_EXPRESS: 'modify_express',
    AGREE_RETURN: 'agree_return',
    CANCEL_AND_REFUND: 'cancel_and_refund',
    ONLY_REFUND: 'only_refund',
    DIRECT_REFUND: 'direct_refund',
    SUPPLY_ORDER: 'supply_order',
    REFUND_AGAIN: 'refund_again23',
    CONTACT_CUSTOMER_SERVICE: 'contact_customer_service',
    AGREE_ACG_RETURN: 'agree_acg_return',
    REFUSE_ACG_RETURN: 'refuse_acg_return'
});
var W =
    ((exports.bX =
        (e(
            e(
                e(
                    e(
                        e(
                            e(
                                e(
                                    e(
                                        e(
                                            e((s = {}), K.MORE, {
                                                title: '更多操作',
                                                sort: 0
                                            }),
                                            K.COPY_INFO,
                                            {
                                                title: '复制售后单',
                                                sort: 1
                                            }
                                        ),
                                        K.REFUND_MONEY,
                                        {
                                            title: '钱款去向',
                                            sort: 2
                                        }
                                    ),
                                    K.ADD_EXPRESS,
                                    {
                                        title: '填写物流单号',
                                        sort: 3,
                                        class: 'green'
                                    }
                                ),
                                K.MODIFY_EXPRESS,
                                {
                                    title: '修改物流单号',
                                    sort: 4
                                }
                            ),
                            K.REVOKE_APPLY,
                            {
                                title: '撤销申请',
                                sort: 5
                            }
                        ),
                        K.MODIFY_APPLY,
                        {
                            title: '修改申请',
                            sort: 6
                        }
                    ),
                    K.SUPPLY_ORDER,
                    {
                        title: '进货单',
                        sort: 7,
                        icon: j,
                        preIcon: {
                            src: j,
                            width: 32,
                            height: 32,
                            marginRight: 4
                        }
                    }
                ),
                K.DIRECT_REFUND,
                {
                    title: '直接退款',
                    sort: 8
                }
            ),
            K.REFUSE,
            {
                title: '拒绝申请',
                sort: 9,
                class: 'red'
            }
        ),
        e(
            e(
                e(
                    e(
                        e(
                            e(
                                e(
                                    e(s, K.REFUSE_ACG_RETURN, {
                                        title: '拒绝申请',
                                        sort: 9,
                                        class: 'red'
                                    }),
                                    K.AGREE_ACG_RETURN,
                                    {
                                        title: '同意申请',
                                        sort: 10
                                    }
                                ),
                                K.AGREE_RETURN,
                                {
                                    title: '同意退货',
                                    sort: 10
                                }
                            ),
                            K.AGREE_REFUND,
                            {
                                title: '同意退款',
                                sort: 11
                            }
                        ),
                        K.CANCEL_AND_REFUND,
                        {
                            title: '取消商品并退款',
                            sort: 12
                        }
                    ),
                    K.ONLY_REFUND,
                    {
                        title: '仅退款',
                        sort: 13
                    }
                ),
                K.REFUND_AGAIN,
                {
                    title: '再次申请售后',
                    sort: 14
                }
            ),
            K.CONTACT_CUSTOMER_SERVICE,
            {
                title: '联系官方客服协助',
                sort: 15,
                class: 'green'
            }
        ))),
    (exports.b$ = e(
        e(e(e(e({}, C.MODIFY_APPLY, K.MODIFY_APPLY), C.CAN_REVOKE_APPLY, K.REVOKE_APPLY), C.ADD_EXPRESS, K.ADD_EXPRESS), C.MODIFY_EXPRESS, K.MODIFY_EXPRESS),
        C.CAN_REFUND_AGAIN,
        K.REFUND_AGAIN
    )),
    (exports.bV = {
        EXPEND_HISTORY_BTN: 5186219,
        CANCEL_AND_REFUND: 5186218,
        ONLY_REFUND: 5186177,
        REFUSE_REFUND: 5186176,
        COPY_INFO: 5186095,
        REVOKE_APPLY: 5528318,
        SUPPLY_ORDER: 6165827,
        RETURN_GOODS_NOTE: 6706526,
        PICK_UP_INTRODUCTION: 6706525,
        PICK_UP_DETAIL: 6706524,
        GO_PICK_UP: 6706523,
        REFUND_AGAIN: 9416091,
        CONTACT_CUSTOMER_SERVICE: 9416080
    }),
    (exports.cS = {
        displayName: '全部物流方式',
        siteName: '全部自提点',
        siteNo: '',
        expressType: ''
    }),
    (exports.cl = {
        bottomBar: {
            verifyBtn: 3461819,
            exportOrderBtn: 3461818,
            batchOrderBtn: 3461817,
            sendNoteBtn: 3461816,
            purchaseEntryBtn: 5564825
        },
        orderCard: {
            modifySiteBtn: 3461814,
            modifyAddressBtn: 3461813,
            copyCustomerRemarkBtn: 3461812,
            copyAddressInfoBtn: 3461811,
            copyOrderInfoBtn: 3461810,
            copyWholeOrderBtn: 4767152,
            copyOrderFilterCancelBtn: 4767153,
            addExpressBtn: 3461809,
            updateExpressBtn: 4581301,
            cancelOrderBtn: 3461808,
            refundBtn: 3461807,
            foldAmountBtn: 4262767,
            orderDetailBtn: 4721165,
            moreOperationBtn: 4721164,
            afterSalesDetailBtn: 4696259,
            supplyPurchaseOrderBtn: 6165825
        },
        orderExport: {
            ordersReceiptsBtn: 4190888,
            summaryListOfGoodsBtn: 4190887,
            exportOrderTableBtn: 4190806,
            exportOrderTable: {
                exportToMailbox: 4190842,
                downloadLink: 4190841,
                viewOnline: 4190840,
                customExport: 4190809,
                retrenchExport: 4190808,
                completeExport: 4190807
            }
        },
        activitySelector: {
            all: 2713444,
            self: 2713826,
            others: 2713827
        },
        subscribe: {
            subscribeMessageBtn: 2657346
        },
        shipGuide: {
            learnBtn: 4554385,
            close72Btn: 4729890,
            deal72Btn: 4729889
        },
        goodsSelector: {
            sortBtn: 4579521,
            searchBtn: 4579522
        },
        shipOperatePanel: {
            exportToEmailBtn: 4585027,
            exportToEmailFrom72Btn: 4729891,
            copyDownloadLinkBtn: 4585029,
            copyDownloadLinkFrom72Btn: 4730052,
            uploadLogisticsBtn: 4585030,
            uploadLogisticsFrom72Btn: 4730279,
            copyAndGenLinkBtn: 4585031,
            closeDialogFrom72: 4730280
        },
        supplyComments: {
            fastCommentBlock: 5070522,
            entryBtnEle: 5070521
        }
    }),
    (exports.d6 = 4),
    (exports.c$ = {
        HIDE: 0,
        CREATE: 1,
        EDIT: 2
    }),
    (exports.d8 = {
        confirmVerifyBtn: 3482261,
        confirmVerifyDialog: 3482260,
        verifyAllBtn: 3482259,
        genCodeBtn: 3461803,
        goodsSelector: {
            sortBtn: 4582961,
            searchBtn: 4582960
        }
    }),
    (e) => {
        var t = {
            payAmountYuan: r.N.price(e.payAmount + e.platformDiscount, 100),
            goodsAmountStr: r.N.price(e.goodsAmount, 100),
            shippingAmountStr: r.N.price(e.shippingAmount, 100),
            platformDiscountStr: r.N.price(e.platformDiscount, 100),
            subOrderList: e.subOrderList.map(
                (e) => (
                    (e.verificationText = (function (e) {
                        var t = e.verificationNumber;
                        var s = t ? '已核销' + t + '件' : '';
                        var o = e.alreadyCancelNumber && e.cancelStatus === r.d8.PRESERVED ? '已取消' + e.alreadyCancelNumber + '件' : '';
                        return s + (s && o ? '，' : '') + o;
                    })(e)),
                    e
                )
            )
        };
        return (0, r.cM)(Object.assign({}, e, t));
    });
var z = e(e({}, x.page_name, d), g.page_name, {
    url: '/api/ktt_order/business/search/search_order_for_site_verification',
    $c: true,
    $s: true
});
exports.ds = W;
exports.db = (0, r.b$)({
    b: [r.cC, r.cc],
    d: {
        navList: [c.V.WAITING, c.V.PART, c.V.END],
        orderNavInfo: e(
            e(
                e({}, c.V.WAITING, {
                    isInit: false,
                    count: '',
                    name: '待提货',
                    statusName: '已支付'
                }),
                c.V.PART,
                {
                    isInit: false,
                    count: '',
                    name: '部分提货',
                    statusName: '部分提货'
                }
            ),
            c.V.END,
            {
                isInit: false,
                count: '',
                name: '已提货',
                statusName: '已提货'
            }
        ),
        selectedNavKey: c.V.WAITING,
        searchValue: '',
        keywordType: r.cG.ALL,
        firstLoaded: false,
        orderList: [],
        page: 1,
        hasMore: false,
        loading: false,
        selectOrderMap: {},
        selectedNumber: 0,
        showConfirmDialog: false
    },
    initProperties: {
        manageOrderMap: {}
    },
    lifetimes: {
        attached() {
            this.handleSubmit = (0, r.bM)(this.handleSubmit);
        }
    },
    m: {
        ix(e, t) {
            if (void 0 === e) {
                e = '';
            }
            if (void 0 === t) {
                t = r.cG.ALL;
            }
            this.s({
                searchValue: e,
                keywordType: t
            });
        },
        handleChangeNav(e) {
            var t = (0, r.g)(e, 'value');
            var s = (0, r.g)(e, 'elSn');
            if (s) {
                this.$click({
                    page_el_sn: s
                });
            }
            this.s({
                selectedNavKey: t,
                selectOrderMap: {},
                selectedNumber: 0
            });
            this.manageOrderMap = {};
            this.reloadList();
        },
        reloadList: (0, r._)(function (e) {
            if (void 0 === e) {
                e = true;
            }
            var that = this;
            if (e) {
                that.$showLoading({
                    title: '加载中',
                    mask: true
                });
            }
            that.s({
                page: 1,
                hasMore: false,
                orderList: [],
                selectOrderMap: {},
                selectedNumber: 0
            });
            that.manageOrderMap = {};
            return (0, r.f)(that.loadListData(), function () {
                that.s({
                    firstLoaded: true
                });
                if (e) {
                    that.$hideLoading();
                }
            });
        }),
        loadListData() {
            var e;
            var r;
            var { page: s = 1, orderList: o, selectedNavKey: a } = this;
            var i = z[null === (r = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.pageProperties) || void 0 === r ? void 0 : r.page_name];
            if (i) {
                this.s({
                    loading: true
                });
                return this.$baseRequest(
                    t(
                        t({}, i),
                        {},
                        {
                            data: this.getListParams()
                        }
                    )
                )
                    .then((e) => {
                        var t = this.formatPageData(e.result, {
                            page: s,
                            navKey: a,
                            orderList: 1 === s ? [] : o
                        });
                        this.s(t);
                    })
                    .catch(() => {
                        this.s({
                            loading: false
                        });
                    });
            }
        },
        getListParams() {
            var e;
            var { page: r, keywordType: s, searchValue: o, selectedNavKey: a } = this;
            return t(
                {
                    keyWord: o,
                    keywordType: s,
                    verificationStatus: a,
                    pageNumber: r,
                    pageSize: 10,
                    isCancel: 0
                },
                null === (e = this.getExtraListParams) || void 0 === e ? void 0 : e.call(this)
            );
        },
        formatPageData(e, t) {
            if (void 0 === e) {
                e = {};
            }
            var { navKey: r, orderList: s = [], page: o } = t;
            var { list: a = [], total: i, hasNext: n } = e;
            var p = {};
            var c = a.map(W);
            if (c.length > 0) {
                p.page = o + 1;
                p['orderList[' + s.length + ']'] = c;
            }
            p.hasMore = n || a.length > 0;
            p.loading = false;
            p['orderNavInfo.' + r + '.count'] = i ? '(' + i + ')' : '';
            p['orderNavInfo.' + r + '.isInit'] = true;
            return p;
        },
        handleSelectChange(e) {
            var { selectOrderSn: t, orderInfo: s, orderSelectInfo: o } = (0, r.g)(e);
            var { selectedNumber: a, selectOrderMap: i } = this;
            50 !== a
                ? ((i[t] = o),
                  this.s({
                      selectOrderMap: i
                  }),
                  this.updateSelectedNumber(),
                  (this.manageOrderMap[t] = s))
                : this.$showToast({
                      title: '最多一次核销50个商品',
                      icon: 'none'
                  });
        },
        updateSelectedNumber() {
            var e = this.getVerifySubmitData();
            if (e) {
                this.s({
                    selectedNumber: e.length || 0
                });
            }
        },
        handleShowConfirmDialog(e) {
            var { selectedNumber: t, selectOrderMap: s } = this;
            var { elSn: o } = (0, r.g)(e);
            if (o) {
                this.$click({
                    page_el_sn: o
                });
            }
            if (t > 0) {
                var a = Object.keys(s)
                    .filter((e) => s[e])
                    .map((e) => {
                        var t = (0, r.dB)(this.manageOrderMap[e]);
                        var o = s[e];
                        return t
                            ? ((t.subOrderList = t.subOrderList.map((e) => (o[e.subOrderSn] ? ((e.chooseNumber = o[e.subOrderSn].chooseNumber), e) : null)).filter((e) => !!e)), t)
                            : null;
                    })
                    .filter((e) => e && e.subOrderList && e.subOrderList.length > 0);
                this.s({
                    showConfirmDialog: true,
                    manageParentOrderList: a
                });
            } else {
                this.$showToast({
                    title: '请选择核销商品'
                });
            }
        },
        handleCloseConfirmDialog() {
            this.s({
                showConfirmDialog: false
            });
        },
        getVerifySubmitData() {
            var { selectOrderMap: e } = this;
            return Object.keys(e)
                .filter((t) => e[t])
                .reduce((t, r) => {
                    var s = e[r];
                    var o = Object.keys(s)
                        .map((e) => {
                            var t = s[e];
                            return {
                                orderSn: t.subOrderSn,
                                verifyCount: t.chooseNumber
                            };
                        })
                        .filter((e) => 0 !== e.verifyCount);
                    return t.concat(o);
                }, []);
        },
        handleSubmit: (0, r._)(function () {
            var e;
            var that = this;
            that.$showLoading({
                title: '核销中',
                mask: true
            });
            that.handleCloseConfirmDialog();
            return (0, r.o)(
                function () {
                    return (0, r.f)(
                        that.$baseRequest(
                            t(
                                t({}, E),
                                {},
                                {
                                    data: {
                                        subOrderVerificationList: that.getVerifySubmitData()
                                    }
                                }
                            )
                        ),
                        function (t) {
                            t = t || {};
                            that.$hideLoading();
                            var { errorCode: r } = t || {};
                            if (1000000 !== r) {
                                throw t;
                            }
                            that.$showToast({
                                title: '核销完成'
                            });
                            null === (e = that.onSubmitSuccess) || void 0 === e || e.call(that);
                        }
                    );
                },
                function (e) {
                    that.$hideLoading();
                    that.$showToast({
                        title: e.errorMsg || '核销失败，请稍后重试'
                    });
                }
            );
        }),
        handleOrderInfoChange(t) {
            var { value: s } = (0, r.g)(t);
            var { parentOrderSn: o } = s;
            var { orderList: a } = this;
            var i = 0;
            var n = 0;
            a.forEach((e, t) => {
                e.forEach((e, r) => {
                    if (e.parentOrderSn === o) {
                        i = t;
                        n = r;
                    }
                });
            });
            this.s(e({}, 'orderList[' + i + '][' + n + ']', s));
        }
    }
});
exports.dn = {
    NOT_ENOUGH_MONEY: 40003,
    REFERRER_NO_MONEY: 40010,
    ONLY_REC_NO_MONEY: 40011,
    NEED_CHARGE_MONEY: 40014,
    NEED_AUTO_CHARGE_MONEY: 40015,
    OVER_AFTER_LIMIT_TIME: 40016
};
exports.dm = {
    CANCEL: 5240695,
    CONTACT_BTN: 5240694,
    AUTO_FILL_APPLY: 5534797,
    FAIL_REASON_TRACK: 7271312
};
var X = (e) => r.N.price(e, 100);
var J = (e, t) => {
    var r = [];
    e.forEach((e) => {
        var s = t.find((t) => t.subOrderSn === e);
        if (s && s.availableCancelNumber > 0) {
            r.push(s);
        }
    });
    return r;
};
exports.dH = '预计发货时间';
exports.dG = [
    {
        title: '暂不确定',
        value: '暂不确定',
        checked: true
    },
    {
        title: '明天',
        value: '明天',
        checked: false
    },
    {
        title: '后天',
        value: '后天',
        checked: false
    }
];
exports.dJ = '选择提货时间';
exports.dI = [
    {
        title: '随时',
        value: '随时',
        checked: true
    },
    {
        title: '尽快',
        value: '尽快',
        checked: false
    },
    {
        title: '今天',
        value: '今天',
        checked: false
    },
    {
        title: '今天上午',
        value: '今天上午',
        checked: false
    },
    {
        title: '今天下午',
        value: '今天下午',
        checked: false
    },
    {
        title: '明天',
        value: '明天',
        checked: false
    },
    {
        title: '明天上午',
        value: '明天上午',
        checked: false
    },
    {
        title: '明天下午',
        value: '明天下午',
        checked: false
    }
];
exports.dD = {
    CREATE: 0,
    EDIT: 1,
    DELETE: 2
};
exports.dK = {
    RECEIVE: 'receive',
    PICK_UP: 'pickUp',
    DELAY_INFORM: 'delayInform',
    CUSTOM: 'custom'
};
exports.df = (e, t) =>
    J(e, t).map((e) => ({
        alreadyCancelNumber: e.alreadyCancelNumber,
        orderSn: e.subOrderSn,
        cancelNumber: e.availableCancelNumber
    }));
exports.dk = J;
exports.dh = (e) => {
    var s = e.goodsSpecification;
    return t(
        t({}, e),
        {},
        {
            showGoodsName: e.goodsName + (s ? '(' + s + ')' : ''),
            chooseNumber: e.availableCancelNumber,
            maxChooseNumber: e.availableCancelNumber,
            minChooseNumber: 1,
            refundAmountValue: e.refundableGoodsAmount,
            refundAmountInput: X(e.refundableGoodsAmount),
            goodsAmountStr: X(e.goodsAmount),
            realGoodsAmountStr: X(e.realGoodsAmount),
            merchantDiscountStr: X(e.merchantDiscount),
            refundableGoodsAmountStr: X(e.refundableGoodsAmount),
            refundGoodsAmountStr: X(e.refundGoodsAmount),
            goodsPriceExcludeMerchantDiscountStr: X(e.goodsPriceExcludeMerchantDiscount),
            purchaseStatusText: (0, r.ks)(e.supplierGoodsPurchaseStatus)
        }
    );
};
exports.di = X;
exports.dW = {
    LIMIT: 'limit',
    AWARDS: 'awards'
};
var Z = (exports.e5 = [
    {
        type: 1,
        text: '不限制字数',
        value: 0
    },
    {
        type: 5,
        text: '10字以上',
        value: 10
    },
    {
        type: 2,
        text: '15字以上',
        value: 15
    },
    {
        type: 3,
        text: '30字以上',
        value: 30
    },
    {
        type: 4,
        text: '50字以上',
        value: 50
    }
]);
var Q = (exports.e6 = [
    {
        type: 1,
        text: '不限制张数',
        value: 0
    },
    {
        type: 2,
        text: '1张以上',
        value: 1
    },
    {
        type: 5,
        text: '2张以上',
        value: 2
    },
    {
        type: 3,
        text: '3张以上',
        value: 3
    },
    {
        type: 4,
        text: '6张以上',
        value: 6
    }
]);
exports.dY = (e) => {
    var t = 0;
    return {
        item: Q.find((r, s) => r.value === e && ((t = s), true)) || {},
        index: t
    };
};
exports.dX = (e) => {
    var t = 0;
    return {
        item: Z.find((r, s) => r.value === e && ((t = s), true)) || {},
        index: t
    };
};
var ee = (exports.e7 = {
    IN_30_DAYS: 'IN_30_DAYS',
    IN_14_DAYS: 'IN_14_DAYS',
    IN_7_DAYS: 'IN_7_DAYS',
    NO_LIMIT: 'NO_LIMIT'
});
var te =
    ((exports.e8 = e(
        e(e(e({}, ee.IN_30_DAYS, '仅30天内团购订单可晒单'), ee.IN_14_DAYS, '仅14天内团购订单可晒单'), ee.IN_7_DAYS, '仅7天内团购订单可晒单'),
        ee.NO_LIMIT,
        '无时间要求'
    )),
    (exports.ee = {
        RECHARGE: 2,
        CONSUME: 3,
        RETURN: 4
    }));
var re = e(e(e({}, te.RECHARGE, '短信充值'), te.CONSUME, '短信消耗'), te.RETURN, '短信退还');
var se = e(e({}, 1, '营销短信'), 2, '订单短信');
function oe(e, t) {
    var s;
    do {
        var o = e();
        if (o && o.then) {
            if (!(0, r.kt)(o)) {
                s = true;
                break;
            }
            o = o.v;
        }
        var a = t();
        if ((0, r.kt)(a)) {
            a = a.v;
        }
        if (!a) {
            return o;
        }
    } while (!a.then);
    var i = new r.kv();
    var n = r.ku.bind(null, i, 2);
    (s ? o.then(p) : a.then(c)).then(void 0, n);
    return i;
    function p(s) {
        for (o = s; (a = t()), (0, r.kt)(a) && (a = a.v), a; ) {
            if (a.then) {
                return void a.then(c).then(void 0, n);
            }
            if ((o = e()) && o.then) {
                if (!(0, r.kt)(o)) {
                    return void o.then(p).then(void 0, n);
                }
                o = o.v;
            }
        }
        (0, r.ku)(i, 1, o);
    }
    function c(s) {
        if (s) {
            do {
                if ((o = e()) && o.then) {
                    if (!(0, r.kt)(o)) {
                        return void o.then(p).then(void 0, n);
                    }
                    o = o.v;
                }
                s = t();
                if ((0, r.kt)(s)) {
                    s = s.v;
                }
                if (!s) {
                    return void (0, r.ku)(i, 1, o);
                }
            } while (!s.then);
            s.then(c).then(void 0, n);
        } else {
            (0, r.ku)(i, 1, o);
        }
    }
}
exports.eo = {
    ACCEPT: 1,
    REJECT: 2,
    DELETE: 3,
    SHARE: 4,
    ACCEPT_AND_REPLY: 5,
    EDIT_REPLY: 6
};
exports.ep = {
    SHARE: 1,
    INVITE: 2
};
exports.eq = {
    NAV_TO_ACTIVITY: 4863485,
    NAV_TO_SHARE_ORDER_DETAIL: 4863484,
    DEL_COMMENT: 4863489,
    SHARE_COMMENT: 4863488,
    REJECT_COMMENT: 4863487,
    ACCEPT_COMMENT: 4863486,
    SHOW_INVITE_PANEL: 4863491,
    INVITE_SHARE_HAS_ACTIVITY: 4863493,
    INVITE_SHARE_NO_ACTIVITY: 4863492,
    SHOW_ACTIVITY_SELECT_PANEL: 4863480,
    SHOW_DATE_SELECT_PANEL: 4863481,
    SEARCH_INPUT: 4863482,
    EDIT_SETTINGS: 4863478,
    SWITCH_SHARE_ORDER: 4863477
};
exports.ef = (s) => {
    var o = [re[s.transactionType] || ''];
    var a = se[s.scene] || '';
    return t(
        t({}, s),
        {},
        {
            operateDesc: o,
            listDesc: [o, [te.CONSUME, te.RETURN].indexOf(s.transactionType) > -1 ? a : ''].filter((e) => !!e).join('-'),
            listTimeStr: r.N.formatTime(s.time, 'MM/dd hh:mm:ss'),
            timeStr: r.N.formatTime(s.time, 'YYYY/MM/dd hh:mm:ss'),
            cntIncrease: [te.RECHARGE, te.RETURN].indexOf(s.transactionType) > -1,
            cnt: s.cnt || 0,
            unitPriceStr: r.N.price(s.unitPrice || 0, 100),
            remark: ([te.CONSUME, te.RETURN].indexOf(s.transactionType) > -1 && a + (s.transactionType === te.RETURN ? '发送失败' : '')) || '-',
            iconSrc:
                e(
                    e(e({}, te.RECHARGE, 'https://promotion.pddpic.com/promo/ktt/wx/d04d.png.slim.png'), te.CONSUME, 'https://promotion.pddpic.com/promo/ktt/wx/39e9.png.slim.png'),
                    te.RETURN,
                    'https://promotion.pddpic.com/promo/ktt/wx/b0b8.png.slim.png'
                )[s.transactionType] || ''
        }
    );
};
var ae = (exports.cv = {
    url: '/api/ktt_export/order/query_poll_preview_order_excel',
    $e: true
});
var ie = {
    url: '/api/ktt_export/order/async_preview_order_excel'
};
var ne =
    ((exports.cK = ['团购信息', '订单信息', '商品信息', '收货信息']),
    (exports.cL = {
        COMPLETE: 1,
        SIMPLE: 2,
        CUSTIOMIZE: 3
    }));
var pe =
    ((exports.cJ = [
        {
            title: '完整导出',
            tabType: ne.COMPLETE
        },
        {
            title: '精简导出',
            tabType: ne.SIMPLE
        },
        {
            title: '自定义导出',
            tabType: ne.CUSTIOMIZE
        }
    ]),
    (exports.cM = {
        ACTIVITY_TITLE: 1,
        ACTIVITY_OWNER: 2,
        PARTICIPATE_NO: 3,
        ORDER_SN: 4,
        CUSTOMER: 5,
        PAY_AT: 6,
        SHIPMENT_FEE: 7,
        DISCOUNT: 8,
        ORDER_AMOUNT: 9,
        REFUND_AMOUNT: 10,
        ORDER_STATUS: 11,
        BUYER_MEMO: 12,
        BUSINESS_NOTE: 13,
        GOODS: 14,
        GOODS_CODE: 15,
        GOODS_SPEC: 16,
        GOODS_SKU_NUMBER: 17,
        GOODS_NUMBER: 18,
        VERIFIED: 19,
        NEED_VERIFICATION: 20,
        GOODS_AMOUNT: 21,
        SELF_SITE: 22,
        SELF_SITE_ADDRESS: 23,
        SELF_SITE_CONTACT: 24,
        SELF_SITE_PHONE: 25,
        RECEIVER: 26,
        RECEIVER_PHONE: 27,
        PROVINCE: 28,
        CITY: 29,
        DISTRICT: 30,
        ADDRESS_DETAIL: 31,
        CUSTOM: 32,
        GOODS_CATEGORY: 33,
        EXPRESS_TYPE: 34,
        GOODS_ID: 35,
        GOODS_COST: 42,
        GOODS_PROFIT: 43,
        PRIVATE_REMARK: 48,
        GOODS_SUPPLY_PRICE: 50,
        AGC_NICK_NAME: 58,
        PURCHASE_STATUS: 59,
        VIRTUAL_PHONE: 60,
        VOUCHER_VERIFY_STATUS: 61,
        VOUCHER_VERIFIER: 62,
        VOUCHER_VERIFIED_AT: 63,
        GOODS_LEIMU: 64,
        GOODS_LEIMU_2: 65,
        GOODS_LEIMU_3: 66,
        GOODS_LEIMU_4: 67
    }));
var ce = (exports.cN = [
    {
        title: '跟团号',
        content: '1',
        type: pe.PARTICIPATE_NO,
        belongCategory: 1,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '下单人',
        content: '张三',
        type: pe.CUSTOMER,
        belongCategory: 3,
        isSimpleDefaultSelected: true
    },
    {
        title: '订单号',
        content: '419930440503871',
        type: pe.ORDER_SN,
        belongCategory: 1
    },
    {
        title: '团购标题',
        content: '同城水果优选团',
        type: pe.ACTIVITY_TITLE,
        belongCategory: 0
    },
    {
        title: '团员备注',
        content: '水果送达门口',
        type: pe.BUYER_MEMO,
        belongCategory: 1,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '支付时间',
        content: '2020-05-31 01:08:29',
        type: pe.PAY_AT,
        belongCategory: 1,
        isCustomizeDefaultSelected: true
    },
    {
        title: '团长备注',
        content: '24小时内售后',
        type: pe.BUSINESS_NOTE,
        belongCategory: 1,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '私密备注',
        content: '私密备注内容',
        type: pe.PRIVATE_REMARK,
        belongCategory: 1,
        textClass: 'red',
        isNoDefault: true
    },
    {
        title: '商品',
        content: '苹果(5斤装)',
        type: pe.GOODS,
        belongCategory: 2,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '商品ID',
        content: '12345',
        type: pe.GOODS_ID,
        belongCategory: 2,
        specialName: '商品ID/编码',
        typeArray: [pe.GOODS_CODE, pe.GOODS_ID],
        isACGAllNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '商品编码',
        content: '4095573398368932',
        type: pe.GOODS_CODE,
        isACGAllNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '规格',
        content: '5斤装',
        type: pe.GOODS_SPEC,
        belongCategory: 2,
        isSimpleDefaultSelected: true
    },
    {
        title: '商品种类数',
        content: '1',
        type: pe.GOODS_SKU_NUMBER,
        belongCategory: 2
    },
    {
        title: '分类',
        content: '水果',
        type: pe.GOODS_CATEGORY,
        belongCategory: 2,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '数量',
        content: '3',
        type: pe.GOODS_NUMBER,
        belongCategory: 2,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '已核销',
        content: '0',
        type: pe.VERIFIED,
        belongCategory: 2,
        specialName: '已核销/待核销',
        typeArray: [pe.VERIFIED, pe.NEED_VERIFICATION],
        isACGAllNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '待核销',
        content: '3',
        type: pe.NEED_VERIFICATION,
        isACGAllNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '商品金额',
        content: '60',
        type: pe.GOODS_AMOUNT,
        belongCategory: 2
    },
    {
        title: '物流类型',
        content: '快递',
        type: pe.EXPRESS_TYPE,
        belongCategory: 1,
        isACGAllNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '运费',
        content: '10',
        type: pe.SHIPMENT_FEE,
        belongCategory: 1,
        specialName: '运费/优惠',
        typeArray: [pe.SHIPMENT_FEE, pe.DISCOUNT]
    },
    {
        title: '优惠',
        content: '-30',
        type: pe.DISCOUNT,
        isACGAllNoShow: true,
        isACGNoShowSelection: true,
        isACGCustomizeDefaultSelectedNoShow: true
    },
    {
        title: '订单金额',
        content: '50',
        type: pe.ORDER_AMOUNT,
        belongCategory: 1,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true,
        specialName: '订单/退款金额',
        typeArray: [pe.ORDER_AMOUNT, pe.REFUND_AMOUNT]
    },
    {
        title: '订单退款金额',
        content: '10',
        type: pe.REFUND_AMOUNT,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true,
        isACGAllNoShow: true,
        isACGSimpleDefaultSelectedNoShow: true,
        isACGCustomizeDefaultSelectedNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '订单状态',
        content: '已发货',
        type: pe.ORDER_STATUS,
        belongCategory: 1,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '采购订单状态',
        content: '已采购',
        type: pe.PURCHASE_STATUS,
        belongCategory: 1
    },
    {
        title: '团长',
        content: '小欢',
        type: pe.ACTIVITY_OWNER,
        belongCategory: 0,
        isACGAllNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '自提点',
        content: '黄浦区自提点',
        type: pe.SELF_SITE,
        belongCategory: 3,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true,
        isACGAllNoShow: true,
        isACGSimpleDefaultSelectedNoShow: true,
        isACGCustomizeDefaultSelectedNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '自提点联系人',
        content: '张三',
        type: pe.SELF_SITE_CONTACT,
        belongCategory: 3,
        isSimpleDefaultSelected: true,
        isACGAllNoShow: true,
        isACGSimpleDefaultSelectedNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '自提点电话',
        content: '18888888888',
        type: pe.SELF_SITE_PHONE,
        belongCategory: 3,
        isSimpleDefaultSelected: true,
        isACGAllNoShow: true,
        isACGSimpleDefaultSelectedNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '自提点地址',
        content: '上海市黄浦区××路543号',
        type: pe.SELF_SITE_ADDRESS,
        belongCategory: 3,
        isSimpleDefaultSelected: true,
        isACGAllNoShow: true,
        isACGSimpleDefaultSelectedNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '收货人',
        content: '李四',
        type: pe.RECEIVER,
        belongCategory: 3,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '联系电话',
        content: '188****8888',
        type: pe.RECEIVER_PHONE,
        belongCategory: 3,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '省',
        content: '北京市',
        type: pe.PROVINCE,
        belongCategory: 3,
        isSimpleDefaultSelected: true,
        specialName: '省市区',
        typeArray: [pe.PROVINCE, pe.CITY, pe.DISTRICT]
    },
    {
        title: '市',
        content: '北京市',
        type: pe.CITY,
        isSimpleDefaultSelected: true
    },
    {
        title: '区',
        content: '海淀区',
        type: pe.DISTRICT,
        isSimpleDefaultSelected: true
    },
    {
        title: '详细地址',
        content: '北京市海淀区××路123号',
        type: pe.ADDRESS_DETAIL,
        belongCategory: 3,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '自定义项',
        content: '联系电话',
        type: pe.CUSTOM,
        belongCategory: 3,
        isSimpleDefaultSelected: true,
        isCustomizeDefaultSelected: true
    },
    {
        title: '商品成本价',
        content: '10',
        type: pe.GOODS_COST,
        belongCategory: 2,
        isACGAllNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '商品毛利预估',
        content: '2',
        type: pe.GOODS_PROFIT,
        belongCategory: 1,
        isACGAllNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '商品供货价',
        content: '1',
        type: pe.GOODS_SUPPLY_PRICE,
        belongCategory: 2,
        isACGAllNoShow: true,
        isACGNoShowSelection: true
    },
    {
        title: '券码核销状态',
        content: '已核销',
        type: pe.VOUCHER_VERIFY_STATUS,
        belongCategory: 2
    },
    {
        title: '券码核销人',
        content: '张三',
        type: pe.VOUCHER_VERIFIER,
        belongCategory: 2
    },
    {
        title: '券码核销时间',
        content: '2020-05-31 01:08:29',
        type: pe.VOUCHER_VERIFIED_AT,
        belongCategory: 2
    },
    {
        title: '类目',
        content: '一级类目：水产肉类/新鲜蔬果/熟食\n二级类目：新鲜水果\n三级类目：苹果',
        type: pe.GOODS_LEIMU,
        belongCategory: 2,
        typeArray: [pe.GOODS_LEIMU, pe.GOODS_LEIMU_2, pe.GOODS_LEIMU_3, pe.GOODS_LEIMU_4],
        tip: '仅支持2026年5月后的订单',
        isNoDefault: true
    },
    {
        title: '二级类目',
        content: '',
        type: pe.GOODS_LEIMU_2,
        isNoDefault: true,
        hideInTableExample: true
    },
    {
        title: '三级类目',
        content: '',
        type: pe.GOODS_LEIMU_3,
        isNoDefault: true,
        hideInTableExample: true
    },
    {
        title: '四级类目',
        content: '',
        type: pe.GOODS_LEIMU_4,
        isNoDefault: true,
        hideInTableExample: true
    }
]);
var _e =
    ((exports.cP = [
        {
            title: '团内昵称',
            content: '团内昵称',
            type: pe.AGC_NICK_NAME,
            belongCategory: 1,
            isCustomizeDefaultSelected: true,
            isNoDefault: true,
            isACGCustomizeDefaultSelectedNoShow: true
        }
    ]),
    {
        jd: (0, r._)(function (e, s) {
            var that = this;
            return (0, r.f)(
                (0, r.b)(
                    t(
                        t({}, ie),
                        {},
                        {
                            data: t(
                                t({}, s),
                                {},
                                {
                                    previewType: e
                                }
                            )
                        }
                    )
                ).catch(r.e),
                function (t) {
                    if (!t || !t.success) {
                        return null;
                    }
                    var s = new Promise((e) => {
                        setTimeout(() => {
                            that.pollingLock = true;
                            e({
                                result: _.E.ONGOING
                            });
                        }, 30000);
                    });
                    var a = that.je();
                    that.$showLoading();
                    return (0, r.f)(
                        Promise.race([s, a]).catch(() => {}),
                        function (t) {
                            var { result: r = _.E.ONGOING, url: s = '', errorMsg: a } = t || {};
                            that.$hideLoading();
                            if (a) {
                                that.$showToast({
                                    title: a,
                                    icon: 'none'
                                });
                            }
                            if (r === _.E.SUCCESS) {
                                U.call(that, e, s);
                            }
                            return {
                                result: r,
                                url: s,
                                previewType: e
                            };
                        }
                    );
                }
            );
        }),
        je: (0, r._)(function () {
            var e = false;
            var that = this;
            var { collectionActivityNo: o } = that;
            var a = null;
            return (0, r.n)(
                oe(
                    function () {
                        return (0, r.f)((0, r.cP)(2000), function () {
                            if (!that.pollingLock) {
                                return (0, r.f)(
                                    (0, r.b)(
                                        t(
                                            t({}, ae),
                                            {},
                                            {
                                                data: {
                                                    activityNo: o
                                                }
                                            }
                                        )
                                    ).catch((e) => ({
                                        status: _.E.ONGOING,
                                        e: e,
                                        errorMsg: ''
                                    })),
                                    function (e) {
                                        a = e;
                                    }
                                );
                            }
                            e = true;
                        });
                    },
                    function () {
                        return !e && !that.pollingLock && !!a && (0, r.k)(a, 'result.status') === _.E.ONGOING;
                    }
                ),
                function () {
                    that.pollingLock || (that.pollingLock = true);
                    return {
                        result: (0, r.k)(a, 'result.status') || _.E.ONGOING,
                        url: (0, r.k)(a, 'result.url') || '',
                        errorMsg: null == a ? void 0 : a.errorMsg
                    };
                }
            );
        }),
        jf(e) {
            var {
                tableData: r = ce,
                lastChoice: s = ne.COMPLETE,
                activityNo: o = '',
                mergeCustomer: a = 0,
                goodsInRow: i = 0,
                filterCanceledOrder: n = 0,
                exportInGameplay: p = 0,
                orderExportFilterCondition: c = {}
            } = e;
            var { startDate: _, endDate: l, isSelectOrderSn: u, startOrderSn: d, endOrderSn: E, conditionList: x = [] } = c;
            var g = w(x);
            var S = [];
            var m = false;
            if (s === ne.COMPLETE) {
                S = r.filter((e) => !e.isNoDefault).map((e) => e.type);
                a = 0;
                i = 0;
                m = true;
            } else {
                var h = s === ne.SIMPLE ? 'isSimpleDefaultSelected' : 'isCustomizeDefaultSelected';
                S = r.filter((e) => !!e[h]).map((e) => e.type);
            }
            S.find((e) => e === pe.CUSTOMER) || S.push(pe.CUSTOMER);
            if (S.find((e) => e === pe.RECEIVER_PHONE)) {
                S.push(pe.VIRTUAL_PHONE);
            }
            var N = {
                lastChoice: s,
                columnSet: S,
                filterCanceledOrder: n,
                mergeCustomer: a,
                goodsInRow: i,
                exportInGameplay: p,
                activityNo: o,
                isFullExport: m
            };
            Object.assign(
                N,
                t({}, g),
                u
                    ? {
                          participateNoStart: d,
                          participateNoEnd: E
                      }
                    : {},
                u
                    ? {}
                    : {
                          startDate: _,
                          endDate: l
                      }
            );
            return N;
        }
    });
var le =
    ((exports.cI = (0, r.b$)({
        d: {},
        m: _e
    })),
    (exports.cT = {
        DEFAULT: 1,
        ORDER: 2,
        REVERSE_ORDER: 3
    }));
var ue = ((exports.cU = 200), e(e(e({}, le.DEFAULT, '恢复默认状态'), le.ORDER, '按照待核销数量升序排序'), le.REVERSE_ORDER, '按照待核销数量降序排序'));
exports.cR = (0, r.b$)({
    d: {
        searchInputVisible: false,
        searchInput: '',
        searchInputFocus: false,
        sortStrategy: le.DEFAULT,
        SORT_STRATEGY: le
    },
    m: {
        jj: (0, r.bV)(
            (0, r._)(function () {
                var that = this;
                var { trackingData: t } = that;
                that.$click({
                    page_el_sn: t.sortBtn
                });
                var { sortStrategy: s } = that;
                that.s({
                    sortStrategy: Object.values(le)
                        .sort((e, t) => e - t)
                        .find((e, t, r) => {
                            if (r[t - 1 >= 0 ? t - 1 : r.length - 1] === s) {
                                return true;
                            }
                        })
                });
                return (0, r.f)(
                    that.initData().catch((e) => {}),
                    function () {
                        var { sortStrategy: t } = that;
                        (0, r.h)({
                            title: ue[t],
                            icon: 'none'
                        });
                    }
                );
            }),
            300
        ),
        jk() {
            var { trackingData: e } = this;
            this.$click({
                page_el_sn: e.searchBtn
            });
            this.s({
                searchInputVisible: true,
                searchInputFocus: true
            });
        },
        jl() {
            this.s(
                {
                    searchInputVisible: false,
                    searchInput: '',
                    searchInputFocus: false
                },
                () => {
                    this.initDataWithDebounce();
                }
            );
        },
        jm() {
            this.s({
                searchInputFocus: true
            });
        },
        handleSearchInput(e) {
            var t = e.detail.value;
            this.s(
                {
                    searchInput: t
                },
                () => {
                    this.initDataWithDebounce();
                }
            );
        },
        handleSearchFocus() {
            this.s({
                searchInputFocus: true
            });
        },
        jn() {
            this.jp();
            this.initDataWithDebounce();
        },
        jo() {
            this.s(
                {
                    searchInput: '',
                    searchInputFocus: true
                },
                () => {
                    this.initDataWithDebounce();
                }
            );
        },
        jp() {
            this.s({
                searchInputFocus: false
            });
        }
    }
});
exports.cW = (e) =>
    e.map((e) => {
        var t = e.goodsSpec || '';
        e.showName = t ? e.goodsName + '(' + t + ')' : e.goodsName;
        return e;
    });
