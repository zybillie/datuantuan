<template>
    <view>
        <v class="ib5">
            <image class="e_" id="imgId" :src="picImgUrl"></image>
            <v @tap.native.stop.prevent="onRefresh" class="gp et7"></v>
            <v class="tq">
                <input
                    @blur="handleBlur"
                    @focus="handleFocus"
                    @input="handleInputChange"
                    class="y4"
                    cursorSpacing="100"
                    :focus="focus"
                    id="picInputId"
                    type="text"
                    :value="inputValue"
                />
                <v @tap.native.stop.prevent="handleInputClick" :class="'c_2 ' + (focus && activeIndex === index ? 'lz' : '')" v-for="(item, index) in picTextLen" :key="index">
                    {{ inputArr && inputArr[index] ? inputArr[index] : '' }}
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../../../e/bv/e';
var e = (0, require('../../../../../../@babel/runtime/o').default)(require('../../n'));
export default {
    components: {
        a
    },
    data() {
        return {
            focus: false,
            inputValue: '',
            activeIndex: -1,
            inputArr: []
        };
    },
    props: {
        picImgUrl: {
            type: String,
            default: ''
        },
        picTextLen: {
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
            e.default.setImage({
                input: '.__root>>>#picInputId',
                captcha: '.__root>>>#imgId'
            });
        },

        attached() {
            this.verifying = false;
        },

        handleInputChange(t) {
            if (this.verifying) {
                this.handleActiveReset();
            } else {
                var { value: i = '' } = t.detail;
                var a = {};
                var n = i.split('');
                var r = n.length;
                a.inputValue = i;
                a.activeIndex = r;
                a.inputArr = n;
                if (r === this.picTextLen) {
                    a.focus = false;
                    a.activeIndex = -1;
                }
                this.setData(a);
                e.default.swallow(t);
            }
        },

        handleFocus() {
            if (this.verifying) {
                this.handleActiveReset();
            } else {
                this.setData({
                    inputValue: this.inputValue
                });
            }
        },

        handleActiveReset() {
            this.setData({
                activeIndex: -1,
                focus: false
            });
        },

        handleBlur() {
            if (!this.verifying) {
                this.handleActiveReset();
                var { picTextLen: t = 0, inputValue: i = '' } = this;
                if (i.length === t) {
                    this.verifying = true;
                    var a = e.default.getImageToken();
                    this.$emit('handleVerify', {
                        detail: {
                            params: {
                                verify_code: i,
                                captcha_collect: a
                            }
                        }
                    });
                }
            }
        },

        handleInputClick() {
            var { inputArr: e = [], picTextLen: t, inputValue: i } = this;
            var a = e.length;
            var n = {
                focus: true
            };
            if (t <= a) {
                (n.activeIndex = t - 1), (n.inputArr = e.slice(0, t - 1)), (n.inputValue = i.slice(0, t - 1));
            } else {
                n.activeIndex = a;
            }
            this.setData(n);
        },

        onRefresh() {
            this.$emit('refresh');
        }
    },
    created: function () {}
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
.ib5 {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 380rpx;
    width: 580rpx;
}
.e_ {
    height: 204rpx;
    width: 500rpx;
}
.gp {
    left: 486rpx;
    top: 150rpx;
}
.tq {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 88rpx;
    justify-content: space-around;
    line-height: 88rpx;
    margin-top: 32rpx;
    text-align: center;
    width: 500rpx;
}
.y4 {
    border: 2rpx solid #000;
    left: -100%;
    position: absolute;
    top: 284rpx;
    z-index: -1;
}
.c_2 {
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.2);
    color: #151516;
    font-size: 56rpx;
    height: 100%;
    margin-right: 16rpx;
    position: relative;
    width: 100%;
}
.c_2.lz::before {
    animation: coruscate 1s infinite;
    background-color: #076fff;
    content: '';
    height: 56rpx;
    left: 50%;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 4rpx;
}
@keyframes coruscate {
    0% {
        opacity: 0;
    }
    50% {
        opacity: 1;
    }
    to {
        opacity: 0;
    }
}
</style>
