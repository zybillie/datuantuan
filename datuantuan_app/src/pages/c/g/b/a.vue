<template>
    <view>
        <c useDefaultBg @close="close" exClsBgClass="h_8" :showClose="false" styles="width: 580rpx;">
            <v class="gm">
                <v class="t">留言设置</v>
                <v class="a6n">
                    <v class="a6o">
                        <text>留言功能</text>
                        <switch @change="onActiveChange" :checked="active" class="right" color="#07C160" style="scale: 1.1"></switch>
                    </v>
                    <v class="a6o" v-if="active">
                        <text>谁可以留言</text>
                        <v @tap.native="aes" class="right">
                            {{ authOption[currentAuth] }}
                            <g externalClass="ev" :src="imgUtil.getCDNImgURL('wx/0d48')"></g>
                        </v>
                    </v>
                    <v class="a6o">
                        <text>留言排序</text>
                        <v @tap.native="aeq" class="right">
                            {{ sortOption[currentSort] }}
                            <g externalClass="ev" :src="imgUtil.getCDNImgURL('wx/0d48')"></g>
                        </v>
                    </v>
                    <v class="a6o h_7">
                        <text>设置类型</text>
                        <v @tap.native="aeu" class="right">
                            {{ typeOption[currentType] }}
                            <g externalClass="ev" :src="imgUtil.getCDNImgURL('wx/0d48')"></g>
                        </v>
                    </v>
                    <v class="fmc">所有选择个性化的团留言都会保留单独的配置，不会被通用设置替换</v>
                </v>
                <v class="bq_">
                    <v @tap.native="close" class="btn">取消</v>
                    <v @tap.native="confirm" class="btn uo">确认设置</v>
                </v>
            </v>
        </c>
        <d2 @cancel="aer" @chooseChange="aew" :options="sortText" :show="showSortSelect"></d2>
        <d2 @cancel="aet" @chooseChange="aex" :options="authText" :show="showAuthSelect"></d2>
        <d2 @cancel="aev" @chooseChange="aey" :options="typeText" :show="showTypeSelect"></d2>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import d2 from '../../../../e/cs/a';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
var e = require('../..');
(0, t.p)({
    p: {
        currentSort: [1, e.c.TIME],
        currentAuth: [1, e.d.ALL],
        currentType: [1, e.e.NORMAL],
        active: [2, true],
        collectionActivityNo: [0, '']
    },
    d: {
        showSortSelect: false,
        sortOption: e.$,
        sortText: Object.keys(e.$).map((t) => e.$[t]),
        showAuthSelect: false,
        authOption: e.a0,
        authText: Object.keys(e.a0).map((t) => e.a0[t]),
        typeOption: e.a1,
        typeText: Object.keys(e.a1).map((t) => e.a1[t])
    },
    m: {
        close() {
            this.t('close');
        },
        confirm: (0, t._)(function () {
            var that = this;
            var { collectionActivityNo: o, active: s, currentAuth: r, currentSort: a, currentType: i } = that;
            return (0, t.G)(
                (0, t.o)(function () {
                    return (0, t.f)(
                        (0, e.a2)({
                            data: {
                                collection_activity_no: o,
                                can_comment: s ? e.C.CAN : e.C.CANT,
                                show_comment_order: a,
                                can_comment_role: r,
                                setting_type: i
                            }
                        }),
                        function () {
                            that.t('setSuccess', {
                                canComment: s,
                                canCommentRole: r,
                                showCommentOrder: a,
                                commentSettingType: i
                            });
                        }
                    );
                }, t.q)
            );
        }),
        aeq() {
            this.s({
                showSortSelect: true
            });
        },
        aer() {
            this.s({
                showSortSelect: false
            });
        },
        aes() {
            this.s({
                showAuthSelect: true
            });
        },
        aet() {
            this.s({
                showAuthSelect: false
            });
        },
        aeu() {
            this.s({
                showTypeSelect: true
            });
        },
        aev() {
            this.s({
                showTypeSelect: false
            });
        },
        aew(c) {
            if (void 0 === c) {
                c = {};
            }
            var o = (0, t.g)(c, 'type');
            if (o) {
                this.s(
                    {
                        currentSort: o === e.$[e.c.LIKE] ? e.c.LIKE : e.c.TIME
                    },
                    this.aer
                );
            }
        },
        aex(c) {
            if (void 0 === c) {
                c = {};
            }
            var o = (0, t.g)(c, 'type');
            if (o) {
                this.s(
                    {
                        currentAuth: o === e.a0[e.d.ALL] ? e.d.ALL : e.d.PART
                    },
                    this.aet
                );
            }
        },
        aey(c) {
            if (void 0 === c) {
                c = {};
            }
            var o = (0, t.g)(c, 'type');
            if (o) {
                this.s(
                    {
                        currentType: o === e.a1[e.e.NORMAL] ? e.e.NORMAL : e.e.SPECIAL
                    },
                    this.aev
                );
            }
        },
        onActiveChange() {
            var { active: t } = this;
            this.s({
                active: !t
            });
        }
    }
});
</script>
<style>
.gm {
    display: flex;
    flex-direction: column;
}
.gm .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 500;
    line-height: 46rpx;
    margin: 48rpx auto 36rpx;
    text-align: center;
}
.gm .a6n {
    margin: 0 32rpx 24rpx;
}
.gm .a6n .a6o {
    align-items: center;
    box-shadow: inset 0-2rpx 0 0 rgba(0, 0, 0, 0.04);
    display: flex;
    font-family: PingFangSC-Regular, PingFang SC;
    height: 96rpx;
    justify-content: space-between;
}
.gm .a6n .a6o.h_7 {
    box-shadow: none;
}
.gm .a6n .a6o text {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.gm .a6n .a6o .right {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    line-height: 26rpx;
}
.gm .a6n .a6o .right .ev {
    height: 44rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.gm .fmc {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 40rpx;
    margin-top: -16rpx;
    width: 516rpx;
}
.gm .bq_ {
    border-top: 1px solid #f5f5f5;
    display: flex;
    height: 112rpx;
}
.gm .bq_ .btn {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 34rpx;
    font-weight: 500;
    height: 100%;
    justify-content: center;
    line-height: 34rpx;
    text-align: center;
    width: 50%;
}
.gm .bq_ .btn.uo {
    border-left: 1px solid #f5f5f5;
    color: var(--theme-color-green, #07c160);
    width: calc(50% - 1px);
}
.h_8 {
    z-index: 500 !important;
}
</style>
