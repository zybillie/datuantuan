<template>
    <view>
        <r style="display: contents">
            <el usePlace title="明星团帮卖关系"></el>
            <v class="a6o" v-if="showAutoPass">
                <v @tap.native="J7" class="ezb">
                    <v class="t">允许明星团帮卖团长直接成为我的帮卖</v>
                    <a src="wx/ce98" vClass="ezc" :webp="false"></a>
                </v>
                <switch @change="J6" :checked="autoPassStarHelpSell" color="#07C160"></switch>
            </v>
            <v class="cxc" v-if="listData.length || hasMore">
                <v class="fo">
                    <v class="ezd">帮卖团长</v>
                    <v class="eze">帮卖佣金</v>
                    <v class="ezf">帮卖开团数</v>
                </v>
                <s @loadMore="loadData" :hasMore="hasMore" :loading="loading" noMoreText="">
                    <v class="aiy" v-for="(item, index) in listData" :key="index">
                        <j externalClass="h" :src="item.avatar"></j>

                        <v class="gn">
                            <v class="ahj">
                                <v class="j2">{{ item.nickName }}</v>
                                <a @tap.native="J4($event, { userNo: item.hsellUserNo })" :data-user-no="item.hsellUserNo" src="wx/0c4d" vClass="a13" :webp="false"></a>
                            </v>
                            <v class="dl" v-if="!item.isHelpSell"></v>
                        </v>

                        <v class="g5">
                            <text>¥</text>
                            {{ item.comssAmtYuan }}
                        </v>

                        <v class="ka">{{ item.opnGidCnt }}</v>
                    </v>
                </s>
                <t></t>
            </v>
            <v class="tt" v-else-if="!loading">
                <bw hintText="暂无明星团帮卖关系"></bw>
            </v>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var s = require('../../../c');
var e = require('../../c');
var a = require('../../$/kq');
function r(e) {
    return t(
        t({}, e),
        {},
        {
            comssAmtYuan: s.N.price(e.comssAmt, 100)
        }
    );
}
class l extends s.B {
    constructor(s) {
        if (void 0 === s) {
            s = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gameplay/star_leader/hsell/stat/query',
                    $c: true,
                    $s: true
                },
                s
            ),
            name: 'StarHelpSellStatModel',
            key: 'hsellUserNo',
            pageNumberKey: 'page_no',
            pageSizeKey: 'limit',
            pageSize: 10
        });
    }
    formatList(t) {
        return (t.statList || []).map(r);
    }
}
(0, s.f_)({
    pageProperties: e.bs,
    initProperties: {
        starModel: void 0,
        comssAmt: 10000000000,
        hsellUserNo: ''
    },
    data: {
        listData: [],
        loading: true,
        hasMore: false,
        showAutoPass: false,
        autoPassStarHelpSell: false
    },
    methods: {
        onSign() {
            this.loadData();
            this.J5();
        },
        getModel() {
            var { stat_type: t } = this.$query;
            this.starModel ||
                (this.starModel = new l({
                    data: {
                        statType: parseFloat(t)
                    }
                }));
            return this.starModel;
        },
        loadData() {
            var t = this.getModel();
            this.s({
                loading: true
            });
            return t
                .getNextPage({
                    data: {
                        comssAmt: this.comssAmt,
                        hsellUserNo: this.hsellUserNo
                    }
                })
                .then((t) => {
                    var { list: s = [], isFirstPage: e, abort: a } = t;
                    if (!a) {
                        var { comssAmt: r, hsellUserNo: l } = s[s.length - 1] || {};
                        this.comssAmt = r;
                        this.hsellUserNo = l;
                        this.s({
                            loading: false,
                            listData: (e ? [] : this.listData).concat(s),
                            hasMore: s.length > 0
                        });
                    }
                })
                .catch(() => {
                    this.s({
                        loading: false,
                        hasMore: false
                    });
                });
        },
        J4(t) {
            var { userNo: e } = (0, s.g)(t);
            (0, s.Y)({
                toUserNo: e
            });
        },
        J5() {
            (0, a.g)({
                data: {
                    settingGroup: 20
                }
            })
                .then((t) => {
                    var {
                        result: { autoPassStarHelpSell: s }
                    } = t;
                    this.s({
                        showAutoPass: null != s,
                        autoPassStarHelpSell: s
                    });
                })
                .catch(s.e);
        },
        J6() {
            var { autoPassStarHelpSell: t } = this;
            (0, s.ct)({
                data: {
                    auto_pass_star_help_sell: !t
                }
            })
                .then(() => {
                    this.$showToast({
                        title: '设置成功'
                    });
                    this.s({
                        autoPassStarHelpSell: !t
                    });
                })
                .catch((t) => {
                    this.$showToast({
                        title: t.errorMsg || '网络错误，请稍后重试'
                    });
                });
        },
        J7() {
            this.$showModal({
                content: '开启后，上线期间内明星团帮卖团长申请成为你的帮卖团长将直接通过，无需审核',
                confirmText: '知道了',
                showCancel: false
            });
        }
    }
});
</script>
<style>
@charset "UTF-8";
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
.a6o {
    background: #fff;
    height: 96rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 0 24rpx 0 32rpx;
}
.a6o,
.a6o .ezb {
    align-items: center;
    display: flex;
}
.a6o .ezb {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.a6o .ezb .ezc {
    height: 28rpx;
    margin-left: 4rpx;
    width: 28rpx;
}
.cxc .fo {
    align-items: center;
    background: #fff;
    display: flex;
    font-size: 28rpx;
    height: 80rpx;
    line-height: 1;
    padding: 0 28rpx;
}
.cxc .fo .ezd {
    color: #151516;
    flex-grow: 1;
    padding-left: 32rpx;
}
.cxc .fo .eze {
    width: 176rpx;
}
.cxc .fo .eze,
.cxc .fo .ezf {
    color: #58595b;
    text-align: center;
}
.cxc .fo .ezf {
    width: 204rpx;
}
.cxc .aiy {
    align-items: center;
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 24rpx 28rpx 24rpx 32rpx;
}
.cxc .aiy .h {
    border-radius: 8rpx;
    height: 72rpx;
    width: 72rpx;
}
.cxc .aiy .gn {
    flex-grow: 1;
    margin-left: 16rpx;
}
.cxc .aiy .ahj {
    align-items: center;
    display: flex;
}
.cxc .aiy .ahj .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
    margin-right: 8rpx;
    max-width: 180rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cxc .aiy .ahj .a13 {
    height: 32rpx;
    width: 32rpx;
}
.cxc .aiy .dl {
    display: flex;
    font-size: 0;
    margin-top: 14rpx;
}
.cxc .aiy .dl::before {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    content: '无帮卖关系';
    display: flex;
    font-size: 20rpx;
    height: 24rpx;
    padding: 0 4rpx;
}
.cxc .g5,
.cxc .ka {
    color: #151516;
    font-family: ktt-number;
    font-size: 30rpx;
    line-height: 1;
    text-align: center;
}
.cxc .g5 {
    width: 176rpx;
}
.cxc .g5 text {
    font-size: 24rpx;
}
.cxc .ka {
    width: 204rpx;
}
</style>
