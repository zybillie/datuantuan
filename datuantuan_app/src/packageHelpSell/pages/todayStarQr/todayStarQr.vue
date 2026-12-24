<template>
    <view>
        <r style="display: contents">
            <el usePlace title="地推二维码"></el>
            <v style="position: relative">
                <a noProcessUrl @tap.native="KT" mode="widthFix" :src="url" vClass="m1" :webp="false" v-if="url"></a>
                <v class="dl">
                    <v>实时更新，若二维码跳转异常或无法扫描可手动点击二维码更新</v>
                    <v>注意：分享或保存后的二维码仅供1人扫码开通权限</v>
                </v>
            </v>
            <hw @cancel="saveImg" @confirm="shareImg" cancelText="保存" okText="分享" type="cancel-confirm"></hw>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var e = require('../../c');
var s = require('../../$/w');
var h = require('../../$/jq');
(0, i.f_)({
    pageProperties: e.c0,
    behaviors: [s.p],
    initProperties: {
        loading: false
    },
    data: {
        url: '',
        ticket: ''
    },
    methods: {
        onSign() {
            this.KT = (0, i.t)((0, i.bM)(this.KT), 1000);
            this.KT();
            this.KS();
        },
        KS() {
            setTimeout(() => {
                var { ticket: i } = this;
                if (i) {
                    this.$baseRequest(
                        t(
                            t({}, h.q),
                            {},
                            {
                                data: {
                                    ticket: i
                                }
                            }
                        )
                    )
                        .then((t) => {
                            if (t.invalid) {
                                this.KT();
                            }
                        })
                        .catch(() => {
                            this.KT();
                        });
                } else {
                    this.KT();
                }
                this.KS();
            }, 5000);
        },
        KT() {
            if (!this.loading) {
                this.loading = true;
                this.$showLoading();
                return this.$generalSharePoster({
                    data: {
                        shareScene: 10006
                    }
                })
                    .then((t) => {
                        var i;
                        this.loading = false;
                        this.$hideLoading();
                        this.s({
                            url: t.result.imageUrl,
                            ticket: null === (i = t.result) || void 0 === i ? void 0 : i.ticket
                        });
                    })
                    .catch(() => {
                        this.loading = false;
                        this.$hideLoading();
                    });
            }
        },
        shareImg() {
            this.bW(this.url).then(() => {
                this.KT();
            });
        },
        saveImg() {
            (0, i.hX)({
                url: this.url
            }).then(() => {
                this.KT();
            });
        }
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.m1 {
    display: block;
    margin: 0 auto;
    position: relative;
    top: -36rpx;
    width: 706rpx;
}
.dl {
    color: #9c9c9c;
    font-size: 24rpx;
    left: 0;
    line-height: 1.5;
    position: absolute;
    text-align: center;
    top: 868rpx;
    width: 100%;
}
</style>
