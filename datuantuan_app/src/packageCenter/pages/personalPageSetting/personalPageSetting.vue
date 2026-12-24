<template>
    <view>
        <r style="display: contents">
            <el usePlace title="主页设置"></el>
            <v class="personal-page-setting">
                <v class="personal-info">
                    <v class="c-q">
                        <v @tap.native="updateAvatar" class="vy amh">
                            <v class="j2">头像</v>
                            <v class="c31">
                                <j externalClass="h" :src="customInfo.avatar"></j>
                                <a src="/static/packageCenter/pages/personalPageSetting/wx/0818.png" vClass="ev"></a>
                            </v>
                        </v>
                        <v class="vy" v-if="customInfo.uin">
                            <v class="j2">团长ID</v>
                            <v class="cx1 c-z">{{ customInfo.uin }}</v>
                            <v @tap.native="handleCopyUin" class="c-0">复制</v>
                        </v>
                        <v class="vy">
                            <v class="j2">团长名称</v>
                            <v class="cx1">
                                <input
                                    @input="changeValue"
                                    data-type="nickName"
                                    maxlength="20"
                                    placeholder="请填写团长名称"
                                    placeholderClass="c-1"
                                    placeholderStyle="color: #9c9c9c"
                                    :value="customInfo.nickName"
                                />
                            </v>
                        </v>
                        <v class="vy">
                            <v class="j2">联系电话</v>
                            <b8
                                @getPhoneNumber="getPhoneNumber"
                                :customStyle="customInfo.mobileDes || customInfo.mobile ? '' : 'color: #9c9c9c'"
                                externalClass="cx1 a4p"
                                style="display: contents"
                                v-if="isSelf"
                            >
                                {{ customInfo.mobileDes || customInfo.mobile || '请输入联系电话' }}
                            </b8>
                            <text @tap="clickNoPermission" class="cx1 a4p" v-else>{{ customInfo.mobileDes || customInfo.mobile || '请输入联系电话' }}</text>
                            <v @tap.native="goToPhoneNumberAuthentication" class="c-2" v-if="!customInfo.mobileAuthStatus">
                                <a src="wx/42f1" vClass="c-3"></a>
                                去实名报备
                            </v>
                        </v>
                        <v class="vy c-t">
                            <v class="j2">联系时间</v>
                            <picker @change="handleChangeContactTime" mode="multiSelector" :range="CONTACT_TIME" :value="contactTimePickerIndex">
                                <v class="c-y">
                                    <v class="cx1 dd">{{ contactTimeText }}</v>
                                    <a src="/static/packageCenter/pages/personalPageSetting/wx/0818.png" vClass="ev"></a>
                                </v>
                            </picker>
                        </v>
                        <v class="vy c-t" v-if="!inAddressEntryPopulation">
                            <v class="j2">经营地址</v>
                            <v @tap.native="handleSelectAddressPanel" class="c-u">
                                <v class="c-v c-x" v-if="customInfo.position">
                                    {{ userRegionInfo.provinceName }}{{ userRegionInfo.cityName }}{{ userRegionInfo.districtName }}{{ customInfo.position }}
                                </v>
                                <v class="c-v c-w" v-else>请填写经营地址</v>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="vy c-t">
                            <v class="j2">主页背景</v>
                            <v @tap.native="openSetBg" class="c-u">
                                <v class="c-v">更换</v>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="vy c-t">
                            <v class="j2">添加标签</v>
                            <v @tap.native="forwardLabelSet" class="c-u">
                                <v class="c-v">{{ tagSelected ? '去修改' : '去添加' }}</v>
                                <v class="ev"></v>
                            </v>
                        </v>
                        <v class="vy c-t">
                            <v class="j2">{{ isBrand ? '企业介绍' : ' 团长介绍' }}</v>
                            <v class="c-s" v-if="!hasSetIntro && isBrand">推荐填写</v>
                            <v @tap.native="gotoSelfIntroduce" class="c-u">
                                <v class="c-v">{{ hasSetIntro ? '去修改' : '去添加' }}</v>
                                <v class="ev"></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v @tap.native="handleSubmit" class="bjr">
                    <v class="lf">保存修改</v>
                </v>
                <v class="c-4" v-if="showVerCount >= 5">{{ currentVersion }}</v>
                <v @tap.native="showVer" class="c-5" v-else></v>
            </v>
            <i6 :backgroundType="0" @close="closeSetBgDialog" @submit="chooseBackground" :imgList="bgImgList" :mallTheme="mallTheme" :show="showSetBgDialog"></i6>
            <i @cancel="cancel" @confirm="submit" cancelText="取消" confirmText="确认修改" contentClass="c-6" v-if="showModifyModal">
                <v class="dl">您当前以管理员身份修改「{{ customInfo.nickName }}」的主页，确认修改？</v>
            </i>
            <an id="_wxModal"></an>
            <c :showClose="false" v-if="showAvatarSyncDialog">
                <v class="c-7">
                    <v class="t">是否同步更新快团团App头像和昵称？</v>
                    <v @tap.native="toggleUpdateStatus" class="dx">
                        <m class="r8" height="36" :select="saveSyncAvatarSelect" width="36"></m>
                        <text class="gr">不再询问，后续使用这次选择</text>
                    </v>
                    <v class="am_">
                        <v @tap.native="handleUpdateAvatarConfig($event, { status: '' })" class="btn _" data-status="">否</v>
                        <v @tap.native="handleUpdateAvatarConfig($event, { status: '1' })" class="btn hk" data-status="1">是</v>
                    </v>
                </v>
            </c>
            <kq
                @close="handleSelectAddressPanel"
                @submit="handleUpdtaeAddress"
                :customInfo="customInfo"
                :setRegionWhite="$gray.setRegionWhite"
                :userRegionInfo="userRegionInfo"
                v-if="showSelectAddressPanel"
            ></kq>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
var i = require('../../$/a5');
var n = require('../../$/jz');
var o = require('../../c');
var r = require('../../$/kr');
var s = require('../../$/kq');
var c = require('../../$/gt');
var u = require('../../$/gv');
var l = require('../../$/gw');
var d = /(^0\d{2,3}(-?)\d{7,8}$)|(^\d{7,8}$)|(^1\d{10}$)|(^400\d?-?\d{3,4}-?\d{3,4}$)/;
var h = function (t, e) {
    if (void 0 === t) {
        t = 0;
    }
    if (void 0 === e) {
        e = 24;
    }
    for (var a = [], i = t; i <= e; i++) {
        a.push(i + ':00');
    }
    return a;
};
var m = [h(), h()];
(0, i.p)({
    pageProperties: o.co,
    mixins: [a.h7],
    data: {
        currentVersion: a.aI.version,
        showVerCount: 0,
        customInfo: {
            avatar: '',
            nickName: '',
            mobile: '',
            mobileDes: '',
            position: '',
            introduction: '',
            lng: '',
            lat: '',
            uin: '',
            mobileId: '',
            mobileAuthStatus: true
        },
        showSetBgDialog: false,
        tagSelected: false,
        bgImgList: [],
        showModifyModal: false,
        CONTACT_TIME: m,
        contactTimePickerIndex: [0, m[1].length - 1],
        contactTimeText: '',
        mallTheme: c.M.NONE,
        hasSetIntro: false,
        isMxApUser: false,
        autoSyncAvatarToXc: false,
        showAvatarSyncDialog: false,
        saveSyncAvatarSelect: false,
        isBrand: false,
        isSelf: false,
        showSelectAddressPanel: false,
        userRegionInfo: {},
        $gray: {
            setRegionWhite: false
        },
        inAddressEntryPopulation: false
    },
    needShowSyncAvatarConfirm: false,
    onLoad() {
        var { is_set_address: t } = this.$query;
        var e = (0, a.ae)();
        var i = (this.$getCurrentProxyUserNo() || e) === e;
        this.setData({
            isSelf: i,
            showSelectAddressPanel: !!t
        });
        this.updateContactTimeText();
        this.queryUserDetail();
        this.getUserLabelSet();
        this.queryBackgroundImg();
        (0, a.g2)();
    },
    queryUserDetail: (0, a._)(function () {
        var that = this;
        return (0, a.f)(that.$baseRequest(e({}, n.q)).catch(a.e), function (e) {
            if (e && e.success) {
                var {
                    mobile: a = '',
                    mobileDes: i = '',
                    position: n = '',
                    introduction: o = '',
                    nickName: r = '',
                    avatar: s = '',
                    uin: c = '',
                    contactTime: l = [0, 86400],
                    lat: d,
                    lng: h,
                    captainIntroStatus: m,
                    isMxApUser: g = false,
                    isEnterpriseTagUser: f,
                    mobileId: v,
                    mobileAuthStatus: S,
                    userRegionInfo: b,
                    inAddressEntryPopulation: I
                } = e.result || {};
                that.setData({
                    'customInfo.mobile': a,
                    'customInfo.mobileDes': i,
                    'customInfo.position': n,
                    'customInfo.introduction': o,
                    'customInfo.nickName': r,
                    'customInfo.avatar': s,
                    'customInfo.lat': d,
                    'customInfo.lng': h,
                    'customInfo.uin': c,
                    'customInfo.mobileId': v,
                    'customInfo.mobileAuthStatus': S,
                    contactTimePickerIndex: [parseInt(l[0] / 3600), parseInt(l[1] / 3600)],
                    hasSetIntro: m === u.E.COMPLETE,
                    isMxApUser: g,
                    isBrand: f,
                    userRegionInfo: b,
                    inAddressEntryPopulation: I
                });
                that.updateContactTimeText();
                if (g) {
                    that.queryUpdateUserAvatarSyncSetting();
                }
                that.$impr({
                    page_el_sn: 5580887
                });
            }
        });
    }),
    getUserLabelSet: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            (0, s.g)({
                data: {
                    settingGroup: 6
                }
            }).catch(a.e),
            function (e) {
                var i = (0, a.k)(e || {}, 'result.tagSetting.tagSelected') || false;
                that.setData({
                    tagSelected: i
                });
            }
        );
    }),
    forwardLabelSet() {
        this.$addNextShowCallback(() => {
            this.getUserLabelSet();
        });
        (0, a.O)({
            url: a.L.areaRankLabelSet
        });
    },
    gotoSelfIntroduce() {
        this.$click({
            page_el_sn: 5580887
        });
        this.$addNextShowCallback(() => {
            this.queryUserDetail();
        });
        var t = this.isBrand || '';
        var e = this.$getCurrentProxyUserNo() || (0, a.ae)();
        if (this.hasSetIntro) {
            (0, a.O)({
                url: a.L.helpSellIntroduceToC,
                params: {
                    user_no: e,
                    intro_show_type: l.I.SELF,
                    is_brand: t
                }
            });
        } else {
            (0, a.O)({
                url: a.L.selfIntroduceSet,
                params: {
                    user_no: e,
                    is_brand: t
                }
            });
        }
    },
    queryBackgroundImg: (0, a._)(function () {
        var that = this;
        return (0, a.G)(
            (0, a.o)(function () {
                return (0, a.f)(
                    (0, r.q)({
                        data: {
                            backgroundType: 0
                        }
                    }),
                    function (e) {
                        var { list: a = [], mall_theme: i = c.M.NONE } = e;
                        that.setData({
                            bgImgList: a,
                            mallTheme: i
                        });
                    }
                );
            }, a.q)
        );
    }),
    handleMobileBlur(t) {
        var e = t.detail.value;
        this.validateMobile(e);
    },
    validateMobile: (t) =>
        !!d.test(t) ||
        ((0, a.h)({
            title: '请输入正确的联系电话',
            icon: 'none'
        }),
        false),
    submit: (0, a._)(function () {
        var that = this;
        var { customInfo: i, contactTimePickerIndex: n, autoSyncAvatarToXc: r, $gray: s, userRegionInfo: c, inAddressEntryPopulation: u } = that;
        var l = new a.bN();
        var { nickName: d, mobile: h, mobileDes: m, position: g, introduction: f, avatar: v, lat: S = '', lng: b = '' } = i;
        l.add('required', d, '请填写团长名称');
        l.add('required', m || h, '请填写电话号码');
        u || (l.add('required', g, '请填写经营地址'), s.setRegionWhite || l.add('required', null == c ? void 0 : c.provinceName, '经营地址请选择所在地区'));
        var I = l.validate();
        if (I)
            that.$showToast({
                title: I
            });
        else if (that.validContactTime()) {
            if (!that.lockSubmit) {
                that.lockSubmit = true;
                var y = u
                    ? {}
                    : {
                          position: g,
                          userRegionInfo: s.setRegionWhite ? null : c
                      };
                return (0, a.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, o.J),
                                {},
                                {
                                    data: e(
                                        {
                                            mobile: h,
                                            introduction: f,
                                            nickName: d,
                                            avatar: v,
                                            lng: b,
                                            lat: S,
                                            contactTime: [60 * n[0] * 60, 60 * n[1] * 60],
                                            syncToMx: r
                                        },
                                        y
                                    )
                                }
                            )
                        )
                        .catch(a.e),
                    function (e) {
                        that.lockSubmit = false;
                        return (0, a.D)(function () {
                            if (e && e.result) {
                                return (0, a.f)(
                                    (0, a.aj)({
                                        title: '更新成功'
                                    }),
                                    function () {
                                        a.J.cancelEvent(159);
                                        a.J.trigger(159);
                                        var e = (0, a.ae)();
                                        (that.$getCurrentProxyUserNo() || e) === e
                                            ? (0, a.bb)({
                                                  mobile: h,
                                                  nickName: d,
                                                  avatar: v
                                              })
                                            : (0, a.be)();
                                        that.checkNeedShowAvatarSyncConfirm()
                                            ? that.setData({
                                                  showAvatarSyncDialog: true,
                                                  showModifyModal: false
                                              })
                                            : (0, a.dy)();
                                    }
                                );
                            }
                        });
                    }
                );
            }
        } else {
            that.$showToast({
                title: '开始时间需小于结束时间'
            });
        }
    }),
    handleSubmit() {
        var t = (0, a.ae)();
        (this.$getCurrentProxyUserNo() || t) === t
            ? this.submit()
            : this.setData({
                  showModifyModal: true
              });
    },
    cancel() {
        this.setData({
            showModifyModal: false
        });
    },
    checkNeedShowAvatarSyncConfirm() {
        var { isMxApUser: t } = this;
        return t && this.needShowSyncAvatarConfirm;
    },
    changeValue(e) {
        var { type: i } = e.currentTarget.dataset;
        var n = e.detail.value;
        if ('nickName' === i && n.length > 18) {
            (0, a.h)({
                title: '团长名称最多不超过18个字'
            });
            n = n.slice(0, 18);
        }
        var o = 'customInfo.' + i;
        this.setData(t({}, o, n));
    },
    updateAvatar: (0, a._)(function () {
        var that = this;
        (0, a.bH)(1, {
            maxSize: 1200,
            minSize: 480,
            onSizeChange: (e) => {
                var [{ url: a }] = e;
                if (a) {
                    that.setData({
                        'customInfo.avatar': a
                    });
                }
            }
        });
        return (0, a.f)();
    }),
    openSetBg() {
        this.setData({
            showSetBgDialog: true
        });
    },
    closeSetBgDialog() {
        this.setData({
            showSetBgDialog: false
        });
    },
    chooseBackground: (0, a._)(function (t) {
        var { bgUrl: e } = t.detail || {};
        this.closeSetBgDialog();
        return (0, a.G)(
            (0, a.o)(
                function () {
                    return (0, a.f)(
                        (0, o.af)({
                            data: {
                                bgUrl: e
                            }
                        }),
                        function () {
                            (0, a.h)({
                                title: '主页背景设置成功',
                                icon: 'none'
                            });
                        }
                    );
                },
                function () {
                    (0, a.h)({
                        title: '主页背景设置失败',
                        icon: 'none'
                    });
                }
            )
        );
    }),
    showVer() {
        this.setData({
            showVerCount: this.showVerCount + 1
        });
    },
    handleChangeContactTime(t) {
        var { value: e } = (0, a.g)(t);
        this.setData({
            contactTimePickerIndex: e
        });
        this.updateContactTimeText();
        this.validContactTime() ||
            (0, a.h)({
                title: '开始时间需小于结束时间',
                icon: 'none'
            });
    },
    getContactTimeText() {
        var { contactTimePickerIndex: t } = this;
        return m[0][t[0]] + '-' + m[1][t[1]];
    },
    updateContactTimeText() {
        this.setData({
            contactTimeText: this.getContactTimeText()
        });
    },
    validContactTime() {
        var t = (0, a.dB)(this.contactTimePickerIndex);
        return t.reduce((e, a, i) => {
            if (0 === i) {
                return e;
            }
            var n = t[i - 1];
            return e && n < a;
        }, true);
    },
    getPhoneNumber: (0, a._)(function (t) {
        var that = this;
        that.K(t, a.ca.SETTING);
        return (0, a.f)(that.F(t), function (t) {
            var { result: a } = t || {};
            var { mobileDes: i, mobileId: n, mobileAuthStatus: o } = a || {};
            if (i) {
                that.setData({
                    'customInfo.mobileDes': i,
                    'customInfo.mobileId': n,
                    'customInfo.mobileAuthStatus': o
                });
            }
        });
    }),
    queryUpdateUserAvatarSyncSetting: (0, a._)(function () {
        var that = this;
        return (0, a.f)(
            that
                .$baseRequest(
                    e(
                        e({}, a.l),
                        {},
                        {
                            data: {
                                scene: 62
                            }
                        }
                    )
                )
                .catch(a.e),
            function (e) {
                if (e && e.result) {
                    var { result: a = 0 } = e || {};
                    that.setData({
                        autoSyncAvatarToXc: a > 0
                    });
                } else {
                    that.needShowSyncAvatarConfirm = true;
                }
            }
        );
    }),
    toggleUpdateStatus() {
        this.setData({
            saveSyncAvatarSelect: !this.saveSyncAvatarSelect
        });
    },
    handleCopyUin() {
        (0, a.P)({
            data: this.customInfo.uin
        });
    },
    updateAvatarSyncSetting(t) {
        this.$baseRequest(
            e(
                e({}, a.m),
                {},
                {
                    data: {
                        scene: 62,
                        value: t
                    }
                }
            )
        ).catch(a.e);
    },
    handleUpdateAvatarConfig(t) {
        var { status: e } = (0, a.g)(t);
        var i = !!e;
        this.setData({
            showAvatarSyncDialog: false,
            autoSyncAvatarToXc: i
        });
        this.needShowSyncAvatarConfirm = false;
        if (this.saveSyncAvatarSelect) {
            this.updateAvatarSyncSetting(+i);
            this.needShowSyncAvatarConfirm = false;
        }
        i ? this.submit() : (0, a.dy)();
    },
    clickNoPermission() {
        this.$showToast({
            title: '电话需团长本人账号修改'
        });
    },
    goToPhoneNumberAuthentication() {
        var { customInfo: t } = this;
        var { mobileDes: e, mobileId: i } = t;
        (0, a.O)({
            url: a.L.phoneNumberAuthentication,
            params: {
                mobile_des: e,
                mobile_id: i,
                contact_tel_authentication: i ? 1 : 0
            }
        });
    },
    handleSelectAddressPanel() {
        this.setData({
            showSelectAddressPanel: !this.showSelectAddressPanel
        });
    },
    handleUpdtaeAddress(t) {
        var { position: e, lng: i, lat: n, userRegionInfo: o } = (0, a.g)(t);
        this.setData({
            'customInfo.lat': n,
            'customInfo.lng': i,
            'customInfo.position': e,
            userRegionInfo: o
        });
    }
});
</script>
<style>
.c-q {
    background-color: #fff;
}
.c-q .vy {
    border-bottom: 2rpx solid #f4f4f4;
    height: 96rpx;
    padding: 0 32rpx;
    position: relative;
}
.c-q .vy,
.c-q .vy .c-s {
    align-items: center;
    display: flex;
}
.c-q .vy .c-s {
    background: #ff6722;
    border: 2rpx solid #fff;
    border-radius: 16rpx 16rpx 16rpx 0;
    color: #fff;
    font-size: 20rpx;
    height: 32rpx;
    justify-content: center;
    width: 98rpx;
}
.c-q .vy:last-child {
    border: none;
}
.c-q .vy.amh {
    height: 120rpx;
}
.c-q .vy.amh,
.c-q .vy.c-t {
    justify-content: space-between;
}
.c-q .vy.c-t .c-u {
    align-items: center;
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
}
.c-q .vy.c-t .c-u .c-v {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 1;
    max-width: 480rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c-q .vy.c-t .c-u .c-v.c-w {
    color: #ff6722;
}
.c-q .vy.c-t .c-u .c-v.c-x {
    color: #58595b;
}
.c-q .vy.c-t picker {
    flex: 1;
}
.c-q .vy.c-t .c-y {
    align-items: center;
    display: flex;
}
.c-q .vy.c-t .c-y .dd {
    flex: 1;
}
.c-q .vy .c31 {
    align-items: center;
    display: flex;
}
.c-q .vy .c31 .h {
    border-radius: 8rpx;
    height: 96rpx;
    width: 96rpx;
}
.c-q .vy .j2 {
    color: #151516;
    font-size: 30rpx;
    margin-right: 32rpx;
    min-width: 120rpx;
}
.c-q .vy .cx1 {
    color: #58595b;
    flex-grow: 1;
    font-size: 28rpx;
    overflow: visible;
}
.c-q .vy .cx1 input {
    display: block;
    width: 100%;
}
.c-q .vy .cx1.c-z {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.c-q .vy .c-0 {
    color: var(--theme-color-green, #07c160);
    flex-shrink: 0;
    margin-left: 24rpx;
}
.c-q .vy .c-1 {
    color: #9c9c9c;
    font-size: 28rpx;
    height: 32rpx;
    line-height: 32rpx;
    margin-top: 2rpx;
    overflow: visible;
    width: 460rpx;
}
.c-q .vy .a4p {
    background-color: initial;
    border: none;
    margin: 0;
    padding: 0;
    text-align: left;
}
.c-q .vy .a4p::after {
    border: none;
}
.c-q .vy .c-2 {
    align-items: center;
    color: #ff6722;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 42rpx;
    position: absolute;
    right: 32rpx;
    text-align: right;
}
.c-q .vy .c-2 .c-3 {
    height: 34rpx;
    margin-right: 4rpx;
    width: 34rpx;
}
.bjr {
    padding: 48rpx 24rpx;
}
.c-4 {
    bottom: 12rpx;
    color: #9c9c9c;
    font-size: 24rpx;
    left: 50%;
    transform: translateX(-50%);
}
.c-4,
.c-5 {
    position: absolute;
}
.c-5 {
    bottom: 0;
    height: 48rpx;
    left: 0;
    width: 100%;
}
.c-6 {
    padding: 56rpx 32rpx !important;
}
.c-6 .dl {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
}
.c-7 {
    background-color: #fff;
    border-radius: 16rpx;
    width: 580rpx;
}
.c-7 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    padding: 48rpx 32rpx;
    text-align: center;
}
.c-7 .dx {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    line-height: 1;
    padding-bottom: 48rpx;
}
.c-7 .dx .gr {
    margin-left: 8rpx;
}
.c-7 .am_ {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
    font-size: 34rpx;
    height: 112rpx;
}
.c-7 .am_,
.c-7 .am_ .btn {
    align-items: center;
    display: flex;
}
.c-7 .am_ .btn {
    flex-grow: 1;
    height: 100%;
    justify-content: center;
}
.c-7 .am_ .hk {
    border-left: 1px solid rgba(0, 0, 0, 0.03);
    color: #07c160;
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
    height: 24rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
</style>
