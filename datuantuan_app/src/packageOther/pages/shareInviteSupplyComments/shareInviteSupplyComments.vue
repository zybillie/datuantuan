<template>
    <view>
        <r style="display: contents">
            <button class="a4p" openType="share">点击分享邀请卡片</button>
        </r>
    </view>
</template>

<script>
var e = require('../../$/a5');
var a = require('../../../c');
(0, e.p)({
    pageProperties: {
        page_sn: 0,
        page_name: ''
    },
    onShareAppMessage() {
        return this.$share({
            type: a.gn.default,
            defaultShareInfo: {
                imageUrl: (0, a.u)('wx/b9ba'),
                title: '邀请您评价明星团长啦~',
                path: a.L.inviteCommentSupply
            }
        });
    }
});
</script>
<style>
.a4p {
    margin-top: 100px;
}
</style>
