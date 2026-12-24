Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.g = void 0;
var e = require('../../c');
exports.g = function (r, o) {
    if (void 0 === o) {
        o = {};
    }
    var { error_payload: t, errorCode: i, errorMsg: s } = r || {};
    return o[i] || (t && t.view_object && t.view_object.title) || (!i && s ? '请求异常，请重试' : null) || e.gK[i] || s || '系统错误';
};
