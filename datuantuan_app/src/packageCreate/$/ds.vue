<template>
    <view>
        <v class="akr">
            <v @tap.native.stop.prevent="q0" :class="'btn aks ' + (value <= min ? 'b' : '')">-</v>
            <input
                @blur="handleInputChange"
                @confirm="handleInputChange"
                @keyboardheightchange="handleKeyboardChange"
                class="y4"
                cursorSpacing="19"
                type="number"
                :value="startDate"
            />
            <v @tap.native.stop.prevent="handleAdd" :class="'btn akt ' + (value >= max ? 'b' : '')">+</v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        value: [1, 0],
        max: [
            1,
            200,
            function (a, e) {
                if (a !== e) {
                    var { value: t } = this;
                    if (t > a) {
                        t = a;
                    }
                    if (t !== this.value) {
                        this.q1(t);
                    }
                }
            }
        ],
        min: [1, 0]
    },
    m: {
        q0() {
            var { value: a, min: e } = this;
            if (a > e) {
                var t = a - 1;
                this.q1(t);
            } else {
                this.t('prevent', {
                    value: a
                });
            }
        },
        handleAdd() {
            var { value: a, max: e } = this;
            if (a < e) {
                var t = a + 1;
                this.q1(t);
            } else {
                this.t('prevent', {
                    value: a
                });
            }
        },
        q1(a) {
            this.s({
                value: a
            });
            this.t('change', {
                value: a
            });
        },
        handleInputChange(a) {
            var { max: e, min: t } = this;
            var { value: i } = a.detail;
            var h = parseInt(i, 10);
            if (h >= t && e >= h) {
                this.q1(h);
            } else {
                var s = h < t ? t : h > e ? e : h;
                this.t('prevent', {
                    value: h
                });
                this.q1(s);
            }
        },
        handleKeyboardChange(a) {
            var {
                detail: { height: e }
            } = a;
            this.t('keyboardChange', {
                height: e
            });
        }
    }
});
</script>
<style>
input {
    caret-color: #07c160;
}
.akr {
    align-items: center;
    display: flex;
}
.akr .aks {
    border: 1rpx solid #07c160;
    color: #07c160;
}
.akr .aks.b {
    border: 1rpx solid rgba(7, 193, 96, 0.12);
    color: rgba(7, 193, 96, 0.12);
}
.akr .y4 {
    color: #151516;
    font-size: 28rpx;
    margin: 0 24rpx;
    text-align: center;
    width: 54rpx;
}
.akr .akt {
    background: #07c160;
    color: #fff;
}
.akr .akt.b {
    background: rgba(7, 193, 96, 0.12);
}
.akr .btn {
    align-items: center;
    border-radius: 4rpx;
    display: flex;
    font-size: 40rpx;
    height: 44rpx;
    justify-content: center;
    line-height: 44rpx;
    padding-bottom: 4rpx;
    width: 48rpx;
}
</style>
