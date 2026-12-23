<template>
    <view>
        <r style="display: contents">
            <el usePlace title="管理帮卖团长"></el>
            <v class="etm" v-if="ready">
                <og
                    useCheckBox
                    @onListChange="handleListChange($event, { tagId: 'list-content' })"
                    class="ek3"
                    :filterSelector="showFilterSelector"
                    id="list-content"
                    :selectMap="selectMap"
                    :sortType="helpActiveTab"
                    :tracking="tracking"
                ></og>
            </v>
            <v class="ha">
                <v class="eo8">
                    <v @tap.native="handleSelectAll" class="b-c">
                        <m :select="allSelected"></m>
                        <v class="lj">全选</v>
                    </v>
                    <v @tap.native="handleDelete" class="bm1 etn">解除关系</v>
                    <v @tap.native="handleMessage" :class="'bm1 eto ' + (restChance ? '' : 'ab')" v-if="showEntry">推送帮卖团</v>
                </v>
                <t></t>
            </v>
            <t></t>
            <i overDialog wxModal id="delete-dialog">
                <v class="b5l">
                    <v class="ee8">解除后，{{ selectList.length === 1 ? '' : '他们' }}将无法继续为你帮卖</v>
                    <v :class="'db4 ' + (isOneLine ? 's_' : 'etp')">
                        <v class="etq">
                            总帮卖金额：¥
                            <text>{{ allHelpSellAmountYuan }}</text>
                        </v>
                        <v class="h9" v-if="isOneLine"></v>
                        <v class="etq">
                            总推荐团长数：
                            <text>{{ allRecUserCnt }}</text>
                        </v>
                    </v>
                    <v class="etr" v-if="selectList.length === 1">
                        <j externalClass="ett">
                            <g externalClass="ets" :src="selectList[0].avatar"></g>
                        </j>
                        <v class="amt">{{ selectList[0].nickname }}</v>
                    </v>
                    <scroll-view scrollY class="etu" v-else>
                        <v class="eib">
                            <v class="a5o" v-for="(item, index) in selectList" :key="index">
                                <j externalClass="etw">
                                    <g externalClass="etv" :src="item.avatar"></g>
                                </j>

                                <v class="amt">{{ ownSellRecord.nickname }}</v>
                            </v>
                        </v>
                    </scroll-view>
                </v>
            </i>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../$/a5');
var s = require('../../c');
(0, t.p)({
    pageProperties: s.az,
    data: {
        allSelected: false,
        selectMap: {},
        selectList: [],
        tracking: {
            search: 5280722,
            amountFilter: 5280724,
            memberFilter: 5280725,
            openTimeFilter: 5280726,
            viewTimeFilter: 5280727,
            rangeFilter: 5280723
        },
        restChance: 0,
        ready: false,
        isOneLine: true,
        allRecUserCnt: '',
        allHelpSellAmountYuan: ''
    },
    userNoList: [],
    onLoad() {
        this.$eventChannel.once(47, (e) => {
            var { helpActiveTab: t, showFilterSelector: s } = e;
            this.setData({
                ready: true,
                helpActiveTab: t,
                showFilterSelector: s
            });
        });
        this.$baseRequest({
            url: '/api/ktt_chat/message/batch_chance/get',
            $e: true,
            $c: true,
            data: {
                scene: 1003
            }
        }).then((e) => {
            var {
                result: { showEntry: t, restChance: s }
            } = e;
            this.setData({
                showEntry: t,
                restChance: s
            });
        });
    },
    getListContent() {
        this.listContent || (this.listContent = this.zpSelectComponent('#list-content'));
        return this.listContent;
    },
    handleListChange(t) {
        var { userNoList: s, isReset: i } = (0, e.g)(t);
        this.userNoList = s;
        if (i) {
            this.setData({
                selectMap: {}
            });
        }
    },
    handleSelectAll() {
        var { userNoList: e } = this;
        var { allSelected: t } = this;
        this.$click({
            page_el_sn: 5280729
        });
        if (e.length) {
            var s = !t;
            this.setData({
                allSelected: s,
                selectMap: e.slice(0, 50).reduce((e, t) => ((e[t] = s), e), {})
            });
        }
    },
    handleDelete: (0, e._)(function () {
        var that = this;
        var s = that.getListContent();
        that.$click({
            page_el_sn: 5280730
        });
        return (function () {
            if (s) {
                var i = s.getSelectList();
                if (!i.length) {
                    return that.$showToast({
                        title: '请至少选择一个团长'
                    });
                }
                var a = 0;
                var l = 0;
                i.forEach((e) => {
                    var { helpSellAmount: t = 0, recUserCnt: s = 0 } = e;
                    l += t;
                    a += s;
                });
                var n = e.N.price(l, 100);
                that.setData({
                    selectList: i,
                    allRecUserCnt: a,
                    allHelpSellAmountYuan: n,
                    isOneLine: (0, e.ei)(n, 24) <= 72 && (0, e.ei)(String(a), 24) <= 72
                });
                return (0, e.f)(
                    that.$showModal({
                        title: '确认与' + i.length + '位团长解除帮卖关系？',
                        cancelText: '再想想',
                        confirmText: '确认解除',
                        id: 'delete-dialog'
                    }),
                    function (a) {
                        return (0, e.D)(function () {
                            if (a.confirm) {
                                that.$showLoading({
                                    title: '解除帮卖关系中...'
                                });
                                return (0, e.f)(
                                    that
                                        .$baseRequest({
                                            url: '/api/ktt_gateway/help_sell/batch_delete_help_sell',
                                            $c: true,
                                            data: {
                                                user_no_list: i.map((e) => e.userNo)
                                            }
                                        })
                                        .then(
                                            (0, e._)(function () {
                                                return (0, e.f)((0, e.cP)(3000), function () {
                                                    return (0, e.f)(s.query(), function () {
                                                        that.setData({
                                                            selectMap: {},
                                                            allSelected: false
                                                        });
                                                    });
                                                });
                                            })
                                        )
                                        .catch(e.e),
                                    function () {
                                        that.$hideLoading();
                                    }
                                );
                            }
                        });
                    }
                );
            }
        })();
    }),
    handleMessage() {
        var { restChance: t } = this;
        this.$click({
            page_el_sn: 5280731
        });
        if (!t) {
            return this.$showToast({
                title: '今日推送消息已用完'
            });
        }
        var s = this.getListContent();
        if (s) {
            var i = s.getSelectList();
            if (!i.length) {
                return this.$showToast({
                    title: '请至少选择一个团长'
                });
            }
            this.$eventChannel.emitPromise(24, {
                list: i
            });
            (0, e.O)({
                url: e.L.helpSellerMessage
            });
        }
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.ek3,
.etm {
    display: flex;
    flex: 1;
    flex-direction: column;
}
.etm {
    padding-bottom: 138rpx;
}
.ha {
    background-color: #fff;
    bottom: 0;
    box-shadow: 0-1px 0 0#ededed;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.ha .eo8,
.ha .eo8 .b-c {
    align-items: center;
    display: flex;
}
.ha .eo8 .b-c {
    color: #58595b;
    font-size: 28rpx;
    padding: 0 48rpx 0 8rpx;
}
.ha .eo8 .lj {
    margin-left: 16rpx;
}
.ha .eo8 .bm1 {
    border-radius: 8rpx;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 258rpx;
}
.ha .eo8 .etn {
    background-color: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
.ha .eo8 .eto {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    margin-left: 22rpx;
}
.ha .eo8 .eto.ab {
    opacity: 0.3;
}
.b5l {
    color: #58595b;
    font-size: 30rpx;
    line-height: 1;
    margin-bottom: -24rpx;
    margin-left: -8rpx;
    margin-top: -6rpx;
    width: 532rpx;
}
.b5l .ee8 {
    margin-bottom: 20rpx;
}
.b5l .db4 {
    background: rgba(7, 193, 96, 0.06);
    border-radius: 8rpx;
    margin: 24rpx 0 16rpx;
    padding: 24rpx 0;
    width: 100%;
}
.b5l .db4.s_ {
    align-items: center;
    display: flex;
}
.b5l .db4.etp v:first-child,
.b5l .db4.etp view:first-child {
    margin-bottom: 12rpx;
}
.b5l .db4 .etq {
    font-size: 24rpx;
    line-height: 1;
    min-width: 264rpx;
    padding-left: 24rpx;
    text-align: left;
}
.b5l .db4 .etq,
.b5l .db4 .etq text {
    color: var(--theme-color-green, #07c160);
}
.b5l .db4 .etq text {
    font-weight: 700;
}
.b5l .db4 .h9 {
    background: rgba(7, 193, 96, 0.2);
    height: 20rpx;
    width: 2rpx;
}
.b5l .amt {
    margin-top: 10rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 128rpx;
}
.b5l .etr {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 222rpx;
    justify-content: center;
}
.b5l .etr .ets,
.b5l .etr .ett {
    border-radius: 8rpx;
    font-size: 0;
    height: 112rpx;
    width: 112rpx;
}
.b5l .etu {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    max-height: 324rpx;
    overflow: hidden;
    padding: 24rpx 11rpx 0;
    text-align: left;
}
.b5l .etu .a5o {
    display: inline-block;
    margin-bottom: 24rpx;
    padding: 0 5rpx;
    text-align: center;
    width: 20%;
}
.b5l .etu .etv,
.b5l .etu .etw {
    border-radius: 8rpx;
    font-size: 0;
    height: 72rpx;
    margin: auto;
    width: 72rpx;
}
.b5l .etu .amt {
    font-size: 22rpx;
    margin-top: 12rpx;
    width: 100%;
}
</style>
