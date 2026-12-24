Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.b = void 0;
var e = require('../../c');
exports.b = (0, e.b$)({
    d: {
        bubbleIndex: 0,
        BUBBLE_GAP: 2000
    },
    m: {
        initBubbleInterval() {
            var { BUBBLE_GAP: e, bubbleList: t, bubbleIndex: b } = this;
            var l = b;
            this.bubbleInterval = setInterval(() => {
                l = ++l === t.length ? 0 : l;
                this.setData({
                    bubbleIndex: l
                });
            }, e);
        },
        B() {
            if (this.bubbleInterval) {
                clearInterval(this.bubbleInterval);
            }
        }
    },
    lifetimes: {
        detached: function () {
            this.B();
        }
    }
});
