<template>
    <view>
        <r style="display: contents">
            <el usePlace title="导出设置"></el>
            <v class="b9e">
                <v>1.为保护团员信息安全，导出带有团员信息的报表时，需输入密码查看。密码由团长本人设置，可提供给有导出权限的管理员使用。</v>
                <v>2.报表包含：带有收件人信息的订单报表、发货物流模板、异常物流报表。</v>
            </v>
            <v class="c-f">
                <v :class="'a27 ' + (curPassword ? 'c-h' : '')">
                    <text class="lj">报表密码</text>
                    <text class="c-g" v-if="inited">{{ curPassword || '暂未设置' }}</text>
                </v>
                <e useNew @tap.native="Ep" :log="tracking.EDIT_BTN" observerClass="zj" v-if="inited && !currentProxyUserNo"></e>
            </v>
            <v class="c-i" v-if="historyList.length > 0">
                <v class="c-j">
                    <v class="t">历史修改记录</v>
                    <v class="h1">已导出的报表需使用导出时的密码查看</v>
                </v>
                <v class="c-k">
                    <v class="c-l">
                        <v class="mk">
                            <v class="mm">报表密码</v>
                            <v class="mm">修改时间</v>
                        </v>
                        <v class="mk" v-for="(item, index) in historyList" :key="index">
                            <v class="mm">{{ item.password }}</v>

                            <v class="mm">{{ item.opTimeStr }}</v>
                        </v>
                    </v>
                </v>
            </v>
            <j_ @close="Eq" @submitSuccess="Eo" :curPassword="curPassword" v-if="showEditDialog"></j_>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var r = require('../../../@babel/runtime/w');
var i = require('../../../c');
var t = require('../../$/az');
var e = require('../../c');
(0, i.f_)({
    pageProperties: e.cj,
    withTicket: true,
    data: {
        tracking: e.cf,
        inited: false,
        curPassword: '',
        historyList: [],
        showEditDialog: false,
        currentProxyUserNo: 'currentProxyUserNo'
    },
    initProperties: {
        fromSettingCode: false
    },
    methods: {
        onSignIn: (0, i._)(function () {
            var that = this;
            that.Em();
            return (0, i.f)(that.Eo(), function () {
                if (that.inited) {
                    that.En();
                    var i = that.$getCurrentProxyUserNo();
                    that.s({
                        currentProxyUserNo: i
                    });
                }
            });
        }),
        Em() {
            var { owner_user_no: r } = this.$query;
            if (r) {
                this.$switchUserNo(r);
                this.fromSettingCode = true;
            }
        },
        En: (0, i._)(function () {
            var that = this;
            return (function () {
                if (that.fromSettingCode && that.$getCurrentProxyUserNo()) {
                    return (0, i.f)(that.h(), function (i) {
                        if (null == i ? void 0 : i.nickName) {
                            var e = (0, t.g)(i.nickName, 4).join('');
                            that.$showModal({
                                title: '密码需由团长「' + e + (e === i.nickName ? '' : '...') + '」设置',
                                content: '你是团长的管理员，请联系团长本人设置导出密码',
                                showCancel: false,
                                confirmText: '知道了'
                            });
                        }
                    });
                }
            })();
        }),
        Eo() {
            var that = this;
            return this.$baseRequest(
                r(
                    r({}, e.ck),
                    {},
                    {
                        data: {
                            sceneType: e.ci.ORDER_EXPORT
                        }
                    }
                )
            )
                .then((r) => {
                    var t;
                    var { userPwdDtolist: e = [] } = (null == r ? void 0 : r.result) || {};
                    this.s({
                        inited: true,
                        historyList: e.map((r) => ({
                            password: r.password || '',
                            opTimeStr: i.N.formatTime(r.opTime, 'YYYY/MM/dd hh:mm:ss')
                        })),
                        curPassword: (null === (t = null == e ? void 0 : e[0]) || void 0 === t ? void 0 : t.password) || ''
                    });
                })
                .catch(
                    (0, i._)(function (r) {
                        var e = false;
                        return (0, i.d)(
                            function () {
                                if (35013 === (null == r ? void 0 : r.errorCode)) {
                                    return (0, i.f)((0, i.cP)(1500), function () {
                                        (0, i.bk)({
                                            url: i.L.index
                                        });
                                        e = true;
                                    });
                                }
                            },
                            function (i) {
                                if (e) {
                                    return i;
                                }
                                if (35014 !== (null == r ? void 0 : r.errorCode)) {
                                    that.s({
                                        inited: true
                                    });
                                }
                            }
                        );
                    })
                );
        },
        Ep() {
            this.$click({
                page_el_sn: e.cf.EDIT_BTN
            });
            this.s({
                showEditDialog: true
            });
        },
        Eq() {
            this.s({
                showEditDialog: false
            });
        }
    }
});
</script>
<style>
.b9e {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.b9e,
.c-f {
    width: 100%;
}
.c-f {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding-left: 32rpx;
}
.c-f .a27 .lj {
    color: #151516;
    font-size: 30rpx;
}
.c-f .a27 .c-g {
    color: #9c9c9c;
    font-size: 30rpx;
    margin-left: 32rpx;
}
.c-f .a27.c-h {
    padding-bottom: 6rpx;
}
.c-f .a27.c-h .c-g {
    color: #151516;
    font-family: ktt-number;
    font-size: 34rpx;
}
.c-f .zj {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bb42.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 34rpx 34rpx;
    height: 96rpx !important;
    width: 98rpx !important;
}
.c-i {
    background-color: #fff;
    margin-top: 24rpx;
    width: 100%;
}
.c-i .c-j {
    border-bottom: 1px solid #f7f7f7;
    padding: 32rpx 32rpx 30rpx;
}
.c-i .c-j .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.c-i .c-j .h1 {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 30rpx;
    margin-top: 16rpx;
}
.c-i .c-k {
    padding: 30rpx 32rpx 32rpx;
}
.c-i .c-k .c-l {
    border: 1px solid #f5f5f5;
    border-radius: 8rpx;
    overflow: hidden;
}
.c-i .c-k .c-l .mk {
    background-color: rgba(0, 0, 0, 0.01);
    border-top: 1px solid #f5f5f5;
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 100%;
}
.c-i .c-k .c-l .mk .mm {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 76rpx;
    padding-left: 32rpx;
}
.c-i .c-k .c-l .mk .mm:not(:first-child) {
    border-left: 1px solid #f5f5f5;
}
.c-i .c-k .c-l .mk:first-child {
    background-color: rgba(0, 0, 0, 0.03);
    border-top: none;
}
.c-i .c-k .c-l .mk:first-child .mm {
    color: #151516;
}
.c-i .c-k .c-l .mk:first-child .mm:not(:first-child) {
    border-left: 1px solid #f0f0f0;
}
</style>
