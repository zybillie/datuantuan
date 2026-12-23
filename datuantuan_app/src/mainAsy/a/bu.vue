<template>
    <view>
        <d2 @cancel="cancel" @chooseChange="chooseChange" :disabledMap="disabledMap" :haveBefore="haveBefore" :options="options" :show="show">
            <v slot="before">
                <slot name="before"></slot>
            </v>
        </d2>
    </view>
</template>

<script>
import d2 from '../../e/cs/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    options: {
        multipleSlots: true
    },
    p: {
        show: [2, false],
        haveBefore: [2, false],
        options: [4, []],
        disabledMap: [3, {}]
    },
    d: {},
    m: {
        cancel() {
            this.t('cancel');
        },
        chooseChange(e) {
            this.t('chooseChange', e.detail);
        }
    }
});
</script>
<style></style>
