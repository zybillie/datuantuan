<template>
    <view>
        <v class="ib5">
            <image class="e_" id="imgId" :src="arithImgUrl"></image>
            <v @tap.native.stop.prevent="onRefresh" class="gp et7"></v>
            <input
                @input="handleArithInput"
                class="y4"
                cursorSpacing="100"
                id="inputId"
                placeholder="请输入上图中的计算结果"
                placeholderClass="idr"
                type="text"
                :value="arithInputVal"
            />
            <v class="h9"></v>
            <v @tap.native.stop.prevent="handleArithClick" class="btn" :style="'background-color: ' + (arithInputVal ? '#E02E24' : '#F4ABA7')">确认</v>
        </v>
    </view>
</template>

<script>
import a from '../../../../../../e/bv/e';
var e = (0, require('../../../../../../@babel/runtime/o').default)(require('../../n'));
var t = require('../../../../../c');
var r = /^(-|\+)?\d+(\.\d+)?$/;
export default {
    components: {
        a
    },
    data() {
        return {
            arithInputVal: ''
        };
    },
    props: {
        arithImgUrl: {
            type: String,
            default: ''
        },
        rootSelector: {
            type: String,
            default: ''
        }
    },
    mounted() {
        // 处理小程序 ready 生命周期
        this.$nextTick(() => this.ready());
    },
    methods: {
        ready() {
            e.default.setImage({
                input: '.__root>>>#inputId',
                captcha: '.__root>>>#imgId'
            });
        },

        handleArithClick() {
            if (!this.verifying) {
                var { arithInputVal: a } = this;
                if (a) {
                    if (r.test(a)) {
                        this.verifying = true;
                        var i = e.default.getImageToken();
                        this.$emit('handleVerify', {
                            detail: {
                                params: {
                                    verify_code: a,
                                    captcha_collect: i
                                }
                            }
                        });
                    } else {
                        (0, t.bv)('请输入数字');
                    }
                }
            }
        },

        handleArithInput(t) {
            e.default.swallow(t);
            var { value: r = '' } = t.detail;
            this.setData({
                arithInputVal: r
            });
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
    height: 520rpx;
    padding: 0 40rpx;
    width: 580rpx;
}
.gp {
    left: 486rpx;
    top: 150rpx;
}
.e_ {
    height: 204rpx;
    margin-bottom: 32rpx;
}
.e_,
.y4 {
    width: 500rpx;
}
.y4 {
    caret-color: #0076ff;
    color: #151516;
    height: 88rpx;
    line-height: 88rpx;
}
.idr,
.y4 {
    font-size: 34rpx;
}
.idr {
    color: #9c9c9c;
    line-height: 1;
}
.h9 {
    background-color: rgba(0, 0, 0, 0.1);
    height: 2rpx;
}
.btn,
.h9 {
    width: 500rpx;
}
.btn {
    align-items: center;
    border-radius: 8px;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 98rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 32rpx;
}
</style>
