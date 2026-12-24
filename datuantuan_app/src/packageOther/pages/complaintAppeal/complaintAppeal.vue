<template>
    <view>
        <r style="display: contents">
            <v class="ah5"></v>
            <el usePlace title="我要申诉"></el>
            <v class="fky">
                <v class="fo">
                    <v class="t">申请材料</v>
                    <v @tap.native="showHeaderHint" class="fkz">
                        <v class="eul"></v>
                        <v class="cm7">最多可上传9个材料</v>
                    </v>
                </v>
                <v class="amw" v-if="canEdit || imageList.length">
                    <ee
                        noGrayBg
                        useDefaultUpload
                        addTitle="上传材料"
                        @onGalleryUrlChange="P2"
                        :canEdit="canEdit"
                        :countOneLine="4"
                        :galleryUrl="imageList"
                        :grap="24"
                        imgClass="att"
                        :isRect="false"
                        :itemHeight="152"
                        :itemWidth="152"
                    ></ee>
                </v>
            </v>
            <v class="fk0">
                <v class="t">申诉说明</v>
                <textarea
                    @input="P4"
                    @linechange="HB"
                    :class="'aq7 ' + (canEdit ? '' : 'fk1')"
                    :disabled="!canEdit"
                    :maxlength="200"
                    :placeholder="canEdit ? '请输入申诉说明' : ''"
                    placeholderClass="v4"
                    :style="'line-height: ' + textareaLayout.lineHeight + 'rpx;height: ' + textareaHeight + 'rpx'"
                    :value="comment"
                >
            <v class="b59" v-if="canEdit">{{ comment.length }}/200</v>
        </textarea
                >
            </v>
            <t></t>
            <v class="ha" v-if="canEdit">
                <v class="ak4">
                    <v @tap.native="submit" class="btn">提交</v>
                </v>
                <t></t>
            </v>
            <i customWXContentSlot overDialog wxModal id="submit-confirm">
                <v class="fk2">
                    <v v-if="lastChance">
                        <v class="b0j">是否确认提交</v>
                        <v>
                            本次为
                            <text class="a4t">最后一次</text>
                            申诉，请核对好相关信息再进行提交
                        </v>
                    </v>
                    <v v-else>是否确认提交，提交后不可修改</v>
                </v>
            </i>
            <c @close="P3" closeType="inner" v-if="showHeaderHint">
                <v class="ak3">
                    <v class="t">申诉材料说明</v>
                    <v class="dd">{{ hintText }}</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../c');
(0, t.f_)({
    pageProperties: e.af,
    initProperties: {
        lineCount: 0
    },
    data: {
        canEdit: false,
        lastChance: false,
        imageList: [],
        comment: '',
        hintText: '',
        showHeaderHint: false,
        textareaLayout: {
            minHeight: 320,
            lineHeight: 42,
            padding: 18
        },
        textareaHeight: 320,
        orderComplaintId: ''
    },
    methods: {
        onLoad() {
            t.J.listen('complaintAppealDetail', (t) => {
                var {
                    orderComplaintId: a,
                    orderComplaintStatus: i,
                    complaintSecondType: n,
                    appealStatus: o,
                    curAppealCount: r,
                    appealContentImg: s = [],
                    appealContentText: l = ''
                } = t;
                this.s({
                    orderComplaintId: a,
                    canEdit: i !== e.ag.COMPLETE && (!e.ah.hasOwnProperty(o) || (o === e.ai.FAIL && 2 !== r)),
                    lastChance: o === e.ai.FAIL && 1 === r,
                    imageList: s.map((t) => ({
                        url: t
                    })),
                    comment: l,
                    hintText: (0, e.aj)(n),
                    showHeaderHint: !r
                });
            });
        },
        P2(e) {
            var a = (0, t.g)(e, 'galleryUrl');
            this.s({
                imageList: a.map((t) => ({
                    url: t.url
                }))
            });
        },
        showHeaderHint() {
            this.s({
                showHeaderHint: true
            });
        },
        P3() {
            this.s({
                showHeaderHint: false
            });
        },
        P4(t) {
            var e;
            var a = (null === (e = null == t ? void 0 : t.detail) || void 0 === e ? void 0 : e.value) || '';
            this.s({
                comment: a
            });
        },
        HB(t) {
            var e;
            var a = (null === (e = null == t ? void 0 : t.detail) || void 0 === e ? void 0 : e.lineCount) || 0;
            this.lineCount = a;
            this.P5();
        },
        P5() {
            var { minHeight: t, lineHeight: e, padding: a } = this.textareaLayout;
            var i = this.lineCount * e + 2 * a;
            if (this.canEdit) {
                i += e;
            }
            if (i !== this.textareaHeight) {
                i > t
                    ? this.s({
                          textareaHeight: i
                      })
                    : i !== t &&
                      this.s({
                          textareaHeight: t
                      });
            }
        },
        submit: (0, t._)(function () {
            var that = this;
            var { canEdit: a, imageList: i, comment: n, orderComplaintId: o } = that;
            if (a) {
                if (n) {
                    return (0, t.f)(
                        that
                            .$showModal({
                                confirmText: '确认',
                                cancelText: '取消',
                                id: 'submit-confirm'
                            })
                            .catch(t.e),
                        function (a) {
                            return (0, t.D)(function () {
                                if (null == a ? void 0 : a.confirm) {
                                    return (0, t.f)(
                                        that.$baseRequest({
                                            url: '/api/ktt_gateway/safe/order/complaint/appeal',
                                            $s: true,
                                            $c: true,
                                            data: {
                                                orderComplaintId: o,
                                                contentText: n,
                                                imgList: i.map((t) => {
                                                    var { url: e } = t;
                                                    return e;
                                                })
                                            }
                                        }),
                                        function (a) {
                                            if (null == a ? void 0 : a.success) {
                                                that.$showToast({
                                                    title: '提交成功'
                                                });
                                                setTimeout(() => {
                                                    (0, t.dy)();
                                                }, 1000);
                                            }
                                        }
                                    );
                                }
                            });
                        }
                    );
                }
                that.$showToast({
                    title: '请输入申诉说明'
                });
            }
        })
    }
});
</script>
<style>
.ah5 {
    background-color: #fff;
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: -1;
}
.fky {
    box-shadow: inset 0rpx -1rpx 0rpx 0rpx rgba(0, 0, 0, 0.06);
    padding: 32rpx;
}
.fky .fo {
    align-items: center;
    display: flex;
    flex-wrap: nowrap;
}
.fky .fo .t {
    color: #151516;
    font-family: PingFangSC-Medium;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 30rpx;
}
.fky .fo .fkz {
    align-items: center;
    display: flex;
}
.fky .fo .eul {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d110.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 30rpx;
    margin: 0 8rpx 0 4rpx;
    width: 30rpx;
}
.fky .fo .cm7 {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
    font-size: 26rpx;
    line-height: 26rpx;
}
.fky .amw {
    margin-top: 24rpx;
}
.fky .amw .att {
    border-radius: 8rpx;
}
.fk0 {
    box-shadow: inset 0rpx -1rpx 0rpx 0rpx rgba(0, 0, 0, 0.06);
    padding: 32rpx;
}
.fk0 .t {
    font-family: PingFangSC-Medium;
    font-weight: 700;
    line-height: 30rpx;
}
.fk0 .aq7,
.fk0 .t {
    color: #151516;
    font-size: 30rpx;
}
.fk0 .aq7 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 6rpx;
    font-family: PingFangSC-Regular;
    margin-top: 24rpx;
    padding: 18rpx 24rpx;
    position: relative;
    width: 100%;
}
.fk0 .aq7.fk1 {
    color: #58595b;
}
.fk0 .aq7 .v4 {
    font-size: 30rpx;
    line-height: 42rpx;
}
.fk0 .aq7 .b59,
.fk0 .aq7 .v4 {
    color: #9c9c9c;
    font-family: PingFangSC-Regular;
}
.fk0 .aq7 .b59 {
    bottom: 16rpx;
    font-size: 26rpx;
    line-height: 26rpx;
    position: absolute;
    right: 24rpx;
    text-align: right;
}
.ha {
    background-color: #fff;
    bottom: 0;
    box-shadow: inset 0rpx 2rpx 0rpx 0rpx rgba(0, 0, 0, 0.03);
    left: 0;
    position: fixed;
    width: 100%;
    z-index: 1;
}
.ha .ak4 {
    height: 138rpx;
    width: 100%;
}
.ha .ak4,
.ha .ak4 .btn {
    align-items: center;
    display: flex;
    justify-content: center;
}
.ha .ak4 .btn {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    height: 90rpx;
    width: 702rpx;
}
.fk2,
.ha .ak4 .btn {
    font-family: PingFangSC-Regular;
    font-size: 34rpx;
    line-height: 46rpx;
    text-align: center;
}
.fk2,
.fk2 .b0j {
    color: #151516;
}
.fk2 .b0j {
    font-size: 34rpx;
    font-weight: 550;
    line-height: 46rpx;
    margin-bottom: 16rpx;
    text-align: center;
}
.fk2 .a4t {
    color: #ff6722;
}
.ak3 {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 40rpx 40rpx 48rpx;
    width: 580rpx;
}
.ak3 .t {
    color: #151516;
    font-family: PingFangSC-Medium;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.ak3 .dd {
    color: #58595b;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 32rpx;
}
</style>
