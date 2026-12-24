Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.d = void 0;
var e = require('../../c');
exports.d = (0, e.b$)({
    m: {
        eL(o) {
            var { url: r } = (0, e.g)(o);
            var { groupVideoDownloadMod: t } = this;
            if (t) {
                this.handleShowOperatePanel({
                    options: [
                        {
                            key: 'download',
                            title: '下载视频',
                            url: r
                        }
                    ]
                });
            }
        },
        handleOperateChange: (0, e._)(function (o) {
            var {
                value: r,
                option: { url: t }
            } = (0, e.g)(o);
            if ('download' === r && t) {
                (0, e.Q)(t, {
                    isVideo: true
                }).catch(e.e);
            }
            return (0, e.f)();
        })
    }
});
