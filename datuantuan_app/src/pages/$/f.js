Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.o = exports.a = void 0;
var e = require('../../@babel/runtime/w');
var a = require('../../c');
var t = {
    showOperatePanel: false,
    operatePanelDisableScroll: true,
    operatePanelOptions: [],
    operatePanelType: '',
    itemsClass: '',
    operatePanelTitle: '',
    operatePanelShowCancel: true,
    operatePanelSelectIcon: false,
    operatePanelValue: '',
    operatePanelTips: []
};
var l = {
    handleShowOperatePanel(e) {
        var {
            showSelectIcon: a = false,
            operatePanelDisableScroll: t = true,
            itemsClass: l = '',
            options: o,
            value: r = '',
            title: p = '',
            showCancel: s = true,
            type: n = 'default',
            arrTips: i = []
        } = e;
        this.setData({
            showOperatePanel: true,
            operatePanelDisableScroll: t,
            operatePanelOptions: o,
            operatePanelType: n,
            itemsClass: l,
            operatePanelTitle: p,
            operatePanelShowCancel: s,
            operatePanelSelectIcon: a,
            operatePanelValue: r,
            operatePanelTips: i
        });
    },
    handleOperatePanelClose() {
        this.setData({
            showOperatePanel: false
        });
    }
};
exports.a = e(
    {
        data: t
    },
    l
);
exports.o = (0, a.b$)({
    d: t,
    m: l
});
