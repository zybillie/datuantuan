<template>
    <view>
        <v @tap.native.stop.prevent="nW" class="alv external-class">
            <j :src="avatarUrl"></j>
        </v>
    </view>
</template>

<script>
import j from '../b6/b';
import a from '../bv/e';
var r = require('../../c');
(0, r.p)({
    externalClasses: ['external-class'],
    p: {
        avatarUrl: [0, ''],
        userNo: [0, ''],
        disable: [2, false]
    },
    d: {},
    m: {
        nW() {
            var { userNo: a, disable: e } = this;
            if (a && !e) {
                (0, r.O)({
                    url: r.L.memberPortrait,
                    params: {
                        follower_user_no: a
                    }
                });
            }
        }
    }
});
</script>
<style></style>
