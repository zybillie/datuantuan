Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.M = exports.L = exports.K = exports.J = exports.I = exports.H = exports.G = exports.F = exports.E = exports.D = exports.C = exports.B = exports.A = void 0;
exports.N = function (t) {
    if (void 0 === t) {
        t = {};
    }
    return (0, r.b)(
        i(
            i(
                {
                    url: '/api/ktt/customer/create_follow_relation'
                },
                t
            ),
            {},
            {
                $e: true,
                pathParam: true
            }
        )
    );
};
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
    exports.g =
    exports.f =
    exports.e =
    exports.d =
    exports.c =
    exports.b =
    exports.a =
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
        void 0;
exports.w = function (t, e) {
    return (e || []).reduce((e, i) => (t >= i && (e = i), e), 0) || e[0];
};
exports.z = exports.y = exports.x = void 0;
var t = require('../@babel/runtime/y');
var e = require('../@babel/runtime/a');
var i = require('../@babel/runtime/w');
var r = require('../c');
require('../n/bh/a');
var o;
var n;
var s;
var a = require('./$/m1');
var u = require('./$/m2');
var l = require('./$/jh');
var c = require('./$/i7');
var d = ['url', 'etag'];
exports.c = {
    url: '/api/ktt_group/live_show/query_live_show_config',
    $c: true
};
exports.d = {
    url: '/api/ktt_group/live_show/create_live_show_config',
    $c: true
};
exports.m = {
    url: '/api/ktt_group/live_show/modify_live_show_config',
    $c: true
};
exports.T = {
    url: '/api/ktt_group/live_show/query_live_show_summary',
    $c: true
};
exports.U = {
    url: '/api/ktt_group/live_show/query_live_show_list',
    $c: true
};
exports.q = {
    url: '/api/ktt_group/activity_feeds/query_end_live_show_activity_feeds',
    $c: true
};
exports.R = {
    url: '/api/ktt_group/live_show/query_user_live_show',
    $c: true
};
exports.L = {
    LEFT_RIGHT: 0,
    UP_DOWN: 1
};
exports.b = {
    UN_START: 0,
    LIVING: 1,
    END: 2
};
exports.M = 50;
exports.t = {
    ALL: 0,
    HELP_SELL: 1,
    NORMAL_CUSTOME: 2,
    SELF: 3
};
exports.E = [5, 15, 30, 45, 60, 75, 90, 120, 150, 180];
exports.A = [5, 15, 30, 50, 100, 300, 500, 1000, 3000, 5000, 8000, 10000, 20000];
exports.p = {
    page_sn: 54438,
    page_name: 'tuan_live_anchor'
};
exports.H = {
    page_sn: 54355,
    page_name: 'tuan_live_user'
};
exports.S = {
    page_sn: '106187',
    page_name: 'ktt_live_tool'
};
exports.a = {
    page_sn: '106188',
    page_name: 'ktt_create_and_modify_live'
};
exports.C = {
    page_sn: '106189',
    page_name: 'ktt_choose_group_goods'
};
exports.G = {
    page_sn: '106190',
    page_name: 'ktt_group_array_style'
};
exports.X = {
    page_sn: '121423',
    page_name: 'ktt_video_editor'
};
exports.e = {
    page_sn: '121422',
    page_name: 'ktt_create_video'
};
exports.W = {
    page_sn: '123118',
    page_name: 'ktt_video_back_play'
};
exports.g = {
    page_sn: 128553,
    page_name: 'ktt_live_audience_stat'
};
exports.h = {
    page_sn: 129563,
    page_name: 'ktt_live_broadcast_preview'
};
exports.V = {
    page_sn: '144883',
    page_name: 'ktt_set_bussiness_address'
};
exports.r = [
    {
        backgroundImage: (0, r.u)('wx/894b'),
        index: 0,
        l0: 6,
        l1: 7,
        l2: 6,
        l3: 7,
        l4: 6
    },
    {
        backgroundImage: (0, r.u)('wx/1ff9'),
        index: 1,
        l0: 5,
        l1: 7,
        l2: 6,
        l3: 7,
        l4: 6
    },
    {
        backgroundImage: (0, r.u)('wx/2648'),
        index: 2,
        l0: 5,
        l1: 7,
        l2: 7,
        l3: 7,
        l4: 7
    },
    {
        backgroundImage: (0, r.u)('wx/49cb'),
        index: 3,
        l0: 6,
        l1: 7,
        l2: 7,
        l3: 7,
        l4: 7
    },
    {
        backgroundImage: (0, r.u)('wx/7729'),
        index: 4,
        l0: 6,
        l1: 7,
        l2: 7,
        l3: 7,
        l4: 7
    },
    {
        backgroundImage: (0, r.u)('wx/22b9'),
        index: 5,
        l0: 6,
        l1: 7,
        l2: 7,
        l3: 7,
        l4: 7
    }
];
exports.J = {
    SUBSCIRBE: 0,
    SHARE: 1
};
exports.i = 1800000;
exports.P = {
    OBS: 1,
    WXAPP: 2
};
exports.f = (t) => {
    var {
        eventType: e,
        viewDuration: o,
        needSubscribe: n,
        couponAmount: s,
        couponThreshold: a,
        totalNum: u,
        sendNum: l,
        couponPeriod: c,
        title: d,
        createdTime: h,
        status: p
    } = t || {};
    return i(
        i({}, t),
        {},
        {
            isNormal: 38 === e,
            viewDuration: Math.round(o / 60),
            needSubscribe: n,
            couponAmount: s,
            couponThreshold: a,
            totalNum: u,
            sendNum: l,
            couponPeriod: c,
            title: d,
            createdTime: h ? r.N.formatTime(h / 1000, 'YYYY/MM/dd hh:mm') : '',
            isUsing: 0 === p,
            isEnd: 1 === p,
            isReceived: 2 === p
        }
    );
};
(s = o || (o = {}))[(s.B_END_OMS = 0)] = 'B_END_OMS';
(function (t) {
    t[(t.Normal = 0)] = 'Normal';
    t[(t.Multipart = 1)] = 'Multipart';
})(n || (n = {}));
var h = {
    CODE: 0,
    MSG: ''
};
var p = {
    CODE: 2,
    MSG: 'upload file is not set.'
};
var f = {
    CODE: 4,
    MSG: 'get signature failed.'
};
var g = {
    CODE: 15,
    MSG: 'multipart init request failed.'
};
var v = {
    CODE: 16,
    MSG: 'multipart upload request failed.'
};
var _ = {
    CODE: 17,
    MSG: 'multipart complete request failed.'
};
var m = {
    CODE: 19,
    MSG: 'scene is not set yet.'
};
var b = {
    CODE: 25,
    MSG: 'image upload failed.'
};
var y = {
    CODE: 27,
    MSG: 'file upload failed.'
};
var x = {
    CODE: 31,
    MSG: 'split file failed, make sure proper file is set.'
};
var w = {
    CODE: 32,
    MSG: 'retry count should in range of [0, 2].'
};
var S = {
    CODE: 33,
    MSG: 'concurrency number should in range of [1, 10].'
};
var k = {
    B_END_OMS: {
        endpoint: {
            test: 'testing.hutaojie.com',
            prod: 'indv-mms.pinduoduo.com'
        },
        uploadPath: {
            image: '/v3/store_image',
            file: '/general_file',
            multipart: {
                init: '/api/galerie/cos_large_file/upload_init',
                upload: '/api/galerie/cos_large_file/upload_part',
                complete: '/api/galerie/cos_large_file/upload_complete'
            }
        },
        uploadHost: {
            test: 'file.hutaojie.com',
            prod: 'file.pinduoduo.com'
        },
        path: '/galerie/business/get_signature',
        tokenName: 'PASSID'
    }
};
function N(t, e) {
    var i = [];
    var r = 0;
    var o = t.charCodeAt(e);
    o < 128
        ? (i[r++] = o)
        : o < 2048
        ? ((i[r++] = (o >> 6) | 192), (i[r++] = (63 & o) | 128))
        : 55296 == (64512 & o) && e + 1 < t.length && 56320 == (64512 & t.charCodeAt(e + 1))
        ? ((o = 65536 + ((1023 & o) << 10) + (1023 & t.charCodeAt(++e))),
          (i[r++] = (o >> 18) | 240),
          (i[r++] = ((o >> 12) & 63) | 128),
          (i[r++] = ((o >> 6) & 63) | 128),
          (i[r++] = (63 & o) | 128))
        : ((i[r++] = (o >> 12) | 224), (i[r++] = ((o >> 6) & 63) | 128), (i[r++] = (63 & o) | 128));
    return i;
}
function T(t) {
    for (var e = [], i = 0; i < t.length; i++) {
        e.push(...N(t, i));
        if (t.codePointAt(i) > 65535) {
            i++;
        }
    }
    return e;
}
var P = function (t, e, i) {
    if (void 0 === e) {
        e = null;
    }
    if (void 0 === i) {
        i = h;
    }
    return {
        success: t,
        result: e,
        errorCode: i.CODE,
        errorMsg: i.MSG
    };
};
var C = (t) => {
    if ('object' != typeof t || null === t) {
        return false;
    }
    var e = Object.keys(t);
    return !!(e.includes('success') && e.includes('result') && e.includes('errorCode') && e.includes('errorMsg'));
};
var E = (t) => (t ? 1048576 * t : 0);
class D {
    constructor(t, e) {
        this.max = t;
        this.fn = e;
        this.pool = [];
        this.requests = [];
        this.executedPool = [];
        this.fullfilled = false;
        this.index = 0;
        this.results = [];
    }
    start(t) {
        for (this.requests = t; this.pool.length < this.max; ) {
            this.setTask(this.requests.shift(), this.index++);
        }
        return new Promise((t, e) => {
            this.reject = e;
            this.resolve = t;
            this.run(Promise.race(this.pool));
        });
    }
    run(t) {
        this.fullfilled ||
            t.then(() => {
                this.setTask(this.requests.shift(), this.index++);
                0 === this.pool.length ? ((this.fullfilled = true), this.resolve(this.results)) : this.run(Promise.race(this.pool));
            });
    }
    setTask(t, e) {
        if (t) {
            this.executedPool.push(t);
            var i = this.fn(t, e);
            this.pool.push(i);
            i.then((t) => {
                this.results[e] = t;
                this.pool.splice(this.pool.indexOf(i), 1);
            }).catch((t) => {
                this.fullfilled = true;
                this.reject(t);
            });
        }
    }
}
var q;
var O = {
    avi: 'video/x-msvideo',
    flv: 'video/x-flv',
    webm: 'video/webm',
    mov: 'video/quicktime',
    mp4: 'video/mp4'
};
function R(t) {
    var e = t.lastIndexOf('.');
    return O[t.substr(e + 1)] || 'application/octet-stream';
}
function U(t, e, i, r) {
    var o = '';
    var n = !!r;
    o += t + '\r\n';
    o += 'Content-Disposition: form-data; name="' + e + '"';
    n ? ((o += '; filename="' + r + '"\r\n'), (o += 'Content-Type: ' + R(r) + '\r\n\r\n')) : ((o += '\r\n\r\n'), (o += i));
    var s = [];
    s.push(...T(o));
    if (n) {
        var a = new Uint8Array(i);
        s = s.concat(Array.prototype.slice.call(a));
    }
    s.push(...T('\r'));
    s.push(...T('\n'));
    return s;
}
function I() {
    var t = uni.getFileSystemManager();
    var e = {};
    var i = [];
    this.append = (t, i) => ((e[t] = i), true);
    this.appendBuffer = function (t, e, r, o) {
        return !(
            Object.prototype.toString.call(e).indexOf('ArrayBuffer') < 0 ||
            (o ||
                (o = (function (t) {
                    var e = t.lastIndexOf('/');
                    return t.substr(e + 1);
                })(r)),
            i.push({
                name: t,
                buffer: e,
                fileName: o
            }),
            0)
        );
    };
    this.appendFile = (e, i, r) => {
        var o = t.readFileSync(i);
        return this.appendBuffer(e, o, i, r);
    };
    this.getData = () =>
        (function (t, e) {
            var i =
                'wxmpFormBoundary' +
                (function () {
                    for (var t = '', e = 0; e < 17; e++) {
                        var i = Math.floor(62 * Math.random());
                        t += i <= 9 ? '' + i : i <= 35 ? String.fromCharCode(i + 55) : String.fromCharCode(i + 61);
                    }
                    return t;
                })();
            var r = '--' + i;
            var o = r + '--';
            var n = [];
            if (t && '[object Object]' === Object.prototype.toString.call(t)) {
                for (var s in t) {
                    n = n.concat(U(r, s, t[s]));
                }
            }
            if (e && '[object Array]' === Object.prototype.toString.call(e)) {
                for (var a in e) {
                    var u = e[a];
                    n = n.concat(U(r, u.name, u.buffer, u.fileName));
                }
            }
            var l = [];
            l.push(...T(o));
            n = n.concat(l);
            return {
                contentType: 'multipart/form-data; boundary=' + i,
                buffer: new Uint8Array(n).buffer
            };
        })(e, i);
}
!(function (t) {
    t[(t.NORMAL_REQUEST = 1)] = 'NORMAL_REQUEST';
    t[(t.UPLOAD_REQUEST = 2)] = 'UPLOAD_REQUEST';
    t[(t.UPLOAD_FILE = 3)] = 'UPLOAD_FILE';
})(q || (q = {}));
class M {
    constructor(t, e) {
        this._timeout = 30000;
        this._url = '';
        this._header = {};
        this._field = {};
        this._maxRetryCount = 0;
        this._retryCount = 0;
        this._attach = [];
        this._data = {};
        this._isRequest = q.NORMAL_REQUEST;
        this._method = 'POST';
        this._retryCallback = () => true;
        this._requestTask = null;
        if (e) {
            this._url = e;
        }
        if (t) {
            this._method = t;
        }
    }
    timeout(t) {
        this._timeout = t;
        return this;
    }
    post(t) {
        return new M('POST', t);
    }
    set(t) {
        Object.assign(this._header, t);
        return this;
    }
    send(t) {
        Object.assign(this._data, t);
        this._isRequest = q.NORMAL_REQUEST;
        return this;
    }
    field(t) {
        return null !== (e = t) && 'object' == typeof e ? (Object.assign(this._field, t), this) : this;
        var e;
    }
    retry(t, e) {
        this._maxRetryCount = t;
        if (e) {
            this._retryCallback = e;
        }
        return this;
    }
    attach(t, e, i) {
        this._attach = [t, i, e];
        this._isRequest = i ? q.UPLOAD_REQUEST : q.UPLOAD_FILE;
        return this;
    }
    abort() {
        if (this._requestTask) {
            try {
                this._requestTask.abort();
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                console.error(t);
            }
            this._requestTask = null;
        }
    }
    _shouldRetry(t, e) {
        if (!this._maxRetryCount || this._retryCount++ >= this._maxRetryCount) {
            return false;
        }
        if (this._retryCallback) {
            try {
                return !!this._retryCallback(t, e);
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                console.error(t);
            }
        }
        return false;
    }
    callback(t, e) {
        var that = this;
        return (0, r.A)(function () {
            var o = false;
            return (0, r.f)(
                (0, r.d)(
                    function () {
                        if (that._shouldRetry(t, e)) {
                            return (0, r.f)(that.end(), function (t) {
                                o = true;
                                return t;
                            });
                        }
                    },
                    function (i) {
                        return o ? i : (0, r.f)(Promise.reject(t || e));
                    }
                )
            );
        });
    }
    end() {
        var that = this;
        return (0, r.A)(function () {
            return (0, r.f)(
                new Promise((e, r) => {
                    var o = getApp().globalData.$antiSdk;
                    if (that._isRequest === q.NORMAL_REQUEST) {
                        var n = o.messageDepacketize && o.messageDepacketize();
                        return (that._requestTask = uni.request({
                            url: that._url,
                            method: that._method,
                            header: i(
                                i({}, that._header),
                                {},
                                {
                                    'anti-content': n
                                }
                            ),
                            data: i(
                                i({}, that._data),
                                {},
                                {
                                    anti_content: n
                                }
                            ),
                            timeout: that._timeout,
                            success: (i) => {
                                var { data: o, statusCode: n } = i;
                                if (n >= 200 && n < 300) {
                                    return e({
                                        body: o
                                    });
                                }
                                that.callback(null, {
                                    body: o
                                }).then(e, r);
                            },
                            fail: (i) => {
                                that.callback(i).then(e, r);
                            }
                        }));
                    }
                    if (that._isRequest === q.UPLOAD_REQUEST) {
                        var s = new I();
                        var [a, u, l] = that._attach;
                        s.appendBuffer(a, u, l);
                        Object.keys(that._field).forEach((e) => {
                            s.append(e, that._field[e]);
                        });
                        var c = s.getData();
                        return (that._requestTask = uni.request({
                            url: that._url,
                            header: i(
                                i({}, that._header),
                                {},
                                {
                                    'content-type': c.contentType
                                }
                            ),
                            timeout: that._timeout,
                            method: that._method,
                            data: c.buffer,
                            success: (i) => {
                                var { data: o, statusCode: n } = i;
                                if (n >= 200 && n < 300) {
                                    return e({
                                        body: o
                                    });
                                }
                                that.callback(null, {
                                    body: o
                                }).then(e, r);
                            },
                            fail: (i) => {
                                that.callback(i).then(e, r);
                            }
                        }));
                    }
                    if (that._isRequest === q.UPLOAD_FILE) {
                        return (that._requestTask = uni.uploadFile({
                            url: that._url,
                            filePath: that._attach[2],
                            timeout: that._timeout,
                            name: that._attach[0],
                            formData: that._field,
                            success: (i) => {
                                var { data: o, statusCode: n } = i;
                                var s = o;
                                try {
                                    s = JSON.parse(o);
                                } catch (t) {
                                    console.log('CatchClause', t);
                                    console.log('CatchClause', t);
                                    s = o;
                                }
                                if (n >= 200 && n < 300) {
                                    return e({
                                        body: s
                                    });
                                }
                                that.callback(null, {
                                    body: s
                                }).then(e, r);
                            },
                            fail: (i) => {
                                that.callback(i).then(e, r);
                            }
                        }));
                    }
                })
            );
        });
    }
}
Object.defineProperty(M.prototype, 'then', {
    get: () =>
        (0, r._)(function (t, e) {
            return this.end().then(t, e);
        })
});
var A = new (class {
    agent() {
        return new M();
    }
})();
class L {
    constructor(t) {
        var { client: e, agent: i } = t;
        this.fileData = null;
        this.filePath = '';
        this.fileSize = 0;
        this.signature = void 0;
        this.request = null;
        this.client = e;
        this.globalConfig = e.config;
        this.agent = i;
    }
    setData(t) {
        this.fileData = t;
        return this;
    }
    setFilePath(t, e) {
        this.filePath = t;
        this.fileSize = e;
        return this;
    }
    readChunk(t, e) {
        var that = this;
        return (0, r.A)(function () {
            return (0, r.f)(
                new Promise((r, o) => {
                    uni.getFileSystemManager().readFile({
                        filePath: that.filePath,
                        position: t,
                        length: e,
                        success: (t) => {
                            var { data: e } = t;
                            return r(e);
                        },
                        fail: (t) => o(P(false, t, x))
                    });
                })
            );
        });
    }
}
class z extends L {
    constructor() {
        super(...arguments);
        this.uploadType = n.Normal;
        this.partRequestPool = null;
        this.partCompleteRequest = null;
        this.aborted = false;
        this.activePartRequests = new Set();
    }
    buildNormalRequest() {
        this.request = this.agent.post(this.globalConfig.uploadUrl.file).timeout(600000).attach('file', this.filePath);
        if (this.contentType) {
            this.request.field({
                content_type: this.contentType
            });
        }
    }
    buildInitRequest() {
        if (this.globalConfig.retryCount > 2 || this.globalConfig.retryCount < 0) {
            throw P(false, null, w);
        }
        if (this.globalConfig.concurrency > 10 || this.globalConfig.concurrency < 1) {
            throw P(false, null, S);
        }
        this.request = this.agent.post(this.globalConfig.uploadUrl.multiInit);
        if (this.contentType) {
            this.request.send({
                content_type: this.contentType
            });
        }
    }
    normalUpload() {
        var that = this;
        return (0, r.A)(function () {
            var e;
            var o;
            var n;
            var s;
            var a;
            return (0, r.f)(
                (0, r.o)(
                    function () {
                        that.buildNormalRequest();
                        return (0, r.d)(
                            function () {
                                if (!that.signature) {
                                    return (0, r.f)(that.client.getSignature('file'), function (e) {
                                        that.signature = e;
                                    });
                                }
                            },
                            function () {
                                return (0, r.f)(
                                    that.request.field({
                                        sign: that.signature
                                    }),
                                    function (r) {
                                        if (null === (e = null == r ? void 0 : r.body) || void 0 === e ? void 0 : e.url) {
                                            return (null === (o = null == r ? void 0 : r.body) || void 0 === o ? void 0 : o.md5)
                                                ? {
                                                      url: null === (n = null == r ? void 0 : r.body) || void 0 === n ? void 0 : n.url,
                                                      etag: null === (s = null == r ? void 0 : r.body) || void 0 === s ? void 0 : s.md5,
                                                      size: that.fileSize
                                                  }
                                                : i(
                                                      i({}, null == r ? void 0 : r.body),
                                                      {},
                                                      {
                                                          size: that.fileSize
                                                      }
                                                  );
                                        }
                                        throw P(false, (null == r ? void 0 : r.body) || r, y);
                                    }
                                );
                            }
                        );
                    },
                    function (t) {
                        return (0, r.f)(
                            Promise.reject(
                                C(t) ? t : P(false, (null == t ? void 0 : t.body) || (null === (a = null == t ? void 0 : t.response) || void 0 === a ? void 0 : a.body) || t, y)
                            )
                        );
                    }
                )
            );
        });
    }
    build() {
        var that = this;
        return (0, r.A)(function () {
            var e = false;
            that.aborted = false;
            return (0, r.f)(
                (0, r.d)(
                    function () {
                        if (!that.fileData && !that.filePath) {
                            return (0, r.f)(Promise.reject(P(false, null, p)), function (t) {
                                e = true;
                                return t;
                            });
                        }
                    },
                    function (i) {
                        var o = false;
                        return e
                            ? i
                            : (0, r.d)(
                                  function () {
                                      if (!that.fileSize) {
                                          return (0, r.f)(Promise.reject(P(false, null, p)), function (t) {
                                              o = true;
                                              return t;
                                          });
                                      }
                                  },
                                  function (e) {
                                      return o
                                          ? e
                                          : (that.fileSize >= that.globalConfig.minSizeOfSplitUpload && (that.uploadType = n.Multipart),
                                            that.uploadType === n.Normal ? (0, r.f)(that.normalUpload()) : (0, r.f)(that.multipartUpload()));
                                  }
                              );
                    }
                )
            );
        });
    }
    multipartUpload() {
        var that = this;
        return (0, r.A)(function () {
            var e;
            return (0, r.f)(
                (0, a._)(
                    function () {
                        return (0, r.o)(
                            function () {
                                return (0, r.f)(that.doPartInitRequest(), function (e) {
                                    return (0, r.f)(that.withTotalTimeout(that.doPartUploadRequest(e)), function (i) {
                                        var [o] = i;
                                        var n = o.reduce((t, e) => {
                                            var i;
                                            return t + (null !== (i = e.partLength) && void 0 !== i ? i : 0);
                                        }, 0);
                                        if (n !== that.fileSize) {
                                            throw P(false, null, {
                                                CODE: 18,
                                                MSG: 'check multipart upload size failed. expect ' + that.fileSize + ' and get ' + n + '.'
                                            });
                                        }
                                        return (0, r.f)(that.doPartCompleteRequest(e, n), function (t) {
                                            t.partDetails = o;
                                            t.size = n;
                                            return t;
                                        });
                                    });
                                });
                            },
                            function (t) {
                                return (0, r.f)(
                                    Promise.reject(
                                        C(t)
                                            ? t
                                            : P(false, (null == t ? void 0 : t.body) || (null === (e = null == t ? void 0 : t.response) || void 0 === e ? void 0 : e.body) || t, v)
                                    )
                                );
                            }
                        );
                    },
                    function (e, i) {
                        that.partRequestPool = null;
                        return (0, u._)(e, i);
                    }
                )
            );
        });
    }
    abortInFlightParts() {
        this.aborted = true;
        this.activePartRequests.forEach((t) => {
            t.abort();
        });
        this.activePartRequests.clear();
    }
    withTotalTimeout(t) {
        var that = this;
        return (0, r.A)(function () {
            var i;
            var o = new Promise((t, r) => {
                i = setTimeout(() => {
                    that.abortInFlightParts();
                    r(
                        P(false, null, {
                            CODE: v.CODE,
                            MSG: v.MSG + ' 分片上传总耗时超过 15 分钟'
                        })
                    );
                }, 900000);
            });
            return (0, r.f)(
                (0, a._)(
                    function () {
                        return (0, r.f)(Promise.race([t, o]));
                    },
                    function (t, e) {
                        if (i) {
                            clearTimeout(i);
                        }
                        return (0, u._)(t, e);
                    }
                )
            );
        });
    }
    doPartInitRequest() {
        var that = this;
        return (0, r.A)(function () {
            var e;
            that.buildInitRequest();
            return (0, r.f)(
                (0, r.d)(
                    function () {
                        if (!that.signature) {
                            return (0, r.f)(that.client.getSignature('file'), function (e) {
                                that.signature = e;
                            });
                        }
                    },
                    function () {
                        return (0, r.f)(
                            that.request.send({
                                upload_sign: that.signature
                            }),
                            function (i) {
                                if (null === (e = null == i ? void 0 : i.body) || void 0 === e ? void 0 : e.success) {
                                    return that.signature;
                                }
                                throw P(false, (null == i ? void 0 : i.body) || i, g);
                            }
                        );
                    }
                )
            );
        });
    }
    doPartUploadRequest(t) {
        var that = this;
        return (0, r.A)(function () {
            for (var i = that.globalConfig.chunkSize, o = Math.ceil(that.fileSize / i), n = [], s = 1; s <= o; s++) {
                var l = (s - 1) * i;
                n.push({
                    partNum: s,
                    position: l,
                    length: Math.min(i, that.fileSize - l)
                });
            }
            var c = (0, r._)(function (i) {
                var o;
                if (that.aborted) {
                    throw P(false, null, v);
                }
                return (0, r.o)(
                    function () {
                        var n = that.fileData;
                        return (0, r.f)(
                            n ? that.fileData.slice(i.position, i.position + i.length) : that.readChunk(i.position, i.length),
                            function (n) {
                                if (that.aborted) {
                                    throw P(false, null, v);
                                }
                                if (n.byteLength !== i.length) {
                                    throw P(false, null, {
                                        CODE: v.CODE,
                                        MSG: v.MSG + ' expect ' + i.length + ' and get ' + n.byteLength + '.'
                                    });
                                }
                                var s = that.agent
                                    .post(that.globalConfig.uploadUrl.multiUpload)
                                    .timeout(180000)
                                    .field({
                                        upload_sign: t
                                    })
                                    .field({
                                        total_part_num: 1
                                    })
                                    .field({
                                        part_num1: i.partNum
                                    })
                                    .attach('part_file1', that.filePath, n)
                                    .retry(that.globalConfig.retryCount, (t, i) => {
                                        var r;
                                        return !(
                                            that.aborted ||
                                            ((null === (r = null == i ? void 0 : i.body) || void 0 === r ? void 0 : r.uploaded_part_num_list) &&
                                                i.body.uploaded_part_num_list.length > 0)
                                        );
                                    });
                                that.activePartRequests.add(s);
                                return (0, a._)(
                                    function () {
                                        return (0, r.f)(s, function (t) {
                                            if (
                                                (null === (o = null == t ? void 0 : t.body) || void 0 === o ? void 0 : o.uploaded_part_num_list) &&
                                                t.body.uploaded_part_num_list.length > 0
                                            ) {
                                                return {
                                                    body: t.body,
                                                    partLength: n.byteLength
                                                };
                                            }
                                            throw (null == t ? void 0 : t.body) || t;
                                        });
                                    },
                                    function (t, i) {
                                        that.activePartRequests.delete(s);
                                        return (0, u._)(t, i);
                                    }
                                );
                            },
                            n
                        );
                    },
                    function (t) {
                        if (C(t)) {
                            throw t;
                        }
                        throw P(false, (null == t ? void 0 : t.body) || t, v);
                    }
                );
            });
            that.partRequestPool = new D(that.globalConfig.concurrency, c);
            return (0, r.f)(that.partRequestPool.start(n), function (t) {
                return [t];
            });
        });
    }
    doPartCompleteRequest(t, e) {
        var that = this;
        return (0, r.A)(function () {
            var o;
            that.partCompleteRequest = that.agent
                .post(that.globalConfig.uploadUrl.multiComplete)
                .timeout(600000)
                .send({
                    upload_sign: t
                })
                .send({
                    large_file_size: e
                });
            return (0, r.f)(that.partCompleteRequest, function (t) {
                if (null === (o = null == t ? void 0 : t.body) || void 0 === o ? void 0 : o.download_url) {
                    return {
                        url: t.body.download_url
                    };
                }
                throw P(false, (null == t ? void 0 : t.body) || t, _);
            });
        });
    }
    setContentType(t) {
        this.contentType = t;
        return this;
    }
}
class j extends L {
    constructor(t) {
        var { client: e, agent: i } = t;
        super({
            client: e,
            agent: i
        });
        this.withImageOperation = false;
        this.rules = [];
        this.originalNeed = false;
        this.uploadUrl = this.globalConfig.uploadUrl;
    }
    buildUploadRequest() {
        this.request = this.agent
            .post(this.uploadUrl.image)
            .field({
                url_width_height: true
            })
            .attach('image', this.filePath);
        if (this.withImageOperation) {
            this.buildImageProcessParams();
        }
    }
    build() {
        var that = this;
        return (0, r.A)(function () {
            var e;
            var i;
            return (0, r.f)(
                (0, r.o)(
                    function () {
                        that.buildUploadRequest();
                        return (0, r.d)(
                            function () {
                                if (!that.signature) {
                                    return (0, r.f)(that.client.getSignature('image'), function (e) {
                                        that.signature = e;
                                    });
                                }
                            },
                            function () {
                                return (0, r.f)(
                                    that.request.field({
                                        upload_sign: that.signature
                                    }),
                                    function (t) {
                                        if (null === (e = null == t ? void 0 : t.body) || void 0 === e ? void 0 : e.url) {
                                            return ((t) => {
                                                var e = {
                                                    url: t.url,
                                                    imageInfo: {
                                                        width: t.width,
                                                        height: t.height
                                                    }
                                                };
                                                if (t.etag) {
                                                    e.imageInfo.etag = t.etag;
                                                }
                                                if (t.processed_urls && 0 !== t.processed_urls.length) {
                                                    e.processedUrls = t.processed_urls.map((t) => ({
                                                        url: t
                                                    }));
                                                }
                                                return e;
                                            })(null == t ? void 0 : t.body);
                                        }
                                        throw P(false, (null == t ? void 0 : t.body) || t, b);
                                    }
                                );
                            }
                        );
                    },
                    function (t) {
                        return (0, r.f)(
                            Promise.reject(
                                C(t) ? t : P(false, (null == t ? void 0 : t.body) || (null === (i = null == t ? void 0 : t.response) || void 0 === i ? void 0 : i.body) || t, b)
                            )
                        );
                    }
                )
            );
        });
    }
    buildImageProcessParams() {
        var t;
        var e = {
            original_needed: this.originalNeed,
            rules: this.rules
        };
        null === (t = this.request) ||
            void 0 === t ||
            t.field({
                pic_operations: JSON.stringify(e)
            });
    }
    saveOriginalImage() {
        this.originalNeed = true;
        return this;
    }
    addImageOperation(t) {
        this.withImageOperation = true;
        var e = t.getRule();
        this.rules.push(e);
        return this;
    }
}
class G {
    constructor() {
        this.config = {
            scene: void 0,
            isProduct: void 0,
            retryCount: 2,
            tag: '',
            token: '',
            sceneConfig: null,
            envName: void 0,
            signatureUrl: void 0,
            uploadUrl: void 0,
            uploadHost: '',
            minSizeOfSplitUpload: E(20),
            chunkSize: E(5),
            concurrency: 2,
            versionInfo: ''
        };
        this.hasInit = false;
        this.agent = A.agent();
    }
    init() {
        this.config.versionInfo = '?tag_name=' + this.config.tag;
        this.config.sceneConfig = this.getSceneConfig();
        this.config.envName = this.getEnvName();
        this.config.tokenHeader = this.getTokenHeader();
        this.config.signatureUrl = this.getSignatureUrl();
        this.config.uploadUrl = this.getUploadUrl();
        this.hasInit = true;
        return this;
    }
    setScene(t) {
        this.config.scene = t;
        return this;
    }
    isProduct(t) {
        this.config.isProduct = t;
        return this;
    }
    setAccessToken(t) {
        this.config.token = t;
        return this;
    }
    getEnvName() {
        return this.config.isProduct ? 'prod' : 'test';
    }
    getUploadUrl(t) {
        var e = this.config.sceneConfig;
        var i = this.config.envName;
        var r = (null != t ? t : this.config.uploadHost) || e.uploadHost[i];
        return {
            image: 'https://' + r + e.uploadPath.image + this.config.versionInfo,
            file: 'https://' + r + e.uploadPath.file + this.config.versionInfo,
            multiInit: 'https://' + r + e.uploadPath.multipart.init + this.config.versionInfo,
            multiUpload: 'https://' + r + e.uploadPath.multipart.upload,
            multiComplete: 'https://' + r + e.uploadPath.multipart.complete
        };
    }
    getSceneConfig() {
        if (void 0 === this.config.scene) {
            throw P(false, null, m);
        }
        var t = o[this.config.scene];
        return k[t];
    }
    getTokenHeader() {
        var t = this.config.sceneConfig;
        if (t.tokenName && this.config.token) {
            return this.config.token ? e({}, t.tokenName, this.config.token) : void 0;
        }
    }
    getSignatureUrl() {
        var t;
        var e;
        var i = this.config.sceneConfig;
        var r = this.config.envName;
        return {
            image: 'https://' + i.endpoint[r] + (null !== (t = i.imagePath) && void 0 !== t ? t : i.path) + this.config.versionInfo,
            file: 'https://' + i.endpoint[r] + (null !== (e = i.filePath) && void 0 !== e ? e : i.path) + this.config.versionInfo,
            video: 'https://' + i.endpoint[r] + i.path + this.config.versionInfo
        };
    }
    getSignature(t) {
        var that = this;
        return (0, r.A)(function () {
            var i = that.agent.post(that.config.signatureUrl[t]);
            if (that.config.tokenHeader) {
                i.set(that.config.tokenHeader);
            }
            return (0, r.f)(
                i
                    .send({
                        bucket_tag: that.config.tag
                    })
                    .then((t) => {
                        var e;
                        var i;
                        var r;
                        if (null === (i = null === (e = null == t ? void 0 : t.body) || void 0 === e ? void 0 : e.result) || void 0 === i ? void 0 : i.signature) {
                            return t.body.result.signature;
                        }
                        if (null === (r = null == t ? void 0 : t.body) || void 0 === r ? void 0 : r.signature) {
                            return t.body.signature;
                        }
                        throw (null == t ? void 0 : t.body) || t;
                    })
                    .catch((t) => {
                        throw P(false, (null == t ? void 0 : t.body) || t, f);
                    })
            );
        });
    }
    setTag(t) {
        this.config.tag = t;
        return this;
    }
    uploadImage() {
        return new j({
            client: this,
            agent: this.agent
        });
    }
    uploadFile() {
        return new z({
            client: this,
            agent: this.agent
        });
    }
}
var $ = (0, r._)(function (e) {
    var { path: n, size: s, bucketTag: a = F, reloginRetried: u = false } = e;
    var l = {
        path: n,
        bucketTag: a,
        size: s,
        reloginRetried: u,
        startTime: Date.now()
    };
    var c = 'get_file_size';
    return (0, r.o)(
        function () {
            return (0, r.f)(
                s ||
                    (function (t) {
                        var e = uni.getFileSystemManager();
                        return new Promise((i, r) => {
                            e.getFileInfo({
                                filePath: t,
                                success: (t) => {
                                    var { size: e } = t;
                                    i(e);
                                },
                                fail(t) {
                                    r(t);
                                }
                            });
                        });
                    })(n),
                function (e) {
                    var s = false;
                    l.size = e;
                    return (0, r.d)(
                        function () {
                            if (!(0, r.cx)().token) {
                                c = 'relogin';
                                if (u) {
                                    throw new Error('b sign in missing');
                                }
                                return (0, r.A)(Y, function () {
                                    return (0, r.f)(
                                        $({
                                            path: n,
                                            size: e,
                                            bucketTag: a,
                                            reloginRetried: true
                                        }),
                                        function (t) {
                                            s = true;
                                            return t;
                                        }
                                    );
                                });
                            }
                        },
                        function (u) {
                            return s
                                ? u
                                : ((c = 'upload'),
                                  (0, r.f)(
                                      (function (t) {
                                          var { scene: e = o.B_END_OMS, bucketTag: i } = t;
                                          return new G()
                                              .setScene(e)
                                              .isProduct('prod' === r.aC.env || 'panduoduo' === r.aC.env)
                                              .setTag(i)
                                              .setAccessToken((0, r.cx)().token)
                                              .init();
                                      })({
                                          bucketTag: a
                                      })
                                          .uploadFile()
                                          .setFilePath(n, e)
                                          .setContentType(R(n))
                                          .build(),
                                      function (e) {
                                          var o;
                                          var n = e || {};
                                          var { url: s, etag: a } = n;
                                          var u = t(n, d);
                                          c = 'transform';
                                          return (0, r.f)(
                                              (0, r.km)(s, {
                                                  retry: V,
                                                  reportError: false,
                                                  onError: (t) => {
                                                      o = t;
                                                  }
                                              }),
                                              function (t) {
                                                  return t
                                                      ? i(
                                                            i({}, u),
                                                            {},
                                                            {
                                                                url: t,
                                                                rawUrl: s,
                                                                md5: a,
                                                                etag: a
                                                            }
                                                        )
                                                      : (H('transform', l, o, {
                                                            rawUrl: s,
                                                            reason: o ? 'network' : 'audit'
                                                        }),
                                                        i(
                                                            i({}, u),
                                                            {},
                                                            {
                                                                url: '',
                                                                rawUrl: s,
                                                                md5: a,
                                                                etag: a
                                                            }
                                                        ));
                                              }
                                          );
                                      }
                                  ));
                        }
                    );
                },
                s
            );
        },
        function (t) {
            var e = false;
            return (0, r.d)(
                function () {
                    if (!u && (0, r.k)(t, 'result.error_code') === B) {
                        c = 'relogin';
                        return (0, r.n)(
                            (0, r.o)(
                                function () {
                                    return (0, r.cV)(Y);
                                },
                                function (t) {
                                    throw (H(c, l, t), t);
                                }
                            ),
                            function (t) {
                                return e
                                    ? t
                                    : (0, r.f)(
                                          $({
                                              path: n,
                                              size: l.size,
                                              bucketTag: a,
                                              reloginRetried: true
                                          }),
                                          function (t) {
                                              e = true;
                                              return t;
                                          }
                                      );
                            }
                        );
                    }
                },
                function (i) {
                    if (e) {
                        return i;
                    }
                    throw (H(c, l, t), t);
                }
            );
        }
    );
});
var F = 'activity-video';
var B = 43001;
var V = 1;
function H(t, e, o, n) {
    (0, r.az)({
        name: 'upload_video_error',
        error: o,
        data: i(
            {
                stage: t,
                path: e.path,
                bucketTag: e.bucketTag,
                size: e.size,
                reloginRetried: e.reloginRetried,
                duration: Date.now() - e.startTime
            },
            n
        ),
        errorCode: 17730002,
        module: r.aD.UPLOAD
    });
}
function Y() {
    return new Promise((t, e) => {
        (0, r.kn)(
            () => t(),
            (t) => e(t)
        );
    });
}
exports.u = (0, r._)(function (t) {
    var { path: e, thumbPath: i, loadingText: o = '上传中', failureText: n = '视频上传失败，请重试' } = t;
    (0, r.i)({
        title: o,
        mask: true
    });
    return (0, a._)(
        function () {
            return (0, r.f)(
                $({
                    path: e
                }).catch(() => ({})),
                function (t) {
                    var { url: e = '', md5: o, rawUrl: s, etag: a } = t;
                    return e
                        ? (0, r.f)(
                              i
                                  ? (0, r.at)({
                                        filePath: i
                                    }).catch(() => ({}))
                                  : {},
                              function (t) {
                                  return {
                                      url: e,
                                      md5: o,
                                      cover: (null == t ? void 0 : t.originUrl) || '',
                                      rawUrl: s,
                                      etag: a
                                  };
                              },
                              !i
                          )
                        : ((0, r.h)({
                              title: n
                          }),
                          {
                              rawUrl: s,
                              etag: a
                          });
                }
            );
        },
        function (t, e) {
            (0, r.j)();
            return (0, u._)(t, e);
        }
    );
});
exports.D = {
    visible: false,
    visibleBeauty: false,
    config: {
        beauty: 4.5,
        whiteness: 4.5,
        enableMic: true,
        devicePosition: 'front',
        mirror: false,
        filter: 'standard'
    }
};
exports.o = i(
    {
        data: {
            chooseNoticeVisible: false,
            livingNoticeVisible: false,
            showEditeNotice: false,
            currentEditeNotice: null,
            showDelete: false,
            willDelete: false,
            showEditNoticeStatus: false,
            noticeX: 8,
            noticeY: 50,
            currentNotice: null
        }
    },
    {
        showNotice() {
            var { livingNoticeVisible: t } = this;
            t
                ? this.setData({
                      showEditNoticeStatus: true
                  })
                : this.setData({
                      chooseNoticeVisible: true
                  });
        },
        showEditNoticeStatus() {
            this.setData({
                showEditNoticeStatus: true
            });
        },
        chooseLivingStatus: (0, r._)(function (t) {
            var e;
            var that = this;
            var { item: o = {} } = (0, r.g)(t);
            var n = 6424642;
            return (0, r.n)(
                (0, r.c3)(o.operation, [
                    [
                        function () {
                            return 'edite';
                        },
                        function () {
                            that.setData({
                                currentEditeNotice: that.currentNotice,
                                showEditeNotice: true
                            });
                        }
                    ],
                    [
                        function () {
                            return 'replace';
                        },
                        function () {
                            n = 6424646;
                            that.setData({
                                chooseNoticeVisible: true
                            });
                        }
                    ],
                    [
                        function () {
                            return 'stop';
                        },
                        function () {
                            n = 6424647;
                            return (0, r.f)(
                                that.$showModal({
                                    title: '',
                                    content: '停用后将不在直播间展示，确定停用该公告贴片吗？',
                                    cancelText: '取消',
                                    confirmText: '确定'
                                }),
                                function (t) {
                                    if (t.confirm) {
                                        that.setNoticeBoardStatus({
                                            alterType: 0,
                                            billboardId: null === (e = that.currentNotice) || void 0 === e ? void 0 : e.billboardId
                                        });
                                    }
                                }
                            );
                        }
                    ],
                    []
                ]),
                function () {
                    that.setData({
                        showEditNoticeStatus: false
                    });
                    that.$click({
                        page_el_sn: n
                    });
                }
            );
        }),
        closeEditeNoticeStatus() {
            this.setData({
                showEditNoticeStatus: false
            });
        },
        closeNotice() {
            this.setData({
                chooseNoticeVisible: false
            });
        },
        moveViewTouchEnd() {
            setTimeout(() => {
                var t;
                this.setData({
                    showDelete: false
                });
                var e = {
                    alterType: 1,
                    positionX: (0, r.ab)(this.noticeX),
                    positionY: (0, r.ab)(this.noticeY),
                    billboardId: null === (t = this.currentNotice) || void 0 === t ? void 0 : t.billboardId,
                    noToast: true
                };
                this.setData({
                    noticeY: this.noticeY < 50 ? 50 : this.noticeY,
                    noticeX: this.noticeX
                });
                if (this.isMove) {
                    if (this.livingNoticeVisible) {
                        this.setNoticeBoardStatus(e);
                    }
                    this.$click({
                        page_el_sn: 6424583
                    });
                    this.isMove = false;
                }
                this.setData({
                    willDelete: false
                });
            }, 100);
        },
        editNoticeContext(t) {
            var { currentEditeNotice: e } = (0, r.g)(t);
            this.setData({
                showEditeNotice: true,
                chooseNoticeVisible: false,
                currentEditeNotice: e
            });
        },
        closeEditNotice() {
            this.setData({
                showEditeNotice: false,
                currentEditeNotice: null
            });
        },
        refreshNotice() {
            this.zpSelectComponent('#noticeContext').reqTextList();
        },
        alterUserLiveShowBillboard(t) {
            var { altrConfig: e = {} } = (0, r.g)(t);
            this.setNoticeBoardStatus(e);
            (0, r.K)({
                type: 'living_notice_board',
                tags: {
                    living_notice_board: 'isb'
                }
            });
        },
        setNoticeBoardStatus(t) {
            if (void 0 === t) {
                t = {};
            }
            var that = this;
            t.kttShowId = t.kttShowId || this.start.showId;
            t.positionX = t.positionX || 8;
            t.positionY = t.positionY || 50;
            (0, r.b)({
                url: '/api/ktt_group/live_show/alter_user_live_show_billboard',
                $c: true,
                $s: true,
                data: t || {}
            })
                .then(
                    (0, r._)(function () {
                        return (0, r.d)(
                            function () {
                                if (!t.noToast) {
                                    return (0, r.a8)(
                                        (0, r.aj)({
                                            title: '操作成功！'
                                        })
                                    );
                                }
                            },
                            function () {
                                that.setData({
                                    livingNoticeVisible: !!t.alterType
                                });
                                if (t.newNotice) {
                                    that.setData({
                                        currentNotice: t.newNotice
                                    });
                                }
                            }
                        );
                    })
                )
                .catch((t) => {
                    this.$showToast({
                        title: (t && t.errorMsg) || '操作失败！',
                        icon: 'none'
                    });
                });
        },
        changeNoticePosition(t) {
            var e;
            var i = (0, r.k)(t, 'detail.y') || 0;
            var o = (0, r.k)(t, 'detail.x') || 0;
            var n = (0, r.k)(t, 'detail.source') || 0;
            'touch' !== n ||
                this.showDelete ||
                this.setData({
                    showDelete: true
                });
            this.noticeX = o;
            this.noticeY = i;
            this.isMove = true;
            i < 10
                ? (this.willDelete ||
                      this.setData({
                          willDelete: true
                      }),
                  this.livingNoticeVisible &&
                      'out-of-bounds' === n &&
                      ((this.isMove = false),
                      this.setData({
                          livingNoticeVisible: false
                      }),
                      this.setNoticeBoardStatus({
                          alterType: 0,
                          billboardId: null === (e = this.currentNotice) || void 0 === e ? void 0 : e.billboardId
                      })))
                : i > 0 &&
                  this.willDelete &&
                  this.setData({
                      willDelete: false
                  });
        }
    }
);
exports.I = (0, r._)(function (t) {
    var e = [c.g, l.g].map((e) =>
        (0, r.b)(
            i(
                i({}, e),
                {},
                {
                    noErrorToast: true,
                    data: {
                        collectionActivityNo: t
                    }
                }
            )
        )
    );
    return Promise.all(e).then((t) =>
        (t || []).reduce(
            (t, e) => {
                var { result: r = {} } = e || {};
                t.result = i(i({}, t.result), r);
                return t;
            },
            {
                result: {}
            }
        )
    );
});
exports.O = function (t, e) {
    return (0, r.f)(
        (0, r.o)(
            function () {
                return (0, r.f)(
                    (0, r.b)(
                        {
                            url: '/api/ktt_gateway/message/live/watcher/status/query',
                            $e: true,
                            $c: true
                        },
                        {
                            mall_id: t,
                            activity_no: e
                        }
                    )
                );
            },
            function () {
                return {};
            }
        )
    );
};
exports.n = (t) =>
    (0, r.b)(
        {
            url: '/lipton/mms/chat/forbid/cancel',
            type: 'b'
        },
        t
    );
exports.j = (t) =>
    (0, r.b)(
        {
            url: '/lipton/mms/chat/forbid/ban',
            type: 'b',
            noErrorToast: true,
            convertToCamel: true
        },
        t
    );
exports.l = (t) =>
    (0, r.b)(
        {
            url: '/lipton/mms/chat/forbid/list',
            type: 'b'
        },
        t
    );
exports.k = (t) =>
    (0, r.b)(
        {
            url: '/api/herb/live/query_users_in_audience'
        },
        t
    );
exports.v = (t) =>
    (0, r.b)(
        {
            url: '/sprite/mms/play/disconnect',
            type: 'b'
        },
        t
    );
exports.y = (t) =>
    (0, r.b)(
        {
            method: 'GET',
            url: '/sprite/mms/play/resume',
            type: 'b'
        },
        {
            showId: t
        }
    );
exports.z = (t) =>
    (0, r.b)(
        {
            method: 'GET',
            url: '/sprite/mms/play/heartbeat',
            type: 'b'
        },
        {
            showId: t
        }
    );
exports.x = (t) =>
    (0, r.b)(
        {
            method: 'GET',
            url: '/sprite/mms/show/end',
            type: 'b'
        },
        t
    );
exports.s = (t) =>
    (0, r.b)(
        {
            url: '/sprite/mms/kuaituantuan/publishSuccessCallback',
            type: 'b',
            noErrorToast: true
        },
        t
    );
exports.F = {
    NETWORKDOWN: -1,
    PLAYING: 1,
    END: 2
};
exports.K = {
    NOT_START: 0,
    LIVING: 1,
    STOP: 2
};
exports.Q = (t) =>
    (0, r.b)(
        i(
            {
                url: '/api/ktt_group/live_show/push_chat_ext_msg',
                $c: true,
                $s: true,
                $e: true
            },
            t
        )
    );
exports.B = (t) =>
    (0, r.b)(
        i(
            {
                url: '/api/ktt_group/live_show/query_live_show_config',
                $c: true
            },
            t
        )
    );
