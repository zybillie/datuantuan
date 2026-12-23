<template>
    <view>
        <r style="display: contents">
            <el customBackHandle usePlace @back="handleCustomBack" :title="!isClose ? '会员管理' : '会员功能已关闭'"></el>
            <kj :step="3" v-if="isPreview"></kj>
            <v :class="'c9a ' + (isInit || isClose ? 'c9b' : '')">
                <v class="cpu" v-if="isPreview">
                    <v class="xz">3.预览分组</v>
                    <v class="c9c">共有{{ totalMembers }}位会员，具体累计消费排行榜如下</v>
                </v>
                <v class="c9d" v-if="isOpen">
                    <v class="ara">
                        当前共有
                        <text>{{ totalMembers }}</text>
                        位会员，
                        <text>{{ vip0Members }}</text>
                        位非会员
                    </v>
                    <v @tap.native="showOperateList" class="c9e">
                        <v class="ebv">设置</v>
                        <v class="im"></v>
                    </v>
                </v>
                <v class="c9f">
                    <v class="lever-list">
                        <v class="c9g" v-for="(item, index) in vipLevelUserInfoList" :key="index">
                            <kk @loadMoreUser="handleLoadMoreUser" :levelInfo="item"></kk>
                        </v>
                    </v>
                </v>
            </v>
            <v class="c9h" v-if="isModify || (vipStatus && !isOpen)">
                <v class="cl5">
                    <v @tap.native="reSetMemberLevel" class="btn u6" v-if="!isInit">{{ isClose ? '修改后再开启' : '上一步' }}</v>
                    <v class="btn lm ab" v-else>系统正在配置</v>
                    <v @tap.native="showConfirmDialog" class="btn lm" v-if="isPreview || isClose || isOpen">{{ isPreview || isClose ? '确认开启' : '保存修改' }}</v>
                </v>
                <t></t>
            </v>
            <t :deltaHeight="164"></t>
            <io @close="closeConfirmDialog" @confirm="confirmSet" :vipStatus="vipStatus" v-if="showConfirmDialog"></io>
            <kl @close="closeInitDialog" v-if="showInitDialog"></kl>
            <d2 @cancel="closeOperateList" @onValueChange="onChooseChange" :options="operateList" :show="showOperateSubList" :slow="false"></d2>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../c');
var i = require('../../$/a5');
var s = require('../../c');
var l = require('../../$/ih');
var r = '调整会员等级';
var a = '修改会员规则';
var o = '帮卖小团会员设置';
(0, i.p)({
    pageProperties: s.bR,
    data: {
        showConfirmDialog: false,
        VIP_STATUS_MAP: l.V,
        vipLevelUserInfoList: [],
        vipStatus: 0,
        totalMembers: 0,
        vip0Members: 0,
        scoreGenerateRule: null,
        vipLevelRule: null,
        showInitDialog: false,
        isModify: false,
        isOpen: false,
        isInit: false,
        isClose: false,
        isPreview: false,
        showOperateSubList: false,
        helpSellEnable: false,
        helpSellScoreEnable: false,
        operateList: [r, a, o]
    },
    onLoad(e) {
        e.is_init || this.getAllMemberDistribution();
        t.J.listen(172, (e) => {
            var { score_generate_rule: t, vip_level_rule: i, close: s, isReset: r, isFirstInit: a } = e;
            if (t && i) {
                this.setData(
                    {
                        scoreGenerateRule: t,
                        vipLevelRule: i,
                        isModify: r,
                        isFirstInit: a
                    },
                    () => {
                        this.getAllMemberDistribution();
                    }
                );
            }
            if (s) {
                this.setData(
                    {
                        vipStatus: l.V.CLOSED
                    },
                    () => {
                        this.getBoolVipState();
                    }
                );
            }
        });
    },
    onUnload() {
        t.J.cancel(172);
        t.J.cancel(174);
    },
    getAllMemberDistribution: (0, t._)(function () {
        var that = this;
        var { scoreGenerateRule: l, vipLevelRule: r } = that;
        var a = {};
        if (l && r) {
            a.score_generate_rule = l;
            a.vip_level_rule = r;
        }
        return (0, t.f)(
            (0, s.bS)({
                noErrorToast: true,
                data: e({}, a)
            }).catch(
                (0, t._)(function (e) {
                    var i = false;
                    return (0, t.d)(
                        function () {
                            if (60004 === e.errorCode) {
                                return (0, t.f)((0, t.aj)(e.errorMsg), function () {
                                    (0, t.dz)({
                                        url: t.L.setMembersRank,
                                        params: {
                                            is_init: 1
                                        }
                                    });
                                    i = true;
                                });
                            }
                        },
                        function (s) {
                            return i ? s : (0, t.a8)((0, t.dP)(e));
                        }
                    );
                })
            ),
            function (e) {
                var {
                    vip_level_user_info_list: t = [],
                    vip_status: s,
                    total_members: l = 0,
                    score_generate_rule: r,
                    vip_level_rule: a,
                    non_vip_user_info: o,
                    black_vip_user_info: n,
                    help_sell_enable: u,
                    help_sell_score_enable: p
                } = e || {};
                if (o) {
                    t.push(o);
                }
                if (n) {
                    t.push(n);
                }
                that.setData(
                    {
                        vipLevelUserInfoList: t,
                        vipStatus: s,
                        totalMembers: l,
                        vip0Members: (o && o.member_num) || 0,
                        scoreGenerateRule: r,
                        vipLevelRule: a,
                        helpSellEnable: !!u,
                        helpSellScoreEnable: !!p
                    },
                    () => {
                        that.getBoolVipState();
                    }
                );
            }
        );
    }),
    getBoolVipState() {
        var { vipStatus: e } = this;
        this.setData({
            isOpen: e === l.V.OPEN,
            isInit: e === l.V.INIT,
            isClose: e === l.V.CLOSED,
            isPreview: e === l.V.PREVIEW
        });
    },
    closeConfirmDialog() {
        this.setData({
            showConfirmDialog: false
        });
    },
    showConfirmDialog() {
        this.$click({
            page_el_sn: s.t.clickBtn
        });
        this.setData({
            showConfirmDialog: true
        });
    },
    closeInitDialog() {
        this.setData({
            showInitDialog: false
        });
    },
    onPullDownRefresh: (0, t._)(function () {
        return (0, t.f)(this.getAllMemberDistribution(), function () {
            setTimeout(() => {
                uni.stopPullDownRefresh();
            });
        });
    }),
    reSetMemberLevel() {
        var { isInit: e, isFirstInit: i } = this;
        e || i
            ? (0, t.dy)()
            : (0, t.O)({
                  url: t.L.setMembersRank,
                  params: {
                      is_reset: 1
                  }
              });
    },
    confirmSet: (0, t._)(function () {
        var that = this;
        var { scoreGenerateRule: i, vipLevelRule: l, isOpen: r } = that;
        that.closeConfirmDialog();
        var a = s.bU;
        r
            ? (a = s.bV)
            : that.$click({
                  page_el_sn: s.t.clickSubmitBtn
              });
        a({
            data: {
                score_generate_rule: i,
                vip_level_rule: l
            }
        })
            .then((t) => {
                that.setData(
                    {
                        isModify: false,
                        showInitDialog: true
                    },
                    () => {
                        that.getAllMemberDistribution();
                    }
                );
            })
            .catch((t) => {
                that.setData({
                    isModify: false
                });
            });
        return (0, t.f)();
    }),
    handleLoadMoreUser(i) {
        var { vipLevel: s, discount: r, memberNum: a } = i.detail || {};
        if (a) {
            var { scoreGenerateRule: o, vipLevelRule: n, vipStatus: u, isModify: p } = this;
            var h = {
                vipLevel: s,
                discount: r,
                vipStatus: u,
                canModifyScore: !p && u !== l.V.PREVIEW
            };
            if (o && n) {
                h.score_generate_rule = o;
                h.vip_level_rule = n;
            }
            t.J.trigger(176, e({}, h));
            (0, t.O)({
                url: t.L.specialMemberLevelList
            });
        }
    },
    handleCustomBack() {
        var { isFirstInit: e } = this;
        var i = getCurrentPages();
        e && i.length > 3
            ? (0, t.dy)({
                  delta: 3
              })
            : (0, t.dy)();
    },
    showOperateList() {
        this.setData({
            showOperateSubList: true
        });
    },
    closeOperateList() {
        var { showOperateSubList: e } = this;
        if (e) {
            this.setData({
                showOperateSubList: false
            });
        }
    },
    onChooseChange(e) {
        var { value: i } = (0, t.g)(e);
        i === r
            ? (this.modifyMemberDistribution(),
              this.$click({
                  page_el_sn: s.bT.addOrChangeMember
              }))
            : i === a
            ? (this.reSetMemberLevel(),
              this.$click({
                  page_el_sn: s.bT.adjustMemberRule
              }))
            : i === o && this.goToVipSettingForHelpSell();
        this.closeOperateList();
    },
    modifyMemberDistribution() {
        (0, t.O)({
            url: t.L.modifyMemberDistribution
        });
        t.J.listen(174, () => {
            this.getAllMemberDistribution();
        });
        this.closeOperateList();
    },
    goToVipSettingForHelpSell() {
        var { helpSellEnable: e, helpSellScoreEnable: i } = this;
        t.J.trigger(175, {
            helpSellEnable: e,
            helpSellScoreEnable: i
        });
        this.$addNextShowCallback(() => {
            this.getAllMemberDistribution();
        });
        (0, t.O)({
            url: t.L.vipSettingForHelpSell
        });
    }
});
</script>
<style>
.c9a,
page {
    background-color: #fff;
}
.c9a.c9b {
    padding-top: 24rpx;
}
.cpu {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 24rpx;
    padding: 32rpx 0;
}
.cpu .xz {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
}
.cpu .c9c {
    color: #58595b;
    font-size: 28rpx;
    margin-top: 16rpx;
}
.c9d {
    align-items: center;
    display: flex;
    height: 114rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.c9d .ara {
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
}
.c9d .ara text {
    font-family: ktt-number;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
}
.c9d .c9e {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 30rpx;
    position: relative;
}
.c9d .c9e::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.c9d .c9e .im {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38e8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.c9f {
    padding: 0 32rpx;
    position: relative;
}
.c9f .c9g {
    margin-bottom: 24rpx;
}
.c9f .c9g:last-child {
    margin-bottom: 0;
}
.c9h {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    width: 100%;
    z-index: 10;
}
.c9h .cl5 {
    justify-content: space-between;
    padding: 24rpx;
}
.c9h .btn,
.c9h .cl5 {
    align-items: center;
    display: flex;
}
.c9h .btn {
    border-radius: 8rpx;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 340rpx;
}
.c9h .u6 {
    border: 1rpx solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
}
.c9h .lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.c9h .lm.ab {
    opacity: 0.29;
    width: 702rpx;
}
</style>
