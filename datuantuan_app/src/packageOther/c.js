var e = require('../@babel/runtime/o').default;
Object.defineProperty(exports, '__esModule', {
    value: true
});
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
exports.W = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, o.b)(
        s(
            {
                url: '/api/ktt_chat/conv_transfer/get_transfer_preference',
                $c: true
            },
            e
        )
    )
        .then(function (e) {
            if (void 0 === e) {
                e = {};
            }
            return e.result;
        })
        .catch((e) => ({}));
};
exports.a = exports._ = exports.Z = exports.Y = exports.X = void 0;
exports.a$ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, o.b)(
        s(
            {
                url: '/api/ktt_vip/point_mall/customer/prize/exchange',
                $c: true,
                $s: true
            },
            e
        )
    );
};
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
    exports.a2 =
    exports.a1 =
    exports.a0 =
        void 0;
exports.aK = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, o.b)(
        s(
            {
                url: '/api/ktt/safe/complaint/advice/create',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.aP = exports.aO = exports.aN = exports.aM = exports.aL = void 0;
exports.aQ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, o.b)(
        s(
            {
                url: '/api/ktt/safe/complaint/advice/detail',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.aS = exports.aR = void 0;
exports.aT = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, o.b)(
        s(
            {
                url: '/api/ktt/safe/complaint/advice/list',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.aZ = exports.aY = exports.aX = exports.aW = exports.aV = exports.aU = void 0;
exports.a_ = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, o.b)(
        s(
            {
                url: '/api/ktt_vip/point_mall/customer/physical_goods/query',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.ad = exports.ac = exports.ab = exports.aa = void 0;
exports.ae = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, o.b)(
        s(
            {
                url: '/api/ktt_chat/conv_transfer/set_transfer_preference',
                $c: true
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
exports.ai = exports.ah = exports.ag = exports.af = void 0;
exports.aj = function (e) {
    switch (e) {
        case 10011:
        case 20611:
        case 20612:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，请您说明【此单无法支持发货前退款的原因或此商品预计发货时间】（1、若在客户申请退款前商品已发出，请提供客户申请时间与订单发货时间的凭证；2、若为非现货定制商品，请提供客户参与定制以及已制作的凭证；3、若商品具有下单后不支持退款的特殊性，请具体说明原因及相关凭证） ，感谢您的配合。';
        case 10012:
        case 20613:
        case 20614:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，请您说明【物流信息异常的原因】（1、若填写错物流单号请一并提供有效的物流单号；2、若非常规物流配送，请提供物流最新进度；），感谢您的配合。';
        case 10021:
        case 20642:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，请您提供【可证实发货前商品完好无损的相关证明】 ，感谢您的配合。';
        case 10022:
        case 20641:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，烦请您提供【商品与描述相符的相关证明】，感谢您的配合。';
        case 10023:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，请您提供【商品相关资质】（包括但不仅限于：厂家或品牌的经销凭证或授权书、产品合格证、商业发票、检测凭证等），感谢您的配合。';
        case 10024:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，请您提供【可证实商品为正品的相关文件】（包括但不仅限于：厂家或品牌的经销凭证或授权书、产品合格证、商业发票、检测凭证等） ，感谢您的配合。';
        case 10031:
        case 20631:
        case 20632:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，请您提供【承诺未履行的原因】若非自身原因请一并提供相应凭证加以佐证，感谢您的配合。';
        case 10041:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，请您说明【此单商品不支持退换货的原因及相应凭证】（若商品性质不适用退换货请说明具体原因及客户购买前提醒事项；若定制商品请提供客户参与定制的相关凭证，需证明客户有介入产品的生产过程以获得符合自己的个人属性、需求以及尺寸样式，如聊天记录等），感谢您的配合。';
        case 10042:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，请您说明【此单商品未退款的原因及相应凭证】，感谢您的配合。';
        default:
            return '尊敬的团长您好，为了更好的核实投诉问题的责任方，烦请您提供相关证明材料或处理方案，感谢您的配合。';
    }
};
exports.b5 =
    exports.b4 =
    exports.b3 =
    exports.b2 =
    exports.b1 =
    exports.b0 =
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
        void 0;
exports.b9 = exports.b8 = exports.b7 = exports.b6 = void 0;
exports.bA = function (e, t) {
    if (void 0 === e) {
        e = {};
    }
    var { currentTarget: s = {}, target: o = {}, detail: r = {} } = e;
    var i = Object.assign({}, r, s.dataset, o.dataset);
    return t ? i[t] : i;
};
exports.bB = function (e) {
    if (void 0 === e) {
        e = 0;
    }
    var { windowWidth: t } = P() || {};
    return (e / t) * 750;
};
exports.bC = function (e) {
    if (void 0 === e) {
        e = 0;
    }
    var { windowWidth: t } = P() || {};
    return (e / 750) * t;
};
exports.bD = function (e, t, s) {
    if (void 0 === t) {
        t = {};
    }
    if (void 0 === s) {
        s = true;
    }
    var o = (function (e) {
        var t;
        var s = e.split('?');
        var o = s[0];
        var r = s[1];
        return r
            ? {
                  route: o,
                  options:
                      ((t = r),
                      (t = '?' === t[0] ? t.slice(1) : t).split('&').reduce((e, t) => {
                          if (t) {
                              var [s, o = ''] = (function (e, t) {
                                  var s = e.indexOf('=');
                                  return -1 === s ? [e] : [e.slice(0, s), e.slice(s + '='.length)];
                              })(t);
                              e[decodeURIComponent(s)] = decodeURIComponent(o);
                          }
                          return e;
                      }, {}))
              }
            : {
                  route: o,
                  options: {}
              };
    })(e);
    var r = o.options;
    var i = o.route;
    var c = (function (e) {
        return Object.entries(e)
            .reduce((e, t) => {
                var [s, o] = t;
                return null == o ? e : e + '&' + encodeURIComponent(s) + '=' + encodeURIComponent(String(o));
            }, '')
            .slice(1);
    })(Object.assign(Object.assign({}, r), t));
    return c.length > 0 ? i + '?' + c : i;
};
exports.bG = exports.bF = exports.bE = void 0;
exports.bH = function () {
    var e = P() || {};
    return (function (e, t) {
        if (void 0 === e) {
            e = '';
        }
        if (void 0 === t) {
            t = '';
        }
        var s = (e, t) => (parseInt(e) || 0) - (parseInt(t) || 0);
        var [o, r, i] = e.split('.');
        var [c, a, _] = t.split('.');
        return s(o, c) || s(r, a) || s(i, _);
    })(P().version, '7.0.0') >= 0
        ? D && A
            ? {
                  navHeight: D,
                  statusHeight: A
              }
            : ((A = e.statusBarHeight),
              (D = (function () {
                  var { system: e } = P() || {};
                  return (e || '').toLowerCase().indexOf('ios') > -1;
              })()
                  ? 44
                  : 48),
              {
                  statusHeight: A,
                  navHeight: D
              })
        : {
              navHeight: 0,
              statusHeight: 0
          };
};
exports.bI = function (e) {
    var t = {
        aes_key: O,
        aes_iv: I
    };
    if (!e || 9 !== e.length) {
        return t;
    }
    var s = e.slice(0, 1);
    var o = e.slice(1);
    var r = o.slice(0, 4);
    var i = o.slice(4);
    var c = i.split('');
    var a = (['a', 'b'].includes(s) ? O : I).slice(0, 8);
    var _ = ['a', 'b'].includes(s) ? 'aes_key' : 'aes_iv';
    var d = '';
    switch (s) {
        case 'a':
        case 'c':
            t[_] = a + o;
            break;
        case 'b':
        case 'd':
            for (var n = 0; n < 4; n++) {
                d += c[r[n]];
            }
            t[_] = a + d + i;
    }
    return t;
};
exports.bJ = void 0;
exports.bK = function (e, t, s) {
    if (void 0 === t) {
        t = O;
    }
    if (void 0 === s) {
        s = I;
    }
    return i.default
        .decrypt(e, c.default.parse(t), {
            iv: c.default.parse(s)
        })
        .toString(c.default);
};
exports.bL = function (e) {
    L = e;
};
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
    exports.bO =
    exports.bN =
    exports.bM =
        void 0;
exports.bv = function (e, t) {
    if (void 0 === t) {
        t = 2000;
    }
    e = e || '活动太火爆了，请稍后再试_';
    L
        ? L.showToast(
              (function (e) {
                  for (var t = [], s = 0, o = false, r = ''; s < e.length; ) {
                      '\n' === e[s]
                          ? (t.push({
                                isSpecial: o,
                                value: r
                            }),
                            (r = ''),
                            (o = !o))
                          : (r += e[s]);
                      ++s;
                  }
                  t.push({
                      isSpecial: o,
                      value: r
                  });
                  return t;
              })(e),
              t
          )
        : (0, o.h)({
              title: e,
              duration: t
          });
};
exports.by = exports.bx = exports.bw = void 0;
exports.bz = function (e, t, s) {
    if (void 0 === t) {
        t = 500;
    }
    var o;
    var r;
    var i;
    var c;
    var a = 0;
    s || (s = {});
    var _ = function () {
        a = false === s.leading ? 0 : Date.now();
        o = null;
        c = e.apply(r, i);
        o || (r = i = null);
    };
    var d = function () {
        var d = Date.now();
        a || false !== s.leading || (a = d);
        var n = t - (d - a);
        r = this;
        i = arguments;
        n <= 0 || n > t ? (o && (clearTimeout(o), (o = null)), (a = d), (c = e.apply(r, i)), o || (r = i = null)) : o || false === s.trailing || (o = setTimeout(_, n));
        return c;
    };
    d.cancel = function () {
        clearTimeout(o);
        a = 0;
        o = r = i = null;
    };
    return d;
};
exports.n = exports.m = exports.l = exports.k = exports.j = exports.i = exports.h = exports.g = exports.f = exports.e = exports.d = exports.c = void 0;
exports.o = function (e) {
    if (!e) {
        return {};
    }
    var { goodsMaxPrice: t, goodsMinPrice: s, fmtPrice: r, createdAt: i, goodsPicList: c = [] } = e;
    if (!r) {
        var a = o.N.price(Math.min(s), 100);
        var _ = o.N.price(Math.max(t), 100);
        e.fmtPrice = a === _ ? a : a + '-' + _;
    }
    e.timeSpan = (0, o.ao)(i);
    e.imageList =
        c.length > 0
            ? c
            : [
                  {
                      type: 0,
                      picUrl: (0, o.ed)()
                  }
              ];
    return e;
};
exports.p = function (e) {
    var t = [];
    for (var s in p) {
        for (var o = e.indexOf(s); o >= 0; ) {
            t.push({
                idx: o,
                code: s,
                type: 2
            });
            o = e.indexOf(s, o + s.length);
        }
    }
    t = t.sort(function (e, t) {
        return e.idx - t.idx;
    });
    var r = [];
    var i = 0;
    t.forEach(function (t) {
        if (i !== t.idx) {
            r.push({
                type: 1,
                content: e.substring(i, t.idx)
            });
        }
        2 === t.type
            ? r.push({
                  type: t.type,
                  content: e.substr(t.idx, t.code.length),
                  imageClass: p[t.code].style
              })
            : r.push({
                  type: t.type,
                  content: t.code,
                  imageClass: t.value
              });
        i = t.idx + t.code.length;
    });
    var c = e.substring(i);
    if (c) {
        r.push({
            type: 1,
            content: c
        });
    }
    return r;
};
exports.z = exports.y = exports.x = exports.w = exports.v = exports.u = exports.t = exports.s = exports.r = exports.q = void 0;
var t = require('../@babel/runtime/a');
var s = require('../@babel/runtime/w');
var o = require('../c');
require('../n/bh/a');
var r = require('@ktt/redux-kit');
var i = e(require('./pages/risk/a/g/a'));
var c = e(require('./pages/risk/a/g/e'));
var a = [
    {
        id: 0,
        cn: '[微笑]',
        hk: '[微笑]',
        us: '[Smile]',
        code: '/::)',
        web_code: '/微笑',
        style: 'smiley_0'
    },
    {
        id: 1,
        cn: '[撇嘴]',
        hk: '[撇嘴]',
        us: '[Grimace]',
        code: '/::~',
        web_code: '/撇嘴',
        style: 'smiley_1'
    },
    {
        id: 2,
        cn: '[色]',
        hk: '[色]',
        us: '[Drool]',
        code: '/::B',
        web_code: '/色',
        style: 'smiley_2'
    },
    {
        id: 3,
        cn: '[发呆]',
        hk: '[發呆]',
        us: '[Scowl]',
        code: '/::|',
        web_code: '/发呆',
        style: 'smiley_3'
    },
    {
        id: 4,
        cn: '[得意]',
        hk: '[得意]',
        us: '[CoolGuy]',
        code: '/:8-)',
        web_code: '/得意',
        style: 'smiley_4'
    },
    {
        id: 5,
        cn: '[流泪]',
        hk: '[流淚]',
        us: '[Sob]',
        code: '/::<',
        web_code: '/流泪',
        style: 'smiley_5'
    },
    {
        id: 6,
        cn: '[害羞]',
        hk: '[害羞]',
        us: '[Shy]',
        code: '/::$',
        web_code: '/害羞',
        style: 'smiley_6'
    },
    {
        id: 7,
        cn: '[闭嘴]',
        hk: '[閉嘴]',
        us: '[Silent]',
        code: '/::X',
        web_code: '/闭嘴',
        style: 'smiley_7'
    },
    {
        id: 8,
        cn: '[睡]',
        hk: '[睡]',
        us: '[Sleep]',
        code: '/::Z',
        web_code: '/睡',
        style: 'smiley_8'
    },
    {
        id: 9,
        cn: '[大哭]',
        hk: '[大哭]',
        us: '[Cry]',
        code: '/::"(',
        web_code: '/大哭',
        style: 'smiley_9'
    },
    {
        id: 10,
        cn: '[尴尬]',
        hk: '[尷尬]',
        us: '[Awkward]',
        code: '/::-|',
        web_code: '/尴尬',
        style: 'smiley_10'
    },
    {
        id: 11,
        cn: '[发怒]',
        hk: '[發怒]',
        us: '[Angry]',
        code: '/::@',
        web_code: '/发怒',
        style: 'smiley_11'
    },
    {
        id: 12,
        cn: '[调皮]',
        hk: '[調皮]',
        us: '[Tongue]',
        code: '/::P',
        web_code: '/调皮',
        style: 'smiley_12'
    },
    {
        id: 13,
        cn: '[呲牙]',
        hk: '[呲牙]',
        us: '[Grin]',
        code: '/::D',
        web_code: '/呲牙',
        style: 'smiley_13'
    },
    {
        id: 14,
        cn: '[惊讶]',
        hk: '[驚訝]',
        us: '[Surprise]',
        code: '/::O',
        web_code: '/惊讶',
        style: 'smiley_14'
    },
    {
        id: 15,
        cn: '[难过]',
        hk: '[難過]',
        us: '[Frown]',
        code: '/::(',
        web_code: '/难过',
        style: 'smiley_15'
    },
    {
        id: 16,
        cn: '[酷]',
        hk: '[酷]',
        us: '[Ruthless]',
        code: '/::+',
        web_code: '/酷',
        style: 'smiley_16'
    },
    {
        id: 17,
        cn: '[冷汗]',
        hk: '[冷汗]',
        us: '[Blush]',
        code: '/:--b',
        web_code: '/冷汗',
        style: 'smiley_17'
    },
    {
        id: 18,
        cn: '[抓狂]',
        hk: '[抓狂]',
        us: '[Scream]',
        code: '/::Q',
        web_code: '/抓狂',
        style: 'smiley_18'
    },
    {
        id: 19,
        cn: '[吐]',
        hk: '[吐]',
        us: '[Puke]',
        code: '/::T',
        web_code: '/吐',
        style: 'smiley_19'
    },
    {
        id: 20,
        cn: '[偷笑]',
        hk: '[偷笑]',
        us: '[Chuckle]',
        code: '/:,@P',
        web_code: '/偷笑',
        style: 'smiley_20'
    },
    {
        id: 21,
        cn: '[愉快]',
        hk: '[愉快]',
        us: '[Joyful]',
        code: '/:,@-D',
        web_code: '/可爱',
        style: 'smiley_21'
    },
    {
        id: 22,
        cn: '[白眼]',
        hk: '[白眼]',
        us: '[Slight]',
        code: '/::d',
        web_code: '/白眼',
        style: 'smiley_22'
    },
    {
        id: 23,
        cn: '[傲慢]',
        hk: '[傲慢]',
        us: '[Smug]',
        code: '/:,@o',
        web_code: '/傲慢',
        style: 'smiley_23'
    },
    {
        id: 24,
        cn: '[饥饿]',
        hk: '[饑餓]',
        us: '[Hungry]',
        code: '/::g',
        web_code: '/饥饿',
        style: 'smiley_24'
    },
    {
        id: 25,
        cn: '[困]',
        hk: '[累]',
        us: '[Drowsy]',
        code: '/:|-)',
        web_code: '/困',
        style: 'smiley_25'
    },
    {
        id: 26,
        cn: '[惊恐]',
        hk: '[驚恐]',
        us: '[Panic]',
        code: '/::!',
        web_code: '/惊恐',
        style: 'smiley_26'
    },
    {
        id: 27,
        cn: '[流汗]',
        hk: '[流汗]',
        us: '[Sweat]',
        code: '/::L',
        web_code: '/流汗',
        style: 'smiley_27'
    },
    {
        id: 28,
        cn: '[憨笑]',
        hk: '[大笑]',
        us: '[Laugh]',
        code: '/::>',
        web_code: '/憨笑',
        style: 'smiley_28'
    },
    {
        id: 29,
        cn: '[悠闲]',
        hk: '[悠閑]',
        us: '[Commando]',
        code: '/::,@',
        web_code: '/大兵',
        style: 'smiley_29'
    },
    {
        id: 30,
        cn: '[奋斗]',
        hk: '[奮鬥]',
        us: '[Determined]',
        code: '/:,@f',
        web_code: '/奋斗',
        style: 'smiley_30'
    },
    {
        id: 31,
        cn: '[咒骂]',
        hk: '[咒罵]',
        us: '[Scold]',
        code: '/::-S',
        web_code: '/咒骂',
        style: 'smiley_31'
    },
    {
        id: 32,
        cn: '[疑问]',
        hk: '[疑問]',
        us: '[Shocked]',
        code: '/:?',
        web_code: '/疑问',
        style: 'smiley_32'
    },
    {
        id: 33,
        cn: '[嘘]',
        hk: '[噓]',
        us: '[Shhh]',
        code: '/:,@x',
        web_code: '/嘘',
        style: 'smiley_33'
    },
    {
        id: 34,
        cn: '[晕]',
        hk: '[暈]',
        us: '[Dizzy]',
        code: '/:,@@',
        web_code: '/晕',
        style: 'smiley_34'
    },
    {
        id: 35,
        cn: '[疯了]',
        hk: '[瘋了]',
        us: '[Tormented]',
        code: '/::8',
        web_code: '/折磨',
        style: 'smiley_35'
    },
    {
        id: 36,
        cn: '[衰]',
        hk: '[衰]',
        us: '[Toasted]',
        code: '/:,@!',
        web_code: '/衰',
        style: 'smiley_36'
    },
    {
        id: 37,
        cn: '[骷髅]',
        hk: '[骷髏頭]',
        us: '[Skull]',
        code: '/:!!!',
        web_code: '/骷髅',
        style: 'smiley_37'
    },
    {
        id: 38,
        cn: '[敲打]',
        hk: '[敲打]',
        us: '[Hammer]',
        code: '/:xx',
        web_code: '/敲打',
        style: 'smiley_38'
    },
    {
        id: 39,
        cn: '[再见]',
        hk: '[再見]',
        us: '[Wave]',
        code: '/:bye',
        web_code: '/再见',
        style: 'smiley_39'
    },
    {
        id: 40,
        cn: '[擦汗]',
        hk: '[擦汗]',
        us: '[Speechless]',
        code: '/:wipe',
        web_code: '/擦汗',
        style: 'smiley_40'
    },
    {
        id: 41,
        cn: '[抠鼻]',
        hk: '[摳鼻]',
        us: '[NosePick]',
        code: '/:dig',
        web_code: '/抠鼻',
        style: 'smiley_41'
    },
    {
        id: 42,
        cn: '[鼓掌]',
        hk: '[鼓掌]',
        us: '[Clap]',
        code: '/:handclap',
        web_code: '/鼓掌',
        style: 'smiley_42'
    },
    {
        id: 43,
        cn: '[糗大了]',
        hk: '[羞辱]',
        us: '[Shame]',
        code: '/:&-(',
        web_code: '/糗大了',
        style: 'smiley_43'
    },
    {
        id: 44,
        cn: '[坏笑]',
        hk: '[壞笑]',
        us: '[Trick]',
        code: '/:B-)',
        web_code: '/坏笑',
        style: 'smiley_44'
    },
    {
        id: 45,
        cn: '[左哼哼]',
        hk: '[左哼哼]',
        us: '[Bah！L]',
        code: '/:<@',
        web_code: '/左哼哼',
        style: 'smiley_45'
    },
    {
        id: 46,
        cn: '[右哼哼]',
        hk: '[右哼哼]',
        us: '[Bah！R]',
        code: '/:@>',
        web_code: '/右哼哼',
        style: 'smiley_46'
    },
    {
        id: 47,
        cn: '[哈欠]',
        hk: '[哈欠]',
        us: '[Yawn]',
        code: '/::-O',
        web_code: '/哈欠',
        style: 'smiley_47'
    },
    {
        id: 48,
        cn: '[鄙视]',
        hk: '[鄙視]',
        us: '[Pooh-pooh]',
        code: '/:>-|',
        web_code: '/鄙视',
        style: 'smiley_48'
    },
    {
        id: 49,
        cn: '[委屈]',
        hk: '[委屈]',
        us: '[Shrunken]',
        code: '/:P-(',
        web_code: '/委屈',
        style: 'smiley_49'
    },
    {
        id: 50,
        cn: '[快哭了]',
        hk: '[快哭了]',
        us: '[TearingUp]',
        code: '/::"|',
        web_code: '/快哭了',
        style: 'smiley_50'
    },
    {
        id: 51,
        cn: '[阴险]',
        hk: '[陰險]',
        us: '[Sly]',
        code: '/:X-)',
        web_code: '/阴险',
        style: 'smiley_51'
    },
    {
        id: 52,
        cn: '[亲亲]',
        hk: '[親親]',
        us: '[Kiss]',
        code: '/::*',
        web_code: '/亲亲',
        style: 'smiley_52'
    },
    {
        id: 53,
        cn: '[吓]',
        hk: '[嚇]',
        us: '[Wrath]',
        code: '/:@x',
        web_code: '/吓',
        style: 'smiley_53'
    },
    {
        id: 54,
        cn: '[可怜]',
        hk: '[可憐]',
        us: '[Whimper]',
        code: '/:8*',
        web_code: '/可怜',
        style: 'smiley_54'
    },
    {
        id: 55,
        cn: '[菜刀]',
        hk: '[菜刀]',
        us: '[Cleaver]',
        code: '/:pd',
        web_code: '/菜刀',
        style: 'smiley_55'
    },
    {
        id: 56,
        cn: '[西瓜]',
        hk: '[西瓜]',
        us: '[Watermelon]',
        code: '/:<W>',
        web_code: '/西瓜',
        style: 'smiley_56'
    },
    {
        id: 57,
        cn: '[啤酒]',
        hk: '[啤酒]',
        us: '[Beer]',
        code: '/:beer',
        web_code: '/啤酒',
        style: 'smiley_57'
    },
    {
        id: 58,
        cn: '[篮球]',
        hk: '[籃球]',
        us: '[Basketball]',
        code: '/:basketb',
        web_code: '/篮球',
        style: 'smiley_58'
    },
    {
        id: 59,
        cn: '[乒乓]',
        hk: '[乒乓]',
        us: '[PingPong]',
        code: '/:oo',
        web_code: '/乒乓',
        style: 'smiley_59'
    },
    {
        id: 60,
        cn: '[咖啡]',
        hk: '[咖啡]',
        us: '[Coffee]',
        code: '/:coffee',
        web_code: '/咖啡',
        style: 'smiley_60'
    },
    {
        id: 61,
        cn: '[饭]',
        hk: '[飯]',
        us: '[Rice]',
        code: '/:eat',
        web_code: '/饭',
        style: 'smiley_61'
    },
    {
        id: 62,
        cn: '[猪头]',
        hk: '[豬頭]',
        us: '[Pig]',
        code: '/:pig',
        web_code: '/猪头',
        style: 'smiley_62'
    },
    {
        id: 63,
        cn: '[玫瑰]',
        hk: '[玫瑰]',
        us: '[Rose]',
        code: '/:rose',
        web_code: '/玫瑰',
        style: 'smiley_63'
    },
    {
        id: 64,
        cn: '[凋谢]',
        hk: '[枯萎]',
        us: '[Wilt]',
        code: '/:fade',
        web_code: '/凋谢',
        style: 'smiley_64'
    },
    {
        id: 65,
        cn: '[嘴唇]',
        hk: '[嘴唇]',
        us: '[Lips]',
        code: '/:showlove',
        web_code: '/示爱',
        style: 'smiley_65'
    },
    {
        id: 66,
        cn: '[爱心]',
        hk: '[愛心]',
        us: '[Heart]',
        code: '/:heart',
        web_code: '/爱心',
        style: 'smiley_66'
    },
    {
        id: 67,
        cn: '[心碎]',
        hk: '[心碎]',
        us: '[BrokenHeart]',
        code: '/:break',
        web_code: '/心碎',
        style: 'smiley_67'
    },
    {
        id: 68,
        cn: '[蛋糕]',
        hk: '[蛋糕]',
        us: '[Cake]',
        code: '/:cake',
        web_code: '/蛋糕',
        style: 'smiley_68'
    },
    {
        id: 69,
        cn: '[闪电]',
        hk: '[閃電]',
        us: '[Lightning]',
        code: '/:li',
        web_code: '/闪电',
        style: 'smiley_69'
    },
    {
        id: 70,
        cn: '[炸弹]',
        hk: '[炸彈]',
        us: '[Bomb]',
        code: '/:bome',
        web_code: '/炸弹',
        style: 'smiley_70'
    },
    {
        id: 71,
        cn: '[刀]',
        hk: '[刀]',
        us: '[Dagger]',
        code: '/:kn',
        web_code: '/刀',
        style: 'smiley_71'
    },
    {
        id: 72,
        cn: '[足球]',
        hk: '[足球]',
        us: '[Soccer]',
        code: '/:footb',
        web_code: '/足球',
        style: 'smiley_72'
    },
    {
        id: 73,
        cn: '[瓢虫]',
        hk: '[甲蟲]',
        us: '[Ladybug]',
        code: '/:ladybug',
        web_code: '/瓢虫',
        style: 'smiley_73'
    },
    {
        id: 74,
        cn: '[便便]',
        hk: '[便便]',
        us: '[Poop]',
        code: '/:shit',
        web_code: '/便便',
        style: 'smiley_74'
    },
    {
        id: 75,
        cn: '[月亮]',
        hk: '[月亮]',
        us: '[Moon]',
        code: '/:moon',
        web_code: '/月亮',
        style: 'smiley_75'
    },
    {
        id: 76,
        cn: '[太阳]',
        hk: '[太陽]',
        us: '[Sun]',
        code: '/:sun',
        web_code: '/太阳',
        style: 'smiley_76'
    },
    {
        id: 77,
        cn: '[礼物]',
        hk: '[禮物]',
        us: '[Gift]',
        code: '/:gift',
        web_code: '/礼物',
        style: 'smiley_77'
    },
    {
        id: 78,
        cn: '[拥抱]',
        hk: '[擁抱]',
        us: '[Hug]',
        code: '/:hug',
        web_code: '/拥抱',
        style: 'smiley_78'
    },
    {
        id: 79,
        cn: '[强]',
        hk: '[強]',
        us: '[ThumbsUp]',
        code: '/:strong',
        web_code: '/强',
        style: 'smiley_79'
    },
    {
        id: 80,
        cn: '[弱]',
        hk: '[弱]',
        us: '[ThumbsDown]',
        code: '/:weak',
        web_code: '/弱',
        style: 'smiley_80'
    },
    {
        id: 81,
        cn: '[握手]',
        hk: '[握手]',
        us: '[Shake]',
        code: '/:share',
        web_code: '/握手',
        style: 'smiley_81'
    },
    {
        id: 82,
        cn: '[胜利]',
        hk: '[勝利]',
        us: '[Peace]',
        code: '/:v',
        web_code: '/胜利',
        style: 'smiley_82'
    },
    {
        id: 83,
        cn: '[抱拳]',
        hk: '[抱拳]',
        us: '[Fight]',
        code: '/:@)',
        web_code: '/抱拳',
        style: 'smiley_83'
    },
    {
        id: 84,
        cn: '[勾引]',
        hk: '[勾引]',
        us: '[Beckon]',
        code: '/:jj',
        web_code: '/勾引',
        style: 'smiley_84'
    },
    {
        id: 85,
        cn: '[拳头]',
        hk: '[拳頭]',
        us: '[Fist]',
        code: '/:@@',
        web_code: '/拳头',
        style: 'smiley_85'
    },
    {
        id: 86,
        cn: '[差劲]',
        hk: '[差勁]',
        us: '[Pinky]',
        code: '/:bad',
        web_code: '/差劲',
        style: 'smiley_86'
    },
    {
        id: 87,
        cn: '[爱你]',
        hk: '[愛你]',
        us: '[RockOn]',
        code: '/:lvu',
        web_code: '/爱你',
        style: 'smiley_87'
    },
    {
        id: 88,
        cn: '[NO]',
        hk: '[NO]',
        us: '[Nuh-uh]',
        code: '/:no',
        web_code: '/NO',
        style: 'smiley_88'
    },
    {
        id: 89,
        cn: '[OK]',
        hk: '[OK]',
        us: '[OK]',
        code: '/:ok',
        web_code: '/OK',
        style: 'smiley_89'
    },
    {
        id: 90,
        cn: '[爱情]',
        hk: '[愛情]',
        us: '[InLove]',
        code: '/:love',
        web_code: '/爱情',
        style: 'smiley_90'
    },
    {
        id: 91,
        cn: '[飞吻]',
        hk: '[飛吻]',
        us: '[Blowkiss]',
        code: '/:<L>',
        web_code: '/飞吻',
        style: 'smiley_91'
    },
    {
        id: 92,
        cn: '[跳跳]',
        hk: '[跳跳]',
        us: '[Waddle]',
        code: '/:jump',
        web_code: '/跳跳',
        style: 'smiley_92'
    },
    {
        id: 93,
        cn: '[发抖]',
        hk: '[發抖]',
        us: '[Tremble]',
        code: '/:shake',
        web_code: '/发抖',
        style: 'smiley_93'
    },
    {
        id: 94,
        cn: '[怄火]',
        hk: '[噴火]',
        us: '[Aaagh!]',
        code: '/:<O>',
        web_code: '/怄火',
        style: 'smiley_94'
    },
    {
        id: 95,
        cn: '[转圈]',
        hk: '[轉圈]',
        us: '[Twirl]',
        code: '/:circle',
        web_code: '/转圈',
        style: 'smiley_95'
    },
    {
        id: 96,
        cn: '[磕头]',
        hk: '[磕頭]',
        us: '[Kotow]',
        code: '/:kotow',
        web_code: '/磕头',
        style: 'smiley_96'
    },
    {
        id: 97,
        cn: '[回头]',
        hk: '[回頭]',
        us: '[Dramatic]',
        code: '/:turn',
        web_code: '/回头',
        style: 'smiley_97'
    },
    {
        id: 98,
        cn: '[跳绳]',
        hk: '[跳繩]',
        us: '[JumpRope]',
        code: '/:skip',
        web_code: '/跳绳',
        style: 'smiley_98'
    },
    {
        id: 99,
        cn: '[投降]',
        hk: '[投降]',
        us: '[Surrender]',
        code: '/:oY',
        web_code: '/挥手',
        style: 'smiley_99'
    },
    {
        id: 100,
        cn: '[激动]',
        hk: '[激動]',
        us: '[Hooray]',
        code: '/:#-0',
        web_code: '/激动',
        style: 'smiley_100'
    },
    {
        id: 101,
        cn: '[乱舞]',
        hk: '[亂舞]',
        us: '[Meditate]',
        code: '/:hiphot',
        web_code: '/街舞',
        style: 'smiley_101'
    },
    {
        id: 102,
        cn: '[献吻]',
        hk: '[獻吻]',
        us: '[Smooch]',
        code: '/:kiss',
        web_code: '/献吻',
        style: 'smiley_102'
    },
    {
        id: 103,
        cn: '[左太极]',
        hk: '[左太極]',
        us: '[TaiChi L]',
        code: '/:<&',
        web_code: '/左太极',
        style: 'smiley_103'
    },
    {
        id: 104,
        cn: '[右太极]',
        hk: '[右太極]',
        us: '[TaiChi R]',
        code: '/:&>',
        web_code: '/右太极',
        style: 'smiley_104'
    },
    {
        id: 204,
        cn: '[嘿哈]',
        hk: '[吼嘿]',
        us: '[Hey]',
        code: '',
        web_code: '',
        style: 'e2_04'
    },
    {
        id: 205,
        cn: '[捂脸]',
        hk: '[掩面]',
        us: '[Facepalm]',
        code: '',
        web_code: '',
        style: 'e2_05'
    },
    {
        id: 202,
        cn: '[奸笑]',
        hk: '[奸笑]',
        us: '[Smirk]',
        code: '',
        web_code: '',
        style: 'e2_02'
    },
    {
        id: 206,
        cn: '[机智]',
        hk: '[機智]',
        us: '[Smart]',
        code: '',
        web_code: '',
        style: 'e2_06'
    },
    {
        id: 212,
        cn: '[皱眉]',
        hk: '[皺眉]',
        us: '[Moue]',
        code: '',
        web_code: '',
        style: 'e2_12'
    },
    {
        id: 211,
        cn: '[耶]',
        hk: '[歐耶]',
        us: '[Yeah!]',
        code: '',
        web_code: '',
        style: 'e2_11'
    },
    {
        id: 207,
        cn: '[茶]',
        hk: '[茶]',
        us: '[Tea]',
        code: '',
        web_code: '',
        style: 'e2_07'
    },
    {
        id: 209,
        cn: '[红包]',
        hk: '[Packet]',
        us: '[Packet]',
        code: '',
        web_code: '',
        style: 'e2_09'
    },
    {
        id: 210,
        cn: '[蜡烛]',
        hk: '[蠟燭]',
        us: '[Candle]',
        code: '',
        web_code: '',
        style: 'e2_10'
    },
    {
        id: 215,
        cn: '[福]',
        hk: '[福]',
        us: '[Blessing]',
        code: '',
        web_code: '',
        style: 'e2_15'
    },
    {
        id: 214,
        cn: '[鸡]',
        hk: '[小雞]',
        us: '[Chick]',
        code: '',
        web_code: '',
        style: 'e2_14'
    },
    {
        id: 300,
        cn: '[笑脸]',
        emoji: '😄',
        hk: '',
        us: '',
        code: '\\ue415',
        web_code: '',
        style: 'u1F604'
    },
    {
        id: 301,
        cn: '[生病]',
        emoji: '😷',
        hk: '',
        us: '',
        code: '\\ue40c',
        web_code: '',
        style: 'u1F637'
    },
    {
        id: 302,
        cn: '[破涕为笑]',
        emoji: '😂',
        hk: '',
        us: '',
        code: '\\ue412',
        web_code: '',
        style: 'u1F602'
    },
    {
        id: 303,
        cn: '[吐舌]',
        emoji: '😝',
        hk: '',
        us: '',
        code: '\\ue409',
        web_code: '',
        style: 'u1F61D'
    },
    {
        id: 304,
        cn: '[脸红]',
        emoji: '😳',
        hk: '',
        us: '',
        code: '\\ue40d',
        web_code: '',
        style: 'u1F633'
    },
    {
        id: 305,
        cn: '[恐惧]',
        emoji: '😱',
        hk: '',
        us: '',
        code: '\\ue107',
        web_code: '',
        style: 'u1F631'
    },
    {
        id: 306,
        cn: '[失望]',
        emoji: '😔',
        hk: '',
        us: '',
        code: '\\ue403',
        web_code: '',
        style: 'u1F614'
    },
    {
        id: 307,
        cn: '[无语]',
        emoji: '😒',
        hk: '',
        us: '',
        code: '\\ue40e',
        web_code: '',
        style: 'u1F612'
    },
    {
        id: 308,
        cn: '[鬼魂]',
        emoji: '👻',
        hk: '',
        us: '',
        code: '\\ue11b',
        web_code: '',
        style: 'u1F47B'
    },
    {
        id: 309,
        cn: '[合十]',
        emoji: '🙏',
        hk: '',
        us: '',
        code: '\\ue41d',
        web_code: '',
        style: 'u1F64F'
    },
    {
        id: 310,
        cn: '[强壮]',
        emoji: '💪',
        hk: '',
        us: '',
        code: '\\ue14c',
        web_code: '',
        style: 'u1F4AA'
    },
    {
        id: 311,
        cn: '[庆祝]',
        emoji: '🎉',
        hk: '',
        us: '',
        code: '\\ue312',
        web_code: '',
        style: 'u1F389'
    },
    {
        id: 312,
        cn: '[礼物]',
        hk: '',
        us: '',
        code: '\\ue112',
        web_code: '',
        style: 'u1F381'
    },
    {
        id: 313,
        cn: '[吃瓜]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_313'
    },
    {
        id: 314,
        cn: '[加油]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_314'
    },
    {
        id: 315,
        cn: '[汗]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_315'
    },
    {
        id: 316,
        cn: '[天啊]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_316'
    },
    {
        id: 317,
        cn: '[Emm]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_317'
    },
    {
        id: 318,
        cn: '[社会社会]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_318'
    },
    {
        id: 319,
        cn: '[旺柴]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_319'
    },
    {
        id: 320,
        cn: '[好的]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_320'
    },
    {
        id: 321,
        cn: '[打脸]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_321'
    },
    {
        id: 322,
        cn: '[哇]',
        hk: '[]',
        us: '[]',
        code: '',
        web_code: '',
        style: 'smiley_322'
    }
];
var _ = {};
var d = (exports.a = []);
a.forEach(function (e) {
    _[e.id] = e;
    d.push(e.cn);
});
var n = (exports.e = []);
[
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 36, 37, 38, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49,
    50, 51, 52, 54, 55, 56, 57, 60, 62, 63, 64, 65, 66, 67, 68, 70, 74, 75, 76, 78, 79, 80, 81, 82, 83, 84, 85, 89, 92, 93, 94, 95, 300, 301, 302, 303, 304, 305, 306, 307, 204,
    205, 202, 206, 212, 211, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 308, 309, 310, 311, 312, 209
].forEach(function (e) {
    return n.push(_[e]);
});
var p = {};
a.forEach(function (e, t) {
    if (e.cn) {
        p[e.cn] = e;
    }
    if (e.code) {
        p[e.code] = e;
    }
    if (e.us) {
        p[e.us] = e;
    }
});
exports.b = 9;
exports.G = 10;
exports.R = 4587175;
exports.M = {
    TEXT: 0,
    IMAGE: 1,
    CARD: 48,
    FLOOR_CARD: 52,
    RICH_TEXT: 56,
    LEGO: 64,
    ENTERPRISE_WECHAT: -1024
};
exports.C = {
    CS_SEND_ORDER_CARD: 'cs_send_order_card',
    CS_SEND_GROUP_CARD: 'cs_send_group_card',
    KTT_VISITOR_CLICK_RECOMMEND_GROUP: 'ktt_visitor_click_recommend_group',
    VISITOR_SEND_ORDER_CARD: 'visitor_send_order_card',
    VISITOR_SEND_GROUP_CARD: 'visitor_send_group_card',
    VISITOR_ENTER_CONV_AUTO_SEND_ORDER: 'visitor_enter_conv_auto_send_order',
    VISITOR_ENTER_CONV_AUTO_SEND_GROUP: 'visitor_enter_conv_auto_send_group',
    KTT_CS_INVITE_HELP_SELL_CARD: 'ktt_cs_invite_help_sell_card',
    KTT_CS_AUTO_REPLY_RICH_TEXT: 'ktt_cs_auto_reply_rich_text',
    KTT_CS_INVITE_BIND_NEW_CARD: 'ktt_cs_invite_bind_new_card',
    KTT_CS_REMIND_ADD_MATERIAL: 'ktt_cs_remind_add_material',
    KTT_CS_LOCAL_LIFE_CUSTOMER_SERVICE: 'ktt_cs_local_life_customer_service',
    KTT_CS_SEND_EXCLUSIVE_COUPON_DETAIL_CARD: 'ktt_cs_send_exclusive_coupon_detail_card'
};
exports.ab = {
    NO_RECEIVE_GROUP: 0,
    NO_DISTURB: 1
};
exports.m = (0, o.b$)({
    d: {},
    m: {
        hD(e) {
            var { isShow: t } = (0, o.g)(e);
            var {
                messageItem: { msgId: s }
            } = this;
            this.t('handleLongpress', {
                msgId: s,
                isShow: t
            });
        },
        hE(e) {
            var { messageItem: t, idx: s } = (0, o.g)(e);
            this.t('switchMsgWithdrawOperation', {
                messageItem: t,
                idx: s
            });
        }
    }
});
exports.T = {
    ENTRY_TYPE: 4585028,
    SEND_ORDER_CARD: 4876071,
    SEND_GROUP_CARD: 4876072,
    CLICK_ORDER_CARD: 4876074,
    CLICK_GROUP_CARD: 4876075,
    CLICK_HELP_SALE_CARD: 4876076,
    HOVER_CALL: 6708763,
    SEND_MSG: 4855018,
    FLOOR_CARD: 7784051,
    SUBSCRIBE_CARD: 8058800,
    highPotentialUser: 9244017,
    CLICK_SHARE_ORDER_CARD: 9583298
};
exports.V = {
    page_sn: 70184,
    page_name: 'ktt_chat_detail'
};
exports.bO = {
    page_sn: 88157,
    page_name: 'ktt_video_play'
};
exports.aa = {
    page_sn: '79774',
    page_name: 'ktt_chat_setting'
};
exports.I = {
    page_sn: '79773',
    page_name: 'ktt_chat_auto_reply_setting'
};
exports.K = {
    page_sn: '79775',
    page_name: 'ktt_chat_auto_reply_activity_list'
};
exports.ad = {
    page_sn: '104183',
    page_name: 'ktt_chat_transfer_setting'
};
exports.ay = {
    page_sn: 87685,
    page_name: 'editgroup'
};
exports.bq = {
    page_sn: 87683,
    page_name: 'replydetailpage'
};
exports.aA = {
    page_sn: 87682,
    page_name: 'editreplymsg'
};
exports.b6 = {
    page_sn: 78997,
    page_name: 'ktt_point_setting'
};
exports.aY = {
    page_sn: 100984,
    page_name: 'ktt_msg_receive_overview'
};
exports.a5 = {
    page_sn: 102028,
    page_name: 'ktt_daily_recommend'
};
exports.aZ = {
    page_sn: 88572,
    page_name: 'ktt_point_goods_detail'
};
exports.bN = {
    page_sn: 90462,
    page_name: 'ktt_verify_risk'
};
exports.aC = {
    page_sn: 103311,
    page_name: 'ktt_feed_back'
};
exports.aS = {
    page_sn: 103312,
    page_name: 'ktt_feed_back_list'
};
exports.aN = {
    page_sn: 103313,
    page_name: 'ktt_feed_back_detail'
};
exports.L = {
    page_sn: 108022,
    page_name: 'ktt_chat_auto_reply_setting_list'
};
exports.r = {
    page_sn: 108023,
    page_name: 'ktt_chat_auto_reply_common_problem'
};
exports.z = {
    page_sn: 108024,
    page_name: 'ktt_chat_auto_reply_common_problem_edit'
};
exports.c = {
    page_sn: 112267,
    page_name: 'ktt_authorization_document'
};
exports.ar = {
    page_sn: '113922',
    page_name: 'ktt_create_channel_subscribe'
};
exports.i = {
    page_sn: '113496',
    page_name: 'ktt_channel_subscribe'
};
exports.a4 = {
    page_sn: '119704',
    page_name: 'ktt_chat_order_list'
};
exports.aW = {
    page_sn: '119912',
    page_name: 'ktt_mall_logout'
};
exports.aX = {
    page_sn: '139168',
    page_name: 'ktt_mall_logout_order'
};
exports.aV = {
    page_sn: '122255',
    page_name: 'ktt_forbiden_activity_note_list'
};
exports.au = {
    page_sn: '125047',
    page_name: 'ktt_delivery_flow_auth'
};
exports.d = {
    page_sn: 125823,
    page_name: 'ktt_captain_chat_group'
};
exports.h = {
    page_sn: 125822,
    page_name: 'ktt_captain_course_center'
};
exports.aU = {
    page_sn: 126168,
    page_name: 'ktt_forbidden_visit'
};
exports.aq = {
    page_sn: '128257',
    page_name: 'ktt_complaints_list'
};
exports.ak = {
    page_sn: '128259',
    page_name: 'ktt_complaint_detail'
};
exports.af = {
    page_sn: '128260',
    page_name: 'ktt_complaint_appeal'
};
exports.A = {
    page_sn: 128048,
    page_name: 'ktt_after_sales_tel'
};
exports.bu = {
    page_sn: '129124',
    page_name: 'ktt_reveal_list'
};
exports.aB = {
    page_sn: '138700',
    page_name: 'ktt_empty_privacy_policy_page'
};
exports.a0 = (0, o._)(function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, o.b)(
        s(
            s(
                {
                    url: '/api/ktt_gateway/activity/feeds/personal_home_page/v3',
                    auth: false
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
});
exports.D = {
    url: '/api/ktt_chat/host_faq/create',
    $c: true,
    $s: true
};
exports.x = {
    url: '/api/ktt_chat/host_faq/delete',
    $c: true,
    $s: true,
    $e: true
};
exports.s = {
    url: '/api/ktt_chat/host_faq/query',
    $c: true,
    $s: true,
    $e: true
};
exports.B = {
    url: '/api/ktt_chat/host_faq/update',
    $c: true,
    $s: true
};
exports.J = {
    url: '/api/ktt_chat/auto/reply/query',
    $s: true,
    $c: true,
    $e: true
};
exports.H = {
    url: '/api/ktt_chat/auto/reply/create',
    $s: true,
    $c: true
};
exports.w = {
    url: '/api/ktt_chat/auto/reply/update',
    $s: true,
    $c: true
};
exports.n = {
    url: '/api/ktt_group/activity_feeds/query_for_customer_service',
    $s: true,
    $c: true,
    $e: true
};
exports.Q = {
    url: '/api/ktt_chat/conv_transfer/takeover_move_in_busy_conv',
    $e: true
};
exports.$ = {
    url: '/api/ktt_chat/conversation/list_order_for_chat',
    $c: true,
    $e: true
};
exports.a2 = {
    url: '/api/ktt_chat/conversation/quick_reply/query',
    $c: true,
    $e: true
};
exports.br = {
    url: '/api/ktt_chat/conversation/quick_reply/delete_message',
    $c: true,
    $e: true
};
exports.ax = {
    url: '/api/ktt_chat/conversation/quick_reply/create_group',
    $c: true,
    $e: true
};
exports.bs = {
    url: '/api/ktt_chat/conversation/quick_reply/create_message',
    $c: true,
    $e: true
};
exports.az = {
    url: '/api/ktt_chat/conversation/quick_reply/delete_group',
    $c: true,
    $e: true
};
exports.aw = {
    url: '/api/ktt_chat/conversation/quick_reply/update_group',
    $c: true,
    $e: true
};
exports.bt = {
    url: '/api/ktt_chat/conversation/quick_reply/update_message',
    $c: true,
    $e: true
};
exports.a3 = {
    url: '/api/ktt_chat/conversation/quick_reply/update_message/latest_used',
    $c: true,
    $e: true
};
exports._ = {
    url: '/api/ktt_chat/conversation/get_info',
    $c: true
};
exports.a1 = {
    url: '/api/ktt_chat/conversation/get_member_order',
    $c: true,
    $e: true
};
exports.bM = {
    url: '/api/ktt_gateway/message/notice/dialogue/list',
    $c: true,
    $e: true
};
exports.P = {
    url: '/api/ktt_chat/message/video/check',
    $c: true,
    $e: true
};
exports.a6 = {
    url: '/api/ktt_chat/cs_search/conversations',
    $s: true,
    $c: true,
    $e: true
};
exports.a9 = {
    url: '/api/ktt_chat/cs_search/conv_messages',
    $s: true,
    $c: true,
    $e: true
};
exports.a8 = {
    url: '/api/collection_activity/user/follow/list_following',
    $c: true
};
exports.a7 = {
    url: '/api/ktt_gateway/business/follow/common_search',
    $s: true,
    $e: true,
    $c: true
};
exports.Z = {
    url: '/api/score/is_score_available',
    $c: true,
    $e: true
};
exports.ac = {
    url: '/api/ktt_gateway/message/set_notice_account_switch',
    $c: true,
    $e: true
};
exports.Y = {
    url: '/api/ktt_group/live_show/query_user_live_show',
    $c: true,
    $e: true
};
exports.U = {
    url: '/api/prairie/chat/message/withdraw_message',
    $c: true,
    $e: true
};
exports.f = {
    url: '/api/ktt_gateway/ams/caption_train/page_query/chatroom_msg',
    $c: true,
    $e: true
};
exports.u = {
    url: '/api/ktt_gateway/ams/caption_train/update_last_read_msg_id',
    $c: true,
    $e: true
};
exports.g = {
    url: '/api/ktt_gateway/ams/caption_train/query/chatroom_msg',
    $c: true,
    $e: true
};
exports.q = {
    url: '/api/ktt_gameplay/star_leader/star_leader_qa/query',
    $c: true,
    $e: true
};
exports.aL = {
    url: '/api/ktt_order/customer/query/report_order_list',
    $c: true,
    $s: true
};
exports.aM = {
    url: '/api/ktt_order/business/search/report_order_list',
    $c: true,
    $s: true
};
exports.X = {
    url: '/api/ktt_gateway/user/local_life/query_user_role',
    $c: true,
    $s: true,
    $e: true
};
exports.av = {
    url: '/api/ktt_group/touliu/custom_ticket_authorize',
    $c: true,
    $s: true
};
exports.t = {
    getNowTime: function () {
        return Date.now();
    },
    getZeroTime: function (e, t, s) {
        if (void 0 === e) {
            e = 0;
        }
        if (void 0 === t) {
            t = 0;
        }
        if (void 0 === s) {
            s = 0;
        }
        var r = (0, o.cX)(new Date(this.getNowTime()));
        return (0, o.dA)(r.year, r.month, r.date, e, t, s);
    },
    formateDate(e, t) {
        var s = this.getZeroTime() / 1000;
        var r = s - 86400;
        var i = s - 172800;
        var c = s - 604800;
        if (e) {
            if (e > s) {
                return this.getFormateDate(1000 * e, 'hh:mm');
            }
            if (e > r) {
                return '昨天';
            }
            if (e > i) {
                return '前天';
            }
            if (e > c) {
                var a = (0, o.cX)(new Date(1000 * e)).day;
                return '星期' + '天一二三四五六'.charAt(a);
            }
            return this.getFormateDate(1000 * e, t);
        }
        return '';
    },
    getFormateDate: function (e, t) {
        e || (e = this.getNowTime());
        var s = (0, o.cX)(new Date(e));
        var r = s.year.toString();
        var i = ('0' + (s.month + 1)).slice(-2);
        var c = ('0' + s.date).slice(-2);
        var a = ('0' + s.hours).slice(-2);
        var _ = ('0' + s.minutes).slice(-2);
        var d = ('0' + s.seconds).slice(-2);
        return t
            ? t
                  .replace(/(Y+)/g, function (e, t) {
                      var s = e.length;
                      if (s) {
                          return r.slice(-s);
                      }
                  })
                  .replace(/(M+)/g, function (e) {
                      var t = e.length;
                      if (t) {
                          return i.slice(-t);
                      }
                  })
                  .replace(/(D+)/g, function (e) {
                      var t = e.length;
                      if (t) {
                          return c.slice(-t);
                      }
                  })
                  .replace(/(h+)/g, function (e) {
                      var t = e.length;
                      if (t) {
                          return a.slice(-t);
                      }
                  })
                  .replace(/(m+)/g, function (e) {
                      var t = e.length;
                      if (t) {
                          return _.slice(-t);
                      }
                  })
                  .replace(/(s+)/g, function (e) {
                      var t = e.length;
                      if (t) {
                          return d.slice(-t);
                      }
                  })
            : [r, i, c].join('/') + ' ' + a + ':' + _;
    },
    getTimeStamp(e, t) {
        this.msgQueue = t || [];
        for (var s = (0, o.dB)(e), r = 0, i = 0; i < e.length; i++) {
            var c = this.exceedTime(e, i);
            if (c) {
                s.splice(i + r, 0, {
                    content: this.formateDate(c),
                    type: 20,
                    direction: true,
                    ts: c
                });
                r++;
            }
            this.msgQueue.push(e[i]);
        }
        return s;
    },
    handleNewMsgImgSize(e, t) {
        var s = 280;
        if (e && 1 === e.type) {
            if (e.info.height > e.info.width) {
                if (e.info && e.info.height > s) {
                    var o = (s / e.info.height) * e.info.width;
                    e.info.height = s;
                    e.info.width = o;
                }
            } else if (e.info && e.info.width > s) {
                var r = (s / e.info.width) * e.info.height;
                e.info.height = r;
                e.info.width = s;
            }
        }
        return e;
    },
    exceedTime(e, t) {
        if (0 === this.msgQueue.length) {
            var s = e[t].message || e[t];
            return s.ts ? parseInt(s.ts) : new Date().getTime() / 1000;
        }
        var o = this.msgQueue[this.msgQueue.length - 1];
        var r = o.message || o;
        var i = e[t].message || e[t];
        var c = 0 === t ? r : e[t - 1].message || e[t - 1];
        var a = parseInt(i.ts);
        return a - parseInt(c.ts) > 180 && a;
    }
};
exports.as = {
    url: '/api/ktt_gateway/user/subscribe_code/create',
    $c: true,
    $s: true
};
exports.j = {
    url: '/api/ktt_gateway/user/subscribe_code/page_query',
    $e: true
};
exports.l = {
    url: '/api/ktt_gateway/user/subscribe_code/delete',
    $c: true,
    $e: true
};
exports.at = {
    url: '/api/ktt_gateway/user/subscribe_code/modify',
    $c: true,
    $s: true
};
exports.k = {
    url: '/api/ktt_gateway/user/subscribe_code/query',
    $c: true,
    $e: true
};
var l;
var u;
var y;
var h;
var x;
var m = [
    {
        id: 1,
        title: '离线自动回复',
        desc: '团员留言时，若消息接收人均不在聊天环境，则自动发送自动回复'
    },
    {
        id: 2,
        title: '首句欢迎语',
        desc: '有消息接收人在线时，本次会话距离上次用户发出会话时间超过2小时触发，每天每个用户上限为5次'
    }
];
var b = (exports.N = {
    NONE: 0,
    OFF: 1,
    ON: 2
});
var k =
    ((exports.O = (0, r.createSelector)(
        (e) => e.chatAutoReply.autoReplyInfo.sceneAutoReplyMap,
        (e) =>
            m.map((t) =>
                s(
                    s({}, t),
                    {},
                    {
                        replyStatus: (0, o.k)(e, t.id + '.replyStatus') || b.OFF
                    }
                )
            )
    )),
    (exports.v = (0, r.createSlice)({
        name: 'chatAutoReply',
        initialState: {
            autoReplyInfo: {},
            currentReplyInfo: {},
            needFetch: false
        },
        stale: true,
        reducers: {
            setAutoReplyInfo(e, t) {
                e.autoReplyInfo = t.payload;
            },
            setNeedFetch(e, t) {
                e.needFetch = t.payload;
            },
            setCurrentReplyInfo(e, t) {
                e.currentReplyInfo = t.payload;
            }
        }
    })));
exports.y = k.actions;
exports.E = (0, o.b$)({
    m: {
        showToast(e, t) {
            if (void 0 === e) {
                e = '';
            }
            if (void 0 === t) {
                t = false;
            }
            if (e) {
                (0, o.h)({
                    title: e,
                    icon: 'none'
                });
            }
            if (t) {
                this.backTimeOut = setTimeout(() => {
                    (0, o.dy)();
                }, 2500);
            }
        }
    }
});
exports.S = {
    AUTO_REPLY: 1,
    FIRST: 2
};
exports.F = {
    NONE: 0,
    OFF: 1,
    ON: 2
};
exports.al = {
    10001: '色情低俗',
    10002: '诱导欺诈',
    10003: '违法犯罪',
    10004: '骚扰',
    10005: '其他',
    10011: '未按约定时间发货',
    10012: '物流信息长时间不更新',
    10021: '商品破损',
    10022: '描述不符',
    10023: '三无产品',
    10024: '假货',
    10031: '团长承诺未履行',
    10041: '团长不同意退货退款',
    10042: '已退货团长未退款',
    20611: '未按约定时间发货',
    20612: '商家拒绝发货',
    20613: '少发/错发',
    20614: '物流信息长时间不更新',
    20621: '其他',
    20622: '其他',
    20631: '赠品承诺未履行',
    20632: '物流承诺未履行',
    20633: '其他',
    20641: '描述不符',
    20642: '商品破损',
    20643: '其他',
    30000: '其他',
    40000: '其他',
    40038: '售后问题',
    40282: '未按约定时间发货',
    40283: '物流长时间不更新',
    40284: '团长不同意退货退款',
    40285: '已退货团长未退款',
    40286: '商品破损',
    40287: '描述不符',
    40288: '三无产品',
    40289: '假货',
    40290: '承诺未履行',
    '-1': '其他'
};
(y = l || (exports.an = l = {}))[(y.C = 0)] = 'C';
y[(y.B = 1)] = 'B';
(function (e) {
    e[(e.PENDING = 0)] = 'PENDING';
    e[(e.FAIL = 1)] = 'FAIL';
    e[(e.SUCCESS = 2)] = 'SUCCESS';
})(u || (exports.ai = u = {}));
exports.ah = t(t(t({}, u.PENDING, '申诉中'), u.FAIL, '申诉失败'), u.SUCCESS, '申诉成功');
(function (e) {
    e[(e.PENDING = 0)] = 'PENDING';
    e[(e.PROCESSING = 1)] = 'PROCESSING';
    e[(e.COMPLETE = 2)] = 'COMPLETE';
})(h || (exports.ag = h = {}));
exports.ao = t(t(t({}, h.PENDING, '待团长处理'), h.PROCESSING, '团长处理中'), h.COMPLETE, '已完结');
(function (e) {
    e[(e.HANDLE = 1)] = 'HANDLE';
    e[(e.WITHDRAW = 2)] = 'WITHDRAW';
})(x || (exports.ap = x = {}));
exports.am = {
    listItem: '8211852',
    listHandleBtn: '8211853',
    detailCard: '8211895',
    detailCardB: '8211896',
    detailAppealBtn: '8211897',
    detailHandleBtn: '8211898',
    detailWithDrawBtn: '8211894'
};
exports.aR = {
    url: '/api/ktt/safe/complaint/advice/cancel',
    $c: true,
    $s: true
};
exports.aI = {
    url: '/api/ktt/safe/brand/complaint/query',
    $c: true,
    $s: true
};
exports.aJ = {
    url: '/api/ktt/safe/complaint/advice/complaint_reason/list',
    $c: true,
    $s: true
};
exports.aD = 200;
exports.aE = 10;
var g = [
    {
        code: 1,
        subType: '色情低俗'
    },
    {
        code: 2,
        subType: '诱导欺诈'
    },
    {
        code: 3,
        subType: '违法犯罪'
    },
    {
        code: 4,
        subType: '骚扰'
    },
    {
        code: 5,
        subType: '其他'
    }
];
var w = (exports.aF = {
    INFRINGEMENT: 0
});
var v = (exports.aG = {
    SERVICE_COMPLAINT: 0,
    FUNCTION_ABNORMALITY: 1,
    NEW_FEATURE_SUGGESTIONS: 2,
    REPORT_VIOLATION: 3
});
var f = (exports.aH = [
    {
        id: w.INFRINGEMENT,
        code: -1,
        title: '侵权投诉',
        desc: '向平台投诉团长或商品侵权的问题'
    },
    {
        code: v.SERVICE_COMPLAINT,
        title: '服务投诉',
        desc: '向平台投诉团长或商品的问题',
        allowOrderSelect: true,
        pageText: {
            pageTitle: '服务投诉',
            typeKeyWord: '投诉',
            descTitle: '投诉内容',
            descPlaceholder: '输入10字以上的投诉内容，详细描述团长或商品给你带来的问题，以便我们为你提供更好的帮助'
        }
    },
    {
        code: v.FUNCTION_ABNORMALITY,
        title: '功能异常',
        desc: '向开发者反馈快团团的异常问题',
        pageText: {
            pageTitle: '功能异常',
            descTitle: '反馈内容',
            descPlaceholder: '输入10字以上的反馈内容，以便我们为你提供更好的服务'
        }
    },
    {
        code: v.NEW_FEATURE_SUGGESTIONS,
        title: '新功能建议',
        desc: '向开发者反馈你对快团团的相关建议',
        pageText: {
            pageTitle: '新功能建议',
            descTitle: '建议内容',
            descPlaceholder: '输入10字以上的建议内容，以便我们为你提供更好的服务'
        }
    },
    {
        code: v.REPORT_VIOLATION,
        title: '违规举报',
        desc: '若遇色情、暴力、诈骗、骚扰、违法犯罪等情况，可向平台举报',
        allowOrderSelect: true,
        pageText: {
            pageTitle: '违规举报',
            typeKeyWord: '举报',
            descTitle: '举报类型及内容',
            descPlaceholder: '输入10字以上的违规举报内容，详细描述团长或商品给你带来的问题，以便我们为你提供更好的帮助'
        },
        subTypes: g
    }
]);
exports.aO = f.reduce((e, t) => ((e[t.code] = t.title), e), {});
exports.aP = g.reduce((e, t) => ((e[t.code] = t.subType), e), {});
exports.b8 = {
    url: '/api/ktt_vip/point_mall/business/query_rule_and_prize',
    $c: true,
    $s: true
};
exports.bh = {
    url: '/api/ktt_vip/point_mall/business/preview',
    $c: true,
    $s: true
};
exports.bi = {
    url: '/api/ktt_vip/point_mall/business/modify',
    $c: true,
    $s: true
};
exports.bc = {
    url: '/api/ktt_vip/point_mall/business/modify_prize',
    $c: true,
    $s: true
};
exports.be = {
    url: '/api/ktt_vip/point_mall/business/create_prize',
    $c: true,
    $s: true
};
exports.bb = {
    url: '/api/ktt_vip/point_mall/business/delete_prize',
    $c: true,
    $s: true
};
exports.ba = {
    url: '/api/ktt_vip/point_mall/business/stop',
    $c: true,
    $s: true
};
exports.bg = {
    url: '/api/ktt_vip/point_mall/business/open',
    $c: true,
    $s: true
};
exports.b9 = function (e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, o.b)(
        s(
            {
                url: '/api/ktt_vip/point_mall/business/query_default_config',
                $c: true,
                $s: true
            },
            e
        )
    );
};
exports.bf = {
    url: '/api/ktt_vip/point_mall/business/save_express',
    $c: true,
    $s: true
};
var $ = (exports.b0 = {
    CASH: 1,
    DISCOUNT: 2,
    GOODS: 3
});
var S =
    ((exports.b1 = t(t(t({}, $.CASH, '无门槛券'), $.DISCOUNT, '满减券'), $.GOODS, '实物商品')),
    (exports.b7 = {
        OPEN: 1,
        CLOSE: 2,
        PREVIEW: 3
    }),
    (exports.bj = {
        shareAfterOrderPoint: 'https://promotion.pddpic.com/promo/ktt/wx/bcda.png.slim.png'
    }),
    (e) => {
        var { prizeType: t, couponAmount: s, couponThreshold: o } = e;
        if (t === $.CASH) {
            if (s < 1 || s > 1000000) {
                return '优惠金额需为0.01-10000以内的数字';
            }
        } else if (t === $.DISCOUNT) {
            if (o < 1 || o > 9999900) {
                return '满减券的使用门槛需为0.01-99999以内的数字';
            }
            if (s < 1 || s > 1000000) {
                return '满减券的立减金额需为0.01-10000以内的数字';
            }
            if (o <= s) {
                return '满减券的立减金额需要小于使用门槛';
            }
        }
    });
var T = (e) => {
    var { costPoints: t } = e;
    return t || 0 === t || '' === t ? (t < 1 || t > 999999 || '' === t ? '兑换所需积分需为1-999999以内的整数' : void 0) : '请正确设置兑换所需积分';
};
var E = (e) => {
    var { availablePeriod: t } = e;
    return t || 0 === t || '' === t ? (t < 1 || t > 30 || '' === t ? '为激励下单，使用期限需在30天之内' : void 0) : '请正确设置使用期限';
};
var C = (e) => {
    var { prizeQuantity: t } = e;
    return t || 0 === t || '' === t ? (t < 1 || t > 99999 || '' === t ? '单个奖品上架数量需为1-99999以内的整数' : void 0) : '请正确设置上架数量';
};
var R =
    ((exports.bG = 'https://api.pinduoduo.com'),
    (exports.by = {
        PicEn: 1,
        Arith: 2,
        PicCn: 3,
        Select: 11,
        Slider: 22,
        SliderV2: 23,
        SliderV3: 24,
        Jigsaw: 41,
        Cn3d: 51,
        Gesture: 61,
        RotateSlider: 71,
        Compose: 81,
        Question: 101
    }),
    (exports.bJ = {
        TryAgain: 3002
    }));
var O =
    ((exports.bF = t(
        t(
            t(
                t(
                    t(
                        t(
                            t(
                                {
                                    1000: '验证时间过长，请重试',
                                    1001: '验证时间过长，请重试',
                                    1002: '系统检测到您的行为有风险，请稍后重试',
                                    1005: '验证失败次数过多，请稍后重试',
                                    3001: '系统繁忙，请稍后重试'
                                },
                                R.NotPassed,
                                '验证失败，请重新验证'
                            ),
                            4000,
                            '网络异常，请稍后重试'
                        ),
                        3003,
                        '回答次数已达上限，请30分钟后重试'
                    ),
                    3013,
                    '安全验证未通过，为了保障账号安全，请30分钟后重试'
                ),
                3011,
                '网络异常，请稍后重试'
            ),
            3012,
            '网络异常，请稍后重试'
        ),
        3000000,
        '网络异常，请稍后重试'
    )),
    (exports.bE = {
        1000: '验证时间过长，请重试',
        1001: '验证时间过长，请重试',
        1002: '系统繁忙，请稍后重试',
        1004: '系统繁忙，请稍后重试',
        3000: '系统繁忙，请稍后重试',
        4000: '网络异常，请稍后重试'
    }),
    (exports.bw = 'bN3%cH2$H1@*jCo$'));
var I = (exports.bx = 'gl3-w^dN)3#h6E1%');
exports.bn = (e) => {
    if (!e && 0 !== e) {
        return '请正确设置打卡团长主页积分获取规则';
    }
};
exports.bk = (e) => (e || 0 === e || '' === e ? (e < 1 || e > 9999 || '' === e ? '每消费1元获得的积分需为1-9999以内的整数' : void 0) : '请正确设置团员购物积分获取规则');
exports.bp = (e) => {
    if (!e && 0 !== e) {
        return '请正确设置跟团后分享至群聊积分获取规则';
    }
};
exports.bo = (e) => {
    if (!e && 0 !== e) {
        return '请正确设置收货后晒单积分获取规则';
    }
};
exports.bl = (e) => (e || 0 === e || '' === e ? (e < 1 || e > 9999 || '' === e ? '首次订阅获得的积分需为1-9999以内的整数' : void 0) : '请正确设置团员订阅积分获取规则');
exports.bm = (e) => (e || 0 === e || '' === e ? (e < 1 || e > 100 || '' === e ? '兑换次数上限需为1-100以内的整数' : void 0) : '请正确设置团员积分兑换规则');
exports.bd = (e) => C(e) || E(e) || T(e) || S(e);
exports.b3 = C;
exports.b4 = E;
exports.b5 = T;
exports.b2 = S;
var N = null;
var D = 0;
var A = 0;
function P() {
    if (!N) {
        try {
            N = uni.getSystemInfoSync();
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
            N = null;
        }
    }
    return N;
}
var L = null;
