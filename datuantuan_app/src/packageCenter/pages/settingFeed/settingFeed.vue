<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'个人主页'"></el>
            <v class="dfg dfh">
                <v class="bm_">
                    <v class="t">选择卡片皮肤</v>
                    <v @tap.native="handleSelect($event, { index })" class="dfi" :data-index="index" v-for="(item, index) in feedsThemeOption" :key="index">
                        <v :class="'vr ' + (!item.qualified ? 'ab' : item.selected ? 'lz' : '')"></v>

                        <v class="dfj">
                            <v class="dl">
                                <v class="bk6">{{ item.material.name }}</v>
                                <v class="ak1" v-if="item.qualified && item.expiredTs">有效期至{{ item.timeString }}</v>
                                <v @tap.native.stop.prevent="goAct($event, { item })" class="ak1" :data-item="item" v-else-if="item.jumpUrl">
                                    {{ item.material.sourceTxt }}
                                    <v class="d"></v>
                                </v>
                            </v>
                            <a :src="item.material.previewImg" vClass="e_"></a>
                        </v>
                    </v>
                </v>
                <t :deltaHeight="140 + 24"></t>
                <v class="fe">
                    <v class="c8j">
                        <v @tap.native="handleConfirm" class="lm">使用皮肤</v>
                    </v>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../$/a5');
var i = require('../../c');
var n = require('../../../c');
require('../../../n/bh/a');
(0, t.p)({
    mixins: [n.gf, n.hf],
    pageProperties: i.d3,
    data: {
        title: '卡片皮肤设置',
        feedsThemeOption: []
    },
    onLoad() {
        this.querySkinInfo();
    },
    querySkinInfo() {
        var that = this;
        (0, n.b)(
            e(
                e({}, i.d4),
                {},
                {
                    data: {
                        scene: 1
                    }
                }
            )
        )
            .then(function (i) {
                if (void 0 === i) {
                    i = {};
                }
                var a = (0, n.k)(i, 'result.feedsThemeOption') || [];
                if (a.length) {
                    that.setData({
                        feedsThemeOption: a.map((t) =>
                            e(
                                e({}, t),
                                {},
                                {
                                    timeString: t.expiredTs ? n.N.formatTime(t.expiredTs, 'YYYY/MM/dd') : ''
                                }
                            )
                        )
                    });
                }
            })
            .catch((e) => {
                (0, n.h)({
                    title: '网络异常，请稍后重试',
                    icon: 'none'
                });
            });
    },
    goAct(e) {
        var { item: t } = (0, n.g)(e);
        if (t && t.jumpUrl) {
            (0, n.O)({
                url: t.jumpUrl
            });
        }
    },
    handleSelect(e) {
        var { index: t } = (0, n.g)(e);
        var { feedsThemeOption: i } = this;
        i[t].qualified
            ? (i.forEach((e, i) => {
                  e.selected = t === i;
              }),
              this.setData({
                  feedsThemeOption: i
              }))
            : (0, n.h)({
                  title: '暂未获得资格',
                  icon: 'none'
              });
    },
    handleConfirm() {
        var { feedsThemeOption: t } = this;
        var a = t.filter((e) => !!e.selected);
        (0, n.b)(
            e(
                e({}, i.d5),
                {},
                {
                    data: {
                        feeds_theme: a[0].opId
                    }
                }
            )
        )
            .then(function (e) {
                if (void 0 === e) {
                    e = {};
                }
                if (e.success) {
                    (0, n.h)({
                        title: '设置成功',
                        icon: 'none'
                    });
                    setTimeout(() => {
                        (0, n.dy)();
                    }, 2500);
                }
            })
            .catch((e) => {
                (0, n.h)({
                    title: '请稍后重试',
                    icon: 'none'
                });
            });
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.dfg.dfh {
    padding: 32rpx 0 0 32rpx;
}
.dfg .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 30rpx;
    margin-bottom: 32rpx;
}
.dfg .dfi {
    align-items: center;
    display: flex;
    margin-bottom: 24rpx;
}
.dfg .vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d38b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 32rpx;
    width: 36rpx;
}
.dfg .lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ed48.png.slim.png');
}
.dfg .ab {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3758.png.slim.png');
}
.dfg .dfj {
    background-color: rgba(0, 0, 0, 0.06);
    border-radius: 8rpx;
    padding: 24rpx 16rpx 16rpx;
    position: relative;
    width: 618rpx;
}
.dfg .dl {
    align-items: center;
    display: flex;
    justify-content: space-between;
    line-height: 1;
}
.dfg .dl .bk6 {
    color: #151516;
    font-size: 30rpx;
}
.dfg .dl .ak1 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    justify-content: flex-end;
}
.dfg .dl .ak1 .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7248.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.dfg .e_ {
    height: 112rpx;
    margin-top: 16rpx;
    width: 586rpx;
}
.dfg .c8j {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin: auto;
    padding: 24rpx;
}
.dfg .c8j .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    width: 702rpx;
}
.dfg .fe {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
}
</style>
