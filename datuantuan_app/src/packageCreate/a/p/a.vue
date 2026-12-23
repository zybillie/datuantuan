<template>
    <view>
        <v class="brd">
            <v @tap.native.stop.prevent="handleSelect($event, { index })" class="dor radio-class" :data-index="index" v-for="(item, index) in list" :key="index">
                <v :class="'ld ' + (item.checked ? 'lz' : '') + ' ' + (disableItem && item[valueKey] === disableItem[valueKey] ? 'b' : '')"></v>

                <text class="brf radio-label-class" v-if="item[labelKey]">{{ item[labelKey] }}</text>
            </v>
        </v>
    </view>
</template>

<script>
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var a = require('../../../c');
(0, a.p)({
    externalClasses: ['radio-class', 'radio-label-class'],
    p: {
        items: [
            4,
            [],
            function () {
                this.FA(this.items);
            }
        ],
        value: [
            1,
            -1,
            function () {
                this.FA(this.list);
            }
        ],
        valueKey: [0, 'value'],
        labelKey: [0, 'label'],
        mutiple: [2, false],
        disableItem: [3]
    },
    d: {
        list: []
    },
    m: {
        FA(a) {
            if (void 0 === a) {
                a = [];
            }
            var { mutiple: t, value: i, valueKey: l } = this;
            var s = false;
            this.s({
                list: a.map((a) => {
                    var d = (t || !s) && a[l] === i;
                    if (d) {
                        s = true;
                    }
                    return e(
                        e({}, a),
                        {},
                        {
                            checked: d
                        }
                    );
                })
            });
        },
        handleSelect(e) {
            var { index: t } = (0, a.g)(e);
            var { list: i, mutiple: l, valueKey: s, disableItem: d } = this;
            if (d && d[s] === i[t][s]) {
                this.t('disabled', {
                    value: i[t][s],
                    item: i[t],
                    index: t,
                    array: i
                });
            } else {
                if (l) {
                    i[t].checked = !i[t].checked;
                } else {
                    i.forEach((e, a) => {
                        e.checked = t === a;
                    });
                }
                this.t('select', {
                    value: i[t][s],
                    item: i[t],
                    index: t,
                    array: i
                });
                this.s({
                    list: i
                });
                this.t('change', {
                    values: i.filter((e) => e.checked).map((e) => e[s])
                });
            }
        }
    }
});
</script>
<style>
.brd,
.dor {
    align-items: center;
    display: flex;
}
.dor + .dor {
    margin-left: 32rpx;
}
.ld {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/552a.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    position: relative;
    width: 36rpx;
}
.ld.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/49af.png.slim.png');
}
.ld.b {
    background-image: none;
}
.ld.b::after {
    background-color: #ededed;
    border: 2rpx solid #e5e5e5;
    border-radius: 50%;
    box-sizing: border-box;
    content: '';
    display: block;
    height: 36rpx;
    position: absolute;
    width: 36rpx;
}
.brf {
    color: #151518;
    font-size: 30rpx;
    margin-left: 16rpx;
}
</style>
