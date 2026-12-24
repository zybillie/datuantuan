<template>
    <view>
        <r style="display: contents">
            <v class="set-water-mark-container">
                <el customBackHandle usePlace @back="back" title="批量水印设置"></el>
                <v :class="'de0 ' + (waterMarkEnable ? 'de1' : 'de2')">
                    <v class="title-label">
                        为所有团图片添加水印
                        <v class="abi" v-if="!waterMarkEnable">一键设置专属水印，保护您的图片版权</v>
                    </v>
                    <v class="de3">
                        <switch @change="onActiveChange" :checked="waterMarkEnable" class="dzj" color="#07C160"></switch>
                    </v>
                </v>
                <view v-if="waterMarkEnable">
                    <v class="de4">
                        <v class="ah4">
                            <v class="de5">
                                <v class="blb">水印内容</v>
                                <input
                                    @blur="handleBlur"
                                    @focus="handleFocus"
                                    @input="handleInput"
                                    :focus="focus"
                                    maxlength="12"
                                    placeholder="请输入你想设置的水印内容"
                                    placeholderStyle="color: #9c9c9c"
                                    :value="waterMarkText"
                                />
                            </v>
                            <v class="dfe">
                                <v @tap.native="handleDelete" class="bq" v-if="waterMarkText"></v>
                            </v>
                        </v>
                        <v class="de6">
                            <v class="lj">水印样式</v>
                            <v class="de7">
                                <v @tap.native="handleSelect($event, { value: WATER_MARK_TYPE_MAP.CENTER })" class="de8" :data-value="WATER_MARK_TYPE_MAP.CENTER">
                                    <image class="de9" :src="centerWaterMark"></image>
                                    <v class="de_">
                                        <v :class="'de- ' + (waterMarkType === WATER_MARK_TYPE_MAP.CENTER ? 'lz' : '')"></v>
                                    </v>
                                </v>
                                <v @tap.native="handleSelect($event, { value: WATER_MARK_TYPE_MAP.BATCH_RATATE })" class="de8" :data-value="WATER_MARK_TYPE_MAP.BATCH_RATATE">
                                    <image class="de9" :src="batchWaterMark"></image>
                                    <v class="de_">
                                        <v :class="'de- ' + (waterMarkType === WATER_MARK_TYPE_MAP.BATCH_RATATE ? 'lz' : '')"></v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="dfa">
                        <v class="dfb">注意事项</v>
                        <v class="dfc">
                            <v class="c33">
                                <v class="lj">1.</v>
                                <v class="dd">您设置水印后，团内所有图片均带有您的专属水印；</v>
                            </v>
                            <v class="c33">
                                <v class="lj">2.</v>
                                <v class="dd">其中复制帮卖团不会带有水印，分享帮卖团会带有供货团长水印；</v>
                            </v>
                            <v class="c33">
                                <v class="lj">3.</v>
                                <v class="dd">若您设置了「允许用户复制团购」，其他用户复制该团购时，也不会带有您的专属水印。</v>
                            </v>
                        </v>
                    </v>
                    <v class="dfd"></v>
                    <t></t>
                    <v @tap.native="submitWaterMarkConfig" class="lf">
                        <v class="btn">确定</v>
                        <t></t>
                    </v>
                </view>
                <v class="dff">
                    <image
                        @error="loadWaterMarkFromCache"
                        @load="loadWaterMarkFromCache"
                        class="de9"
                        :data-src="preloadCenterMarkImg"
                        data-type="center"
                        :src="preloadCenterMarkImg"
                    ></image>
                    <image
                        @error="loadWaterMarkFromCache"
                        @load="loadWaterMarkFromCache"
                        class="de9"
                        :data-src="preloadBatchWaterMarkImg"
                        data-type="batch"
                        :src="preloadBatchWaterMarkImg"
                    ></image>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var a = require('../../../c');
var r = require('../../$/a5');
var i = require('../../$/e6');
var n = require('../../$/fi');
var o = require('../../$/az');
var s = require('../../c');
var l = require('../../$/kq');
var h = (0, a.u)('wx/c44e');
var c = '水印默认文案';
var k = (0, a.hd)(
    h,
    (0, a.he)(
        t(
            t(
                {
                    text: c,
                    gravity: 'center'
                },
                i.B
            ),
            {},
            {
                dissolve: 24
            }
        )
    )
);
var u = (0, a.hd)(
    h,
    (0, a.he)(
        t(
            t(
                {
                    text: c,
                    gravity: 'center',
                    batch: 1
                },
                i.B
            ),
            {},
            {
                degree: 325,
                dissolve: 24
            }
        )
    )
);
(0, r.p)({
    pageProperties: s.d2,
    data: {
        waterMarkText: '',
        waterMarkEnable: false,
        waterMarkType: null,
        centerWaterMark: k,
        batchWaterMark: u,
        initialEnableSet: null,
        WATER_MARK_TYPE_MAP: n.W,
        focus: false
    },
    modify: false,
    onActiveChange() {
        var { waterMarkEnable: e, initialEnableSet: t } = this;
        this.modify || (this.modify = true);
        this.$click({
            page_el_sn: 4341455
        });
        var a = !e;
        this.setData(
            {
                waterMarkEnable: a
            },
            () => {
                if (!a && t) {
                    this.submitWaterMarkConfig();
                }
            }
        );
    },
    onLoad() {
        this.getWaterMarkConfig();
    },
    getWaterMarkConfig() {
        (0, l.g)({
            data: {
                settingGroup: 8
            },
            noErrorToast: true,
            auth: false
        })
            .then((e) => {
                var t = (0, a.k)(e || {}, 'result.waterMarkSetting.waterMarkText');
                var r = (0, a.k)(e || {}, 'result.waterMarkSetting.waterMarkType');
                var i = (0, a.k)(e || {}, 'result.waterMarkSetting.waterMarkEnable');
                if (t) {
                    this.preloadWaterMark(t);
                    this.setData({
                        waterMarkText: t,
                        waterMarkType: r,
                        waterMarkEnable: i,
                        initialEnableSet: i
                    });
                } else {
                    this.setData({
                        waterMarkEnable: true
                    });
                }
            })
            .catch(a.e);
    },
    handleInput(e) {
        var { value: t } = (0, a.g)(e);
        this.preloadWaterMark(t.substring(0, 12));
        if (t && 12 === t.length) {
            (0, a.h)({
                title: '只支持输入12字以内的文字',
                icon: 'none'
            });
        }
        this.validateContainEmoji(t);
        this.modify || (this.modify = true);
        this.setData({
            waterMarkText: t
        });
    },
    handleFocus() {
        this.setData({
            focus: true
        });
    },
    validateContainEmoji: (e) =>
        !(0, o.i)(e) ||
        ((0, a.h)({
            title: '输入不支持emoji',
            icon: 'none'
        }),
        false),
    handleBlur(e) {
        var { value: t } = (0, a.g)(e);
        if (this.validateContainEmoji(t)) {
            this.setData({
                waterMarkText: t,
                focus: false
            });
        }
    },
    preloadWaterMark: (0, a.bV)(function (e) {
        this.setData({
            preloadCenterMarkImg: e
                ? (0, a.hd)(
                      h,
                      (0, a.he)(
                          t(
                              t(
                                  {
                                      text: e
                                  },
                                  i.B
                              ),
                              {},
                              {
                                  gravity: 'center',
                                  dissolve: 46
                              }
                          )
                      )
                  )
                : k,
            preloadBatchWaterMarkImg: e
                ? (0, a.hd)(
                      h,
                      (0, a.he)(
                          t(
                              t(
                                  {
                                      text: e,
                                      gravity: 'center',
                                      batch: 1
                                  },
                                  i.B
                              ),
                              {},
                              {
                                  degree: 325,
                                  dissolve: 24
                              }
                          )
                      )
                  )
                : u
        });
    }, 200),
    validateInputLen: (e) => !e || 12 !== e.length,
    handleSelect(e) {
        var { value: t } = (0, a.g)(e);
        this.modify || (this.modify = true);
        this.$click({
            page_el_sn: t === n.W.CENTER ? 4341457 : 4341458
        });
        this.setData({
            waterMarkType: t
        });
    },
    handleDelete() {
        setTimeout(() => {
            this.setData({
                focus: false,
                waterMarkText: '',
                centerWaterMark: k,
                batchWaterMark: u
            });
        }, 100);
    },
    submitWaterMarkConfig() {
        var that = this;
        var { waterMarkEnable: r, waterMarkText: i, waterMarkType: n } = this;
        this.$click({
            page_el_sn: 4341460
        });
        if (this.validateContainEmoji(i)) {
            var o = {
                water_mark_enable: r
            };
            if (r) {
                if (!i) {
                    return void (0, a.h)({
                        title: '请填写水印内容',
                        icon: 'none'
                    });
                }
                if (null === n) {
                    return void (0, a.h)({
                        title: '请选择水印类型',
                        icon: 'none'
                    });
                }
                o.water_mark_text = i;
                o.water_mark_type = n;
            }
            (function (e) {
                if (void 0 === e) {
                    e = {};
                }
                return (0, a.b)(
                    t(
                        t(
                            {
                                url: '/api/ktt_gateway/user/setting/common/modify',
                                auth: false
                            },
                            e
                        ),
                        {},
                        {
                            $c: true
                        }
                    )
                );
            })({
                data: o
            }).then(
                (0, a._)(function (t) {
                    (0, a.h)({
                        title: r ? '修改成功' : '关闭成功，所有图片均不带水印',
                        icon: 'none'
                    });
                    that.modify = false;
                    return (0, a.f)((0, a.cP)(1000), function () {
                        (0, a.dy)();
                    });
                })
            );
        }
    },
    back() {
        var that = this;
        this.modify
            ? uni.showModal({
                  title: '退出后本次修改不会保存',
                  content: '',
                  showCancel: true,
                  cancelText: '确认退出',
                  cancelColor: '#000000',
                  confirmText: '保存',
                  confirmColor: '#3CC51F',
                  success: (0, a._)(function (t) {
                      t.confirm ? that.submitWaterMarkConfig() : (0, a.dy)();
                      return (0, a.f)();
                  })
              })
            : (0, a.dy)();
    },
    loadWaterMarkFromCache(t) {
        var { src: r, type: i } = (0, a.g)(t);
        var n = 'center' === i ? 'centerWaterMark' : 'batchWaterMark';
        this.setData(e({}, n, r));
    }
});
</script>
<style>
.de0 {
    align-items: center;
    background-color: #fff;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    height: 136rpx;
    justify-content: space-between;
    line-height: 30rpx;
    padding: 0 32rpx;
}
.de0.de1 {
    height: 96rpx;
}
.de0 .abi {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 30rpx;
    margin-top: 16rpx;
}
.de0 .de3 {
    margin-right: -16rpx;
}
.de4 {
    background-color: #fff;
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    margin-top: 24rpx;
}
.de4 .ah4 {
    border-bottom: 1px solid #f4f4f4;
    justify-content: space-between;
}
.de4 .ah4,
.de4 .de5 {
    align-items: center;
    display: flex;
}
.de4 .de5 {
    flex-grow: 1;
    padding: 34rpx 32rpx;
}
.de4 .de5 input {
    flex-grow: 1;
    margin-left: 32rpx;
}
.de4 .de6 {
    padding: 32rpx;
}
.de4 .de6 .de7 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 32rpx;
}
.de4 .de6 .de7 .de8 {
    border-radius: 8rpx;
    height: 328rpx;
    overflow: hidden;
    position: relative;
    width: 328rpx;
}
.de4 .de6 .de7 .de9 {
    height: 100%;
    width: 100%;
}
.de4 .de6 .de7 .de_ {
    padding: 16rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.de4 .de6 .de7 .de- {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/52ea.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 44rpx;
    width: 44rpx;
}
.de4 .de6 .de7 .de-.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7d28.png.slim.png');
}
.dfa {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 24rpx;
}
.dfa .dfb {
    border-bottom: 1px solid #f4f4f4;
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.dfa .dfb,
.dfa .dfc {
    background-color: #fff;
    padding: 32rpx;
}
.dfa .dfc {
    font-size: 28rpx;
    line-height: 36rpx;
}
.dfa .dfc .c33 {
    display: flex;
    margin-bottom: 24rpx;
}
.dfa .dfc .c33 .lj {
    margin-right: 4rpx;
    text-align: center;
    width: 28rpx;
}
.dfa .dfc .c33:last-child {
    margin-bottom: 0;
}
.dfd {
    background-color: initial;
    height: 138rpx;
    width: 100%;
}
.dfe {
    margin-left: 16rpx;
    padding: 32rpx;
    width: 96rpx;
}
.dfe .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/549a.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    width: 32rpx;
}
.dff {
    height: 0;
    overflow: hidden;
    width: 0;
}
.lf {
    background-color: #fff;
    bottom: 0;
    left: 0;
    padding: 24rpx;
    position: fixed;
    right: 0;
}
.lf .btn {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 34rpx;
    width: 100%;
}
</style>
