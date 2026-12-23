<template>
    <view>
        <p show @close="close" title="经营地址">
            <v class="cxw" slot="body">
                <v class="gyb">
                    <v class="a_5" v-if="!setRegionWhite">
                        <v class="cxx">所在地区</v>
                        <v @tap.native="Er" class="cxy">
                            <v :class="!deliveryAddressFormatValue ? 'cx0' : 'cxz'">{{ !deliveryAddressFormatValue ? '请选择省市区' : deliveryAddressFormatValue }}</v>
                            <v class="ev"></v>
                        </v>
                    </v>
                    <v class="a_5">
                        <v class="cxx">详情地址</v>
                        <textarea
                            autoHeight
                            disableDefaultPadding
                            @blur="changeValue"
                            @input="changeValue"
                            class="cx1"
                            maxlength="60"
                            placeholder="请填写详细地址"
                            placeholderStyle="color: #9c9c9c"
                            :value="position"
                        ></textarea>
                        <v @tap.native="getLocation" class="aoi"></v>
                    </v>
                    <v class="cx2">以上地址将作为经营者相关争议解决的有效送达地址，请认真填写</v>
                </v>
                <v class="jr">
                    <v @tap.native="confirm" class="lf">确认</v>
                </v>
                <t></t>
            </v>
        </p>
        <hu @change="bindRegionChange($event, { tagId: 'deliveryAddress' })" id="deliveryAddress" :value="deliveryAddress"></hu>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import hu from '../../../$/mj';
import __wtu_imp_t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
function t(e) {
    return e ? [e.provinceName, e.cityName, e.districtName].join('') : '';
}
require('../../../../n/bh/a');
(0, i.p)({
    p: {
        customInfo: [
            3,
            {},
            function (e) {
                if (e) {
                    var { lng: i, lat: t, position: n } = e || {};
                    this.s({
                        lng: i,
                        lat: t,
                        position: n
                    });
                }
            }
        ],
        userRegionInfo: [
            3,
            {},
            function (i) {
                if (i) {
                    this.s({
                        deliveryAddress: e({}, i),
                        deliveryAddressFormatValue: t(i)
                    });
                }
            }
        ],
        setRegionWhite: [2, false]
    },
    d: {
        lng: '',
        lat: '',
        position: '',
        deliveryAddress: {}
    },
    m: {
        close() {
            this.t('close');
        },
        bindRegionChange(e) {
            var { detail: i } = e;
            this.s({
                deliveryAddressFormatValue: t(i.value),
                deliveryAddress: i.value
            });
        },
        changeValue(e) {
            var { value: t } = (0, i.g)(e);
            this.s({
                position: t,
                lng: '',
                lat: ''
            });
        },
        getLocation: (0, i._)(function () {
            var that = this;
            var t = {};
            var { position: n, lat: o, lng: a } = that;
            return (0, i.d)(
                function () {
                    return o || a
                        ? (0, i.f)(
                              i.w.chooseLocation({
                                  name: n,
                                  latitude: +o,
                                  longitude: +a
                              }),
                              function (e) {
                                  t = e;
                              }
                          )
                        : (0, i.f)(i.w.chooseLocation(), function (e) {
                              t = e;
                          });
                },
                function () {
                    var { name: i = '', latitude: n = '', longitude: o } = t || {};
                    that.s({
                        position: i,
                        lat: n,
                        lng: o
                    });
                }
            );
        }),
        confirm() {
            var { deliveryAddress: e, position: t, lng: n, lat: o, setRegionWhite: a } = this;
            var s = new i.bN();
            a || s.add('required', e.provinceName, '请选择省市区');
            s.add('required', t, '请填写详细地址');
            s.add('maxValue', t.length, 60, '详细地址不能超过60个字');
            var r = s.validate();
            r
                ? this.$showToast({
                      title: r
                  })
                : (this.close(),
                  this.t('submit', {
                      position: t,
                      lng: n,
                      lat: o,
                      userRegionInfo: a ? {} : e
                  }));
        },
        Er() {
            var e;
            var i = this.zpSelectComponent('#deliveryAddress');
            if (i) {
                null === (e = i.handleClick) || void 0 === e || e.call(i);
            }
        }
    }
});
</script>
<style>
.cxw {
    background: #fff;
}
.cxw .gyb {
    min-height: 500rpx;
}
.cxw .a_5 {
    align-items: flex-start;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 30rpx;
    line-height: 42rpx;
    padding: 24rpx 32rpx;
}
.cxw .a_5 .cxx {
    color: #151516;
    flex-shrink: 0;
    width: 160rpx;
}
.cxw .a_5 .cxy {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: space-between;
}
.cxw .a_5 .cxz {
    color: #58595b;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 500rpx;
}
.cxw .a_5 .cx0 {
    color: #9c9c9c;
}
.cxw .a_5 .cx1 {
    color: #58595b;
    flex-grow: 1;
    font-size: 30rpx;
    line-height: 42rpx;
    min-height: 42rpx;
    white-space: pre-wrap;
    word-break: break-all;
}
.cxw .a_5 .aoi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3a19ca.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 24rpx;
    width: 40rpx;
}
.cxw .cx2 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 36rpx;
    padding: 16rpx 32rpx;
}
.cxw .jr {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.lf {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0818.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 24rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
</style>
