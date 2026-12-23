<template>
    <view>
        <v @tap.native="handleClick" class="hrb">
            <v class="left">
                <block v-if="show && showSelectAll">
                    <v :class="isAll ? 'hrd' : 'hrc'"></v>
                    <v class="fc5">全选</v>
                </block>
            </v>
            <v class="right">已选{{ len }}项</v>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
var t = require('../../../../c');
(0, t.p)({
    p: {
        selectCategoryId: [
            0,
            '',
            function () {
                this.updateSelectAllStatus();
            }
        ],
        showSelectAll: [2, true],
        mentionInfoList: [
            4,
            [],
            function () {
                this.updateSelectAllStatus();
            }
        ],
        chooseParent: [
            2,
            false,
            function () {
                this.updateSelectAllStatus();
                this.ag6();
            }
        ],
        supplyInfoList: [
            4,
            [],
            function () {
                this.updateSelectAllStatus();
            }
        ],
        selectedMention: [
            3,
            {},
            function () {
                this.updateSelectAllStatus();
                this.ag6();
            }
        ]
    },
    d: {
        isAll: false,
        show: true,
        len: 0
    },
    lifetimes: {},
    m: {
        handleClick: (0, t.t)(function () {
            var { isAll: t, showSelectAll: e } = this;
            if (e) {
                this.t('onClick', {
                    isAll: !t
                });
            }
        }, 1000),
        updateSelectAllStatus: (0, t.bV)(function () {
            var { mentionInfoList: t, supplyInfoList: e, selectCategoryId: s, selectedMention: l } = this;
            var i = '' === s ? t.concat(e) : t;
            if (i.length > 0) {
                var n = i.every((t) => !!l[t.siteNo]);
                this.s({
                    isAll: n,
                    show: true
                });
            } else {
                this.s({
                    isAll: false,
                    show: false
                });
            }
        }),
        ag6: (0, t.bV)(function () {
            var { selectedMention: t, chooseParent: e } = this;
            var s = Object.keys(t).filter((e) => t[e]).length + (e ? 1 : 0);
            this.s({
                len: s
            });
        })
    }
});
</script>
<style>
.hrb {
    color: #58595b;
    font-size: 28rpx;
    height: 100%;
    justify-content: space-between;
}
.hrb,
.hrb .left {
    align-items: center;
    display: flex;
}
.hrb .left {
    justify-content: flex-start;
}
.hrb .left .hrc,
.hrb .left .hrd {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin-right: 20rpx;
    width: 36rpx;
}
.hrb .left .hrc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9477.png.slim.png');
}
.hrb .left .hrd {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
}
</style>
