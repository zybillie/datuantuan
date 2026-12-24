Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.r = exports.a = void 0;
var e = require('../../c');
require('../../n/bh/a');
var r = {
    cO(e) {
        this.renderTk = {};
        this.renderTk.source = e;
    },
    cP(e) {
        if (this.renderTk[e]) {
            this.renderTk[e].push(Date.now());
        } else {
            this.renderTk[e] = [Date.now()];
        }
    },
    cQ() {
        var r = {};
        var t = {};
        r.ocRenderTk = 'ocRenderTk';
        r.source = this.renderTk.source;
        Object.keys(this.renderTk).forEach((e) => {
            if ('source' !== e && this.renderTk[e][1] && this.renderTk[e][0]) {
                t[e] = this.renderTk[e][1] - this.renderTk[e][0];
            }
        });
        if (t.initLoading) {
            r.initLoadingRange = t.initLoading > 5000 ? 'gt5000' : 'lte5000';
        }
        (0, e.K)({
            type: 'oc_render_tk',
            tags: r,
            fields: r,
            longFields: t
        });
    },
    cR(r, t) {
        var i = {
            checkoutMainAction: true,
            actionType: r,
            validTime: t <= 0 ? 'negative' : t > 2000 ? 'limit' : 'valid',
            pageName: (0, e.k)(this, '$currentPage.pageProperties.page_name')
        };
        (0, e.K)({
            type: 'oc_main_action',
            tags: i,
            fields: i,
            longFields: {
                duration: t
            }
        });
    },
    cS(e) {
        if (void 0 === e) {
            e = '';
        }
        this.endPoint = e;
    },
    cT() {
        var r = {
            checkoutEndPoint: true,
            point: this.endPoint || 'init',
            pageName: this.$currentPage && this.$currentPage.pageProperties.page_name
        };
        (0, e.K)({
            type: 'oc_end_point',
            tags: r,
            fields: r,
            longFields: {}
        });
    }
};
exports.r = r;
exports.a = (0, e.b$)({
    m: r
});
