Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.p = exports.b = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var r = {
    showAwardSelectorInReplyModal: false,
    replyInputVal: '',
    MAX_REPLY_NUM: 200
};
var l = {
    fi(e) {
        var { initVal: t = '', doAccept: r = false } = e;
        this.setData({
            replyInputVal: t || '',
            couponSelected: true,
            showAwardSelectorInReplyModal: r
        });
        return this.$showModal({
            id: 'replyModal',
            confirmText: r ? '采纳并回复' : '提交回复'
        });
    },
    fj(e) {
        var { value: r } = (0, t.g)(e);
        this.setData({
            replyInputVal: r && r.length > 200 ? r.slice(0, 200) : r
        });
    }
};
exports.p = e(
    {
        data: r
    },
    l
);
exports.b = (0, t.b$)({
    d: r,
    m: l
});
