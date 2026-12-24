<template>
    <view>
        <v style="height: 1rpx; margin-top: -1rpx"></v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        tabsIndex: [1, 0],
        tabKey: [0, '']
    },
    lifetimes: {
        attached() {
            var { tabsIndex: t, tabKey: a } = this;
            this.t('onAttached', {
                tabsIndex: t,
                tabKey: a
            });
        },
        detached() {
            var { tabsIndex: t, tabKey: a } = this;
            this.t('onDetached', {
                tabsIndex: t,
                tabKey: a
            });
        }
    }
});
</script>
<style></style>
