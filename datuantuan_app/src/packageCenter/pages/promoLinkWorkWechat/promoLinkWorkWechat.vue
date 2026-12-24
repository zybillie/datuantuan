<template>
    <view>
        <r style="display: contents">
            <el usePlace title="添加企业微信"></el>
            <v class="promo-link-work-wechat">
                <v class="bn2" v-if="weComImgUrl">
                    <a showMenuByLongpress :src="weComImgUrl" vClass="dbb"></a>
                    <v @tap.native="goCap" class="dbc"></v>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var r = require('../../$/a5');
var s = require('../../c');
var a = require('../../../c');
(0, r.p)({
    pageProperties: s.cy,
    data: {
        ownerUserNo: '',
        weComImgUrl: ''
    },
    onLoad() {
        this.$baseRequest(
            e(
                e({}, s.cz),
                {},
                {
                    data: {
                        wx_share_scheme_sn: this.$query._x_wx_scheme_sn
                    }
                }
            )
        )
            .then((e) => {
                var r;
                var s;
                var o = (null === (r = null == e ? void 0 : e.result) || void 0 === r ? void 0 : r.weComImgUrl) || '';
                var t = (null === (s = null == e ? void 0 : e.result) || void 0 === s ? void 0 : s.ownerUserNo) || '';
                o
                    ? this.setData({
                          weComImgUrl: o,
                          ownerUserNo: t
                      })
                    : (0, a.bk)({
                          url: a.L.index
                      });
            })
            .catch(a.e);
    },
    goCap() {
        if (this.ownerUserNo) {
            (0, a.O)({
                url: a.L.captain,
                params: {
                    user_no: this.ownerUserNo
                }
            });
        }
    }
});
</script>
<style>
.bn2 {
    height: 1144rpx;
    margin: 64rpx 24rpx 0;
    position: relative;
    width: 702rpx;
}
.bn2 .dbb {
    height: 100%;
    width: 100%;
}
.bn2 .dbc {
    height: 90rpx;
    left: 50%;
    position: absolute;
    top: 990rpx;
    transform: translateX(-50%);
    width: 606rpx;
}
</style>
