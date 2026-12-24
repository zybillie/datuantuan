<template>
    <view>
        <r style="display: contents">
            <el usePlace title="团员运营"></el>
            <v class="gkh">
                <v class="gr">批量给潜力团员发券，刺激团员下单</v>
                <v @tap.native="goToTeachLanding" class="btn">查看玩法</v>
            </v>
            <g externalClass="cmo" src="https://promotion.pddpic.com/promo/ktt/wx/69bd.png.slim.png" v-if="hasCreatePlanStatus === 0"></g>
            <v class="fo">
                <v class="gkg">
                    <v class="t">选择推荐人群，创建运营计划</v>
                    <v @tap.native="navToCrmHistory" class="c-c">
                        运营记录
                        <v class="gkf"></v>
                    </v>
                </v>
                <v class="elc">数据更新于{{ updateTime }}</v>
            </v>
            <v class="gki">
                <v class="gkj" v-for="(item, index) in userGroupDigestList" :key="index">
                    <v class="gkl">
                        <g :src="item.imgUrl"></g>
                    </v>

                    <v class="gkk">
                        <v class="gkm">
                            <v class="j2">{{ item.userGroupName }}</v>
                            <v class="dl">{{ item.userGroupDesc }}</v>
                        </v>
                        <v class="gkn">
                            <v class="c3v" v-if="item.userCount">
                                <v class="gko">
                                    <v class="c3x" v-for="(avatarItem, avatarIndex) in item.userAvatarUrl" :key="avatarIndex">
                                        <g :src="avatarItem"></g>
                                    </v>
                                </v>
                                <v class="gkp">共{{ item.userCount }}人</v>
                            </v>
                            <v class="gkq" v-else>暂无相应团员</v>
                            <v @tap.native="navToMemberDetail($event, { userGroupSn: item.userGroupSn })" class="ah-" :data-user-group-sn="item.userGroupSn" v-if="item.userCount">
                                查看详情
                                <v class="gkf"></v>
                            </v>
                        </v>
                    </v>

                    <v
                        @tap.native="handleSelectUserGroup($event, { userCount: item.userCount, userGroupSn: item.userGroupSn })"
                        class="r8"
                        :data-user-count="item.userCount"
                        :data-user-group-sn="item.userGroupSn"
                    >
                        <m :disabled="!item.userCount" exClsUnselectedIconClass="gkr" exClsUnselectedIconDisabledClass="gks" :select="item.selected"></m>
                    </v>
                </v>
            </v>
            <t :deltaHeight="140 + 24"></t>
            <v class="cy5">
                <button @tap="navToCreateProject" :class="'lm ' + (!hasSelectedUserGroup ? 'b' : '')">创建运营计划</button>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var r = require('../../$/a5');
var t = require('../../c');
var s = require('../../$/gk');
require('../../../n/bh/a');
(0, r.p)({
    pageProperties: t.ap,
    data: {
        updateTime: '',
        userGroupDigestList: [],
        hasSelectedUserGroup: false,
        hasCreatePlanStatus: -1
    },
    onLoad() {
        this.loadOperationPlan();
        this.loadUserGroupDigest();
    },
    loadOperationPlan: (0, e._)(function () {
        var that = this;
        return (0, e.f)(
            (0, t.am)({
                data: {
                    page: 1,
                    size: 10,
                    operation_type_list: [0, 1, 2, 3, 4, 5, 6, 7]
                }
            }),
            function (t) {
                var s = (0, e.k)(t, 'result.operationPlanList') || [];
                that.setData({
                    hasCreatePlanStatus: s.length > 0 ? 1 : 0
                });
            }
        );
    }),
    loadUserGroupDigest: function () {
        var that = this;
        return (0, e.A)(t.ad, function (t) {
            if (t && t.success) {
                var { updatedAt: s, userGroupDigestList: u = [] } = t.result || {};
                var a = u.map((e) => ((e.userAvatarUrl = (e.userAvatarUrl || []).slice(0, 3)), e)).filter((e) => 200 !== e.userGroupSn && 300 !== e.userGroupSn);
                var i = false;
                a.some((e) => (i = e.selected = e.userCount));
                var o = e.N.formatTime(s, 'YYYY/MM/dd hh:mm');
                that.setData({
                    userGroupDigestList: a,
                    updateTime: o,
                    hasSelectedUserGroup: i
                });
            }
        });
    },
    handleSelectUserGroup(r) {
        var { userGroupSn: t, userCount: s } = (0, e.g)(r);
        var { userGroupDigestList: u = [] } = this;
        if (s) {
            u.forEach((e) => {
                e.selected = e.userGroupSn === t;
            });
            this.setData({
                userGroupDigestList: u
            });
            this.setData({
                hasSelectedUserGroup: !!this.getSelectedUserGroup()
            });
        }
    },
    getSelectedUserGroup() {
        var { userGroupDigestList: e = [] } = this;
        return e.find((e) => e.selected);
    },
    navToCrmHistory(r) {
        (0, e.O)({
            url: e.L.crmHistory
        });
    },
    navToMemberDetail(r) {
        var { userGroupSn: t } = (0, e.g)(r);
        var s = (this.userGroupDigestList || []).find((e) => e.userGroupSn === t);
        this.emitSubUserGroupList(s);
        (0, e.O)({
            url: e.L.crmMemberDetail,
            params: {
                user_group_sn: t
            }
        });
    },
    navToCreateProject() {
        var r = this.getSelectedUserGroup();
        r
            ? (this.emitSubUserGroupList(r),
              (0, e.O)({
                  url: e.L.createCrmProject,
                  params: {
                      user_group_sn: r.userGroupSn,
                      user_group_name: r.userGroupName,
                      user_group_desc: r.userGroupDesc,
                      user_count: r.userCount
                  }
              }))
            : this.$showToast({
                  title: '请选择一个推荐人群'
              });
    },
    goToTeachLanding() {
        (0, e.eC)({
            path: s.h.crmTeachLanding
        });
    },
    emitSubUserGroupList(e) {
        var { subUserGroupDigest: r, userGroupSn: s } = e;
        if (s === t.a7) {
            this.$eventChannel.cancel(331);
            this.$eventChannel.emitPromise(331, {
                subUserGroupDigest: r
            });
        }
    }
});
</script>
<style>
button,
button::after {
    border: none;
}
.gkh {
    align-items: center;
    background: #fff9e4;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 0 32rpx;
    width: 100%;
}
.gkh .gr {
    color: #ff6722;
}
.gkh .btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    height: 50rpx;
    justify-content: center;
    padding: 0 24rpx;
}
.fo {
    background-color: #fff;
    padding: 28rpx 24rpx;
}
.gkg {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.gkg .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 32rpx;
}
.gkg .c-c {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 28rpx;
}
.gkg .c-c .gkf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3937.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 8rpx;
    width: 20rpx;
}
.fo .elc {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    padding-top: 12rpx;
}
.gki {
    background-color: #fff;
    padding: 0 24rpx 24rpx;
}
.gkj {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    overflow: hidden;
    position: relative;
}
.gkj:not(:first-child) {
    margin-top: 24rpx;
}
.gkk {
    flex: auto;
}
.gkj .gkl {
    height: 36rpx;
    margin: 30rpx 8rpx 0 20rpx;
    width: 36rpx;
}
.gkj .gkl image {
    display: block;
    height: 100%;
    width: 100%;
}
.gkj .gkm {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 24rpx 24rpx 0;
}
.gkj .gkm .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.gkj .gkm .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    padding-top: 16rpx;
}
.gkj .gkn {
    height: 96rpx;
    justify-content: space-between;
    padding-right: 24rpx;
    width: 100%;
}
.gkj .c3v,
.gkj .gkn,
.gkj .gko {
    align-items: center;
    display: flex;
}
.gkj .gko .c3x {
    border: 1px solid #fff;
    border-radius: 8rpx;
    height: 48rpx;
    overflow: hidden;
    position: relative;
    width: 48rpx;
}
.gkj .gko .c3x::after {
    background: rgba(0, 0, 0, 0.03);
    content: '';
    height: 100%;
    left: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    width: 100%;
}
.gkj .gko .c3x:not(:last-child) {
    margin-right: -20rpx;
}
.gkj .gko .c3x image {
    background-color: #000;
    display: block;
    height: 100%;
    width: 100%;
}
.gkj .gkp {
    color: #58595b;
    padding-left: 8rpx;
}
.gkj .gkp,
.gkj .gkq {
    font-size: 26rpx;
    line-height: 26rpx;
}
.gkj .ah-,
.gkj .gkq {
    color: #9c9c9c;
}
.gkj .ah- {
    align-items: center;
    display: flex;
    font-size: 26rpx;
    line-height: 28rpx;
}
.gkj .ah- .gkf {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3937.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    margin-left: 8rpx;
    width: 20rpx;
}
.gkj .r8 {
    position: relative;
}
.gkj .r8::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 40rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.gkj .r8 {
    position: absolute;
    right: 24rpx;
    top: 28rpx;
}
.cy5 {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
    z-index: 10;
}
.cy5 .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
}
.cy5 .lm.b {
    opacity: 0.3;
}
.gkr {
    border: 1px solid #e5e5e5 !important;
}
.gks {
    background-color: #ededed !important;
}
.cmo {
    display: block;
    height: 556rpx;
    width: 750rpx;
}
</style>
