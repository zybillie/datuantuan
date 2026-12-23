<template>
    <view>
        <v class="external-class" :style="data.style || ''" v-if="data.content">{{ data.content }}</v>
        <v class="external-class" :style="data.style || ''" v-else-if="data.list && data.list.length">
            <br :data="item" v-for="(item, index) in data.list" :key="index" />
        </v>
    </view>
</template>

<script>
import br from './a';
import a from '../bv/e';
(0, require('../../c').p)({
    externalClasses: ['external-class'],
    options: {
        virtualHost: true
    },
    p: {
        data: [3, {}]
    }
});
</script>
<style></style>
