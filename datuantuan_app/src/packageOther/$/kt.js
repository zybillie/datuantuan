Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.a = function (r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            {
                url: '/api/ktt/business/follower/help_sell',
                $c: true
            },
            r
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e || {};
    });
};
exports.b = function (r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            {
                url: '/api/ktt/business/follower/blacklist',
                $c: true
            },
            r
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e || {};
    });
};
exports.c = function (r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            {
                url: '/api/ktt/business/follower/remark',
                $c: true
            },
            r
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e || {};
    });
};
exports.g = function (r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            {
                url: '/api/ktt_gateway/user_permission/owner_query_follower_permission',
                $c: true,
                $s: true,
                $e: true
            },
            r
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e || {};
    });
};
exports.q = void 0;
exports.s = function (r) {
    if (void 0 === r) {
        r = {};
    }
    return (0, t.b)(
        e(
            {
                url: '/api/ktt/business/follower/admin',
                $c: true
            },
            r
        )
    ).then(function (e) {
        if (void 0 === e) {
            e = {};
        }
        return e || {};
    });
};
var e = require('../../@babel/runtime/w');
var t = require('../../c');
exports.q = {
    url: '/api/ktt_gateway/business/statistics/follower/detail',
    $c: true,
    $s: true,
    $e: true
};
