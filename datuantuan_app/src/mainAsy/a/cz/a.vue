<template>
    <view>
        <c useDefaultBg @close="handleClose" :closeType="richTextData.showClose ? 'act' : ''">
            <v @tap.native="vU" class="gm">
                <v class="t" v-if="richTextData.title">
                    <g lazyLoad externalClass="bx3" :src="richTextData.title.icon" v-if="richTextData.title.icon"></g>
                    <text class="bx4">{{ richTextData.title.text }}</text>
                </v>
                <v class="bx5" v-for="(item, index) in richTextData.paragraphs" :key="index">
                    <text :style="subItem.style || ''" v-for="(subItem, index1) in item" :key="index1">{{ subItem.text }}</text>
                </v>
                <v class="lm">
                    <v class="bxo">{{ richTextData.buttonText || '查看详情' }}</v>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var a = require('../../../@babel/runtime/w');
var t = require('../../../c');
function e(t, e) {
    return a(
        a({}, t),
        {},
        {
            paragraphs: t.paragraphs.map((t, i) =>
                t.map((t, r) =>
                    a(
                        a({}, t),
                        {},
                        {
                            text: e(t.text, {
                                source: 'paragraph',
                                paraIndex: i,
                                segIndex: r
                            })
                        }
                    )
                )
            )
        }
    );
}
(0, t.p)({
    p: {
        bizToastData: [3, {}],
        bizToastName: [0, '']
    },
    d: {
        visible: false,
        richTextData: {},
        firstTime: '',
        changeType: 1
    },
    lifetimes: {
        attached() {
            this.queryData();
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        queryData: (0, t._)(function () {
            var that = this;
            var { bizToastName: i, bizToastData: r } = that;
            var l = null == r ? void 0 : r.firstTime;
            var n = null == r ? void 0 : r.changeType;
            var s = null == r ? void 0 : r.ddlDate;
            var o = null == r ? void 0 : r.increNum;
            return (0, t.G)(
                (0, t.o)(function () {
                    return (0, t.f)((0, t.bg)().getConfig(), function (t) {
                        var { richTextData: r = {}, richTextData2: c = {}, multiMallUpgradeToastText: u = {}, complaintIncreaseToastText: p = {} } = t || {};
                        var T = null;
                        'multiMallUpgradeToast' === i && s
                            ? (T = e(u, (a) => a.replaceAll('{{ddlDate}}', s)))
                            : 'captainCertificationChangeToast' === i && l
                            ? (T = e(2 === n ? c : r, (a) => a.replaceAll('{{firstTime}}', l)))
                            : 'complaintIncreaseToast' === i && o && (T = e(p, (a) => a.replaceAll('{{violationCount}}', o >= 100 ? '99+' : o)));
                        if (T) {
                            that.s({
                                richTextData: T,
                                visible: true
                            });
                        }
                    });
                }, t.q)
            );
        }),
        handleClose() {
            this.s({
                visible: false
            });
            this.t('close');
        },
        vU() {
            var { richTextData: a } = this;
            this.handleClose();
            if (a.jumpUrl) {
                (0, t.O)({
                    url: a.jumpUrl
                });
            }
        }
    }
});
</script>
<style>
.gm {
    background-color: #fff;
    border-radius: 24rpx;
    padding: 40rpx;
    width: 100%;
}
.gm .t {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-bottom: 34rpx;
}
.gm .t .bx3 {
    height: 56rpx;
    margin-right: 16rpx;
    width: 56rpx;
}
.gm .t .bx4 {
    color: #151516;
    font-size: 44rpx;
    font-weight: 500;
}
.gm .bx5 {
    margin-bottom: 16rpx;
    width: 100%;
}
.gm .bx5 text {
    color: #151516;
    font-size: 28rpx;
    line-height: 48rpx;
}
.gm .lm {
    margin-top: 22rpx;
}
.gm .bxo {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 500rpx;
}
</style>
