<template>
    <view>
        <v class="id6">
            <v class="t">请验证该账号的信息</v>
            <v class="id7">{{ authInfo.question_desc }}</v>
            <v class="id8" v-if="authInfo.question_style === QUESTION_STYLE.TextSelect">
                <v class="id9">
                    <v @tap.native="onSelect($event, { index })" class="id_" :data-index="index" v-for="(item, index) in authInfo.options" :key="index">
                        <v className="left-item-info">
                            <v className="left-item-info-text">{{ item }}</v>
                        </v>

                        <image class="gp ieb" src="https://promotion.pddpic.com/promo/ktt/wx/9d5d.jpg" v-if="selected[index]"></image>

                        <i class="gp iec" v-else></i>
                    </v>
                </v>
            </v>
            <v class="ied" v-else-if="authInfo.question_style === QUESTION_STYLE.PicSelect">
                <v class="ief">
                    <v @tap.native="onSelect($event, { index })" class="ieg" :data-index="index" v-for="(item, index) in authInfo.options" :key="index">
                        <image class="ieh" :src="item"></image>

                        <image class="gp iee" src="https://promotion.pddpic.com/promo/ktt/wx/9d5d.jpg" v-if="selected[index]"></image>

                        <i class="gp" v-else></i>
                    </v>
                </v>
            </v>
            <v class="h9">
                <v @tap.native.stop.prevent="handleVerify" class="iei">确认</v>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../../../../e/bv/e';
var e = require('../../../../../../@babel/runtime/a');
var t = require('../../../../../../@babel/runtime/w');
var a = require('../../../../../c');
var i = {
    TextSelect: 'text_multiple_choice',
    PicSelect: 'picture_multiple_choice'
};
export default {
    components: {
        a
    },
    data() {
        return {
            QUESTION_STYLE: i,
            selected: {}
        };
    },
    props: {
        authInfo: {
            type: Object,
            default: () => ({})
        },
        correctCount: {
            type: Number,
            default: 0
        }
    },
    methods: {
        onSelect(i, _dataset) {
            /* ---处理dataset begin--- */
            this.handleDataset(i, _dataset);
            /* ---处理dataset end--- */
            var { index: r } = (0, a.bA)(i);
            var s = (this.authInfo || {}).correct_answer_cnt;
            var n = this.selected;
            if (1 !== s) {
                this.setData({
                    selected: t(t({}, n), {}, e({}, r, !n[r]))
                });
            } else {
                this.setData({
                    selected: e({}, r, true)
                });
            }
        },
        getData() {
            var e = this.selected;
            return {
                user_options: Object.keys(e).filter((t) => e[t])
            };
        },
        getValidateTip() {
            var { question_style: e } = this.authInfo || {};
            return e === i.PicSelect ? '请选择图片后提交' : e === i.TextSelect ? '请选择内容后提交' : void 0;
        },
        validate() {
            var e;
            var t = this.getData();
            var { correct_answer_cnt: i } = this.authInfo || {};
            var r = t.user_options.length === i;
            if (t.user_options.length > 0 && !r) {
                e = '此题为双选题，请修改后提交';
            }
            r || (0, a.bv)(e || this.getValidateTip());
            return r;
        },
        handleVerify() {
            this.verifying ||
                (this.validate() &&
                    ((this.verifying = true),
                    this.$emit('handleVerify', {
                        detail: {
                            params: t(
                                {
                                    question_id: this.authInfo.question_id
                                },
                                this.getData()
                            )
                        }
                    })));
        }
    },
    created: function () {}
};
</script>
<style>
.id6 {
    background-color: #fff;
    height: 100%;
    overflow: scroll;
    width: 100%;
}
.t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    margin: 0;
    padding: 74rpx 40rpx 0;
}
.id7,
.t {
    line-height: 1;
}
.id7 {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    padding: 24rpx 20rpx 0;
}
.id8 {
    margin-top: 48rpx;
    padding: 0 40rpx;
    position: relative;
    width: 100%;
}
.id9 {
    border-radius: 4rpx;
    list-style: none;
}
.id_ {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    justify-content: space-between;
    position: relative;
}
.id_::after {
    background-color: #ededed;
    bottom: 0;
    content: ' ';
    height: 1px;
    position: absolute;
    transform: scale(1, 0.5);
    width: 100%;
}
.id8 .gp {
    color: #9c9c9c;
    font-size: 32rpx;
    height: 32rpx;
    line-height: 1;
    margin: 0 0.12rpx 0 20rpx;
    width: 32rpx;
}
.id8 .ieb {
    color: #e02e24;
}
.gp.iec {
    border: 1px solid #9c9c9c;
    border-radius: 50%;
}
.ied {
    margin-top: 36rpx;
    padding: 0 40rpx;
    position: relative;
    width: 100%;
}
.ied .gp {
    background-color: #fff;
    border: 1px solid #9c9c9c;
    border-radius: 50%;
    height: 40rpx;
    position: absolute;
    right: 12rpx;
    text-align: center;
    top: 12rpx;
    transform-origin: top right;
    width: 40rpx;
}
.ied .iee {
    background-color: #e02e24;
    border-color: #e02e24;
    color: #fff;
    font-size: 20rpx;
    line-height: 40rpx;
}
.ied .ief {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    list-style: none;
}
.ied .ieg {
    border: 1px solid rgba(0, 0, 0, 0.08);
    margin-bottom: 18rpx;
    position: relative;
}
.ied .ieg,
.ieh {
    height: 212rpx;
    width: 212rpx;
}
.h9 {
    margin-bottom: 40rpx;
    margin-top: 80rpx;
    padding: 0 40rpx;
}
.iei {
    appearance: none;
    background-color: #e02e24;
    border: none;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    outline: none;
    text-align: center;
    transition: all 0.3s ease;
    width: 100%;
}
.iei:active {
    background-color: #b7221a;
}
.iei:disabled {
    background-color: #fbe0de;
}
</style>
