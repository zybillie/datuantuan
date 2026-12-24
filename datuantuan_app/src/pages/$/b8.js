Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.b = exports.a = void 0;
var e = require('../../c');
var t = {
    auditHelpSell: false
};
var l = {
    e9(t) {
        var { tracking: l } = (0, e.g)(t);
        if (l) {
            this.$click({
                page_el_sn: l
            });
        }
        this.setData({
            auditHelpSell: true
        });
    },
    bC() {
        this.setData({
            auditHelpSell: false
        });
    },
    submitApplyHelpSellDialog() {
        this.$emit('submitApplyHelpSellDialog');
    }
};
exports.b = {
    data: t,
    methods: l
};
exports.a = (0, e.b$)({
    d: t,
    m: l
});
