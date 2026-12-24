<template>
    <view>
        <v :class="'fhw ' + (functionList.length === 2 ? 'fhx' : 'dcw')" v-if="show && functionList.length > 0">
            <v @tap.native.stop.prevent="Pv($event, { id: item.id })" class="item" :data-id="item.id" v-for="(item, index) in functionList" :key="index">
                <a :src="item.icon" vClass="e_"></a>

                <v class="j2">{{ item.name }}</v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var t = require('../../../c');
require('../../../n/bh/a');
(0, t.p)({
    p: {
        chatTextLinkWhite: [3, {}],
        isLeft: [2, false],
        show: [
            2,
            false,
            function (i) {
                if (i) {
                    var { messageItem: { ts: e = '' } = {}, functionList: s, chatTextLinkWhite: a, isLeft: n } = this;
                    var h = [...s];
                    if (0 === (0, t.k)(this, 'messageItem.type')) {
                        var r = (0, t.k)(this, 'messageItem.content');
                        var d = (0, t.k)(a, 'white') || [];
                        if (
                            r &&
                            ((t, i) => {
                                if (!i || 0 === i.length) {
                                    return false;
                                }
                                var e = t.match(/(https?:\/\/)?([\w-]+\.)+[a-zA-Z]{2,}/g) || [];
                                return (
                                    0 !== e.length &&
                                    !((t, i) => {
                                        for (var e = 0; e < t.length; e++) {
                                            for (var s = t[e], a = 0; a < i.length; a++) {
                                                var n = i[a];
                                                if (s.includes(n)) {
                                                    return true;
                                                }
                                            }
                                        }
                                    })(e, i)
                                );
                            })(r, d)
                        ) {
                            var c = h.findIndex((t) => 'copy' === t.id);
                            if (c > -1) {
                                h.splice(c, 1);
                            }
                        }
                    }
                    if (Date.now() / 1000 - e > 120 || n) {
                        var o = h.findIndex((t) => 'withdraw' === t.id);
                        if (o > -1) {
                            h.splice(o, 1);
                        }
                    }
                    this.s({
                        functionList: h
                    });
                }
            }
        ],
        messageItem: [3, {}],
        noCopy: [
            2,
            false,
            function (t) {
                if (t) {
                    var { functionList: i } = this;
                    var e = i.findIndex((t) => 'copy' === t.id);
                    if (e > -1) {
                        i.splice(e, 1);
                        this.s({
                            functionList: i
                        });
                    }
                }
            }
        ],
        idx: [1, -1]
    },
    d: {
        functionList: [
            {
                id: 'copy',
                icon: (0, t.u)('wx/2fd4'),
                name: '复制'
            },
            {
                id: 'withdraw',
                icon: (0, t.u)('wx/0040'),
                name: '撤回'
            }
        ]
    },
    m: {
        Pv(i) {
            var { id: e } = (0, t.g)(i);
            var { messageItem: s, idx: a } = this;
            var { content: n } = s;
            switch (e) {
                case 'copy':
                    (0, t.P)({
                        data: n
                    });
                    this.t('handleLongpress', {
                        isShow: false
                    });
                    break;
                case 'withdraw':
                    this.t('handleLongpress', {
                        isShow: false
                    });
                    t.w.hideKeyboard();
                    this.t('switchMsgWithdrawOperation', {
                        messageItem: s,
                        idx: a
                    });
            }
        }
    }
});
</script>
<style>
.fhw {
    display: flex;
    left: 50%;
    position: absolute;
    top: -120rpx;
    transform: translateX(-50%);
    z-index: 8;
}
.fhw.dcw {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    height: 112rpx;
}
.fhw.dcw::before {
    border-color: rgba(0, 0, 0, 0.8) transparent transparent;
    border-style: solid;
    border-width: 8rpx 12rpx 0;
    bottom: -8rpx;
    content: '';
    height: 0;
    left: 55rpx;
    position: absolute;
    width: 0;
}
.fhw.fhx {
    background: rgba(0, 0, 0, 0.8);
    border-radius: 8rpx;
    height: 112rpx;
}
.fhw.fhx::before {
    border-color: rgba(0, 0, 0, 0.8) transparent transparent;
    border-style: solid;
    border-width: 8rpx 12rpx 0;
    bottom: -8rpx;
    content: '';
    height: 0;
    left: 115rpx;
    position: absolute;
    width: 0;
}
.fhw .item {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 12rpx 40rpx;
    width: 126.5rpx;
}
.fhw .item:not(:first-of-type) {
    border-left: 1px solid hsla(0, 0%, 61%, 0.6);
}
.fhw .item .e_ {
    height: 32rpx;
    margin-bottom: 8rpx;
    width: 32rpx;
}
.fhw .item .j2 {
    color: #fff;
    font-size: 24rpx;
    white-space: nowrap;
}
</style>
