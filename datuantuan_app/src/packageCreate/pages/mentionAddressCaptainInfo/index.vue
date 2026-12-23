<template>
    <view>
        <r style="display: contents">
            <el usePlace title="自提点管理员"></el>
            <v class="d_-">
                <a src="/static/packageCreate/pages/mentionAddressCaptainInfo/wx/b468.png" vClass="aoi"></a>
                <v class="d-a">
                    <v class="j2">{{ siteName }}</v>
                    <v class="h9" v-if="siteName && addressText"></v>
                    <v class="d-b">{{ addressText }}</v>
                </v>
            </v>
            <v class="aiy">
                <v class="alu">
                    <a :src="avatar" vClass="h"></a>
                    <v class="agw">
                        <v class="dy">
                            <v class="bb-">
                                <v class="j2">{{ nickname }}</v>
                                <v @tap.native.stop.prevent="gotoChat" class="adp"></v>
                            </v>
                            <v class="d-c">{{ manageStartTime }} 成为自提点管理员</v>
                        </v>
                    </v>
                </v>
                <v class="d-d">
                    <v class="vy">
                        <v class="ka">{{ totalOrderCnt }}</v>
                        <v class="nk">累计订单数</v>
                    </v>
                    <v class="vy">
                        <v class="ka">
                            <v class="a4o">¥</v>
                            <v>{{ totalBonus }}</v>
                        </v>
                        <v class="nk">自提点佣金</v>
                    </v>
                    <v class="vy">
                        <v class="ka">{{ manageDays }}</v>
                        <v class="nk">已管理天数</v>
                    </v>
                </v>
                <v class="d-n">
                    <text>权限设置</text>
                </v>
                <v class="d-o" v-for="(item, index) in permissionIdList" :key="index">
                    <v class="d-p">
                        <v class="left">
                            <text class="j2">{{ item.moduleName }}</text>
                        </v>
                        <v class="left">
                            <switch
                                @change="handleModuleSwitchChange"
                                @tap.stop.prevent="tapPermissionItem"
                                :checked="item.selected"
                                color="#07C160"
                                :data-module-index="index"
                                :disabled="isAdmin"
                            ></switch>
                        </v>
                    </v>

                    <v class="d-q" v-for="(permCode, idx) in item.idList" :key="idx">
                        <v class="left">
                            <text class="j2">{{ permissionMap[permCode].permissionDesc }}</text>
                            <text class="gr">{{ permissionMap[permCode].permissionExplanation }}</text>
                        </v>

                        <v class="left">
                            <switch
                                @change="handleSwitchChange"
                                @tap.stop.prevent="tapPermissionItem"
                                :checked="permissionMap[permCode].selected"
                                color="#07C160"
                                :data-module-index="index"
                                :data-perm-code="permCode"
                                :disabled="isAdmin"
                                style="scale: 0.88"
                            ></switch>
                        </v>
                    </v>
                </v>
            </v>
            <t deltaHeight="162"></t>
            <v class="dt1">
                <v class="ha">
                    <v @tap.native="onChooseChange($event, { type: 'remove' })" class="dph btn" data-type="remove">移除管理员</v>
                    <v @tap.native="onChooseChange($event, { type: 'change' })" class="d-m btn" data-type="change">更换管理员</v>
                </v>
                <t></t>
            </v>
            <c useDefaultBg :showClose="false" v-if="showConfirmDialog">
                <v class="div">
                    <v class="br">
                        <v class="d-j">
                            <a mode="widthFix" :resizeWidth="96" :src="avatar" vClass="d-k" :webp="false"></a>
                            <v class="g4">{{ nickname }}</v>
                        </v>
                    </v>
                    <v class="cj">确认要移除自提点管理员吗？</v>
                    <v class="d-l">当前自提点管理员的记录将清空</v>
                    <v class="blg">
                        <v @tap.native="handleCloseDialog($event, { type: OPTIONS.exchange })" class="a76" :data-type="OPTIONS.exchange">取消</v>
                        <v @tap.native="handleDelete" class="uo">确认设置</v>
                    </v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e;
var t;
var i = require('../../../@babel/runtime/a');
var s = require('../../../@babel/runtime/w');
var a = require('../../../c');
var n = require('../../$/a5');
var r = require('../../c');
(t = e || (e = {})).verification = 'verification';
t.cancelVerification = 'cancel_verification';
(0, n.p)({
    cancelSetmentionManager: () => {},
    pageProperties: r.ds,
    pageNum: 1,
    pageSize: 10,
    data: {
        userNo: '',
        siteNo: '',
        salaryList: [],
        totalOrderCnt: '-',
        totalBonus: '-',
        manageDays: 0,
        isLoading: false,
        hasMore: true,
        siteName: '',
        provinceName: '',
        cityName: '',
        districtName: '',
        shippingAddress: '',
        addressText: '',
        avatar: '',
        nickname: '',
        manageStartTime: '',
        showConfirmDialog: false,
        permissionMap: {},
        permissionIdList: [],
        isAdmain: false
    },
    onLoad() {
        this.cancelSetmentionManager = a.J.listen(21, (e) => {
            var { userNo: t, siteNo: i } = e;
            a.J.cancelEvent(21);
            if (t) {
                this.setData({
                    userNo: t,
                    siteNo: i
                });
                this.initUserInfo(t, i);
            } else {
                this.$addNextShowCallback(() => {
                    this.onDeleteSuccess();
                });
            }
        });
        var { user_no: e, site_no: t } = this.$query;
        this.setData({
            userNo: e,
            siteNo: t,
            isAdmin: !!this.$getCurrentProxyUserNo()
        });
        if (e && t) {
            this.initUserInfo(e, t);
            this.queryPermission();
        }
    },
    onUnload() {
        if (this.cancelSetmentionManager) {
            this.cancelSetmentionManager();
        }
    },
    onShow() {
        if (this.hasShow) {
            this.queryPermission();
        }
    },
    initUserInfo: (0, a._)(function (e, t) {
        var that = this;
        return (0, a.G)(
            (0, a.o)(function () {
                return (0, a.f)(
                    (0, r.dt)({
                        data: {
                            manager_user_no: e,
                            site_no: t
                        }
                    }),
                    function (e) {
                        var {
                            totalOrderCnt: t,
                            totalBonus: s,
                            manageDays: n = 0,
                            siteName: r = '',
                            avatar: o = '',
                            nickname: c = '',
                            manageStartTime: d,
                            provinceName: m = '',
                            cityName: u = '',
                            districtName: h = '',
                            shippingAddress: l = ''
                        } = e;
                        that.setData({
                            totalOrderCnt: t || 0,
                            totalBonus: s || 0,
                            manageDays: n,
                            siteName: r,
                            provinceName: m,
                            cityName: u,
                            districtName: h,
                            shippingAddress: l,
                            addressText: (m + ' ' + u + ' ' + h + ' ' + l).trim(),
                            avatar: o,
                            nickname: c,
                            manageStartTime: a.N.formatTime(d / 1000, 'YYYY-MM-dd hh:mm')
                        });
                    }
                );
            }, a.q)
        );
    }),
    onChooseChange(e) {
        var { type: t } = (0, a.g)(e);
        var { userNo: i, avatar: s, nickname: n, siteName: r, provinceName: o, cityName: c, districtName: d, shippingAddress: m } = this;
        var { site_no: u } = this.$query;
        if ('change' === t) {
            a.J.trigger(20, {
                siteNo: u,
                userNo: i,
                nickname: n,
                avatar: s,
                address: r,
                provinceName: o,
                cityName: c,
                districtName: d,
                shippingAddress: m,
                type: 'exchange'
            }),
                (0, a.O)({
                    url: a.L.mentionManager
                });
        } else {
            if ('remove' === t) {
                this.setData({
                    showConfirmDialog: true
                });
            }
        }
    },
    getCaptainSalary: (0, a._)(function () {
        var that = this;
        var { salaryList: t, isLoading: i, userNo: n, siteNo: o } = that;
        if (!i) {
            that.setData({
                isLoading: true
            });
            return (0, a.G)(
                (0, a.o)(
                    function () {
                        return (0, a.f)(
                            (0, r.du)({
                                data: {
                                    manager_user_no: n,
                                    site_no: o,
                                    page: that.pageNum,
                                    size: that.pageSize
                                }
                            }),
                            function (i) {
                                var { bonusList: n = [] } = i || {};
                                var r = (n || []).map((e) => ((e.bonusTime = a.N.formatTime(e.bonusTime / 1000, 'YYYY-MM-dd hh:mm')), e));
                                var o = {
                                    isLoading: false,
                                    hasMore: false
                                };
                                if (r.length) {
                                    o.salaryList = 1 === that.pageNum ? r : t.concat(r);
                                    o.hasMore = true;
                                    that.pageNum++;
                                }
                                that.setData(s({}, o));
                            }
                        );
                    },
                    function () {
                        that.setData({
                            isLoading: false
                        });
                    }
                )
            );
        }
    }),
    handleCloseDialog() {
        this.setData({
            showConfirmDialog: false
        });
    },
    handleDelete: (0, a._)(function () {
        var that = this;
        var { siteNo: t } = that;
        return (0, a.a8)(
            that
                .$baseRequest({
                    url: '/api/ktt/user/site/delete_self_site_manager',
                    data: {
                        siteNo: t
                    }
                })
                .then(
                    (0, a._)(function () {
                        return (0, a.f)(
                            (0, a.aj)({
                                title: '本自提点管理员移除成功',
                                icon: 'none'
                            }),
                            function () {
                                that.onDeleteSuccess();
                            }
                        );
                    })
                )
                .catch(a.e)
        );
    }),
    onDeleteSuccess() {
        var { siteNo: e } = this;
        a.J.triggerOnce(21, {
            siteNo: e
        });
        (0, a.dy)();
    },
    gotoChat() {
        var { userNo: e } = this;
        (0, a.Y)({
            toUserNo: e
        });
    },
    queryPermission: (0, a._)(function () {
        var that = this;
        var { site_no: t } = that.$query;
        return (0, a.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gateway/activity/site/permission/query',
                    $c: true,
                    $s: true,
                    data: {
                        siteNo: t
                    }
                })
                .catch(a.e),
            function (t) {
                var i = (0, a.k)((t = t || {}), 'result.permissionList') || [];
                var s = [];
                var n = {};
                var r = '';
                var o = {};
                i.forEach((e) => {
                    if (e.moduleName !== r) {
                        o = {
                            moduleName: e.moduleName,
                            selected: true,
                            idList: []
                        };
                        s.push(o);
                        r = e.moduleName;
                    }
                    o.selected = o.selected && e.selected;
                    o.idList.push(e.permissionCode);
                    n[e.permissionCode] = e;
                });
                that.setData({
                    permissionIdList: s,
                    permissionMap: n
                });
            }
        );
    }),
    handleSwitchChange: (0, a.t)(function (t) {
        var { permCode: s } = (0, a.g)(t);
        var { permissionMap: n, permissionIdList: r } = this;
        var { selected: o } = n[s];
        var c = 1 === o ? 0 : 1;
        n[s].selected = c;
        if (s === e.cancelVerification && 1 === c && 0 === n[e.verification].selected) {
            n[e.verification].selected = c;
            this.$showToast({
                title: '需与商品核销权限同时打开'
            });
        }
        if (s === e.verification && 0 === c && 1 === n[e.cancelVerification].selected) {
            n[e.cancelVerification].selected = c;
            this.$showToast({
                title: '需与取消商品核销权限同时关闭'
            });
        }
        var d = r.findIndex((e) => e.idList.includes(s));
        if (d >= 0) {
            var m = r[d].idList.every((e) => 1 === n[e].selected);
            this.setData(
                i(
                    {
                        permissionMap: n
                    },
                    'permissionIdList[' + d + '].selected',
                    m
                )
            );
        }
        this.updatePermission(n);
    }),
    handleModuleSwitchChange: (0, a.t)(function (e) {
        for (
            var { moduleIndex: t } = (0, a.g)(e), { permissionIdList: s, permissionMap: n } = this, { selected: r, idList: o } = s[t], c = 1 === r ? 0 : 1, d = (0, a.dB)(n), m = 0;
            m < o.length;
            m++
        ) {
            d[o[m]].selected = c;
        }
        this.setData(
            i(
                {
                    permissionMap: d
                },
                'permissionIdList[' + t + '].selected',
                c
            )
        );
        this.updatePermission(d);
    }),
    updatePermission(e) {
        var { site_no: t } = this.$query;
        this.$baseRequest({
            url: '/api/ktt_gateway/activity/site/permission/update',
            $c: true,
            $s: true,
            data: {
                selectedVos: Object.values(e),
                siteNo: t
            }
        }).catch(() => {
            this.queryPermission();
        });
    },
    tapPermissionItem() {
        if (this.$getCurrentProxyUserNo()) {
            this.$showToast({
                title: '仅支持团长本人操作'
            });
        }
    }
});
</script>
<style>
.aiy {
    margin-top: 24rpx;
}
.d_- {
    align-items: center;
    background-color: #fff;
    color: #151516;
    display: flex;
    line-height: 1;
    min-height: 112rpx;
    padding: 28rpx 24rpx 30rpx;
}
.d_- .aoi {
    flex-shrink: 0;
    height: 48rpx;
    margin-right: 16rpx;
    width: 48rpx;
}
.d_- .d-a .j2 {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 40rpx;
}
.d_- .d-a .h9 {
    height: 10rpx;
}
.d_- .d-a .d-b {
    font-size: 30rpx;
    line-height: 34rpx;
}
.alu {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx 32rpx;
}
.alu .h {
    border-radius: 8rpx;
    height: 84rpx;
    margin-right: 24rpx;
    width: 84rpx;
}
.alu .agw {
    display: flex;
    flex-grow: 1;
}
.alu .dy .bb- {
    align-items: center;
    display: flex;
}
.alu .dy .bb- .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 36rpx;
    max-width: 534rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.alu .dy .bb- .adp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e44e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-left: 8rpx;
    width: 36rpx;
}
.alu .dy .d-c {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 32rpx;
    margin-top: 16rpx;
}
.d-d {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid #f4f4f4;
    display: flex;
    height: 178rpx;
    justify-content: space-around;
}
.d-d .vy {
    text-align: center;
}
.d-d .vy .ka {
    align-items: flex-end;
    color: #151516;
    display: flex;
    font-size: 40rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 40rpx;
}
.d-d .vy .ka .a4o {
    font-size: 24rpx;
    line-height: 28rpx;
}
.d-d .vy .nk {
    color: #58595b;
    font-size: 26rpx;
    margin-top: 18rpx;
}
.div {
    border-radius: 16rpx;
    line-height: 1;
    padding-top: 60rpx;
    text-align: center;
}
.div .br {
    align-items: center;
    display: flex;
    justify-content: center;
}
.div .br .d-j {
    color: #151516;
    display: flex;
    flex-direction: column;
    font-size: 28rpx;
}
.div .br .g4 {
    max-width: 200rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.div .br .d-k {
    border-radius: 8rpx;
    height: 96rpx;
    margin-bottom: 16rpx;
    width: 96rpx;
}
.div .cj {
    color: #151516;
    font-size: 34rpx;
    margin-top: 48rpx;
}
.div .d-l {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 34rpx;
    margin-top: 20rpx;
    padding: 0 38rpx;
}
.div .blg {
    border-top: 1px solid rgba(0, 0, 0, 0.04);
    display: flex;
    font-size: 34rpx;
    height: 102rpx;
    line-height: 100rpx;
    margin-top: 62rpx;
}
.div .blg .a76 {
    border-right: 1px solid rgba(0, 0, 0, 0.04);
    color: #9c9c9c;
    height: 100%;
    width: 50%;
}
.div .blg .uo {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
    height: 100%;
    width: 50%;
}
.dt1 {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 2;
}
.dt1 .ha {
    display: flex;
    justify-content: space-between;
    padding: 24rpx;
}
.dt1 .ha .btn {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 90rpx;
    width: 340rpx;
}
.dt1 .ha .dph {
    color: var(--theme-color-green, #07c160);
}
.dt1 .ha .d-m,
.dt1 .ha .dph {
    border: 1px solid var(--theme-color-green, #07c160);
}
.dt1 .ha .d-m {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.d-n {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    margin-top: 24rpx;
    padding: 24rpx 32rpx;
}
.d-n,
.d-o {
    background-color: #fff;
}
.d-o {
    padding-bottom: 32rpx;
}
.d-p {
    align-items: center;
    display: flex;
    height: 126rpx;
    justify-content: space-between;
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.d-p .left {
    display: flex;
    flex-direction: column;
}
.d-p .left .j2 {
    color: #151516;
    font-size: 30rpx;
}
.d-p .left .gr {
    color: #9c9c9c;
    font-size: 24rpx;
}
.d-q {
    align-items: center;
    background-color: #f7f7f7;
    border-radius: 8rpx;
    display: flex;
    height: 126rpx;
    justify-content: space-between;
    margin-bottom: 16rpx;
    margin-left: 32rpx;
    margin-right: 32rpx;
    padding-left: 24rpx;
    padding-right: 24rpx;
}
.d-q .left {
    display: flex;
    flex-direction: column;
}
.d-q .left .j2 {
    color: #151516;
    font-size: 30rpx;
}
.d-q .left .gr {
    color: #9c9c9c;
    font-size: 24rpx;
}
</style>
