Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.h = void 0;
var e = require('../../@babel/runtime/w');
var t = require('../../c');
require('../../n/bh/a');
exports.h = {
    data: {
        showShare: false,
        shareInfo: {}
    },
    handleShare: (0, t._)(function (a) {
        var that = this;
        var { item: i = {} } = (0, t.g)(a);
        var s = that.$getCurrentProxyUserNo() || (0, t.ae)() || '';
        var o = (0, t.k)(i, 'helpSellCopyActivity') || {};
        var n = (0, t.k)(o, 'status');
        var h = (0, t.k)(i, 'displayImageList[0].picUrl');
        var { shareTrackingInfo: c = {} } = that;
        that.setData({
            showShare: true,
            shareTrackingInfo: e(
                e({}, c),
                {},
                {
                    activityNo: i.activityNo
                }
            ),
            shareInfo: {
                shareScene: 9,
                activityNo: i.activityNo,
                title: i.title || t.g1.title,
                path: t.L.activity,
                imageUrl: h || t.g1.imageUrl,
                params: Object.assign(
                    e(
                        e({}, that.k()),
                        {},
                        {
                            collection_activity_no: i.activityNo || ''
                        }
                    ),
                    [t.cn.CAN_SHARE_SELL, t.cn.HAS_SHARE_SELL].indexOf(n) > -1 || s === i.ownerUserNo
                        ? {
                              _x_group_user_no: s
                          }
                        : {}
                )
            }
        });
        that.scene = 9;
        return (0, t.f)();
    }),
    hideShare() {
        this.setData({
            showShare: false
        });
    },
    onShareAppMessage(a) {
        var r = (0, t.g)(a, 'info') || this.shareInfo || t.gx;
        return t.gk.call(
            this,
            {},
            {
                scene: this.scene,
                shareinfo: e(e({}, this.shareInfo), r)
            }
        );
    }
};
