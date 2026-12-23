<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="input" v-if="false">
            <f3
                customInput
                focus
                @blur="'handleTrackNoBlur';"
                @confirm="closeCompanyDropdown($event, { index, inputKey: 'track_no_' + index })"
                @input="'onTrackNoChange';"
                @onTap="onInputTap($event, { index, inputKey: 'track_no_' + index })"
                :cursorSpacing="cursorSpacing"
                :data-index="index"
                :data-input-key="'track_no_' + index"
                :disabled="activeInputKey && activeInputKey !== 'track_no_' + index"
                :inputValue="startDate"
                inputareaClass="gzy"
                :placeholder="'开始日期'"
                placeholderStyle="color: #9c9c9c"
            ></f3>
        </block>
        <r style="display: contents">
            <v @tap.native="onPageTap" class="be5" mut-bind:touchend="onPageTouch" mut-bind:touchmove="onPageTouch" mut-bind:touchstart="onPageTouch">
                <el usePlace title="填写物流单号"></el>
                <v class="ciu">
                    <v class="dwc">1. 请将退货商品寄到以下地址</v>
                    <v class="gzx cgu" v-if="addressInfo">
                        <v class="bml">
                            <v class="gin">
                                <text class="bmo">{{ addressInfo.name }}</text>
                                <text class="fts">{{ addressInfo.mobile }}</text>
                            </v>
                            <v class="gio">{{ addressInfo.addressDetail }}</v>
                        </v>
                        <v @tap.native="copyAddress" class="fsk">复制</v>
                    </v>
                </v>
                <v class="ciu">
                    <v class="dwc">
                        2. 请填写退货物流单号
                        <text class="gr">(最多3条)</text>
                    </v>
                    <v class="boo">
                        <v class="y_" :id="'express_' + index" v-for="(item, index) in expressList" :key="index">
                            <v class="bvw ghw">
                                <v class="lj">快递单号</v>
                                <v class="y4">
                                    <!-- parse <template is="input" :data="index:index,value:item.trackNo,inputKey:'track_no_'+index,activeInputKey:activeInputKey,placeholder:'请输入快递单号',onInput:'onTrackNoChange',onBlur:'handleTrackNoBlur',cursorSpacing:cursorSpacing"></template> -->
                                    <block name="input">
                                        <f3
                                            customInput
                                            focus
                                            @blur="'handleTrackNoBlur';"
                                            @confirm="closeCompanyDropdown($event, { index, inputKey: 'track_no_' + index })"
                                            @input="'onTrackNoChange';"
                                            @onTap="onInputTap($event, { index, inputKey: 'track_no_' + index })"
                                            :cursorSpacing="cursorSpacing"
                                            :data-index="index"
                                            :data-input-key="'track_no_' + index"
                                            :disabled="activeInputKey && activeInputKey !== 'track_no_' + index"
                                            :inputValue="startDate"
                                            inputareaClass="gzy"
                                            :placeholder="'开始日期'"
                                            placeholderStyle="color: #9c9c9c"
                                        ></f3>
                                    </block>
                                </v>
                                <v @tap.native="handleScan($event, { index })" class="fpr" :data-index="index"></v>
                            </v>

                            <v class="bvw ghy">
                                <v class="lj">快递公司</v>
                                <v class="y4">
                                    <!-- parse <template is="input" :data="index:index,value:item.company,inputKey:'company_'+index,activeInputKey:activeInputKey,placeholder:'请输入快递公司',onInput:'handleCompanyInput',onBlur:'handleCompanyBlur',cursorSpacing:cursorSpacing"></template> -->
                                    <block name="input" v-if="false">
                                        <f3
                                            customInput
                                            focus
                                            @blur="'handleTrackNoBlur';"
                                            @confirm="closeCompanyDropdown($event, { index, inputKey: 'track_no_' + index })"
                                            @input="'onTrackNoChange';"
                                            @onTap="onInputTap($event, { index, inputKey: 'track_no_' + index })"
                                            :cursorSpacing="cursorSpacing"
                                            :data-index="index"
                                            :data-input-key="'track_no_' + index"
                                            :disabled="activeInputKey && activeInputKey !== 'track_no_' + index"
                                            :inputValue="startDate"
                                            inputareaClass="gzy"
                                            :placeholder="'开始日期'"
                                            placeholderStyle="color: #9c9c9c"
                                        ></f3>
                                    </block>
                                </v>
                                <v @tap.native="handleCompanyClear($event, { index })" class="bq" :data-index="index" v-if="item.company"></v>
                            </v>

                            <v
                                class="gzz"
                                mut-bind:touchend="handleDropdownTouch"
                                mut-bind:touchmove="handleDropdownTouch"
                                mut-bind:touchstart="handleDropdownTouch"
                                v-if="suggestCompanyDropdown.show && suggestCompanyDropdown.expressIdx === index && suggestCompanyDropdown.companyList.length > 0"
                            >
                                <v
                                    @tap.native.stop.prevent="confirmDropDownCompany($event, { item })"
                                    class="gz0"
                                    :data-item="item"
                                    v-for="(item, index1) in suggestCompanyDropdown.companyList"
                                    :key="index1"
                                >
                                    {{ item.company }}
                                </v>
                            </v>

                            <v @tap.native="removeExpress($event, { index })" class="b5t" :data-index="index" v-if="index > 0"></v>
                        </v>
                    </v>
                    <v @tap.native="addExpress" class="gz1" v-if="expressList.length < 3">
                        <v class="c1o"></v>
                        <v class="ezx">添加快递单号</v>
                    </v>
                </v>
                <v class="zu">
                    <t :deltaHeight="108"></t>
                </v>
                <v class="s-" v-if="!activeInputKey">
                    <v @tap.native="handleSubmit" class="lm">确认提交</v>
                    <t></t>
                </v>
            </v>
            <an id="_wxModal"></an>
            <tq @close="closeCompanyDialog" @confirm="confirmDialogCompany" :companyList="suggestCompanyDialog.companyList" v-if="suggestCompanyDialog.show"></tq>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var s = require('../../../@babel/runtime/w');
var a = require('../../../c');
var t = require('../../$/a5');
var r = require('../../c');
var i = {
    url: '/api/supply/purchase/afs/detail_with_flow',
    $c: true,
    $s: true
};
(0, t.p)({
    pageProperties: r.A,
    mixins: [a.gf],
    data: {
        orderSn: '',
        afterSalesId: '',
        addressInfo: null,
        expressList: [
            {
                trackNo: '',
                company: ''
            }
        ],
        isPurchaseEdit: false,
        activeInputKey: '',
        suggestCompanyDialog: {
            show: false,
            expressIdx: 0,
            companyList: []
        },
        suggestCompanyDropdown: {
            show: true,
            expressIdx: 0,
            companyList: []
        },
        purchaseOrderType: 'purchase',
        cursorSpacing: (0, a.I)(438)
    },
    allCompanyList: [],
    touchEvent: {},
    onSignIn() {
        this.$eventChannel.once(245, (e) => {
            var { logisticsList: s } = e;
            this.setData({
                expressList: s
            });
        });
        var { order_sn: e, after_sales_id: s, purchase_order_type: t } = this.$query;
        this.setData({
            orderSn: e,
            afterSalesId: s,
            purchaseOrderType: t
        });
        if (s) {
            this.fetchAfsReturnAddress();
        } else {
            this.fetchReturnGoodsAddress();
        }
        this.fetchAllCompany();
        this.confirmDropDownCompany = (0, a.bV)(this.confirmDropDownCompany, 100);
        this.handleCompanyClear = (0, a.bV)(this.handleCompanyClear, 100);
    },
    onPageTap() {
        this.activeInputKey || this.closeCompanyDropdown();
    },
    onPageTouch(e) {
        switch (e.type) {
            case 'touchstart':
                this.touchEvent = {
                    activeInputKey: this.activeInputKey
                };
                break;
            case 'touchmove':
                this.touchEvent.isTouchmove = true;
                this.touchEvent.activeInputKey || this.closeCompanyDropdown();
                break;
            case 'touchend':
                if (!this.touchEvent.activeInputKey && this.touchEvent.isTouchmove) {
                    this.closeCompanyDropdown();
                }
        }
    },
    fetchAfsReturnAddress() {
        var { afterSalesId: e, purchaseOrderType: t, orderSn: o } = this;
        var n = 'sample' === t ? r.b : i;
        var p =
            'sample' === t
                ? {
                      afterSalesId: e,
                      orderSn: o
                  }
                : {
                      afterSalesId: e
                  };
        this.$baseRequest(
            s(
                s({}, n),
                {},
                {
                    data: p
                }
            )
        ).then((e) => {
            var s = (0, a.k)(e, 'result.addressDto');
            var t = (0, a.k)(e, 'result.reverseExpressList');
            if (s) {
                s.addressDetail = s.address;
                s.name = s.receiver;
                this.setData({
                    addressInfo: s
                });
            }
            if (t && t.length > 0) {
                this.setData({
                    expressList: t.map((e) => ((e.company = e.shipName), e)),
                    isPurchaseEdit: true
                });
            }
        });
    },
    fetchReturnGoodsAddress() {
        var { orderSn: e } = this;
        this.$baseRequest(
            s(
                s({}, r.g),
                {},
                {
                    data: {
                        parentOrderSn: e,
                        afterSalesBizSn: e
                    }
                }
            )
        ).then((e) => {
            if (e && e.result) {
                var s = e.result;
                s.addressDetail = s.province + (s.city === s.province ? '' : s.city) + s.district + s.address;
                this.setData({
                    addressInfo: s
                });
            }
        });
    },
    fetchAllCompany() {
        this.$baseRequest(
            s(
                s({}, r.a),
                {},
                {
                    data: {}
                }
            )
        )
            .then((e) => {
                this.allCompanyList = ((null == e ? void 0 : e.result) || []).map((e) => ({
                    company: e.shipName || ''
                }));
            })
            .catch(a.e);
    },
    copyAddress() {
        var { name: e = '', mobile: s = '', addressDetail: t = '' } = this.addressInfo || {};
        (0, a.P)({
            data: e + ' ' + s + ' ' + t
        });
    },
    addExpress() {
        var { expressList: e } = this;
        e.push({
            trackNo: '',
            company: ''
        });
        this.setData({
            expressList: e
        });
    },
    removeExpress(e) {
        var { index: s } = (0, a.g)(e);
        var { expressList: t } = this;
        t.splice(s, 1);
        this.setData({
            expressList: t
        });
    },
    onInputTap(e) {
        var { inputKey: s, disabled: t, index: r } = (0, a.g)(e);
        t ||
            ((0, a.gi)(this, '#express_' + r, {
                offsetTop: -(0, a.I)(24) - this.kttHeader.navBarHeight,
                duration: 0
            }),
            this.setData({
                activeInputKey: s
            }),
            this.closeCompanyDropdown());
    },
    clearActiveInputKey() {
        this.setData({
            activeInputKey: ''
        });
    },
    onTrackNoChange(s) {
        var { value: t, index: r } = (0, a.g)(s);
        this.setData(e({}, 'expressList[' + r + '].trackNo', t));
    },
    handleTrackNoBlur: (0, a._)(function (s) {
        var that = this;
        var { value: r, index: i } = (0, a.g)(s);
        var o = r ? r.trim() : r;
        that.setData(e({}, 'expressList[' + i + '].trackNo', o));
        return /^(?=.*[0-9])[0-9a-zA-Z]{4,32}$/.test(o)
            ? (0, a.f)(that.getMatchCompanyByTrackNo(i), function () {
                  that.clearActiveInputKey();
                  that.checkHasSameExpress(i);
              })
            : (that.$showToast({
                  title: '请填写正确的物流单号'
              }),
              void that.clearActiveInputKey());
    }),
    checkHasSameExpress(e, s) {
        if (void 0 === s) {
            s = true;
        }
        var { expressList: a, suggestCompanyDialog: t } = this;
        var { trackNo: r } = a[e] || {};
        if (!(!r || a.length <= 1 || t.show)) {
            return a.reduce((s, a, t) => s || (t !== e && a.trackNo === r), false)
                ? (s &&
                      this.$showToast({
                          title: '请勿上传相同的物流信息'
                      }),
                  true)
                : void 0;
        }
    },
    handleScan(s) {
        var { index: t } = (0, a.g)(s);
        uni.scanCode({
            success: (s) => {
                s && s.result ? this.setData(e({}, 'expressList[' + t + '].trackNo', s.result)) : this.handleScanFail(s || {});
            },
            fail: (e) => {
                (e && e.errMsg && e.errMsg.indexOf('cancel')) || this.handleScanFail(e);
            }
        });
    },
    handleScanFail(e) {
        this.$error({
            e: e,
            msg: 'scan express fail'
        });
        this.$showToast({
            title: '无法识别，请手动输入'
        });
    },
    getMatchCompanyByTrackNo: (0, a._)(function (t) {
        var that = this;
        var { expressList: o, orderSn: n } = that;
        var p = (o[t] || {}).trackNo;
        if (p) {
            var c = '';
            return (0, a.o)(function () {
                return (0, a.f)(
                    that.$baseRequest(
                        s(
                            s({}, r.c),
                            {},
                            {
                                data: {
                                    parentOrderSn: n,
                                    trackNo: p
                                }
                            }
                        )
                    ),
                    function (s) {
                        var a = (s = s || {}).result || [];
                        if (0 !== a.length) {
                            1 === a.length
                                ? ((c = (a[0] || {}).company), that.setData(e({}, 'expressList[' + t + '].company', c)))
                                : that.setData({
                                      suggestCompanyDialog: {
                                          show: true,
                                          expressIdx: t,
                                          companyList: a
                                      }
                                  });
                        }
                    }
                );
            }, a.q);
        }
    }),
    confirmDialogCompany(s) {
        var { expressIdx: t } = this.suggestCompanyDialog;
        var { company: r } = (0, a.g)(s);
        if (r) {
            this.setData(e({}, 'expressList[' + t + '].company', r.company));
        }
        this.closeCompanyDialog();
    },
    closeCompanyDialog() {
        var { expressIdx: e } = this.suggestCompanyDialog;
        this.setData({
            suggestCompanyDialog: {
                show: false,
                expressIdx: 0,
                companyList: []
            }
        });
        this.checkHasSameExpress(e);
    },
    handleCompanyInput(s) {
        var { value: t, index: r } = (0, a.g)(s);
        var i = t ? this.allCompanyList.filter((e) => e.company.includes(t)) : [];
        this.setData(
            e(e({}, 'expressList[' + r + '].company', t), 'suggestCompanyDropdown', {
                show: i.length > 0,
                expressIdx: r,
                companyList: i
            })
        );
    },
    handleCompanyBlur(s) {
        var { value: t, index: r } = (0, a.g)(s);
        this.clearActiveInputKey();
        this.setData(e({}, 'expressList[' + r + '].company', t ? t.trim() : t));
    },
    handleCompanyClear(s) {
        var { index: t } = (0, a.g)(s);
        this.setData(e({}, 'expressList[' + t + '].company', ''));
    },
    closeCompanyDropdown() {
        if (this.suggestCompanyDropdown.show) {
            this.setData({
                suggestCompanyDropdown: {
                    show: false,
                    expressIdx: 0,
                    companyList: []
                }
            });
        }
    },
    confirmDropDownCompany(s) {
        var { expressIdx: t } = this.suggestCompanyDropdown;
        var { item: r } = (0, a.g)(s);
        this.setData(e({}, 'expressList[' + t + '].company', r.company));
        this.closeCompanyDropdown();
    },
    handleDropdownTouch() {},
    checkValidExpressList() {
        var { expressList: e } = this;
        var s = e.findIndex((e) => !(e.trackNo && e.company && e.trackNo.trim() && e.company.trim()));
        return s > -1
            ? (this.$showModal({
                  title: '第' + (s + 1) + '个快递填写有误',
                  showCancel: false,
                  confirmText: '知道了'
              }),
              false)
            : !e.reduce((e, s, a) => e || this.checkHasSameExpress(a), false) ||
                  (this.$showToast({
                      title: '存在重复的物流信息，请删除后重新提交'
                  }),
                  false);
    },
    handlePurchaseSubmit() {
        var e;
        var { afterSalesId: s, expressList: t, isPurchaseEdit: r, purchaseOrderType: i } = this;
        e =
            'sample' === i
                ? r
                    ? '/api/supply/purchase/direct/afs/edit_track'
                    : '/api/supply/purchase/direct/afs/upload_track'
                : r
                ? '/api/supply/purchase/afs/edit_track'
                : '/api/supply/purchase/afs/upload_track';
        this.$baseRequest({
            url: e,
            convertToCamel: true,
            convertRequestToSnake: true,
            data: {
                afterSalesId: s,
                expressList: t.map((e) => ({
                    trackNo: e.trackNo,
                    shipName: e.company
                }))
            }
        }).then((e) => {
            if (e && e.success) {
                this.$showToast({
                    title: '填写物流成功'
                });
                setTimeout(() => {
                    (0, a.dy)();
                }, 1000);
            }
        });
    },
    handleSubmit() {
        var { orderSn: e, afterSalesId: t, expressList: i } = this;
        if (this.checkValidExpressList()) {
            t
                ? this.handlePurchaseSubmit()
                : this.$baseRequest(
                      s(
                          s({}, r.m),
                          {},
                          {
                              data: {
                                  parentOrderSn: e,
                                  afterSalesBizSn: e,
                                  logisticsList: i
                              }
                          }
                      )
                  ).then((e) => {
                      if (e && e.success) {
                          this.$showToast({
                              title: '填写物流成功'
                          });
                          setTimeout(() => {
                              (0, a.dy)();
                          }, 1000);
                      }
                  });
        }
    }
});
</script>
<style>
.be5 {
    min-height: 100vh;
}
.be5 .ciu {
    background-color: #fff;
    line-height: 1;
    margin-bottom: 24rpx;
    padding: 40rpx 32rpx;
}
.be5 .ciu .dwc {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    margin-bottom: 32rpx;
}
.be5 .ciu .dwc .gr {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    margin-left: 6rpx;
}
.be5 .ciu .gzx {
    background: #f7f7f7;
    border-radius: 8rpx;
}
.be5 .cgu {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.be5 .cgu .bml {
    color: #58595b;
    font-size: 30rpx;
    padding: 32rpx 0 24rpx 24rpx;
}
.be5 .cgu .bml .gin {
    display: flex;
    margin-bottom: 16rpx;
}
.be5 .cgu .bml .gin .bmo {
    margin-right: 12rpx;
}
.be5 .cgu .bml .gio {
    line-height: 42rpx;
}
.be5 .cgu .fsk {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    display: flex;
    flex-shrink: 0;
    font-size: 24rpx;
    height: 36rpx;
    justify-content: center;
    margin: 0 32rpx;
    width: 72rpx;
}
.be5 .s- {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    height: auto;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.be5 .s- .lm {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 100%;
}
.be5 .s- .lm,
.y_ {
    border-radius: 8rpx;
}
.y_ {
    background-color: #f7f7f7;
    font-size: 30rpx;
    margin-bottom: 24rpx;
    padding-left: 24rpx;
    position: relative;
}
.y_ .ghw {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.y_ .b5t {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/f089.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 40rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 40rpx;
}
.y_ .bvw {
    align-items: center;
    display: flex;
    height: 100rpx;
    padding-right: 40rpx;
}
.y_ .bvw .lj {
    color: #151516;
    flex-shrink: 0;
    margin-right: 40rpx;
}
.y_ .bvw .y4 {
    flex: 1;
    overflow: hidden;
}
.y_ .bvw .y4 .gzy {
    color: #58595b;
    height: 100rpx;
    line-height: 100rpx;
}
.y_ .bvw .fpr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c51b.png.slim.png');
    flex-shrink: 0;
    height: 52rpx;
    width: 52rpx;
}
.y_ .bvw .bq,
.y_ .bvw .fpr {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    margin-left: 20rpx;
}
.y_ .bvw .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7598.png.slim.png');
    height: 40rpx;
    width: 40rpx;
}
.y_ .gzz {
    background-color: #fff;
    border-radius: 8rpx;
    bottom: 0;
    box-shadow: 0 0 16rpx 0 rgba(0, 0, 0, 0.2);
    max-height: 414rpx;
    overflow-y: auto;
    padding: 0 32rpx;
    position: absolute;
    right: 0;
    transform: translateY(100%);
    width: 530rpx;
    z-index: 10;
}
.y_ .gzz .gz0 {
    color: #151516;
    font-size: 28rpx;
    line-height: 92rpx;
    width: 100%;
}
.y_ .gzz .gz0:not(:last-child) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.gz1 {
    align-items: center;
    display: flex;
    padding-top: 16rpx;
}
.gz1 .c1o {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8cb8.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 26rpx;
    width: 26rpx;
}
.gz1 .ezx {
    color: var(--theme-color-green, #07c160);
    font-size: 30rpx;
    margin-left: 12rpx;
}
.zu {
    padding-top: 462rpx;
    width: 100%;
}
@import '@/packageToC/pages/addAfterSalesExpress/addAfterSalesExpress.css';
</style>
