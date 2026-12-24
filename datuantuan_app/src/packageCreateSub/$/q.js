Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.m = void 0;
var t = require('../../@babel/runtime/w');
var e = require('../../c');
require('../../n/bh/a');
exports.m = (0, e.b$)({
    externalClasses: ['movable-item-class'],
    p: {
        list: [
            4,
            [],
            function (t) {
                var e = this.preFormatList(t);
                var i = Math.ceil(e.length / this.countOneLine);
                this.beforeMoveList = this.getSortList(e);
                this.s({
                    lineCount: i,
                    sortList: this.beforeMoveList
                });
            }
        ],
        itemHeight: [1, 200],
        itemWidth: [1, 200],
        grap: [1, 14],
        countOneLine: [1, 3],
        enableDrag: [2, true]
    },
    d: {
        lineCount: 1,
        sortList: [],
        draging: false,
        dragTargetKey: '',
        lastDragToIndex: 0
    },
    m: {
        preFormatList: (t) => t,
        outputFormatList: (t) => t,
        getSortList(i) {
            var { itemHeight: a, itemWidth: r, grap: s, countOneLine: o } = this;
            return i.map((i, n) => {
                var h = Math.ceil((n + 1) % o) || o;
                var g = Math.ceil((n + 1) / o);
                return t(
                    t({}, i),
                    {},
                    {
                        x: (h - 1) * Math.floor((0, e.I)(r + s)),
                        y: (g - 1) * Math.floor((0, e.I)(a)) + Math.max(0, g - 1) * Math.floor((0, e.I)(s))
                    }
                );
            });
        },
        handleDragStart(t) {
            var { index: i, key: a } = (0, e.g)(t);
            var { sortList: r, draging: s, enableDrag: o } = this;
            !o ||
                s ||
                r[i].disabled ||
                this.s({
                    dragTargetKey: a,
                    lastDragToIndex: i,
                    draging: true
                });
        },
        handleChange(i) {
            var { x: a, y: r, source: s } = (0, e.g)(i);
            var { draging: o, grap: n, itemWidth: h, itemHeight: g, countOneLine: d, sortList: l, lastDragToIndex: L } = this;
            if ('touch' === s && o) {
                for (
                    var u = Math.floor(((0, e.ab)(a) + h / 2) / (h + n)) || 0, m = Math.floor(((0, e.ab)(r) + g / 2) / (g + n)), c = Math.min(m * d + u, l.length - 1);
                    c >= 0 && l[c].disabled;

                ) {
                    c--;
                }
                if (c >= 0 && c !== L) {
                    var v = (0, e.dB)(l);
                    var p = v.splice(L, 1)[0];
                    v.splice(c, 0, p);
                    var b = this.getSortList(v);
                    this.s(
                        t(
                            {
                                lastDragToIndex: c
                            },
                            b.reduce(
                                (t, e, i) =>
                                    i !== c
                                        ? ((t['sortList[' + i + ']'] = e), t)
                                        : (Object.keys(e).map((a) => {
                                              if (-1 === ['x', 'y'].indexOf(a)) {
                                                  t['sortList[' + i + '].' + a] = e[a];
                                              }
                                          }),
                                          t),
                                {}
                            )
                        )
                    );
                }
            }
        },
        onMoveListChange(t) {
            this.t('onListChange', {
                list: t
            });
        },
        handleTouchEnd() {
            var { draging: t, sortList: e } = this;
            var i = this.outputFormatList(e);
            if (t) {
                this.s({
                    draging: false,
                    dragTargetKey: '',
                    sortList: this.getSortList(e)
                });
            }
            this.onMoveListChange(i);
        }
    }
});
