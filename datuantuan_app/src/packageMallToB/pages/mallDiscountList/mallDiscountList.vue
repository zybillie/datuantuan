<template>
    <view>
        <r style="display: contents">
            <el usePlace title="满减优惠"></el>
            <v class="mall-discount-container">
                <v class="fem fel" v-if="canEdit">
                    <v class="item" v-for="(item, index) in discountList" :key="index">
                        <v class="left">
                            <v class="j2">{{ item.promotionName }}</v>
                            <v class="d4">{{ item.isHomepageShow ? '已选' : '未选' }}首页展示，已设置{{ item.discountInfoList.length }}个梯度</v>
                        </v>

                        <v class="right">
                            <v data-edit @tap.native="N8($event, { index })" class="a4p" :data-index="index">修改</v>
                            <v @tap.native="handleDelete($event, { index })" class="a4p" :data-index="index">删除</v>
                        </v>
                    </v>
                </v>
                <v class="ari fel" v-else>
                    <v class="t">
                        <v class="left">选择参与的满减优惠</v>
                        <v @tap.native="N6" class="right" v-if="discountList.length">满减管理</v>
                    </v>
                    <v class="dd">
                        <v
                            @tap.native="handleSelect($event, { index: SELECT_NULL_DISCOUNT_INDEX })"
                            :class="'item feo ' + (selectIndex === SELECT_NULL_DISCOUNT_INDEX ? 'lz' : '')"
                            :data-index="SELECT_NULL_DISCOUNT_INDEX"
                        >
                            <v class="j2">不参与满减活动</v>
                            <v class="fen"></v>
                        </v>
                        <v
                            @tap.native="handleSelect($event, { index })"
                            :class="'item ' + (selectIndex === index ? 'lz' : '')"
                            :data-index="index"
                            v-for="(item, index) in discountList"
                            :key="index"
                        >
                            <v class="j2">{{ item.promotionName }}</v>

                            <v class="d4">{{ item.discountText }}</v>

                            <v class="fen"></v>
                        </v>
                    </v>
                </v>
                <v class="fep" v-if="discountList.length < DISCOUNT_ACTIVITY_MAX_NUM">
                    <v @tap.native="N8($event, { edit: false })" class="fei" :data-edit="false">新增满减优惠</v>
                </v>
            </v>
            <t :deltaHeight="138"></t>
            <v class="dt1">
                <v class="ha">
                    <v @tap.native="handleSubmit" class="lm">{{ canEdit ? '完成' : '确定' }}</v>
                </v>
                <t></t>
            </v>
            <pv
                @close="N3($event, { path: 'showDeleteConfirmDialog' })"
                @confirm="N7($event, { path: 'showDeleteConfirmDialog' })"
                :contentText="selectItemUsedGoodsNum ? selectItemUsedGoodsNum + '个商品已设置该满减优惠，删除后，将自动从对应商品中移除该满减优惠' : ''"
                data-path="showDeleteConfirmDialog"
                :show="showDeleteConfirmDialog"
                title="确认删除该满减优惠吗？"
            ></pv>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var i = require('../../../@babel/runtime/w');
var e = require('../../../c');
var n = require('../../c');
var o = require('../../$/ky');
var s = require('../../$/if');
function c(t) {
    if (void 0 === t) {
        t = {};
    }
    return i(
        i({}, t),
        {},
        {
            discountText: (0, o.f)({
                items: t.discountInfoList || []
            })
        }
    );
}
(0, e.f_)({
    behaviors: [e.s],
    pageProperties: n.b,
    initProperties: {
        selectOptIndex: -1,
        kttMallActivityNo: '',
        discountActivityNo: ''
    },
    data: {
        SELECT_NULL_DISCOUNT_INDEX: -1,
        DISCOUNT_ACTIVITY_MAX_NUM: 20,
        canEdit: false,
        showDeleteConfirmDialog: false,
        selectIndex: -1,
        discountList: [],
        selectItemUsedGoodsNum: 0
    },
    methods: {
        onSign(i) {
            var { canEdit: n = '', discount_activity_no: o = '', collection_activity_no: s } = i || {};
            this.kttMallActivityNo = s || '';
            this.discountActivityNo = o;
            this.s({
                canEdit: !!n
            });
            e.J.cancel(96);
            e.J.listen(96, (i) => {
                var { discountActivity: e = {}, index: n } = i;
                var { discountList: o = [], canEdit: s = false } = this;
                s || (e = c(e));
                var a = n >= 0 && n < o.length ? n : o.length;
                this.s(t(t({}, 'discountList[' + a + ']', e), 'selectIndex', a));
            });
            this.N5();
        },
        onUnload() {
            e.J.cancel(96);
        },
        handleSelect(t) {
            var { index: i } = (0, e.g)(t);
            if (i !== this.selectIndex) {
                this.s({
                    selectIndex: i
                });
            }
        },
        handleDelete(t) {
            var { index: i } = (0, e.g)(t);
            var { discountList: n = [] } = this;
            if (i >= 0 && i < n.length) {
                this.selectOptIndex = i;
                this.s({
                    showDeleteConfirmDialog: true,
                    selectItemUsedGoodsNum: n[i].goodsNum
                });
            }
        },
        handleSubmit() {
            var { discountList: i = [], selectIndex: n } = this;
            if (this.$query.canEdit) {
                return (0, e.dy)();
            }
            var o =
                n >= 0 && n < i.length
                    ? (function (i) {
                          var { promotionName: e = '', promotionEventSn: n = '', promotionType: o, discountInfoList: s = [] } = i;
                          return {
                              promotionEventName: e,
                              promotionEventSn: n,
                              discountInfoMap: t({}, o, s)
                          };
                      })(i[n])
                    : {};
            e.J.trigger(94, o);
            (0, e.dy)();
        },
        N3(i) {
            var { path: n } = (0, e.g)(i);
            this.s(t({}, n, false));
        },
        N5: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_shop/shop_coupon/list',
                        $c: true,
                        $s: true,
                        $e: false,
                        data: {
                            activityNo: that.kttMallActivityNo
                        }
                    })
                    .catch(e.e),
                function (i) {
                    var { promotionInfoList: e = [] } = (i || {}).result || {};
                    var n = e.findIndex((i) => i.promotionEventSn === that.discountActivityNo);
                    that.s({
                        discountList: e.map(c),
                        selectIndex: n
                    });
                }
            );
        }),
        N6() {
            this.s({
                canEdit: true
            });
        },
        N7() {
            var { discountList: t = [] } = this;
            if (this.selectOptIndex >= 0 && this.selectOptIndex < t.length) {
                this.$baseRequest({
                    url: '/api/ktt_shop/shop_coupon/delete',
                    $c: true,
                    $s: true,
                    $e: false,
                    data: {
                        activityNo: this.kttMallActivityNo,
                        promotionEventSn: t[this.selectOptIndex].promotionEventSn
                    }
                }).then(() => {
                    t.splice(this.selectOptIndex, 1);
                    this.s({
                        discountList: t,
                        selectIndex: -1
                    });
                    (0, e.h)({
                        title: '删除成功',
                        icon: 'none'
                    });
                });
            }
        },
        N8(t) {
            var { index: i, edit: n } = (0, e.g)(t);
            var { discountList: o = [] } = this;
            var c = o.filter((t) => t.isHomepageShow).map((t) => t.promotionEventSn);
            if (n) {
                if (i >= 0 && i < o.length) {
                    var a = o[i].promotionEventSn;
                    e.J.trigger(95, {
                        discountActivity: o[i],
                        index: i
                    });
                    (0, e.O)({
                        url: e.L.mallDiscountEdit,
                        params: {
                            collection_activity_no: this.kttMallActivityNo,
                            discount_activity_no: a,
                            isEdit: '1',
                            can_home_show: c.length < s.S || c.includes(a) ? '1' : ''
                        }
                    });
                }
            } else {
                if (o.length >= 20) {
                    return (0, e.h)({
                        title: '最多设置20个店铺满减优惠',
                        icon: 'none'
                    });
                }
                (0, e.O)({
                    url: e.L.mallDiscountEdit,
                    params: {
                        collection_activity_no: this.kttMallActivityNo,
                        can_home_show: c.length < s.S ? '1' : ''
                    }
                });
            }
        }
    }
});
</script>
<style>
page {
    background-color: #fff;
    min-height: 100vh;
}
.fel .j2 {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.fel .d4 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 32rpx;
    margin-top: 12rpx;
    word-break: break-all;
}
.fem {
    padding-bottom: 16rpx;
}
.fem .item {
    align-items: center;
    display: flex;
    margin-left: 32rpx;
    padding: 40rpx 32rpx 40rpx 0;
}
.fem .item .left {
    flex-grow: 1;
}
.fem .item .left .j2 {
    color: #151516;
    font-size: 32rpx;
    line-height: 32rpx;
}
.fem .item .right {
    display: flex;
    flex-shrink: 0;
}
.fem .item .right .a4p {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    margin-left: 24rpx;
    width: 72rpx;
}
.fem .item + .item {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.ari {
    padding: 8rpx 32rpx 0;
}
.ari .t {
    align-items: center;
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    line-height: 96rpx;
    width: 100%;
}
.ari .t .left {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.ari .t .right {
    color: #58595b;
    font-size: 26rpx;
}
.ari .dd {
    padding-bottom: 24rpx;
}
.ari .dd .item {
    background-color: rgba(0, 0, 0, 0.03);
    border: 1px solid rgba(0, 0, 0, 0.03);
    border-radius: 12rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 150rpx;
    overflow: hidden;
    padding: 40rpx 24rpx;
    position: relative;
    width: 100%;
}
.ari .dd .item .fen {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5a9b.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 46rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 46rpx;
}
.ari .dd .item.feo {
    background-color: #fff;
}
.ari .dd .item.lz .fen {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6037.png.slim.png');
}
.ari .dd .item.lz {
    border-color: var(--theme-color-green, #07c160);
}
.ari .dd .item + .item {
    margin-top: 24rpx;
}
.fep {
    padding: 0 32rpx;
}
.fep .fei {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 30rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 32rpx;
    width: 100%;
}
.fep .fei::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b005.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 26rpx 26rpx;
    content: '';
    display: block;
    height: 32rpx;
    width: 38rpx;
}
.dt1 {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    width: 100%;
}
.dt1 .ha {
    padding: 24rpx 30rpx;
}
.dt1 .ha .lm {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
}
</style>
