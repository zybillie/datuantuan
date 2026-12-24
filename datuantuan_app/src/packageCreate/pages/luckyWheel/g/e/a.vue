<template>
    <view>
        <i @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="确认" contentClass="lt" wrapClass="h1o">
            <v class="ibk">
                <v class="t">{{ isCustomize ? '自定义奖品' : '实物奖品' }}</v>
                <v class="dd">
                    <input @input="changeValue" class="c8z" :placeholder="isCustomize ? '请输入自定义奖品名称' : '请输入实物奖品名称'" placeholderClass="c" :value="prizeName" />
                    <v class="af-">
                        <v @tap.native="G4" class="foz" v-if="prizeName.length"></v>
                        <v class="ibl">
                            {{ prizeName.length }}
                            <text>/12</text>
                        </v>
                    </v>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../../../../../e/cl/b';
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
require('../../../../../n/bh/a');
(0, e.p)({
    p: {
        curPrizeName: [
            0,
            '',
            function (e) {
                this.s({
                    prizeName: e
                });
            }
        ],
        isCustomize: [2, false]
    },
    d: {
        prizeName: ''
    },
    m: {
        changeValue(e) {
            var { value: i } = e.detail;
            this.s({
                prizeName: i
            });
        },
        confirm() {
            var i;
            var { prizeName: a, curPrizeName: t } = this;
            if (a) {
                if (a.length > 12) {
                    i = '奖品名称不能大于12个字';
                }
            } else {
                i = '请输入奖品名称';
            }
            if (i) {
                (0, e.h)({
                    title: i,
                    icon: 'none'
                });
            } else {
                this.cancel(),
                    this.t('setName', {
                        prizeName: a,
                        isEdit: !!t
                    });
            }
        },
        cancel() {
            this.t('cancel');
        },
        G4() {
            this.s({
                prizeName: ''
            });
        }
    }
});
</script>
<style>
.lt {
    padding: 60rpx 0 52rpx;
}
.h1o {
    top: 40% !important;
}
.ibk .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 400;
    height: 34rpx;
    line-height: 34rpx;
    margin: 0 auto;
}
.ibk .dd {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    margin: 26rpx auto 0;
    padding: 20rpx 0;
    width: 500rpx;
}
.ibk .dd .c8z {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
    text-align: left;
    width: 400rpx;
}
.ibk .dd .c {
    color: #9c9c9c;
}
.ibk .dd .af- {
    align-items: center;
    display: flex;
}
.ibk .dd .af- .foz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/efb9.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-right: 18rpx;
    width: 34rpx;
}
.ibk .dd .af- .ibl {
    color: #58595b;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.ibk .dd .af- .ibl text {
    color: #9c9c9c;
}
</style>
