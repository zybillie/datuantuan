<template>
    <view>
        <c useDefaultBg :showClose="false" :styles="styles">
            <v class="gm">
                <g @tap.native="N3" externalClass="bq" :src="imgUtil.getCDNImgURL('wx/e358')"></g>
                <v class="t">编辑公告贴片</v>
                <hc :item="currentEditeNotice"></hc>
                <v class="d4f">
                    <v class="fle">标题</v>
                    <input
                        @input="onAmountChange"
                        class="d4j"
                        confirmType="done"
                        cursorSpacing="50"
                        :data-maxlength="currentEditeNotice.l0"
                        data-type="title"
                        placeholder="请输入内容"
                        placeholderClass="d4i"
                        type="text"
                        :value="currentEditeNotice.title"
                    />
                </v>
                <v class="d4f">
                    <v class="fle">描述</v>
                    <input
                        @input="onAmountChange"
                        class="d4j"
                        confirmType="done"
                        cursorSpacing="50"
                        :data-maxlength="currentEditeNotice.l1"
                        data-type="textLine1"
                        placeholder="请输入内容"
                        placeholderClass="d4i"
                        type="text"
                        :value="currentEditeNotice.textLine1"
                    />
                </v>
                <v class="d4f">
                    <v class="fle"></v>
                    <input
                        @input="onAmountChange"
                        class="d4j"
                        confirmType="done"
                        cursorSpacing="50"
                        :data-maxlength="currentEditeNotice.l2"
                        data-type="textLine2"
                        placeholder="请输入内容"
                        placeholderClass="d4i"
                        type="text"
                        :value="currentEditeNotice.textLine2"
                    />
                </v>
                <v class="d4f">
                    <v class="fle"></v>
                    <input
                        @input="onAmountChange"
                        class="d4j"
                        confirmType="done"
                        cursorSpacing="50"
                        :data-maxlength="currentEditeNotice.l3"
                        data-type="textLine3"
                        placeholder="请输入内容"
                        placeholderClass="d4i"
                        type="text"
                        :value="currentEditeNotice.textLine3"
                    />
                </v>
                <v class="d4f">
                    <v class="fle"></v>
                    <input
                        @input="onAmountChange"
                        class="d4j"
                        confirmType="done"
                        cursorSpacing="50"
                        :data-maxlength="currentEditeNotice.l4"
                        data-type="textLine4"
                        placeholder="请输入内容"
                        placeholderClass="d4i"
                        type="text"
                        :value="currentEditeNotice.textLine4"
                    />
                </v>
                <v @tap.native="submit" class="lf">确认添加</v>
            </v>
        </c>
    </view>
</template>

<script>
import hc from '../../../../$/dr';
import c from '../../../../../e/b4/e/a';
import g from '../../../../../e/bz/d';
import a from '../../../../../e/bv/e';
var t = require('../../../../../@babel/runtime/a');
var e = require('../../../../../c');
require('../../../../../n/bh/a');
(0, e.p)({
    p: {
        show: [2, false],
        isB: [2, false],
        replyCommentNo: [0, ''],
        livingNoticeVisible: [2, false],
        collectionActivityNo: [0, ''],
        currentEditeNotice: [3, {}]
    },
    d: {},
    m: {
        N3() {
            this.t('close');
        },
        onAmountChange(i) {
            var { type: r, value: o, maxlength: a } = (0, e.g)(i);
            if (this.agg(o) > 2 * a) {
                this.$showToast({
                    title: '字数超出限制'
                });
                var n = (0, e.k)(this.currentEditeNotice, '' + r);
                this.s(t({}, 'currentEditeNotice.' + r, n || ''));
            } else {
                this.s(t({}, 'currentEditeNotice.' + r, o || ''));
            }
        },
        agg(t) {
            if (void 0 === t) {
                t = '';
            }
            for (var e = 0, i = 0; i < t.length; i++) {
                var r = t.charAt(i);
                if (/^[\u0000-\u00ff]$/.test(r)) {
                    e += 1;
                } else {
                    e += 2;
                }
            }
            return e;
        },
        submit() {
            var that = this;
            if (
                (0, e.k)(this.currentEditeNotice, 'title.length') <= 0 ||
                (0, e.k)(this.currentEditeNotice, 'textLine1.length') <= 0 ||
                (0, e.k)(this.currentEditeNotice, 'textLine2.length') <= 0
            ) {
                this.$showToast({
                    title: '标题和前两行内容不能为空'
                });
            } else {
                (0, e.b)({
                    url: '/api/ktt_group/live_show/modify_user_billboard',
                    $c: true,
                    $s: true,
                    data: this.currentEditeNotice
                })
                    .then(
                        (0, e._)(function () {
                            that.t('alterUserLiveShowBillboard', {
                                altrConfig: {
                                    billboardId: that.currentEditeNotice.billboardId,
                                    alterType: 1,
                                    noToast: true,
                                    newNotice: that.currentEditeNotice
                                }
                            });
                            return (0, e.f)(
                                (0, e.aj)({
                                    title: '操作成功！'
                                }),
                                function () {
                                    that.t('refreshNotice');
                                    that.t('close');
                                }
                            );
                        })
                    )
                    .catch((t) => {
                        this.$showToast({
                            title: (t && t.errorMsg) || '操作失败！',
                            icon: 'none'
                        });
                    });
            }
        }
    }
});
</script>
<style>
.gm {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 48rpx 32rpx;
}
.gm .bq {
    box-sizing: initial;
    height: 48rpx;
    padding: 24rpx;
    position: absolute;
    right: 0rpx;
    top: 0rpx;
    width: 48rpx;
}
.gm .t {
    color: #151516;
    font-weight: 500;
    margin-bottom: 18rpx;
}
.gm .lf,
.gm .t {
    font-size: 34rpx;
    line-height: 34rpx;
}
.gm .lf {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    margin-top: 40rpx;
    padding: 28rpx 0;
    text-align: center;
    width: 100%;
}
.d4f {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 62rpx;
    justify-content: space-between;
    margin-top: 20rpx;
    position: relative;
    width: 100%;
}
.d4f .fle {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    line-height: 30rpx;
    margin-right: 30rpx;
    width: 60rpx;
}
.d4f .d4i {
    color: #9c9c9c;
    font-size: 30rpx;
}
.d4f .d4j {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #58595b;
    flex: 1;
    font-size: 30rpx;
    height: 100%;
    padding-left: 32rpx;
}
</style>
