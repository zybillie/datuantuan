<template>
    <view>
        <p slow @close="close" :show="show">
            <v class="a0j" slot="body">
                <v class="a0k">
                    <v @tap.native="close" class="bq"></v>
                    <v class="tab-wrap">
                        <v
                            @tap.native="changeTab($event, { key: item.value })"
                            :class="'tab-item ' + (tabKey === item.value ? 'a0l' : '')"
                            :data-key="item.value"
                            v-for="(item, index) in TAB_LIST"
                            :key="index"
                        >
                            <a :src="item.activeIcon" vClass="a0m" v-if="tabKey === item.value"></a>

                            <a :src="item.icon" vClass="a0n" v-else></a>

                            <v class="a0o">{{ item.label }}</v>
                        </v>
                    </v>
                </v>
                <a :src="TAB_CONTENT[tabKey]" vClass="dd"></a>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_p from '../../e/b7/c';
import t from '../../e/b4/a/a';
import a from '../../e/bv/e';
var p = require('../../c');
(0, p.p)({
    p: {
        show: [2, false]
    },
    d: {
        TAB_LIST: [
            {
                label: '品质优选',
                value: 1,
                icon: 'https://promotion.pddpic.com/promo/ktt/wx/2e07.png.slim.png',
                activeIcon: 'https://promotion.pddpic.com/promo/ktt/wx/afd2.png.slim.png'
            },
            {
                label: '极速发货',
                value: 2,
                icon: 'https://promotion.pddpic.com/promo/ktt/wx/a105.png.slim.png',
                activeIcon: 'https://promotion.pddpic.com/promo/ktt/wx/e600.png.slim.png'
            },
            {
                label: '极速售后',
                value: 3,
                icon: 'https://promotion.pddpic.com/promo/ktt/wx/6ac8.png.slim.png',
                activeIcon: 'https://promotion.pddpic.com/promo/ktt/wx/1f3c.png.slim.png'
            }
        ],
        tabKey: 1,
        TAB_CONTENT: {
            1: 'https://promotion.pddpic.com/promo/ktt/wx/70ed.png.slim.png',
            2: 'https://promotion.pddpic.com/promo/ktt/wx/4a64.png.slim.png',
            3: 'https://promotion.pddpic.com/promo/ktt/wx/7718.png.slim.png'
        }
    },
    m: {
        close() {
            this.t('close');
        },
        changeTab(o) {
            var { key: t } = (0, p.g)(o);
            this.s({
                tabKey: t
            });
        }
    }
});
</script>
<style>
.a0j {
    background: #fff;
    border-radius: 16rpx 16rpx 0 0;
}
.a0j .a0k {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/23b5.png.slim.png');
    background-size: contain;
    height: 284rpx;
    padding-top: 126rpx;
    position: relative;
    width: 750rpx;
}
.a0j .a0k,
.a0j .a0k .bq {
    background-position: 50%;
    background-repeat: no-repeat;
}
.a0j .a0k .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fd4a.png.slim.png');
    background-size: 48rpx;
    height: 108rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 108rpx;
    z-index: 10;
}
.a0j .a0k .tab-wrap {
    align-items: center;
    display: flex;
    justify-content: center;
}
.a0j .a0k .tab-wrap .tab-item {
    align-items: center;
    color: #994a00;
    display: flex;
    flex-direction: column;
    font-size: 24rpx;
    line-height: 1;
    width: 212rpx;
}
.a0j .a0k .tab-wrap .tab-item.a0l {
    font-size: 26rpx;
    font-weight: 700;
    line-height: 1;
}
.a0j .a0k .tab-wrap .tab-item .a0m {
    height: 96rpx;
    width: 96rpx;
}
.a0j .a0k .tab-wrap .tab-item .a0n {
    height: 92rpx;
    width: 92rpx;
}
.a0j .a0k .tab-wrap .tab-item .a0o {
    margin-top: 16rpx;
}
.a0j .dd {
    height: 636rpx;
    width: 750rpx;
}
</style>
