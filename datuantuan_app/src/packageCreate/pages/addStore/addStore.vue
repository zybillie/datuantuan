<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="(isEdit ? '修改' : '新增') + '门店'"></el>
            <v class="rt">
                <v class="lj">
                    门店名称
                    <text class="b48">*</text>
                </v>
                <input @input="changeValue" class="right" data-type="storeName" placeholder="请输入门店名称" placeholderClass="v4" :value="storeName" />
            </v>
            <v class="rt">
                <v class="lj">
                    联系电话
                    <text class="b48">*</text>
                </v>
                <input @input="changeValue" class="right" data-type="phoneNo" placeholder="请输入联系电话" placeholderClass="v4" type="number" :value="phoneNo" />
            </v>
            <v @tap.native="getNearAddress" class="rt">
                <v class="lj">
                    位置
                    <text class="b48">*</text>
                </v>
                <v class="dub right">
                    <v class="cx1" v-if="provinceName">{{ provinceName }}{{ cityName }}{{ districtName }}</v>
                    <v class="v4" v-else>请输入门店位置</v>
                </v>
                <v class="duc"></v>
            </v>
            <v class="rt">
                <v class="lj">
                    详细地址
                    <text class="b48">*</text>
                </v>
                <input @input="changeValue" class="right" data-type="shippingAddress" placeholder="请输入详细地址" placeholderClass="v4" :value="shippingAddress" />
            </v>
            <hw @confirm="handleConfirm" okText="确定"></hw>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../c');
var r = require('../../$/a5');
require('../../../n/bh/a');
(0, r.p)({
    pageProperties: i.at,
    data: {
        isEdit: false,
        storeName: '',
        phoneNo: '',
        provinceName: '',
        cityName: '',
        districtName: '',
        shippingAddress: '',
        lat: '',
        lng: ''
    },
    onLoad() {
        this.setData({
            isEdit: !this.$query.is_create_new
        });
        this.$eventChannel.on(28, (e) => {
            var { info: a } = e;
            this.setData(t({}, a));
        });
    },
    changeValue(t) {
        var { type: i, value: r } = (0, a.gb)(t);
        this.setData(e({}, i, r));
    },
    getNearAddress: (0, a._)(function () {
        var that = this;
        var t = {};
        var { lat: r, lng: n } = that;
        if (r && n) {
            t = {
                latitude: +r,
                longitude: +n
            };
        }
        return (0, a.f)(a.w.chooseLocation(t), function (t) {
            var { address: r, latitude: n, longitude: d, name: s } = t;
            var o = (0, i.ai)(r);
            return (0, a.f)(
                (0, i.ah)({
                    lat: n,
                    lng: d
                }),
                function (t) {
                    (t = t || o).city || (t.city = t.province);
                    var a = o.district && o.other ? '' + (o.other || '') + (s || '') : r;
                    that.setData({
                        cityName: t.city || '',
                        districtName: t.district || '',
                        provinceName: t.province || '',
                        shippingAddress: a,
                        lat: '' + n,
                        lng: '' + d
                    });
                }
            );
        });
    }),
    handleConfirm() {
        var { storeName: e, phoneNo: t, provinceName: i, cityName: r, districtName: n, shippingAddress: d, lat: s, lng: o } = this;
        var c = new a.bN();
        c.add('required', e, '请输入门店名称');
        c.add('maxLength', e, 100, '门店名称长度不能超过100');
        c.add('required', t, '请输入联系电话');
        c.add('telOrMobPhone', t, '请输入正确格式的联系电话');
        c.add('required', i, '请输入门店位置');
        c.add('required', d, '请输入详细地址');
        var h = c.validate();
        h
            ? this.$showToast({
                  title: h
              })
            : (this.$eventChannel.emit(29, {
                  info: {
                      storeName: e,
                      phoneNo: t,
                      provinceName: i,
                      cityName: r,
                      districtName: n,
                      shippingAddress: d,
                      lat: s,
                      lng: o
                  }
              }),
              (0, a.dy)());
    }
});
</script>
<style>
.rt {
    align-items: center;
    background-color: #fff;
    box-shadow: 0rpx -2rpx 0rpx 0rpx rgba(0, 0, 0, 0.04);
    color: #151516;
    display: flex;
    font-size: 30rpx;
    line-height: 30rpx;
    padding: 32rpx;
}
.lj {
    min-width: 170rpx;
}
.b48 {
    color: #ff6722;
    margin-left: 4rpx;
}
.right {
    flex: 1;
    height: 30rpx;
}
.v4 {
    color: #9c9c9c;
}
.dub {
    pointer-events: none;
    position: relative;
}
.duc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/eb4c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 32rpx;
    width: 48rpx;
}
</style>
