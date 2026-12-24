<template>
    <view>
        <p @close="close" :maskBgColor="maskBgColor" :show="show">
            <v class="uw" slot="body">
                <v class="t">{{ '个人主页' }}</v>
                <scroll-view scrollX class="ux" style="padding: 0 24rpx">
                    <v class="uy">
                        <v @tap.native="chooseImg" class="uz u2">
                            <v class="tq">
                                <v class="u3"></v>
                                <v class="u4">从相册选择</v>
                                <v class="gr">建议尺寸(750*{{ backgroundType === 1 ? 400 : 580 }})</v>
                            </v>
                        </v>
                        <v
                            @tap.native="nY($event, { imgSrc: item, index })"
                            class="uz"
                            :data-img-src="item"
                            :data-index="index"
                            v-for="(item, index) in backgroundImgList"
                            :key="index"
                        >
                            <a mode="aspectFill" :src="item" vClass="u0"></a>

                            <v class="dx">
                                <m useWhiteTheme height="40" :select="selectImgIndex === index" width="40"></m>
                            </v>
                        </v>
                    </v>
                </scroll-view>
                <v class="u5">
                    <v @tap.native="cancel" class="btn u6">取消</v>
                    <v @tap.native="submit" class="btn lf">确认使用</v>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import m from '../../e/b4/c/a';
import a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
var e = require('./gt.js');
var s = (0, t.u)('wx/66b2');
(0, t.p)({
    p: {
        show: [
            2,
            false,
            function (t) {
                if (t) {
                    var { backgroundImgList: e, value: s } = this;
                    var r = e.findIndex((t) => t === s);
                    this.preImg = s;
                    if (r >= 0) {
                        this.s({
                            selectImgIndex: r
                        });
                    } else {
                        this.s({
                            selectImgIndex: null
                        });
                    }
                }
            }
        ],
        imgList: [
            4,
            [],
            function (t) {
                this.nX(t);
            }
        ],
        title: [0, ''],
        maskBgColor: [0, 'rgba(0, 0, 0, .5)'],
        backgroundType: [1, 1],
        mallTheme: [1, e.M.NONE],
        value: [0, '']
    },
    d: {
        MALL_THEME_TYPE: e.M,
        defaultBgUrl: s,
        selectImgIndex: null,
        selectImgUrl: '',
        backgroundImgList: [],
        customerBgNum: 0
    },
    m: {
        nX(t) {
            var s = 0;
            var r = [];
            (t || []).forEach((t) => {
                var { url: e, type: i } = t;
                r.push(e);
                if (2 === i) {
                    s += 1;
                }
            });
            var { mallTheme: i } = this;
            this.s({
                backgroundImgList: i === e.M.NONE ? r : [],
                customerBgNum: s
            });
        },
        nY(t) {
            var { imgSrc: e, index: s } = t.currentTarget.dataset;
            this.s({
                selectImgIndex: s,
                selectImgUrl: e
            });
            this.t('chooseBackground', {
                bgUrl: e
            });
        },
        chooseImg() {
            (0, t.bH)(1, {
                isRect: false,
                onSizeChange: (t) => {
                    var [{ url: e }] = t;
                    if (e) {
                        var { backgroundImgList: s, customerBgNum: r } = this;
                        r ? (s[0] = e) : s.unshift(e);
                        this.s({
                            backgroundImgList: s,
                            selectImgIndex: 0,
                            selectImgUrl: e,
                            customerBgNum: r + 1
                        });
                        this.t('chooseBackground', {
                            bgUrl: e
                        });
                    }
                }
            });
        },
        _nZ() {
            if (this.preImg) {
                this.t('submit', {
                    bgUrl: this.preImg,
                    mallTheme: this.mallTheme
                });
            }
            this.t('close');
        },
        close() {
            this._nZ();
        },
        cancel() {
            this._nZ();
        },
        submit() {
            var { selectImgUrl: e } = this;
            e
                ? this.t('submit', {
                      bgUrl: e
                  })
                : (0, t.h)({
                      title: '请选择背景图片',
                      icon: 'none'
                  });
        }
    }
});
</script>
<style>
::-webkit-scrollbar {
    color: transparent;
    display: none;
    height: 0;
    width: 0;
}
.uw {
    background-color: #fff;
    border-top: 2rpx solid #f4f4f4;
    overflow: scroll;
    padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
    width: 100vw;
}
.uw .t {
    font-size: 32rpx;
    font-weight: 500;
    line-height: 32rpx;
    padding: 40rpx 0 40rpx 32rpx;
}
.uw .ux {
    width: 100%;
}
.uw .uy {
    vertical-align: bottom;
    white-space: nowrap;
}
.uw .uy .uz {
    display: inline-block;
    margin-right: 24rpx;
    position: relative;
}
.uw .uy .uz .u0 {
    border-radius: 16rpx;
    display: block;
    height: 288rpx;
    width: 216rpx;
}
.uw .uy .uz .dx {
    border-radius: 20rpx;
    bottom: 40rpx;
    height: 40rpx;
    left: 88rpx;
    position: absolute;
    width: 40rpx;
    z-index: 2;
}
.uw .uy .u2 {
    background-color: #f0f0f0;
    border-radius: 16rpx;
    vertical-align: top;
}
.uw .uy .u2 .tq {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 288rpx;
    justify-content: center;
    line-height: 1;
    padding-top: 24rpx;
    width: 216rpx;
}
.uw .uy .u2 .u3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4982.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 68rpx;
    width: 68rpx;
}
.uw .uy .u2 .u4 {
    color: #58505b;
    font-size: 28rpx;
    line-height: 28rpx;
    margin-top: 28rpx;
}
.uw .uy .u2 .gr {
    color: #9c9c9c;
    font-size: 20rpx;
    margin-top: 16rpx;
}
.uw .uy::-webkit-scrollbar {
    color: transparent;
    height: 0;
    width: 0;
}
.uw .u5 {
    justify-content: space-around;
    margin-top: 48rpx;
}
.uw .u5,
.uw .u5 .btn {
    align-items: center;
    display: flex;
}
.uw .u5 .btn {
    border-radius: 8rpx;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.uw .u5 .u6 {
    border: 2rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.uw .u5 .lf {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
</style>
