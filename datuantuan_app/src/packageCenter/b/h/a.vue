<template>
    <view>
        <v class="cud">
            <v class="item-wrap">
                <v :class="'cue ' + (isExpired ? 'aka' : 'cuf')" v-if="isPicTextLink">视频号专用</v>
                <v @tap.native="agD" class="ah-">
                    <v class="h9">
                        <v :class="'left cuh ' + (isExpired ? 'aka' : '')">推广页面</v>
                        <v :class="'right cuh ' + (isExpired ? 'aka' : '')">
                            <a
                                mode="heightFix"
                                :src="PROMO_SCENE_TAG[schemeData.scene + '' + schemeData.type]"
                                vClass="cug"
                                v-if="PROMO_SCENE_TAG[schemeData.scene + '' + schemeData.type]"
                            ></a>
                            {{ title }}
                        </v>
                    </v>
                    <v class="h9">
                        <v class="left">{{ schemeData.type === LINK_TYPE.GROUP_PASSWORD ? '团口令' : '链接' }}</v>
                        <v :class="'right s_ ' + (isExpired ? 'aka' : '')">{{ schemeData.scheme ? schemeData.scheme : '链接生成中，请稍后查看' }}</v>
                    </v>
                    <v class="h9">
                        <v class="left">{{ isExpired ? '有效日期' : '有效期至' }}</v>
                        <v :class="'right ' + (isExpired ? 'aka' : '')">{{ dateText }}</v>
                    </v>
                </v>
                <v class="bq_">
                    <v @tap.native="agE" class="btn cui">查看数据</v>
                    <v @tap.native="copyScheme" :class="'btn ' + (isExpired || !schemeData.scheme ? 'aka' : '')">
                        复制{{ schemeData.type === LINK_TYPE.GROUP_PASSWORD ? '团口令' : '链接' }}
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../e/bv/e';
var t = require('../../../c');
require('../../../n/bh/a');
var i = require('../../c');
var p = 86400000;
(0, t.p)({
    p: {
        schemeData: [
            3,
            {},
            function () {
                this.init();
            }
        ]
    },
    d: {
        dateText: '',
        isExpired: false,
        isPicTextLink: false,
        title: '',
        PROMO_SCENE_TAG: {
            51: 'https://promotion.pddpic.com/promo/ktt/wx/1b29.png.slim.png',
            61: 'https://promotion.pddpic.com/promo/ktt/wx/0f48.png.slim.png',
            111: 'https://promotion.pddpic.com/promo/ktt/wx/35c3.png.slim.png',
            121: 'https://promotion.pddpic.com/promo/ktt/wx/fa1b.png.slim.png',
            53: 'https://promotion.pddpic.com/promo/ktt/wx/61df.png.slim.png',
            63: 'https://promotion.pddpic.com/promo/ktt/wx/61df.png.slim.png',
            64: 'https://promotion.pddpic.com/promo/ktt/wx/c31d.png.slim.png',
            54: 'https://promotion.pddpic.com/promo/ktt/wx/c31d.png.slim.png',
            151: 'https://promotion.pddpic.com/promo/ktt/wx/a379.png.slim.png'
        },
        LINK_TYPE: i.a
    },
    m: {
        init() {
            if (!this.inited) {
                this.inited = true;
                var { startedAt: o, serverTime: a, expiredAt: e, type: m = i.a.COMMON, scene: s, activityTitle: r } = this.schemeData || {};
                var c = a >= e;
                var d = '';
                if (c) {
                    d = t.N.formatTime(o, 'YYYY/MM/dd') + ' - ' + t.N.formatTime(e, 'YYYY/MM/dd') + ' (已失效)';
                } else {
                    var n = e - a > p ? Math.floor((e - a) / p) + '天后失效' : '即将失效';
                    d = t.N.formatTime(e, 'YYYY/MM/dd hh:mm:ss') + ' (' + n + ')';
                }
                var h = r || '';
                if (s === i.P.CAPTAIN) {
                    [i.a.OUT_H5_LINK, i.a.GROUP_PASSWORD].includes(m) && h ? (h += '的个人主页') : (h = '');
                }
                this.s({
                    isPicTextLink: m === i.a.PIC_TEXT,
                    isExpired: c,
                    dateText: d,
                    title: h
                });
            }
        },
        copyScheme() {
            if (!this.isExpired) {
                var { scheme: i } = this.schemeData || {};
                if (i) {
                    (0, t.P)({
                        data: i
                    });
                }
            }
        },
        agD() {
            var { scheme: i } = this.schemeData || {};
            if (i) {
                var { path: p } = (0, t.bB)(i) || {};
                if (p) {
                    var { collection_activity_no: o } = (0, t.bB)(p) || {};
                    if (o) {
                        (0, t.O)({
                            url: t.L.activity,
                            params: {
                                collection_activity_no: o
                            }
                        });
                    }
                }
            }
        },
        agE() {
            var { wxSchemeSn: i } = this.schemeData;
            if (i) {
                (0, t.T)({
                    pageName: 'ktt_promo_link_data',
                    params: {
                        scheme_sn: i
                    }
                });
            }
        }
    }
});
</script>
<style>
.cud {
    background-color: #fff;
    padding-top: 32rpx;
}
.cud .item-wrap {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin: auto;
    position: relative;
    width: 686rpx;
}
.cud .item-wrap .cue {
    align-items: center;
    border-radius: 8rpx 0 8rpx 0;
    display: flex;
    font-size: 22rpx;
    height: 30rpx;
    justify-content: center;
    left: 0;
    padding: 0 8rpx;
    position: absolute;
    top: 0;
}
.cud .item-wrap .cue.cuf {
    background-color: rgba(255, 103, 34, 0.12);
    color: #ff6722;
}
.cud .item-wrap .cue.aka {
    background-color: rgba(0, 0, 0, 0.12);
    color: #fff;
}
.cud .item-wrap .ah- {
    font-size: 28rpx;
    padding: 32rpx 32rpx 10rpx;
}
.cud .item-wrap .ah- .h9 {
    align-items: flex-start;
    display: flex;
    justify-content: flex-start;
    margin-bottom: 24rpx;
}
.cud .item-wrap .ah- .h9 .left {
    color: #9c9c9c;
    flex-basis: 136rpx;
    flex-shrink: 0;
    line-height: 40rpx;
}
.cud .item-wrap .ah- .h9 .right {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 28rpx;
    line-height: 40rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
}
.cud .item-wrap .ah- .h9 .right.s_ {
    -webkit-line-clamp: 1;
}
.cud .item-wrap .ah- .h9 .right .cug {
    display: inline-block;
    height: 32rpx;
    margin-right: 8rpx;
    vertical-align: -16%;
}
.cud .item-wrap .ah- .h9 .cuh {
    color: #151516;
    font-weight: 700;
}
.cud .item-wrap .ah- .h9 .aka {
    color: #9c9c9c;
}
.cud .item-wrap .bq_ {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    position: relative;
}
.cud .item-wrap .bq_:after {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 50%;
    position: absolute;
    top: 0;
    transform: translateX(-50%);
    width: 1px;
}
.cud .item-wrap .bq_ .btn {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
    height: 100%;
    justify-content: center;
    width: 50%;
}
.cud .item-wrap .bq_ .btn.cui {
    color: #58595b;
}
.cud .item-wrap .bq_ .btn.aka {
    opacity: 0.3;
}
</style>
