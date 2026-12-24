<template>
    <view>
        <scroll-view enableBackToTop scrollY @scroll="TT" class="g4d page-select-index" :scrollTop="scrollTop" :style="'height: calc(100vh - ' + navBarHeight + 'px);'">
            <v>
                <slot></slot>
            </v>
            <v class="index_list_item" :id="item.alpha" v-for="(item, index) in list" :key="index">
                <v class="gy1 font-size-26 tips-color">{{ item.alpha }}</v>

                <v class="gy2">
                    <v class="index-group__list">
                        <view @tap="choose" class="gy3 gy0" :data-item="subItem" hoverClass="bg-highlight" v-for="(subItem, index1) in item.subItems" :key="index1">
                            {{ subItem.name }}
                        </view>
                    </v>
                </v>
            </v>
        </scroll-view>
        <v @touchend.native.stop.prevent="TS" @touchmove.native.stop.prevent="TP" @touchstart.native.stop.prevent="TP" class="gy4 gyy">
            <v class="anchor-bar gyz">
                <v class="anchor-list">
                    <v :class="'gy5 ' + (current == alpha ? (touching ? ' h7 gy7' : 'h7') : '')" :data-alpha="alpha" v-for="(alpha, index) in alphabet" :key="index">
                        <v class="gy6">{{ alpha }}</v>

                        <v class="gy8">{{ alpha }}</v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../c');
require('../../../n/bh/a');
var e = (0, t.H)();
(0, t.p)({
    options: {
        pureDataPattern: /^_/
    },
    p: {
        list: [
            4,
            [],
            function (t) {
                if (0 !== t.length) {
                    var e = this.list.map((t) => t.alpha);
                    this.s(
                        {
                            alphabet: e,
                            current: e[0]
                        },
                        () => {
                            this.TR();
                        }
                    );
                }
            }
        ],
        vibrated: [2, true]
    },
    d: {
        windowHeight: 612,
        current: 'A',
        touching: false,
        alphabet: [],
        _tops: [],
        _anchorItemH: 0,
        _anchorItemW: 0,
        _anchorTop: 0,
        _listUpperBound: 0,
        scrollTop: 0,
        navBarHeight: e.navBarHeight
    },
    lifetimes: {
        attached() {
            this._TQ = (0, t.bX)(this._TQ, 100, {});
            this._TU = (0, t.bX)(this._TU, 100, {});
            var { windowHeight: e } = uni.getSystemInfoSync();
            this.s({
                windowHeight: e
            });
        }
    },
    m: {
        choose(e) {
            var { item: i } = (0, t.g)(e);
            this.t('choose', {
                item: i
            });
        },
        TP(t) {
            this._TQ(t);
        },
        _TQ(e) {
            var i = this;
            var a = e.changedTouches[0].clientY;
            var h = Math.floor((a - i._anchorTop) / i._anchorItemH);
            var o = i.alphabet.length - 1;
            if (h > o) {
                h = o;
            } else {
                if (h < 0) {
                    h = 0;
                }
            }
            var r = i.alphabet[h];
            this.s({
                current: r,
                intoView: r,
                touching: true,
                scrollTop: i._tops[h] + 2
            });
            if (i.vibrated) {
                t.w.vibrateShort({
                    type: 'light'
                });
            }
        },
        TR() {
            var t = this;
            var i = uni.createSelectorQuery().in(this);
            i.selectAll('.index_list_item')
                .boundingClientRect((i) => {
                    var a = i;
                    t._tops = a.map((t) => t.top - e.navBarHeight);
                })
                .exec();
            i.select('.anchor-list')
                .boundingClientRect((e) => {
                    t._anchorItemH = e.height / t.alphabet.length;
                    t._anchorItemW = e.width;
                    t._anchorTop = e.top;
                })
                .exec();
            i.select('.page-select-index').boundingClientRect((e) => {
                t._listUpperBound = e.top;
            });
        },
        TS() {
            setTimeout(() => {
                this.s({
                    touching: false
                });
            }, 150);
        },
        TT(t) {
            this._TU(t);
        },
        _TU(t) {
            var { _tops: e, alphabet: i } = this;
            var a = t.detail.scrollTop;
            var h = '';
            if (a < e[0]) {
                h = i[0];
            } else {
                for (var o = 0, r = e.length; o < r - 1; o++) {
                    if (a >= e[o] && a < e[o + 1]) {
                        h = i[o];
                    }
                }
            }
            h || (h = i[i.length - 1]);
            this.s({
                current: h
            });
        }
    }
});
</script>
<style>
.gyy {
    align-items: center;
    display: flex;
}
.gyz {
    flex: 1;
}
.gy0 {
    position: relative;
}
.gy0:after {
    border-bottom: 1px solid rgba(0, 0, 0, 0.031);
    bottom: 0;
    content: '';
    left: 0;
    position: absolute;
    right: 0;
    z-index: 2;
}
.gy1 {
    background-color: #fff;
    padding: 32rpx 32rpx 8rpx;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 3;
}
.gy2 {
    font-size: 0;
}
.gy3 {
    font-size: 30rpx;
    padding: 32rpx;
}
.gy3.gy0:after {
    left: 32rpx;
    right: 56rpx;
}
.gy4 {
    bottom: 0;
    position: fixed;
    right: 0;
    top: 0;
    width: 60rpx;
    z-index: 999;
}
.gy5 {
    font-size: 0;
    padding: 4rpx 0;
    position: relative;
}
.gy5,
.gy6 {
    text-align: center;
}
.gy6 {
    border-radius: 50%;
    display: inline-block;
    font-size: 20rpx;
    font-weight: 500;
    height: 28rpx;
    line-height: 28rpx;
    width: 28rpx;
}
.gy7 .gy8 {
    display: block;
}
.gy8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1cf4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    color: #fff;
    display: none;
    font-size: 56rpx;
    height: 88rpx;
    line-height: 88rpx;
    padding-left: 25rpx;
    position: absolute;
    right: 64rpx;
    text-align: left;
    top: 50%;
    transform: translateY(-50%);
    width: 106rpx;
}
.gy5.h7 .gy6 {
    background-color: #ff6722;
    color: #fff;
}
</style>
