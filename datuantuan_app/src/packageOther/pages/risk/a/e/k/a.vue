<template>
    <view>
        <v class="ieo">
            <image @touchstart="onCollect" @tap.stop.prevent="handleSelect" class="__select-img" id="selectId" :src="selectImgUrl"></image>
            <v @tap.native.stop.prevent="onRefresh" class="gp et7"></v>
            <v class="d4">
                <text class="gr" v-if="prefix">{{ prefix }}</text>
                <text class="iep" :style="'color: ' + color" v-if="char">{{ char }}</text>
                <text class="gr" v-if="suffix">{{ suffix }}</text>
            </v>
            <v class="nl" :style="'left: ' + item.x + 'rpx; top: ' + item.y + 'rpx'" v-for="(item, index) in selectXY" :key="index">{{ index + 1 }}</v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../../../e/bv/e';
var e = (0, require('../../../../../../@babel/runtime/o').default)(require('../../n'));
var t = require('../../../../../c');
var s = {
    '@': '#FF5454',
    '#': '#2266AA',
    $: '#FF7300',
    '&': '#44BB00'
};
export default {
    components: {
        a
    },
    data() {
        return {
            selectXY: [],
            color: '',
            prefix: '',
            char: '',
            suffix: ''
        };
    },
    props: {
        selectImgUrl: {
            type: String,
            default: ''
        },
        selectText: {
            type: String,
            default: ''
        },
        selectCharLen: {
            type: Number,
            default: 0
        },
        rootSelector: {
            type: String,
            default: ''
        }
    },
    mounted() {
        // 处理小程序 attached 生命周期
        this.attached();
        // 处理小程序 ready 生命周期
        this.$nextTick(() => this.ready());
    },
    methods: {
        ready() {
            e.default.setImageClick({
                captcha: '.__root>>>.__select-img',
                type: t.by.select
            });
            uni.createSelectorQuery()
                .in(uni)
                .select('.__root>>>#selectId')
                .boundingClientRect((e) => {
                    try {
                        if (e) {
                            this.selectLeft = e.left;
                            this.selectTop = e.top;
                        }
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                        console.error(e);
                    }
                })
                .exec();
        },

        attached() {
            this.selectRes = [];
            this.selectLeft = 0;
            this.selectTop = 0;
            this.verifying = false;
        },

        onCollect(t) {
            e.default.swallow(t);
        },

        handleSelect(e) {
            if (!this.verifying) {
                var [t = {}] = e.changedTouches;
                var { clientX: s = 0, clientY: l = 0 } = t;
                if (l - this.selectTop < 0) {
                    uni.createSelectorQuery()
                        .in(uni)
                        .select('#selectId')
                        .boundingClientRect((e) => {
                            try {
                                if (e) {
                                    this.selectLeft = e.left;
                                    this.selectTop = e.top;
                                    this.handleData(s, l);
                                }
                            } catch (e) {
                                console.log('CatchClause', e);
                                console.log('CatchClause', e);
                                console.error(e);
                            }
                        })
                        .exec();
                } else {
                    this.handleData(s, l);
                }
            }
        },

        handleData(s, l) {
            var i = l - this.selectTop;
            var a = s - this.selectLeft;
            var c = [].concat(this.selectXY);
            this.selectRes.push({
                x: a >= 0 ? a : 0,
                y: i >= 0 ? i : 0
            });
            c.push({
                x: a >= 0 ? Math.round((0, t.bB)(a) + 40 - 22) : 0,
                y: i >= 0 ? Math.round((0, t.bB)(i) - 22) : 0
            });
            this.setData({
                selectXY: c
            });
            if (this.selectCharLen <= this.selectRes.length) {
                this.verifying = true;
                setTimeout(() => {
                    var t = e.default.getImageClickToken();
                    this.$emit('handleVerify', {
                        detail: {
                            params: {
                                verify_code: JSON.stringify(this.selectRes || []),
                                captcha_collect: t
                            }
                        }
                    });
                }, 200);
            }
        },

        handleDataReset() {
            this.setData({
                selectXY: []
            });
            this.selectRes = [];
            this.verifying = false;
        },

        onRefresh() {
            this.$emit('refresh');
        }
    },
    created: function () {},
    watch: {
        selectText: {
            handler: function (e, t) {
                if (e !== t) {
                    var l = (/(@|#|\$|&)/.exec(e) || [])[0] || '';
                    var i = '';
                    var a = '';
                    var c = '';
                    var r = '';
                    if (l) {
                        var h = e.split(l) || [];
                        i = h[0] || '';
                        a = h[1] || '';
                        c = h[2] || '';
                        r = s[l];
                    } else {
                        i = e;
                    }
                    this.setData({
                        color: r,
                        prefix: i,
                        char: a,
                        suffix: c
                    });
                    this.handleDataReset();
                }
            },

            immediate: true
        }
    }
};
</script>
<style>
.et7 {
    background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAMAAADW3miqAAAAYFBMVEUAAAAAAAAAAAAAAAAAAAD4+PgzMzMUFBS5ubkAAAAAAAAAAAAAAAAAAAAAAAD19fXX19fT09NgYGBGRkbm5uaenp4AAADOzs5YWFiMjIxOTk76+vrr6+vc3NywsLD///8z1qvZAAAAH3RSTlOZAHI0CvqmnteSg3dhVyT45uS0rO/LgeGxw6778unTXpKNaAAAARZJREFUOMuVlNnSgyAMhSOLoEXAot3+Je//lh06A0EHhum5IvoJx5AEhkKCGzZP08wMF+XzAuIMCjFegewFTrrYM7RARcsBEgyqYoIgcYOGbiJDDJpiCUp+VKj7ipBN8VOOFcp+oPzvd/Qv/efkpq9lJiLEU6R+MMsXe/IByPU1vtUvpcIu0T0K7yBy8B+hXxWX44qO9hLA83rFqGcKPJ0HBqoaJWb3BlqJ3FFnUzA3oIBbWs4w5SzdD5BCmZYTQRJVC6LjNgyt48i4xr1p3FDC5dhKASXT40rQMZmCPna4jgC1aynK8uFQ7qF2wQMvjPhqqaSiy+71Js9FR+Xbls2N0NbyTUv1m7Pf5v2B0R893w6x/jh8Awr1EDvno86vAAAAAElFTkSuQmCC)
        no-repeat;
    background-size: 100%auto;
    height: 46rpx;
    position: absolute;
    width: 46rpx;
}
.ieo {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-bottom: 32rpx;
    overflow: hidden;
    position: relative;
    width: 100%;
}
.gp {
    left: 486rpx;
    top: 194rpx;
}
.__select-img {
    height: 250rpx;
    position: relative;
    width: 500rpx;
}
.d4 {
    line-height: 1.2;
    margin-top: 34rpx;
    text-align: center;
}
.gr {
    color: #151516;
}
.gr,
.iep {
    font-size: 34rpx;
    line-height: 1;
}
.iep {
    color: #e02e24;
}
.nl {
    align-items: center;
    background-color: #e02e24;
    border: 1rpx solid #fff;
    border-radius: 50%;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    font-weight: 600;
    height: 44rpx;
    justify-content: center;
    line-height: 44rpx;
    position: absolute;
    width: 44rpx;
}
</style>
