$gwx19_XC_80 = (function (
    _,
    _v,
    _n,
    _p,
    _s,
    _wp,
    _wl,
    $gwn,
    $gwl,
    $gwh,
    wh,
    $gstack,
    $gwrt,
    gra,
    grb,
    TestTest,
    wfor,
    _ca,
    _da,
    _r,
    _rz,
    _o,
    _oz,
    _1,
    _1z,
    _2,
    _2z,
    _m,
    _mz,
    nv_getDate,
    nv_getRegExp,
    nv_console,
    nv_parseInt,
    nv_parseFloat,
    nv_isNaN,
    nv_isFinite,
    nv_decodeURI,
    nv_decodeURIComponent,
    nv_encodeURI,
    nv_encodeURIComponent,
    $gdc,
    nv_JSON,
    _af,
    _gv,
    _ai,
    _grp,
    _gd,
    _gapi,
    $ixc,
    _ic,
    _w,
    _ev,
    _tsd
) {
    return function (path, global) {
        if (typeof global === 'undefined') {
            if (typeof __GWX_GLOBAL__ === 'undefined') {
                global = {};
            } else {
                global = __GWX_GLOBAL__;
            }
        }
        if (typeof __WXML_GLOBAL__ === 'undefined') {
            __WXML_GLOBAL__ = {};
        }
        __WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
        var e_ = {};
        if (typeof global.entrys === 'undefined') {
            global.entrys = {};
        }
        e_ = global.entrys;
        var d_ = {};
        if (typeof global.defines === 'undefined') {
            global.defines = {};
        }
        d_ = global.defines;
        var f_ = {};
        if (typeof global.modules === 'undefined') {
            global.modules = {};
        }
        f_ = global.modules || {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_80 || [];
        function gz$gwx19_XC_80_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_80_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_80_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_80_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'handleBack']);
                Z([3, '推荐赚佣金设置']);
                Z([3, 'set-reco-com']);
                Z([[7], [3, 'showReady']]);
                Z([3, 'e1a']);
                Z([3, 'de0']);
                Z([3, '设置推荐佣金比例 ']);
                Z([3, 'handleShowIntro']);
                Z([3, 'e0_']);
                Z([3, '规则说明']);
                Z([3, 'e1b']);
                Z([3, '\u6BD4\u4F8B>0%\u540E\u5F00\u542F\u63A8\u8350\uFF0C\u5FEB\u901F\u83B7\u53D6\u66F4\u591A\u5E2E\u5356\u56E2\u957F\u54E6\uFF01']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isModify']]
                ]);
                Z([3, 'e1c']);
                Z([3, 'Gw']);
                Z([3, 'inputChange']);
                Z([3, 'ctk']);
                Z([3, '20']);
                Z([3, '请输入']);
                Z([3, 'c']);
                Z([3, 'digit']);
                Z([[7], [3, 'inputRate']]);
                Z([3, 'di']);
                Z([3, '%']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'inputRate']],
                    [
                        [2, '<'],
                        [[7], [3, 'inputRate']],
                        [1, 1]
                    ]
                ]);
                Z([3, 'e0-']);
                Z([3, 'wx/5bb4']);
                Z([3, 'aio']);
                Z([1, false]);
                Z([3, '佣金设置过低，建议设置佣金比例≥1%，获取更多曝光与关注 ']);
                Z([3, '8223962']);
                Z([3, 'x2']);
                Z([3, 'handleChangeRate']);
                Z([3, 'btn b30']);
                Z(z[31]);
                Z([1, 3]);
                Z([3, 'ka']);
                Z([3, '3']);
                Z([3, 'def']);
                Z(z[24]);
                Z([3, '(更多曝光)']);
                Z(z[33]);
                Z(z[34]);
                Z([3, '8223963']);
                Z([1, 1]);
                Z(z[37]);
                Z([3, '1']);
                Z(z[39]);
                Z(z[24]);
                Z([3, '(基础门槛)']);
                Z([3, 'handleConfirm']);
                Z([3, 'btn x4']);
                Z([3, '保存设置']);
                Z([3, 'bzx']);
                Z([3, 'gq']);
                Z([a, [[7], [3, 'curRate']], z[24]]);
                Z([3, 'handleModify']);
                Z([3, 'e1d']);
                Z([3, '修改']);
                Z([3, 'a3z']);
                Z([3, 'e1e']);
                Z([3, '累计数据']);
                Z([3, 'e1f']);
                Z([3, 'ac3']);
                Z([3, 'e1g']);
                Z([a, [[7], [3, 'recommendUserCnt']]]);
                Z([3, '人']);
                Z([3, 'ct2']);
                Z([3, '带来帮卖团长数']);
                Z([3, 'h9']);
                Z(z[64]);
                Z(z[65]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'recoCommOrderAmtYuan']],
                    [1, '-']
                ]);
                Z([3, '￥']);
                Z([a, [[7], [3, 'recoCommOrderAmtYuan']]]);
                Z(z[68]);
                Z([3, '带来帮卖总额']);
                Z(z[70]);
                Z(z[64]);
                Z(z[65]);
                Z([
                    [2, '!=='],
                    [[7], [3, 'recoCommOutYuan']],
                    [1, '-']
                ]);
                Z(z[74]);
                Z([a, [[7], [3, 'recoCommOutYuan']]]);
                Z(z[68]);
                Z([3, '支出推荐佣金总额']);
                Z([3, 'e0t']);
                Z([3, 'reco-info']);
                Z([3, 'a-n']);
                Z([3, '推荐人管理']);
                Z([3, 'KB']);
                Z(z[9]);
                Z([3, '管理说明 ']);
                Z([[6], [[7], [3, 'freqShowStore']], [[6], [[7], [3, 'FREQUENCY_SHOW_KEY']], [3, 'setRecoIntrRedPoint']]]);
                Z([3, 'nl']);
                Z([3, 'e1h']);
                Z([3, '点击推荐人可查看推荐佣金支出详情']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'hasPtkList']],
                    [
                        [2, '>'],
                        [[7], [3, 'curRate']],
                        [1, 0]
                    ]
                ]);
                Z([3, 'KC']);
                Z([3, 'btn aim']);
                Z([3, '8223965']);
                Z([3, '邀请推荐人']);
                Z([3, 'vc']);
                Z([3, 'handleSearch']);
                Z([3, 'bys']);
                Z([3, '请输入推荐人昵称']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'tab-wrap']);
                Z([[7], [3, 'TAB_LIST']]);
                Z([3, 'index']);
                Z([3, 'handleChangeTab']);
                Z([3, 'tab-item']);
                Z([[6], [[7], [3, 'item']], [3, 'key']]);
                Z([
                    a,
                    [3, 'a1f '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'activeTab']],
                            [[6], [[7], [3, 'item']], [3, 'key']]
                        ],
                        [1, 'a0l'],
                        [1, '']
                    ]
                ]);
                Z([a, [[6], [[7], [3, 'item']], [3, 'name']]]);
                Z([
                    [2, '||'],
                    [[6], [[7], [3, 'recoList']], [3, 'length']],
                    [[7], [3, 'hasMore']]
                ]);
                Z([3, 'Ky']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'isLoading']]);
                Z([3, '']);
                Z([1, 300]);
                Z([[7], [3, 'recoList']]);
                Z(z[110]);
                Z([3, 'a30']);
                Z([3, 'goToDetail']);
                Z([3, 'h']);
                Z([[7], [3, 'index']]);
                Z(z[126]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([[6], [[7], [3, 'item']], [3, 'banRec']]);
                Z([3, 'ab']);
                Z([3, '禁止推荐']);
                Z(z[125]);
                Z([3, 'bkw']);
                Z(z[127]);
                Z([3, 'ahj']);
                Z([3, 'j2']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'nickname']]]);
                Z([3, 'goChat']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'wx/7aa8']);
                Z([3, 'a13']);
                Z(z[29]);
                Z([3, 'e1i']);
                Z([a, [3, '支出推荐佣金 ¥'], [[6], [[7], [3, 'item']], [3, 'totalCommission']]]);
                Z([3, 'KA']);
                Z(z[127]);
                Z([3, 'wx/2548']);
                Z([3, 'e1j']);
                Z(z[29]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[6], [[7], [3, 'recoList']], [3, 'length']]
                        ],
                        [
                            [2, '!'],
                            [[7], [3, 'isLoading']]
                        ]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'hasMore']]
                    ]
                ]);
                Z([3, 'tt']);
                Z([3, '暂无推荐人数据']);
                Z(z[8]);
                Z([[7], [3, 'showIntroModal']]);
                Z([3, '推荐佣金发放说明']);
                Z([3, 'e1m']);
                Z([3, 'body']);
                Z([3, 'e1o']);
                Z([3, 'e1p']);
                Z([3, '1. 推荐佣金规则说明']);
                Z([3, 'e0o']);
                Z([3, 'wx/eca9.png']);
                Z([3, 'd3t']);
                Z(z[29]);
                Z([3, 'b0w']);
                Z([3, 'wx/353f.png']);
                Z(z[164]);
                Z(z[29]);
                Z(z[166]);
                Z([3, 'wx/256a.png']);
                Z(z[164]);
                Z(z[29]);
                Z([3, 'e1q']);
                Z([3, 'e1r']);
                Z([3, '推荐人邀新团长成你的帮卖团长']);
                Z([3, 'e1s']);
                Z([3, '新团长开团卖货']);
                Z([3, 'e1t']);
                Z([3, '你发放推荐佣金给推荐人']);
                Z(z[160]);
                Z([3, '2. 推荐佣金计算说明']);
                Z([3, 'b_c']);
                Z([3, '\u63A8\u8350\u4F63\u91D1= \u65B0\u56E2\u957F\u5E2E\u5356\u91D1\u989D * \u63A8\u8350\u4F63\u91D1\u6BD4\u4F8B']);
                Z(z[32]);
                Z([3, '例：推荐人A邀请新团长B加入成为你的帮卖团长，B作为你的帮卖团长卖货共2000元，若你设置的推荐佣金比例为2%，则你需要给推荐人A发放40元的推荐佣金']);
                Z(z[160]);
                Z([3, '3. 推荐佣金注意事项']);
                Z(z[32]);
                Z([
                    3,
                    '当推荐人成功推荐新团长成为你的帮卖团长后，以推荐生效时间为起点，你需要按照推荐生效时的推荐佣金比例发放365天推荐佣金给到推荐人，有效期内不受佣金比例调整影响，不受供货-帮卖关系调整影响，保护期外则以实时三方关系的推荐佣金比例发放推荐佣金给到推荐人。'
                ]);
                Z([3, '推荐佣金比例≥1%时，更有机会出现在推荐人的批量推荐池里，推荐佣金越高获取的关注度越高哦～']);
                Z([3, 'jr']);
                Z(z[8]);
                Z([3, 'e1n']);
                Z([3, '知道了']);
                Z([3, '_wxModal']);
                Z([[7], [3, 'pageSn']]);
                Z([[7], [3, 'showModifyModal']]);
                Z([3, 'handleCancel']);
                Z([3, 'inner']);
                Z([3, 'c9s']);
                Z([3, 'e1k']);
                Z([3, '设置推荐佣金比例']);
                Z([3, 'bhw']);
                Z(z[15]);
                Z(z[16]);
                Z([3, 'e1l']);
                Z(z[19]);
                Z(z[20]);
                Z(z[21]);
                Z(z[22]);
                Z(z[23]);
                Z(z[24]);
                Z(z[25]);
                Z(z[26]);
                Z(z[27]);
                Z(z[28]);
                Z(z[29]);
                Z(z[30]);
                Z(z[51]);
                Z([3, 'btn cxn']);
                Z(z[53]);
                Z(z[199]);
                Z([3, 'onChooseChange']);
                Z(z[29]);
                Z([[7], [3, 'operateList']]);
                Z([[7], [3, 'chooseMaskVisible']]);
                Z([3, 'euo']);
                Z([3, 'before']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[6], [[7], [3, 'recoList']], [[7], [3, 'curIndex']]], [3, 'banRec']],
                        [1, '允许推荐后，推荐人可向其他团长推荐你'],
                        [1, '禁止推荐后，推荐人不可向其他团长推荐你']
                    ]
                ]);
                Z([[7], [3, 'showManageModal']]);
                Z(z[199]);
                Z(z[200]);
                Z([3, 'drn']);
                Z([3, 'height: 800rpx']);
                Z([3, 'dro']);
                Z([3, '推荐人管理说明']);
                Z([3, 'ck9']);
                Z([3, '推荐人展示说明：']);
                Z([3, '当推荐人成功推荐新团长成为你的帮卖团长后，即会展示在列表中。 ']);
                Z(z[238]);
                Z([3, '推荐人操作说明：']);
                Z([3, '推荐人默认允许推荐，若你想取消该推荐人的推荐能力则点击“···”设置“禁止推荐”，即会关闭该推荐人为你推荐新团长的入口。']);
                Z(z[238]);
                Z([3, '禁止推荐：']);
                Z([
                    3,
                    '关闭推荐能力后，该推荐人将无法为你推荐更多新团长，但不影响已经给你推荐的新团长关系。若该推荐人给你推荐的关系仍在保护期内，正常发放推荐佣金；若该推荐人给你推荐的关系在保护期外，停止发放推荐佣金。'
                ]);
                Z(z[238]);
                Z([3, '允许推荐：']);
                Z([3, '打开推荐能力后，该推荐人可以给你推荐更多新团长，同步支持给推荐人发放推荐佣金。']);
                Z(z[238]);
                Z([3, '邀请推荐人操作说明：']);
                Z([
                    3,
                    '供货团长gmv达到一定程度，可以解锁“邀请推荐人”模块。若当前需要更多帮卖团长，你可以点击“邀请推荐人”，通过发送邀请链接或者站内信消息的方式主动向有推荐能力的团长发起邀请，可以提高效率。可邀请推荐人是和你有关注关系，同时已经有一定推荐能力的团长哦'
                ]);
                Z([3, 'KD']);
                Z([[7], [3, 'guideImgList']]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'freqShowStore']], [[6], [[7], [3, 'FREQUENCY_SHOW_KEY']], [3, 'setRecoCommKey']]],
                    [[6], [[7], [3, 'guideImgList']], [1, 0]]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_80_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_80_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_80 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_80 = true;
        var x = ['./packageHelpSell/pages/setRecoCommison/setRecoCommison.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_80_1();
            var o4QF = _n('r');
            _rz(z, o4QF, 'style', 0, e, s, gg);
            var c8QF = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bind:back', 1, 'title', 1], [], e, s, gg);
            _(o4QF, c8QF);
            var h9QF = _n('v');
            _rz(z, h9QF, 'class', 3, e, s, gg);
            var o0QF = _v();
            _(h9QF, o0QF);
            if (_oz(z, 4, e, s, gg)) {
                o0QF.wxVkey = 1;
                var cARF = _n('v');
                _rz(z, cARF, 'class', 5, e, s, gg);
                var lCRF = _n('v');
                _rz(z, lCRF, 'class', 6, e, s, gg);
                var aDRF = _oz(z, 7, e, s, gg);
                _(lCRF, aDRF);
                var tERF = _mz(z, 'v', ['bindtap', 8, 'class', 1], [], e, s, gg);
                var eFRF = _oz(z, 10, e, s, gg);
                _(tERF, eFRF);
                _(lCRF, tERF);
                _(cARF, lCRF);
                var bGRF = _n('v');
                _rz(z, bGRF, 'class', 11, e, s, gg);
                var oHRF = _oz(z, 12, e, s, gg);
                _(bGRF, oHRF);
                _(cARF, bGRF);
                var oBRF = _v();
                _(cARF, oBRF);
                if (_oz(z, 13, e, s, gg)) {
                    oBRF.wxVkey = 1;
                    var oJRF = _n('v');
                    _rz(z, oJRF, 'class', 14, e, s, gg);
                    var fKRF = _mz(
                        z,
                        'input',
                        ['bindblur', 15, 'bindinput', 1, 'class', 2, 'cursorSpacing', 3, 'placeholder', 4, 'placeholderClass', 5, 'type', 6, 'value', 7],
                        [],
                        e,
                        s,
                        gg
                    );
                    _(oJRF, fKRF);
                    var cLRF = _n('v');
                    _rz(z, cLRF, 'class', 23, e, s, gg);
                    var hMRF = _oz(z, 24, e, s, gg);
                    _(cLRF, hMRF);
                    _(oJRF, cLRF);
                    _(oBRF, oJRF);
                    var xIRF = _v();
                    _(oBRF, xIRF);
                    if (_oz(z, 25, e, s, gg)) {
                        xIRF.wxVkey = 1;
                        var oNRF = _n('v');
                        _rz(z, oNRF, 'class', 26, e, s, gg);
                        var cORF = _mz(z, 'a', ['src', 27, 'vClass', 1, 'webp', 2], [], e, s, gg);
                        _(oNRF, cORF);
                        var oPRF = _oz(z, 30, e, s, gg);
                        _(oNRF, oPRF);
                        _(xIRF, oNRF);
                    }
                    var lQRF = _mz(z, 'e', ['useNew', -1, 'log', 31], [], e, s, gg);
                    var aRRF = _n('v');
                    _rz(z, aRRF, 'class', 32, e, s, gg);
                    var tSRF = _mz(z, 'v', ['bindtap', 33, 'class', 1, 'data-log', 2, 'data-value', 3], [], e, s, gg);
                    var eTRF = _n('text');
                    _rz(z, eTRF, 'class', 37, e, s, gg);
                    var bURF = _oz(z, 38, e, s, gg);
                    _(eTRF, bURF);
                    _(tSRF, eTRF);
                    var oVRF = _n('text');
                    _rz(z, oVRF, 'class', 39, e, s, gg);
                    var xWRF = _oz(z, 40, e, s, gg);
                    _(oVRF, xWRF);
                    _(tSRF, oVRF);
                    var oXRF = _oz(z, 41, e, s, gg);
                    _(tSRF, oXRF);
                    _(aRRF, tSRF);
                    var fYRF = _mz(z, 'v', ['bindtap', 42, 'class', 1, 'data-log', 2, 'data-value', 3], [], e, s, gg);
                    var cZRF = _n('text');
                    _rz(z, cZRF, 'class', 46, e, s, gg);
                    var h1RF = _oz(z, 47, e, s, gg);
                    _(cZRF, h1RF);
                    _(fYRF, cZRF);
                    var o2RF = _n('text');
                    _rz(z, o2RF, 'class', 48, e, s, gg);
                    var c3RF = _oz(z, 49, e, s, gg);
                    _(o2RF, c3RF);
                    _(fYRF, o2RF);
                    var o4RF = _oz(z, 50, e, s, gg);
                    _(fYRF, o4RF);
                    _(aRRF, fYRF);
                    _(lQRF, aRRF);
                    _(oBRF, lQRF);
                    var l5RF = _mz(z, 'v', ['bindtap', 51, 'class', 1], [], e, s, gg);
                    var a6RF = _oz(z, 53, e, s, gg);
                    _(l5RF, a6RF);
                    _(oBRF, l5RF);
                    xIRF.wxXCkey = 1;
                    xIRF.wxXCkey = 3;
                } else {
                    oBRF.wxVkey = 2;
                    var t7RF = _n('v');
                    _rz(z, t7RF, 'class', 54, e, s, gg);
                    var e8RF = _n('v');
                    _rz(z, e8RF, 'class', 55, e, s, gg);
                    var b9RF = _oz(z, 56, e, s, gg);
                    _(e8RF, b9RF);
                    _(t7RF, e8RF);
                    var o0RF = _mz(z, 'v', ['bindtap', 57, 'class', 1], [], e, s, gg);
                    var xASF = _oz(z, 59, e, s, gg);
                    _(o0RF, xASF);
                    _(t7RF, o0RF);
                    _(oBRF, t7RF);
                }
                oBRF.wxXCkey = 1;
                oBRF.wxXCkey = 3;
                _(o0QF, cARF);
            }
            var oBSF = _n('v');
            _rz(z, oBSF, 'class', 60, e, s, gg);
            var fCSF = _n('v');
            _rz(z, fCSF, 'class', 61, e, s, gg);
            var cDSF = _oz(z, 62, e, s, gg);
            _(fCSF, cDSF);
            _(oBSF, fCSF);
            var hESF = _n('v');
            _rz(z, hESF, 'class', 63, e, s, gg);
            var oFSF = _n('v');
            _rz(z, oFSF, 'class', 64, e, s, gg);
            var cGSF = _n('v');
            _rz(z, cGSF, 'class', 65, e, s, gg);
            var oHSF = _oz(z, 66, e, s, gg);
            _(cGSF, oHSF);
            var lISF = _n('text');
            var aJSF = _oz(z, 67, e, s, gg);
            _(lISF, aJSF);
            _(cGSF, lISF);
            _(oFSF, cGSF);
            var tKSF = _n('v');
            _rz(z, tKSF, 'class', 68, e, s, gg);
            var eLSF = _oz(z, 69, e, s, gg);
            _(tKSF, eLSF);
            _(oFSF, tKSF);
            _(hESF, oFSF);
            var bMSF = _n('v');
            _rz(z, bMSF, 'class', 70, e, s, gg);
            _(hESF, bMSF);
            var oNSF = _n('v');
            _rz(z, oNSF, 'class', 71, e, s, gg);
            var xOSF = _n('v');
            _rz(z, xOSF, 'class', 72, e, s, gg);
            var oPSF = _v();
            _(xOSF, oPSF);
            if (_oz(z, 73, e, s, gg)) {
                oPSF.wxVkey = 1;
                var fQSF = _n('text');
                var cRSF = _oz(z, 74, e, s, gg);
                _(fQSF, cRSF);
                _(oPSF, fQSF);
            }
            var hSSF = _oz(z, 75, e, s, gg);
            _(xOSF, hSSF);
            oPSF.wxXCkey = 1;
            _(oNSF, xOSF);
            var oTSF = _n('v');
            _rz(z, oTSF, 'class', 76, e, s, gg);
            var cUSF = _oz(z, 77, e, s, gg);
            _(oTSF, cUSF);
            _(oNSF, oTSF);
            _(hESF, oNSF);
            var oVSF = _n('v');
            _rz(z, oVSF, 'class', 78, e, s, gg);
            _(hESF, oVSF);
            var lWSF = _n('v');
            _rz(z, lWSF, 'class', 79, e, s, gg);
            var aXSF = _n('v');
            _rz(z, aXSF, 'class', 80, e, s, gg);
            var tYSF = _v();
            _(aXSF, tYSF);
            if (_oz(z, 81, e, s, gg)) {
                tYSF.wxVkey = 1;
                var eZSF = _n('text');
                var b1SF = _oz(z, 82, e, s, gg);
                _(eZSF, b1SF);
                _(tYSF, eZSF);
            }
            var o2SF = _oz(z, 83, e, s, gg);
            _(aXSF, o2SF);
            tYSF.wxXCkey = 1;
            _(lWSF, aXSF);
            var x3SF = _n('v');
            _rz(z, x3SF, 'class', 84, e, s, gg);
            var o4SF = _oz(z, 85, e, s, gg);
            _(x3SF, o4SF);
            _(lWSF, x3SF);
            _(hESF, lWSF);
            _(oBSF, hESF);
            _(h9QF, oBSF);
            var f5SF = _n('v');
            _rz(z, f5SF, 'class', 86, e, s, gg);
            var h7SF = _n('v');
            _rz(z, h7SF, 'class', 87, e, s, gg);
            var o8SF = _n('v');
            _rz(z, o8SF, 'class', 88, e, s, gg);
            var c9SF = _oz(z, 89, e, s, gg);
            _(o8SF, c9SF);
            var o0SF = _mz(z, 'v', ['bindtap', 90, 'class', 1], [], e, s, gg);
            var aBTF = _oz(z, 92, e, s, gg);
            _(o0SF, aBTF);
            var lATF = _v();
            _(o0SF, lATF);
            if (_oz(z, 93, e, s, gg)) {
                lATF.wxVkey = 1;
                var tCTF = _n('v');
                _rz(z, tCTF, 'class', 94, e, s, gg);
                _(lATF, tCTF);
            }
            lATF.wxXCkey = 1;
            _(o8SF, o0SF);
            _(h7SF, o8SF);
            var eDTF = _n('v');
            _rz(z, eDTF, 'class', 95, e, s, gg);
            var bETF = _oz(z, 96, e, s, gg);
            _(eDTF, bETF);
            _(h7SF, eDTF);
            _(f5SF, h7SF);
            var c6SF = _v();
            _(f5SF, c6SF);
            if (_oz(z, 97, e, s, gg)) {
                c6SF.wxVkey = 1;
                var oFTF = _mz(z, 'v', ['bindtap', 98, 'class', 1], [], e, s, gg);
                var xGTF = _mz(z, 'e', ['useNew', -1, 'log', 100], [], e, s, gg);
                var oHTF = _oz(z, 101, e, s, gg);
                _(xGTF, oHTF);
                _(oFTF, xGTF);
                _(c6SF, oFTF);
            }
            c6SF.wxXCkey = 1;
            c6SF.wxXCkey = 3;
            _(h9QF, f5SF);
            o0QF.wxXCkey = 1;
            o0QF.wxXCkey = 3;
            _(o4QF, h9QF);
            var fITF = _n('v');
            _rz(z, fITF, 'class', 102, e, s, gg);
            var hKTF = _mz(z, 'eg', ['bind:onSearch', 103, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3, 'searchValue', 4], [], e, s, gg);
            _(fITF, hKTF);
            var oLTF = _n('v');
            _rz(z, oLTF, 'class', 108, e, s, gg);
            var cMTF = _v();
            _(oLTF, cMTF);
            var oNTF = function (aPTF, lOTF, tQTF, gg) {
                var bSTF = _mz(z, 'v', ['catchtap', 111, 'class', 1, 'data-key', 2], [], aPTF, lOTF, gg);
                var oTTF = _n('v');
                _rz(z, oTTF, 'class', 114, aPTF, lOTF, gg);
                var xUTF = _oz(z, 115, aPTF, lOTF, gg);
                _(oTTF, xUTF);
                _(bSTF, oTTF);
                _(tQTF, bSTF);
                return tQTF;
            };
            cMTF.wxXCkey = 2;
            _2z(z, 109, oNTF, e, s, gg, cMTF, 'item', 'index', 'index');
            _(fITF, oLTF);
            var cJTF = _v();
            _(fITF, cJTF);
            if (_oz(z, 116, e, s, gg)) {
                cJTF.wxVkey = 1;
                var oVTF = _mz(z, 's', ['bind:loadMore', 117, 'hasMore', 1, 'loading', 2, 'noMoreText', 3, 'rootMargin', 4], [], e, s, gg);
                var fWTF = _v();
                _(oVTF, fWTF);
                var cXTF = function (oZTF, hYTF, c1TF, gg) {
                    var l3TF = _n('v');
                    _rz(z, l3TF, 'class', 124, oZTF, hYTF, gg);
                    var a4TF = _mz(z, 'v', ['bindtap', 125, 'class', 1, 'data-index', 2], [], oZTF, hYTF, gg);
                    var e6TF = _mz(z, 'j', ['externalClass', 128, 'src', 1], [], oZTF, hYTF, gg);
                    _(a4TF, e6TF);
                    var t5TF = _v();
                    _(a4TF, t5TF);
                    if (_oz(z, 130, oZTF, hYTF, gg)) {
                        t5TF.wxVkey = 1;
                        var b7TF = _n('v');
                        _rz(z, b7TF, 'class', 131, oZTF, hYTF, gg);
                        var o8TF = _oz(z, 132, oZTF, hYTF, gg);
                        _(b7TF, o8TF);
                        _(t5TF, b7TF);
                    }
                    t5TF.wxXCkey = 1;
                    _(l3TF, a4TF);
                    var x9TF = _mz(z, 'v', ['bindtap', 133, 'class', 1, 'data-index', 2], [], oZTF, hYTF, gg);
                    var o0TF = _n('v');
                    _rz(z, o0TF, 'class', 136, oZTF, hYTF, gg);
                    var fAUF = _n('v');
                    _rz(z, fAUF, 'class', 137, oZTF, hYTF, gg);
                    var cBUF = _oz(z, 138, oZTF, hYTF, gg);
                    _(fAUF, cBUF);
                    _(o0TF, fAUF);
                    var hCUF = _mz(z, 'a', ['catchtap', 139, 'data-user-no', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], oZTF, hYTF, gg);
                    _(o0TF, hCUF);
                    _(x9TF, o0TF);
                    var oDUF = _n('v');
                    _rz(z, oDUF, 'class', 144, oZTF, hYTF, gg);
                    var cEUF = _oz(z, 145, oZTF, hYTF, gg);
                    _(oDUF, cEUF);
                    _(x9TF, oDUF);
                    _(l3TF, x9TF);
                    var oFUF = _mz(z, 'a', ['catchtap', 146, 'data-index', 1, 'src', 2, 'vClass', 3, 'webp', 4], [], oZTF, hYTF, gg);
                    _(l3TF, oFUF);
                    _(c1TF, l3TF);
                    return c1TF;
                };
                fWTF.wxXCkey = 4;
                _2z(z, 122, cXTF, e, s, gg, fWTF, 'item', 'index', 'index');
                _(cJTF, oVTF);
            }
            cJTF.wxXCkey = 1;
            cJTF.wxXCkey = 3;
            _(o4QF, fITF);
            var x5QF = _v();
            _(o4QF, x5QF);
            if (_oz(z, 151, e, s, gg)) {
                x5QF.wxVkey = 1;
                var lGUF = _n('v');
                _rz(z, lGUF, 'class', 152, e, s, gg);
                var aHUF = _n('bw');
                _rz(z, aHUF, 'hintText', 153, e, s, gg);
                _(lGUF, aHUF);
                _(x5QF, lGUF);
            }
            var tIUF = _mz(z, 'p', ['bind:close', 154, 'show', 1, 'title', 2], [], e, s, gg);
            var eJUF = _mz(z, 'v', ['class', 157, 'slot', 1], [], e, s, gg);
            var bKUF = _n('v');
            _rz(z, bKUF, 'class', 159, e, s, gg);
            var oLUF = _n('v');
            _rz(z, oLUF, 'class', 160, e, s, gg);
            var xMUF = _oz(z, 161, e, s, gg);
            _(oLUF, xMUF);
            _(bKUF, oLUF);
            var oNUF = _n('v');
            _rz(z, oNUF, 'class', 162, e, s, gg);
            var fOUF = _mz(z, 'a', ['src', 163, 'vClass', 1, 'webp', 2], [], e, s, gg);
            _(oNUF, fOUF);
            var cPUF = _n('v');
            _rz(z, cPUF, 'class', 166, e, s, gg);
            _(oNUF, cPUF);
            var hQUF = _mz(z, 'a', ['src', 167, 'vClass', 1, 'webp', 2], [], e, s, gg);
            _(oNUF, hQUF);
            var oRUF = _n('v');
            _rz(z, oRUF, 'class', 170, e, s, gg);
            _(oNUF, oRUF);
            var cSUF = _mz(z, 'a', ['src', 171, 'vClass', 1, 'webp', 2], [], e, s, gg);
            _(oNUF, cSUF);
            _(bKUF, oNUF);
            var oTUF = _n('v');
            _rz(z, oTUF, 'class', 174, e, s, gg);
            var lUUF = _n('text');
            _rz(z, lUUF, 'class', 175, e, s, gg);
            var aVUF = _oz(z, 176, e, s, gg);
            _(lUUF, aVUF);
            _(oTUF, lUUF);
            var tWUF = _n('text');
            _rz(z, tWUF, 'class', 177, e, s, gg);
            var eXUF = _oz(z, 178, e, s, gg);
            _(tWUF, eXUF);
            _(oTUF, tWUF);
            var bYUF = _n('text');
            _rz(z, bYUF, 'class', 179, e, s, gg);
            var oZUF = _oz(z, 180, e, s, gg);
            _(bYUF, oZUF);
            _(oTUF, bYUF);
            _(bKUF, oTUF);
            var x1UF = _n('v');
            _rz(z, x1UF, 'class', 181, e, s, gg);
            var o2UF = _oz(z, 182, e, s, gg);
            _(x1UF, o2UF);
            _(bKUF, x1UF);
            var f3UF = _n('v');
            _rz(z, f3UF, 'class', 183, e, s, gg);
            var c4UF = _oz(z, 184, e, s, gg);
            _(f3UF, c4UF);
            _(bKUF, f3UF);
            var h5UF = _n('v');
            _rz(z, h5UF, 'class', 185, e, s, gg);
            var o6UF = _oz(z, 186, e, s, gg);
            _(h5UF, o6UF);
            _(bKUF, h5UF);
            var c7UF = _n('v');
            _rz(z, c7UF, 'class', 187, e, s, gg);
            var o8UF = _oz(z, 188, e, s, gg);
            _(c7UF, o8UF);
            _(bKUF, c7UF);
            var l9UF = _n('v');
            _rz(z, l9UF, 'class', 189, e, s, gg);
            var a0UF = _n('v');
            var tAVF = _oz(z, 190, e, s, gg);
            _(a0UF, tAVF);
            _(l9UF, a0UF);
            var eBVF = _n('v');
            var bCVF = _oz(z, 191, e, s, gg);
            _(eBVF, bCVF);
            _(l9UF, eBVF);
            _(bKUF, l9UF);
            _(eJUF, bKUF);
            var oDVF = _n('v');
            _rz(z, oDVF, 'class', 192, e, s, gg);
            var xEVF = _mz(z, 'v', ['bindtap', 193, 'class', 1], [], e, s, gg);
            var oFVF = _oz(z, 195, e, s, gg);
            _(xEVF, oFVF);
            _(oDVF, xEVF);
            _(eJUF, oDVF);
            var fGVF = _n('t');
            _(eJUF, fGVF);
            _(tIUF, eJUF);
            _(o4QF, tIUF);
            var cHVF = _n('an');
            _rz(z, cHVF, 'id', 196, e, s, gg);
            _(o4QF, cHVF);
            var hIVF = _n('e7');
            _rz(z, hIVF, 'pageSn', 197, e, s, gg);
            _(o4QF, hIVF);
            var o6QF = _v();
            _(o4QF, o6QF);
            if (_oz(z, 198, e, s, gg)) {
                o6QF.wxVkey = 1;
                var oJVF = _mz(z, 'c', ['bind:close', 199, 'closeType', 1], [], e, s, gg);
                var cKVF = _n('v');
                _rz(z, cKVF, 'class', 201, e, s, gg);
                var lMVF = _n('v');
                _rz(z, lMVF, 'class', 202, e, s, gg);
                var aNVF = _oz(z, 203, e, s, gg);
                _(lMVF, aNVF);
                _(cKVF, lMVF);
                var tOVF = _n('v');
                _rz(z, tOVF, 'class', 204, e, s, gg);
                var ePVF = _mz(z, 'input', ['bindblur', 205, 'bindinput', 1, 'class', 2, 'placeholder', 3, 'placeholderClass', 4, 'type', 5, 'value', 6], [], e, s, gg);
                _(tOVF, ePVF);
                var bQVF = _n('v');
                _rz(z, bQVF, 'class', 212, e, s, gg);
                var oRVF = _oz(z, 213, e, s, gg);
                _(bQVF, oRVF);
                _(tOVF, bQVF);
                _(cKVF, tOVF);
                var oLVF = _v();
                _(cKVF, oLVF);
                if (_oz(z, 214, e, s, gg)) {
                    oLVF.wxVkey = 1;
                    var xSVF = _n('v');
                    _rz(z, xSVF, 'class', 215, e, s, gg);
                    var oTVF = _mz(z, 'a', ['src', 216, 'vClass', 1, 'webp', 2], [], e, s, gg);
                    _(xSVF, oTVF);
                    var fUVF = _oz(z, 219, e, s, gg);
                    _(xSVF, fUVF);
                    _(oLVF, xSVF);
                }
                var cVVF = _mz(z, 'v', ['bindtap', 220, 'class', 1], [], e, s, gg);
                var hWVF = _oz(z, 222, e, s, gg);
                _(cVVF, hWVF);
                _(cKVF, cVVF);
                oLVF.wxXCkey = 1;
                oLVF.wxXCkey = 3;
                _(oJVF, cKVF);
                _(o6QF, oJVF);
            }
            var oXVF = _mz(z, 'd2', ['haveBefore', -1, 'bind:cancel', 223, 'bind:chooseChange', 1, 'haveBeforeBorder', 2, 'options', 3, 'show', 4], [], e, s, gg);
            var cYVF = _mz(z, 'v', ['class', 228, 'slot', 1], [], e, s, gg);
            var oZVF = _oz(z, 230, e, s, gg);
            _(cYVF, oZVF);
            _(oXVF, cYVF);
            _(o4QF, oXVF);
            var f7QF = _v();
            _(o4QF, f7QF);
            if (_oz(z, 231, e, s, gg)) {
                f7QF.wxVkey = 1;
                var l1VF = _mz(z, 'c', ['bind:close', 232, 'closeType', 1], [], e, s, gg);
                var a2VF = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 234, 'style', 1], [], e, s, gg);
                var t3VF = _n('v');
                _rz(z, t3VF, 'class', 236, e, s, gg);
                var e4VF = _oz(z, 237, e, s, gg);
                _(t3VF, e4VF);
                _(a2VF, t3VF);
                var b5VF = _n('v');
                _rz(z, b5VF, 'class', 238, e, s, gg);
                var o6VF = _n('text');
                var x7VF = _oz(z, 239, e, s, gg);
                _(o6VF, x7VF);
                _(b5VF, o6VF);
                var o8VF = _oz(z, 240, e, s, gg);
                _(b5VF, o8VF);
                _(a2VF, b5VF);
                var f9VF = _n('v');
                _rz(z, f9VF, 'class', 241, e, s, gg);
                var c0VF = _n('text');
                var hAWF = _oz(z, 242, e, s, gg);
                _(c0VF, hAWF);
                _(f9VF, c0VF);
                var oBWF = _oz(z, 243, e, s, gg);
                _(f9VF, oBWF);
                _(a2VF, f9VF);
                var cCWF = _n('v');
                _rz(z, cCWF, 'class', 244, e, s, gg);
                var oDWF = _n('text');
                var lEWF = _oz(z, 245, e, s, gg);
                _(oDWF, lEWF);
                _(cCWF, oDWF);
                var aFWF = _oz(z, 246, e, s, gg);
                _(cCWF, aFWF);
                _(a2VF, cCWF);
                var tGWF = _n('v');
                _rz(z, tGWF, 'class', 247, e, s, gg);
                var eHWF = _n('text');
                var bIWF = _oz(z, 248, e, s, gg);
                _(eHWF, bIWF);
                _(tGWF, eHWF);
                var oJWF = _oz(z, 249, e, s, gg);
                _(tGWF, oJWF);
                _(a2VF, tGWF);
                var xKWF = _n('v');
                _rz(z, xKWF, 'class', 250, e, s, gg);
                var oLWF = _n('text');
                var fMWF = _oz(z, 251, e, s, gg);
                _(oLWF, fMWF);
                _(xKWF, oLWF);
                var cNWF = _oz(z, 252, e, s, gg);
                _(xKWF, cNWF);
                _(a2VF, xKWF);
                _(l1VF, a2VF);
                _(f7QF, l1VF);
            }
            var hOWF = _mz(z, 'b0', ['bind:end', 253, 'imgList', 1, 'visible', 2], [], e, s, gg);
            _(o4QF, hOWF);
            x5QF.wxXCkey = 1;
            x5QF.wxXCkey = 3;
            o6QF.wxXCkey = 1;
            o6QF.wxXCkey = 3;
            f7QF.wxXCkey = 1;
            f7QF.wxXCkey = 3;
            _(r, o4QF);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        if (path && e_[path]) {
            outerGlobal.__wxml_comp_version__ = 0.02;
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx19_XC_80';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                if (typeof outerGlobal.__webview_engine_version__ != 'undefined' && outerGlobal.__webview_engine_version__ + 0.000001 >= 0.020001 && outerGlobal.__mergeData__) {
                    env = outerGlobal.__mergeData__(env, dd);
                }
                try {
                    main(env, {}, root, global);
                    _tsd(root);
                    if (typeof outerGlobal.__webview_engine_version__ == 'undefined' || outerGlobal.__webview_engine_version__ + 0.000001 < 0.010001) {
                        return _ev(root);
                    }
                } catch (err) {
                    console.log('CatchClause', err);
                    console.log('CatchClause', err);
                    console.log(err);
                }
                g = '';
                return root;
            };
        }
    };
})(
    __g.a,
    __g.b,
    __g.c,
    __g.d,
    __g.e,
    __g.f,
    __g.g,
    __g.h,
    __g.i,
    __g.j,
    __g.k,
    __g.l,
    __g.m,
    __g.n,
    __g.o,
    __g.p,
    __g.q,
    __g.r,
    __g.s,
    __g.t,
    __g.u,
    __g.v,
    __g.w,
    __g.x,
    __g.y,
    __g.z,
    __g.A,
    __g.B,
    __g.C,
    __g.D,
    __g.E,
    __g.F,
    __g.G,
    __g.H,
    __g.I,
    __g.J,
    __g.K,
    __g.L,
    __g.M,
    __g.N,
    __g.O,
    __g.P,
    __g.Q,
    __g.R,
    __g.S,
    __g.T,
    __g.U,
    __g.V,
    __g.W,
    __g.X,
    __g.Y,
    __g.Z,
    __g.aa
);
if (__vd_version_info__.delayedGwx || false) {
    $gwx19_XC_80();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/setRecoCommison/setRecoCommison.wxml'] = [$gwx19_XC_80, './packageHelpSell/pages/setRecoCommison/setRecoCommison.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/setRecoCommison/setRecoCommison.wxml'] = $gwx19_XC_80('./packageHelpSell/pages/setRecoCommison/setRecoCommison.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageHelpSell/pages/setRecoCommison/setRecoCommison.wxss'] = setCssToHead(
        [
            'body{display:flex;flex-direction:column;min-height:100vh;width:100%}\n.',
            [1],
            'tt{flex-grow:1;min-height:',
            [0, 400],
            '}\n.',
            [1],
            'e0_,.',
            [1],
            'tt{position:relative}\n.',
            [1],
            'e0_{align-items:center;border:',
            [0, 2],
            ' solid rgba(0,0,0,.24);border-radius:',
            [0, 4],
            ';color:#58595b;display:flex;font-size:',
            [0, 24],
            ';height:',
            [0, 36],
            ';margin-left:',
            [0, 12],
            ';padding:0 ',
            [0, 8],
            '}\n.',
            [1],
            'e0_ .',
            [1],
            'nl{background-color:#ff6722;border-radius:50%;color:#fff;height:',
            [0, 16],
            ';position:absolute;right:0;top:0;transform:translate(50%,-50%);width:',
            [0, 16],
            '}\n.',
            [1],
            'e0-{align-items:flex-start;color:#fa5151;display:flex;font-size:',
            [0, 24],
            ';line-height:',
            [0, 32],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'e0- .',
            [1],
            'aio{flex-shrink:0;height:',
            [0, 30],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 30],
            '}\n.',
            [1],
            'e1a{background:#fff;padding:',
            [0, 32],
            '}\n.',
            [1],
            'e1a .',
            [1],
            'de0{align-items:center;color:#151516;display:flex;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'e1a .',
            [1],
            'e1b{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:1;margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'e1a .',
            [1],
            'e1c{align-items:center;border:',
            [0, 2],
            ' solid rgba(0,0,0,.16);border-radius:',
            [0, 8],
            ';display:flex;height:',
            [0, 84],
            ';justify-content:space-between;margin-top:',
            [0, 24],
            ';padding:0 ',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'e1a .',
            [1],
            'e1c .',
            [1],
            'ctk{font-family:ktt-number;height:',
            [0, 84],
            ';line-height:',
            [0, 84],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'e1a .',
            [1],
            'e1c .',
            [1],
            'ctk,.',
            [1],
            'e1a .',
            [1],
            'e1c .',
            [1],
            'di{color:#151516;font-size:',
            [0, 34],
            '}\n.',
            [1],
            'e1a .',
            [1],
            'e1c .',
            [1],
            'di{font-weight:700;line-height:1}\n.',
            [1],
            'e1a .',
            [1],
            'x2{margin-top:',
            [0, 20],
            '}\n.',
            [1],
            'e1a .',
            [1],
            'bzx,.',
            [1],
            'e1a .',
            [1],
            'x2{align-items:center;display:flex}\n.',
            [1],
            'e1a .',
            [1],
            'bzx{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'e1a .',
            [1],
            'bzx .',
            [1],
            'gq{color:#151516;font-family:ktt-number;font-size:',
            [0, 36],
            ';line-height:',
            [0, 40],
            '}\n.',
            [1],
            'e1a .',
            [1],
            'bzx .',
            [1],
            'e1d{font-size:',
            [0, 26],
            ';margin-left:',
            [0, 24],
            '}\n.',
            [1],
            'btn,.',
            [1],
            'e1a .',
            [1],
            'bzx .',
            [1],
            'e1d{color:var(--theme-color-green,#07c160)}\n.',
            [1],
            'btn{align-items:center;background:rgba(7,193,96,.1);border-radius:',
            [0, 8],
            ';display:flex;font-size:',
            [0, 28],
            ';justify-content:center}\n.',
            [1],
            'btn.',
            [1],
            'b30{font-size:',
            [0, 24],
            ';height:',
            [0, 72],
            ';margin-right:',
            [0, 16],
            ';width:',
            [0, 230],
            '}\n.',
            [1],
            'btn.',
            [1],
            'b30 .',
            [1],
            'ka{font-family:ktt-number;font-size:',
            [0, 28],
            '}\n.',
            [1],
            'btn.',
            [1],
            'b30 .',
            [1],
            'def{font-size:',
            [0, 28],
            ';font-weight:700;margin-right:',
            [0, 8],
            '}\n.',
            [1],
            'btn.',
            [1],
            'x4{background:var(--theme-color-green,#07c160);color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';margin-top:',
            [0, 24],
            ';width:',
            [0, 686],
            '}\n.',
            [1],
            'btn.',
            [1],
            'aim{background:#fff;border:',
            [0, 2],
            ' solid rgba(7,193,96,.5);color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';height:',
            [0, 60],
            ';width:',
            [0, 172],
            '}\n.',
            [1],
            'btn.',
            [1],
            'cxn{background:var(--theme-color-green,#07c160);color:#fff;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';margin-top:',
            [0, 40],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'a3z{background:#fff;margin:',
            [0, 24],
            ' 0}\n.',
            [1],
            'a3z .',
            [1],
            'e1e{color:#151516;font-size:',
            [0, 30],
            ';height:',
            [0, 96],
            ';padding:0 ',
            [0, 32],
            '}\n.',
            [1],
            'a3z .',
            [1],
            'e1e,.',
            [1],
            'a3z .',
            [1],
            'e1f{align-items:center;display:flex}\n.',
            [1],
            'a3z .',
            [1],
            'e1f{border-top:1px solid rgba(0,0,0,.03)}\n.',
            [1],
            'a3z .',
            [1],
            'e1f .',
            [1],
            'h9{background:rgba(0,0,0,.03);height:',
            [0, 42],
            ';width:',
            [0, 2],
            '}\n.',
            [1],
            'a3z .',
            [1],
            'e1f .',
            [1],
            'ac3{align-items:center;display:flex;flex-direction:column;height:',
            [0, 150],
            ';justify-content:center;width:',
            [0, 248],
            '}\n.',
            [1],
            'a3z .',
            [1],
            'e1f .',
            [1],
            'ac3 .',
            [1],
            'e1g{color:#151516;font-family:ktt-number;font-size:',
            [0, 32],
            ';line-height:',
            [0, 44],
            '}\n.',
            [1],
            'a3z .',
            [1],
            'e1f .',
            [1],
            'ac3 .',
            [1],
            'e1g wx-text{font-size:',
            [0, 26],
            '}\n.',
            [1],
            'a3z .',
            [1],
            'e1f .',
            [1],
            'ac3 .',
            [1],
            'ct2{color:#9c9c9c;font-size:',
            [0, 24],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 8],
            '}\n.',
            [1],
            'e0t{background:#fff;justify-content:space-between;padding:',
            [0, 32],
            '}\n.',
            [1],
            'e0t,.',
            [1],
            'e0t .',
            [1],
            'a-n{align-items:center;display:flex}\n.',
            [1],
            'e0t .',
            [1],
            'a-n{color:#151516;font-size:',
            [0, 30],
            ';line-height:1}\n.',
            [1],
            'e0t .',
            [1],
            'e1h{align-items:center;color:#9c9c9c;display:flex;font-size:',
            [0, 24],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'vc{background:#fff;border-top:1px solid rgba(0,0,0,.03);flex-grow:1}\n.',
            [1],
            'vc .',
            [1],
            'bys{padding:',
            [0, 16],
            ' ',
            [0, 32],
            '!important}\n.',
            [1],
            'vc .',
            [1],
            'tab-wrap{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);border-top:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'vc .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{width:',
            [0, 250],
            '}\n.',
            [1],
            'vc .',
            [1],
            'tab-wrap .',
            [1],
            'a1f,.',
            [1],
            'vc .',
            [1],
            'tab-wrap .',
            [1],
            'tab-item{align-items:center;display:flex;height:',
            [0, 96],
            ';justify-content:center}\n.',
            [1],
            'vc .',
            [1],
            'tab-wrap .',
            [1],
            'a1f{color:#58595b;font-size:',
            [0, 32],
            '}\n.',
            [1],
            'vc .',
            [1],
            'tab-wrap .',
            [1],
            'a1f.',
            [1],
            'a0l{color:var(--theme-color-green,#07c160);font-weight:700;position:relative}\n.',
            [1],
            'vc .',
            [1],
            'tab-wrap .',
            [1],
            'a1f.',
            [1],
            'a0l::after{background:var(--theme-color-green,#07c160);bottom:0;content:"";height:',
            [0, 4],
            ';left:50%;position:absolute;transform:translateX(-50%);width:100%}\n.',
            [1],
            'vc .',
            [1],
            'a30{align-items:center;border-top:1px solid rgba(0,0,0,.03);display:flex;justify-content:space-between;padding:',
            [0, 24],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'vc .',
            [1],
            'a30:first-child{border-top:none}\n.',
            [1],
            'vc .',
            [1],
            'a30 .',
            [1],
            'h{border-radius:',
            [0, 8],
            ';height:',
            [0, 76],
            ';overflow:hidden;position:relative;width:',
            [0, 76],
            '}\n.',
            [1],
            'vc .',
            [1],
            'a30 .',
            [1],
            'h .',
            [1],
            'ab{background:rgba(0,0,0,.48);bottom:0;color:#fff;font-size:',
            [0, 16],
            ';height:',
            [0, 28],
            ';left:0;line-height:',
            [0, 28],
            ';position:absolute;text-align:center;width:',
            [0, 76],
            '}\n.',
            [1],
            'vc .',
            [1],
            'a30 .',
            [1],
            'bkw{flex:1;margin-left:',
            [0, 20],
            '}\n.',
            [1],
            'vc .',
            [1],
            'a30 .',
            [1],
            'bkw .',
            [1],
            'ahj{align-items:center;display:flex}\n.',
            [1],
            'vc .',
            [1],
            'a30 .',
            [1],
            'bkw .',
            [1],
            'ahj .',
            [1],
            'j2{color:#151516;font-size:',
            [0, 30],
            ';line-height:',
            [0, 40],
            ';max-width:',
            [0, 440],
            ';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.',
            [1],
            'vc .',
            [1],
            'a30 .',
            [1],
            'bkw .',
            [1],
            'ahj .',
            [1],
            'a13{height:',
            [0, 48],
            ';margin-left:',
            [0, 12],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'vc .',
            [1],
            'a30 .',
            [1],
            'bkw .',
            [1],
            'e1i{color:#9c9c9c;font-size:',
            [0, 26],
            ';line-height:',
            [0, 42],
            '}\n.',
            [1],
            'vc .',
            [1],
            'a30 .',
            [1],
            'e1j{height:',
            [0, 48],
            ';width:',
            [0, 48],
            '}\n.',
            [1],
            'c9s{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'c9s .',
            [1],
            'e1k{font-size:',
            [0, 34],
            ';line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'c9s .',
            [1],
            'bhw,.',
            [1],
            'c9s .',
            [1],
            'e1k{color:#151516;font-weight:700}\n.',
            [1],
            'c9s .',
            [1],
            'bhw{align-items:center;background:rgba(0,0,0,.03);display:flex;font-size:',
            [0, 30],
            ';height:',
            [0, 90],
            ';justify-content:space-between;margin-top:',
            [0, 40],
            ';padding:0 ',
            [0, 24],
            ';width:',
            [0, 500],
            '}\n.',
            [1],
            'c9s .',
            [1],
            'bhw .',
            [1],
            'e1l{height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';width:',
            [0, 400],
            '}\n.',
            [1],
            'e1m{background:#fff}\n.',
            [1],
            'e1m .',
            [1],
            'jr{border-top:1px solid rgba(0,0,0,.03);padding:',
            [0, 24],
            '}\n.',
            [1],
            'e1m .',
            [1],
            'e1n{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;width:',
            [0, 702],
            '}\n.',
            [1],
            'e1o{padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 28],
            ';position:relative}\n.',
            [1],
            'e1o .',
            [1],
            'e1p{color:#151516;font-size:',
            [0, 32],
            ';line-height:1;margin-top:',
            [0, 48],
            '}\n.',
            [1],
            'e1o .',
            [1],
            'e1p:first-child{margin-top:0}\n.',
            [1],
            'e1o .',
            [1],
            'e0o{align-items:center;display:flex;justify-content:space-between;margin-top:',
            [0, 32],
            ';padding:0 ',
            [0, 48],
            '}\n.',
            [1],
            'e1o .',
            [1],
            'e0o .',
            [1],
            'd3t{height:',
            [0, 84],
            ';width:',
            [0, 84],
            '}\n.',
            [1],
            'e1o .',
            [1],
            'e0o .',
            [1],
            'b0w{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/0ffa.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 10],
            ';width:',
            [0, 46],
            '}\n.',
            [1],
            'e1o .',
            [1],
            'e1q{color:#58595b;display:flex;font-size:',
            [0, 26],
            ';justify-content:space-between;line-height:',
            [0, 34],
            ';margin-top:',
            [0, 16],
            ';text-align:center}\n.',
            [1],
            'e1o .',
            [1],
            'e1q .',
            [1],
            'e1r{width:',
            [0, 212],
            '}\n.',
            [1],
            'e1o .',
            [1],
            'e1q .',
            [1],
            'e1s{width:',
            [0, 134],
            '}\n.',
            [1],
            'e1o .',
            [1],
            'e1q .',
            [1],
            'e1t{padding-left:',
            [0, 52],
            ';width:',
            [0, 212],
            '}\n.',
            [1],
            'e1o .',
            [1],
            'b_c{color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';line-height:',
            [0, 34],
            ';margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'e1o .',
            [1],
            'x2{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 12],
            '}\n.',
            [1],
            'drn{background:#fff;border-radius:',
            [0, 16],
            ';padding:',
            [0, 48],
            ' ',
            [0, 40],
            ' ',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'drn .',
            [1],
            'dro{color:#151516;font-size:',
            [0, 34],
            ';font-weight:700;line-height:',
            [0, 46],
            ';text-align:center}\n.',
            [1],
            'drn .',
            [1],
            'ck9{color:#58595b;font-size:',
            [0, 28],
            ';line-height:',
            [0, 40],
            ';margin-top:',
            [0, 16],
            '}\n.',
            [1],
            'drn .',
            [1],
            'ck9 wx-text{color:#151516;font-weight:700}\n.',
            [1],
            'drn .',
            [1],
            'ck9:first-child{margin-top:',
            [0, 24],
            '}\n.',
            [1],
            'euo{align-items:center;border-bottom:1px solid rgba(0,0,0,.03);color:#58595b;display:flex;font-size:',
            [0, 28],
            ';justify-content:center;line-height:',
            [0, 28],
            ';padding:',
            [0, 34],
            ' 0}\n.',
            [1],
            'tt{background:#fff}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageHelpSell/pages/setRecoCommison/setRecoCommison.wxss:1:6402)',
        {
            path: './packageHelpSell/pages/setRecoCommison/setRecoCommison.wxss'
        }
    );
}
