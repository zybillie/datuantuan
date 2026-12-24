<template>
    <view>
        <v :class="'idp ' + (visible ? 'h4' : 't6')">
            <v class="fo">
                <v @tap.native="handleBack" class="idq">
                    <v class="d" style="position: absolute; right: 0; left: 32rpx"></v>
                </v>
                <v class="a1f">
                    <v
                        @tap.native="changeTab($event, { idx: index })"
                        :class="'item ' + (tabIdx === index ? 'h7' : '')"
                        :data-idx="index"
                        v-for="(item, index) in tabs"
                        :key="index"
                    >
                        {{ item.title }}
                    </v>
                </v>
            </v>
            <v class="dd">
                <v class="iaz" v-if="tabs[tabIdx].key === TAB_KEYS.BEAUTY">
                    <v class="iay" v-for="(item, index) in beautyOptions" :key="index">
                        <v class="lj">{{ item.title }}</v>

                        <slider
                            activeColor="#07C160"
                            backgroundColor="#3C3C3C"
                            @change="changeBeauty"
                            @changing="wl"
                            blockSize="18"
                            class="g80"
                            :data-idx="index"
                            :data-op="item.op"
                            max="9"
                            min="0"
                            :step="1e-7"
                            :value="item.value"
                        >
                            <v class="g81"></v>
                            <v class="g82" :style="'left: ' + item.value * 12.12 + '%'">{{ item.showValue }}</v>
                            <v class="g83"></v>
                            <v class="g84"></v>
                        </slider>
                    </v>
                </v>
                <v class="di8" v-else>
                    <v @tap.native="changeFilter($event, { idx: index })" class="item" :data-idx="index" v-for="(item, index) in filterOptions" :key="index">
                        <g :externalClass="'e_ ' + (filterIdx === index ? 'gu' : '')" :src="imgUtil.getCDNImgURL(item.imgSrc)"></g>

                        <v :class="'t ' + (filterIdx === index ? 'gu' : '')">{{ item.title }}</v>
                    </v>
                </v>
            </v>
            <v class="gr" v-if="showTips">{{ filterOptions[filterIdx].title }}</v>
        </v>
    </view>
</template>

<script>
import g from '../../../../../../e/bz/d';
import __wtu_imp_a from '../../../../../../e/bv/e';
var e = require('../../../../../../c');
var t = {
    BEAUTY: 0,
    FILTER: 1
};
var a = [
    {
        title: '美白',
        op: 'changeWhiteness',
        value: 4.5,
        storageKey: 'liveWhiteValue',
        showValue: 50
    },
    {
        title: '磨皮',
        op: 'changeBeauty',
        value: 4.5,
        storageKey: 'liveBeautyValue',
        showValue: 50
    }
];
var i = [
    {
        title: '原图',
        value: 'standard',
        imgSrc: 'wx/1ac5.png'
    },
    {
        title: '粉嫩',
        value: 'pink',
        imgSrc: 'wx/a734.png'
    },
    {
        title: '怀旧',
        value: 'nostalgia',
        imgSrc: 'wx/47ab.png'
    },
    {
        title: '蓝调',
        value: 'blues',
        imgSrc: 'wx/4808.png'
    },
    {
        title: '浪漫',
        value: 'romantic',
        imgSrc: 'wx/d129.png'
    },
    {
        title: '清凉',
        value: 'cool',
        imgSrc: 'wx/5e68.png'
    },
    {
        title: '清新',
        value: 'fresher',
        imgSrc: 'wx/e5fc.png'
    },
    {
        title: '日系',
        value: 'solor',
        imgSrc: 'wx/f61d.png'
    },
    {
        title: '唯美',
        value: 'aestheticism',
        imgSrc: 'wx/277d.png'
    },
    {
        title: '美白',
        value: 'whitening',
        imgSrc: 'wx/e738.png'
    },
    {
        title: '樱红',
        value: 'cerisered',
        imgSrc: 'wx/6144.png'
    }
];
(0, e.p)({
    options: {
        styleIsolation: 'apply-shared'
    },
    p: {
        visible: [2, false]
    },
    d: {
        tabs: [
            {
                key: t.BEAUTY,
                title: '美颜'
            },
            {
                key: t.FILTER,
                title: '滤镜'
            }
        ],
        TAB_KEYS: t,
        beautyOptions: a,
        filterOptions: i,
        tabIdx: 0,
        filterIdx: 0,
        showTips: false
    },
    lifetimes: {
        ready() {
            this.initStorage();
        }
    },
    m: {
        initStorage() {
            var e = 0;
            try {
                a.forEach((e) => {
                    var t = uni.getStorageSync(e.storageKey);
                    if (t) {
                        e.value = t;
                        e.showValue = Math.ceil((t / 9) * 100);
                        this.t('changeBeauty', {
                            op: e.op,
                            value: t
                        });
                    }
                });
                var t = uni.getStorageSync('liveFilterValue');
                e = -1 === (e = i.findIndex((e) => e.value === t)) ? 0 : e;
                this.t('changeBeauty', {
                    op: 'changeFilter',
                    value: t
                });
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
            this.s({
                beautyOptions: a,
                filterIdx: e
            });
        },
        changeTab(t) {
            var { idx: a } = (0, e.g)(t);
            this.s({
                tabIdx: a
            });
        },
        wl(t) {
            var { idx: a, value: i, op: l } = (0, e.g)(t);
            this.wm(a, l, i);
        },
        wm(e, t, a) {
            var { beautyOptions: i } = this;
            i[e].value = a;
            i[e].showValue = Math.ceil((a / 9) * 100);
            this.t('changeBeauty', {
                op: t,
                value: a
            });
            this.s({
                beautyOptions: i
            });
        },
        changeBeauty(t) {
            var { idx: a, value: i, op: l } = (0, e.g)(t);
            var { beautyOptions: s } = this;
            var { storageKey: r } = s[a];
            try {
                uni.setStorageSync(r, i);
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
            this.wm(a, l, i);
        },
        changeFilter(t) {
            var { idx: a } = (0, e.g)(t);
            var { value: l } = i[a];
            this.s({
                filterIdx: a,
                showTips: true
            });
            setTimeout(() => {
                this.s({
                    showTips: false
                });
            }, 1000);
            try {
                uni.setStorageSync('liveFilterValue', l);
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
            }
            this.t('changeBeauty', {
                op: 'changeFilter',
                value: l
            });
        },
        handleBack() {
            this.s({
                visible: false
            });
        }
    }
});
</script>
<style>
.idp {
    background: #222;
    border-radius: 20rpx 20rpx 0 0;
    bottom: 0;
    height: 314rpx;
    height: calc(314rpx + constant(safe-area-inset-bottom));
    height: calc(314rpx + env(safe-area-inset-bottom));
    opacity: 0;
    position: absolute;
    transform: translateX(100%);
    transition: opacity 0.3s, transform 0.3s;
    width: 100%;
    z-index: 10001;
}
.idp.h4 {
    opacity: 1;
    transform: translateX(0);
}
.idp.t6 {
    opacity: 0;
    transform: translateX(100%);
}
.idp .fo {
    border-bottom: 1px solid hsla(0, 0%, 100%, 0.059);
    display: flex;
    justify-content: center;
    position: relative;
}
.idp .fo .a1f {
    color: #fff;
    display: flex;
    font-size: 30rpx;
    line-height: 1;
    padding: 24rpx 0;
}
.idp .fo .a1f .item {
    margin-right: 32rpx;
}
.idp .fo .a1f .item:last-of-type {
    margin-right: 0;
}
.idp .fo .a1f .item.h7 {
    color: #07c160;
}
.idp .fo .idq {
    align-items: center;
    display: flex;
    height: 100%;
    left: 0;
    position: absolute;
    top: 50%;
    transform: scaleX(-1) translateY(-50%);
    width: 88rpx;
}
.idp .dd .iaz {
    padding: 26rpx 32rpx 0;
}
.idp .dd .iaz .iay {
    align-items: flex-end;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 74rpx;
    margin-bottom: 32rpx;
}
.idp .dd .iaz .iay:last-of-type {
    margin-bottom: 0;
}
.idp .dd .iaz .iay .lj {
    margin-right: calc(32rpx + 9px);
}
.idp .dd .iaz .g80 {
    display: inline-block;
    margin: 0;
    position: relative;
    width: calc(594rpx - 18px);
}
.idp .dd .iaz .g80 .g81 {
    background-color: #fff;
    border-radius: 50%;
    height: 12rpx;
    left: 50%;
    pointer-events: none;
    position: absolute;
    transform: translate(-50%, calc(-9px - 6rpx));
    width: 12rpx;
}
.idp .dd .iaz .g80 .g82 {
    display: inline-block;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
    position: absolute;
    top: 0;
    transform: translate(-50%, -46rpx);
}
.idp .dd .iaz .g80 .g83,
.idp .dd .iaz .g80 .g84 {
    background-color: #07c160;
    border-radius: 2px;
    height: 2px;
    left: -9px;
    pointer-events: none;
    position: absolute;
    transform: translate(0, calc(-9px - 2rpx));
    width: 10px;
    z-index: -1;
}
.idp .dd .iaz .g80 .g84 {
    background-color: #3c3c3c;
    left: auto;
    right: -8px;
    width: 10px;
}
.idp .dd .di8 {
    display: flex;
    overflow-x: scroll;
    padding-top: 32rpx;
}
.idp .dd .di8 .item {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-left: 32rpx;
}
.idp .dd .di8 .item:last-of-type {
    margin-right: 32rpx;
}
.idp .dd .di8 .item .e_ {
    border: 2px solid transparent;
    border-radius: 8px;
    height: 96rpx;
    width: 96rpx;
}
.idp .dd .di8 .item .e_.gu {
    border: 2px solid #0bc15f;
}
.idp .dd .di8 .item .t {
    color: #fff;
    font-size: 24rpx;
    margin-top: 20rpx;
}
.idp .dd .di8 .item .t.gu {
    color: #0bc15f;
}
.idp .gr {
    color: #fff;
    font-size: 40rpx;
    left: 50%;
    position: absolute;
    top: -120rpx;
    transform: translateX(-50%);
}
</style>
