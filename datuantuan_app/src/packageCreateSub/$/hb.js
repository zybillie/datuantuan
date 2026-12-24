Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.m = void 0;
var e = require('../../c');
var r = require('./at.js');
exports.m = [
    {
        name: '从本团生成素材',
        icon: (0, e.u)('wx/7110'),
        desc: '从本团内容选择图片和文案生成素材',
        url: e.L.xcAddByActivity,
        track: r.F.FROM_CAPTAIN
    },
    {
        name: '从本地添加',
        icon: (0, e.u)('wx/241e'),
        desc: '从本地直接上传图/文/视频',
        url: e.L.xcAddMaterial,
        track: r.F.UPLOAD_MATERIAL
    }
];
