<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团长入驻"></el>
            <v class="crv" v-if="canAuthByGray">
                <v class="gr">填写经营地址，完成实名入驻后即可开团</v>
                <v class="cxw">
                    <v class="a_5">
                        <v class="t">填写经营地址</v>
                    </v>
                    <v class="a_5" v-if="!$gray.setRegionWhite">
                        <v class="cxx">所在地区</v>
                        <v class="cxy">
                            <hu @change="bindRegionChange" :value="deliveryAddress">
                                <v :class="!deliveryAddressFormatValue ? 'cx0' : 'cxz'">{{ !deliveryAddressFormatValue ? '请选择省市区' : deliveryAddressFormatValue }}</v>
                            </hu>
                        </v>
                        <v class="ev"></v>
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
                            placeholder="请填写位置信息"
                            placeholderStyle="color: #9c9c9c"
                            :value="position"
                        ></textarea>
                        <v @tap.native="getLocation" class="aoi"></v>
                    </v>
                    <v class="cx2">以上地址将作为经营者相关争议解决的有效送达地址，请认真填写</v>
                </v>
                <v class="cx3" v-if="showMainCategory">
                    <v class="cx4">主营类目</v>
                    <v class="cx5">{{ mainCategorySubtitle }}</v>
                    <v class="cx6">
                        <v
                            @tap.native="toggleMainCategory($event, { id: item.id })"
                            :class="'cx7 ' + (selectedCategoryMp[item.id] ? 'lz' : '')"
                            :data-id="item.id"
                            v-for="(item, index) in mainCategoryList"
                            :key="index"
                        >
                            <text>{{ item.name }}</text>
                        </v>
                    </v>
                    <v class="cx8" v-if="showQualificationTip">
                        <a src="c8506696-8ce3-4e7c-be8a-163ee56e9d7a" vClass="cx9"></a>
                        <v class="cx_">所选类目需提供资质，建议使用个体工商户或企业主体入驻</v>
                    </v>
                </v>
                <v class="b0c">
                    <v class="t">入驻主体类型</v>
                    <v class="ar5">
                        <v @tap.native="changeAuthType($event, { type: item.type })" class="arl" :data-type="item.type" v-for="(item, index) in AUTH_SELECT_LIST" :key="index">
                            <m :select="authType === item.type"></m>

                            <text>{{ item.name }}</text>
                        </v>
                    </v>
                </v>
                <g externalClass="cx-" src="https://promotion.pddpic.com/promo/ktt/wx/9c49.png.slim.png" v-if="authType === AUTH_SELECT_TYPE.BUSINESS"></g>
                <g externalClass="cya" src="https://promotion.pddpic.com/promo/ktt/wx/1714.png.slim.png" v-else-if="authType === AUTH_SELECT_TYPE.COMPANY"></g>
                <g externalClass="cyb" src="https://promotion.pddpic.com/promo/ktt/wx/169a.png.slim.png" v-else-if="authType === AUTH_SELECT_TYPE.LAND"></g>
                <g externalClass="cyc" src="https://promotion.pddpic.com/promo/ktt/wx/b222.png.slim.png" v-else-if="authType === AUTH_SELECT_TYPE.OUTSIDE"></g>
                <hw @confirm="navToAuth" okText="去入驻" type="confirm"></hw>
            </v>
            <jj @close="closeQualificationDialog" @continuePersonalAuth="continuePersonalAuth" v-if="showQualificationDialog"></jj>
        </r>
    </view>
</template>

<script>
var a = require('../../../@babel/runtime/w');
var e = require('../../../c');
var t = require('../../$/a5');
var i = require('../../c');
var o = {
    COMPANY: i.I.COMPANY,
    BUSINESS: i.I.BUSINESS,
    LAND: 'land',
    OUTSIDE: 'outside'
};
(0, t.p)({
    pageProperties: i.G,
    mixins: [i.H],
    data: {
        AUTH_SELECT_LIST: [
            {
                name: '大陆团长',
                type: o.LAND
            },
            {
                name: '港澳台团长',
                type: o.OUTSIDE
            },
            {
                name: '个体工商户',
                type: o.BUSINESS
            },
            {
                name: '企业',
                type: o.COMPANY
            }
        ],
        AUTH_SELECT_TYPE: o,
        authType: o.LAND,
        $gray: {
            setRegionWhite: false
        },
        lng: '',
        lat: '',
        position: '',
        deliveryAddress: {},
        showMainCategory: false,
        mainCategoryList: [],
        mainCategorySubtitle: '',
        needQualificationIds: [],
        selectedCategoryMp: {},
        showQualificationTip: false,
        showQualificationDialog: false
    },
    onLoad() {
        this.fR(true);
        this.queryMainCategoryConfig();
    },
    queryMainCategoryConfig: (0, e._)(function () {
        var that = this;
        return (0, e.f)((0, e.bg)().getConfig(), function (e) {
            var { captainAuthMainCategory: t = {} } = e || {};
            var i = t.value;
            if (i && Array.isArray(i.category_list) && i.category_list.length) {
                var o = i.category_list;
                var n = Array.isArray(i.need_qualification_ids) ? i.need_qualification_ids : [];
                var r = o.filter((a) => n.includes(a.id)).map((a) => a.name);
                var s = r.length ? '请选择主营类目，可多选；' + r.join('、') + '类需提供资质' : '请选择主营类目，可多选';
                that.setData({
                    showMainCategory: true,
                    mainCategoryList: o,
                    mainCategorySubtitle: s,
                    needQualificationIds: n
                });
            } else {
                that.setData({
                    showMainCategory: false
                });
            }
        });
    }),
    toggleMainCategory(t) {
        var { id: i } = (0, e.g)(t);
        var { selectedCategoryMp: o, needQualificationIds: n } = this;
        var r = a({}, o);
        r[i] ? delete r[i] : (r[i] = true);
        this.setData({
            selectedCategoryMp: r,
            showQualificationTip: n.some((a) => r[a])
        });
    },
    checkSelectedMainCategory() {
        var { showMainCategory: a, selectedCategoryMp: e } = this;
        return !(
            a &&
            !Object.keys(e).length &&
            (this.$showToast({
                title: '请选择主营类目'
            }),
            1)
        );
    },
    checkQualificationDialog() {
        var { showQualificationTip: a, authType: e } = this;
        return (
            !a ||
            ![o.LAND, o.OUTSIDE].includes(e) ||
            (this.setData({
                showQualificationDialog: true
            }),
            false)
        );
    },
    closeQualificationDialog() {
        this.setData({
            showQualificationDialog: false
        });
    },
    continuePersonalAuth() {
        this.closeQualificationDialog();
        this.navToAuthPage();
    },
    changeAuthType(a) {
        var { type: t } = (0, e.g)(a);
        this.$click({
            page_el_sn: 10212787
        });
        this.setData({
            authType: t
        });
    },
    navToAuth: (0, e._)(function () {
        var that = this;
        that.$click({
            page_el_sn: 10212790
        });
        if (that.checkSelectedMainCategory()) {
            return (0, e.f)(that.updateAddress(), function (e) {
                if (e && that.checkQualificationDialog()) {
                    that.navToAuthPage();
                }
            });
        }
    }),
    navToAuthPage() {
        var { authType: a } = this;
        a === o.LAND
            ? (0, e.dz)({
                  url: e.L.auth,
                  params: {
                      is_from_forward: 1
                  }
              })
            : a === o.OUTSIDE
            ? (0, e.dz)({
                  url: e.L.outAuthenticate,
                  params: {
                      is_from_forward: 1
                  }
              })
            : (0, e.dz)({
                  url: e.L.modifyRealName,
                  params: {
                      is_create_new: 1,
                      auth_type: a,
                      is_from_auth_select: 1,
                      is_from_forward: 1
                  }
              });
    },
    bindRegionChange(a) {
        var e;
        var { detail: t } = a;
        this.setData({
            deliveryAddressFormatValue: ((e = t.value), e ? [e.provinceName, e.cityName, e.districtName].join('') : ''),
            deliveryAddress: t.value
        });
    },
    changeValue(a) {
        var { value: t } = (0, e.g)(a);
        this.setData({
            position: t,
            lng: '',
            lat: ''
        });
    },
    getLocation: (0, e._)(function () {
        var that = this;
        var t = {};
        var { position: i, lat: o, lng: n } = that;
        return (0, e.d)(
            function () {
                return o || n
                    ? (0, e.f)(
                          e.w.chooseLocation({
                              name: i,
                              latitude: +o,
                              longitude: +n
                          }),
                          function (a) {
                              t = a;
                          }
                      )
                    : (0, e.f)(e.w.chooseLocation(), function (a) {
                          t = a;
                      });
            },
            function () {
                var { name: e = '', latitude: i = '', longitude: o } = t || {};
                that.setData({
                    position: e,
                    lat: i,
                    lng: o
                });
            }
        );
    }),
    updateAddress: (0, e._)(function () {
        var that = this;
        var {
            deliveryAddress: o,
            position: n,
            lng: r,
            lat: s,
            $gray: { setRegionWhite: l }
        } = that;
        var u = new e.bN();
        l || u.add('required', o.provinceName, '请选择省市区');
        u.add('required', n, '请填写详细地址');
        u.add('maxValue', n.length, 60, '详细地址不能超过60个字');
        var d = u.validate();
        if (!d) {
            that.$showLoading();
            return (0, e.f)(
                that
                    .$baseRequest(
                        a(
                            a({}, i.J),
                            {},
                            {
                                data: {
                                    position: n,
                                    lng: r,
                                    lat: s,
                                    userRegionInfo: l ? {} : o
                                }
                            }
                        )
                    )
                    .catch(e.e),
                function (a) {
                    that.$hideLoading();
                    return !!(null == a ? void 0 : a.result);
                }
            );
        }
        that.$showToast({
            title: d
        });
    })
});
</script>
<style>
.gr {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    padding: 0 32rpx;
    width: 100%;
}
.gr,
.t {
    line-height: 1;
}
.t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.cxw {
    background: #fff;
    width: 100%;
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
    flex-grow: 1;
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
}
.cxw .a_5 .aoi {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3a19ca.png.slim.png');
    height: 40rpx;
    margin-left: 24rpx;
    width: 40rpx;
}
.cxw .a_5 .aoi,
.cxw .a_5 .ev {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.cxw .a_5 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0818.png');
    flex-shrink: 0;
    height: 24rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.cxw .cx2 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 36rpx;
    padding: 16rpx 32rpx 24rpx;
}
.cx3 {
    background: #fff;
    margin-top: 16rpx;
    padding: 32rpx;
    width: 100%;
}
.cx3 .cx4 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.cx3 .cx5 {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 34rpx;
    margin-top: 16rpx;
}
.cx3 .cx6 {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
    margin-top: 24rpx;
}
.cx3 .cx7 {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 28rpx;
    width: 144rpx;
}
.cx3 .cx7.lz {
    background: rgba(7, 193, 96, 0.12);
    color: #07c160;
}
.cx3 .cx8 {
    align-items: center;
    background: #fff9e4;
    display: flex;
    margin-top: 16rpx;
    padding: 16rpx;
}
.cx3 .cx8 .cx9 {
    flex-shrink: 0;
    height: 32rpx;
    margin-right: 8rpx;
    width: 32rpx;
}
.cx3 .cx8 .cx_ {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
}
.b0c {
    background: #fff;
    margin-top: 16rpx;
    padding: 32rpx;
    width: 100%;
}
.b0c .ar5 {
    display: flex;
    flex-wrap: wrap;
    margin-top: 32rpx;
}
.b0c .arl {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    height: 36rpx;
    line-height: 1;
    width: 250rpx;
}
.b0c .arl:nth-child(n + 3) {
    margin-top: 24rpx;
}
.b0c .arl text {
    margin-left: 16rpx;
}
.cx- {
    height: 706rpx;
}
.cx-,
.cya {
    margin-top: 16rpx;
    width: 100%;
}
.cya {
    height: 1004rpx;
}
.cyb {
    height: 350rpx;
}
.cyb,
.cyc {
    margin-top: 16rpx;
    width: 100%;
}
.cyc {
    height: 298rpx;
}
</style>
