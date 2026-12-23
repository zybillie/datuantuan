<template>
    <view>
        <i overDialog wxModal id="_inner_wx_modal"></i>
    </view>
</template>

<script>
import i from '../cl/b';
import a from '../bv/e';
var r = require('../../@babel/runtime/w');
(0, require('../../c').p)({
    m: {
        showModal(e) {
            return this.$showModal(
                r(
                    r({}, e),
                    {},
                    {
                        id: '_inner_wx_modal'
                    }
                )
            );
        }
    }
});
</script>
<style></style>
