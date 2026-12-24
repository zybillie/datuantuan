<template>
    <view>
        <r style="display: contents">
            <v class="be5">
                <v class="fmo"></v>
                <v class="un"></v>
                <v class="d4">{{ text }}</v>
                <v class="fmp"></v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../c');
(0, e.f_)({
    pageProperties: t.aU,
    data: {
        text: ''
    },
    methods: {
        onLoad() {
            var { text: e } = this.$query;
            this.s({
                text: e || '当前页面暂不支持半屏查看'
            });
        }
    }
});
</script>
<style>
.be5 {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    height: 100vh;
    justify-content: center;
    width: 100vw;
}
.be5 .fmo {
    flex: 1;
}
.be5 .fmp {
    flex: 2;
}
.be5 .un {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/21c4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 104rpx;
    width: 104rpx;
}
.be5 .d4 {
    color: #151516;
    font-size: 36rpx;
    font-weight: 700;
    margin-top: 48rpx;
}
</style>
