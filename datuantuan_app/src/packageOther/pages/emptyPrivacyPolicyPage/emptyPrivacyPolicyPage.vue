<template>
    <view>
        <r style="display: contents">
            <v class="c6w">
                <a @tap.native="Qd" src="bn/663222" vClass="fo"></a>
                <v class="flr">
                    <v class="fls"></v>
                    <a src="bn/db5193" vClass="dac"></a>
                    <a @tap.native="Qd" src="bn/0a5366" vClass="btn"></a>
                    <v class="flt"></v>
                </v>
                <a @tap.native="Qd" src="bn/bf43cf" vClass="s-"></a>
                <t bgColor="#fff"></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var r = require('../../c');
(0, e.f_)({
    pageProperties: r.aB,
    behaviors: [],
    initProperties: {},
    data: {},
    methods: {
        Qd() {
            (0, e.dy)();
        }
    }
});
</script>
<style>
.c6w {
    background: #f5f5f5;
    display: flex;
    flex-direction: column;
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 999999999;
}
.fo {
    height: 176rpx;
    width: 100%;
}
.flr {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.flr,
.fls {
    flex: 1;
}
.flt {
    flex: 2;
}
.dac {
    height: 346rpx;
    width: 364rpx;
}
.btn {
    height: 80rpx;
    margin-top: 48rpx;
    width: 352rpx;
}
.s- {
    height: 100rpx;
    width: 750rpx;
}
</style>
