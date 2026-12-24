<template>
    <view>
        <r style="display: contents">
            <el usePlace title="城市选择"></el>
            <v class="vc">
                <sv @choose="ZF" :list="fmtRegionModuleList" :vibrated="false">
                    <v @tap.native="ZG" class="g4b">
                        <g lazyLoad externalClass="g4c" :src="imgUtil.getCDNImgURL('wx/194b')"></g>
                        <v class="dl">当前定位：{{ regionName }}</v>
                    </v>
                </sv>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var i = require('../../../c');
var r = require('../../c');
require('../../../n/bh/a');
var t = 321;
(0, i.f_)({
    pageProperties: r.U,
    behaviors: [],
    initProperties: {
        cityId: -1
    },
    data: {
        fmtRegionModuleList: [],
        regionName: ''
    },
    methods: {
        onSign() {
            this.initQuery();
            this.ZE();
        },
        initQuery() {
            var { city_id: e = t, city_name: i = '上海市' } = this.$query;
            this.cityId = +e;
            this.s({
                regionName: i
            });
        },
        ZE: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.$baseRequest(e({}, r.V)), function (e) {
                var { result: { regionModuleList: i = [] } = {}, success: r } = e;
                if (r) {
                    that.s({
                        fmtRegionModuleList: i.map((e) => {
                            var { alpha: i = '', regionList: r = [] } = e;
                            return {
                                alpha: i,
                                subItems: r.map((e) => {
                                    var { regionName: i = '', regionId: r = -1 } = e;
                                    return {
                                        name: i,
                                        regionId: r
                                    };
                                })
                            };
                        })
                    });
                }
            });
        }),
        ZF(r) {
            var { item: t } = (0, i.g)(r);
            i.J.triggerOnce(341, e({}, t));
            (0, i.dy)();
        },
        ZG() {
            i.J.triggerOnce(341, {
                regionId: this.cityId,
                name: this.regionName
            });
            (0, i.dy)();
        }
    }
});
</script>
<style>
.g4b,
.vc {
    background-color: #fff;
}
.g4b {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    padding-left: 28rpx;
    position: relative;
}
.g4b::after {
    border-bottom: 1px solid rgba(0, 0, 0, 0.031);
    bottom: 0;
    content: '';
    left: 32rpx;
    position: absolute;
    right: 32rpx;
    z-index: 2;
}
.g4c {
    height: 36rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
</style>
