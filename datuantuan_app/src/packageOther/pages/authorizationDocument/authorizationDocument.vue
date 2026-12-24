<template>
    <view>
        <r style="display: contents">
            <el usePlace title="快团团"></el>
            <v class="fh5">
                <v class="alw">{{ nickName }} 的授权书</v>
                <a
                    @tap.native="previewAuthPicture($event, { url: item })"
                    :data-url="item"
                    mode="aspectFit"
                    :src="item"
                    vClass="fh6"
                    v-for="(item, index) in qualificationList"
                    :key="index"
                ></a>
                <v class="gr">注：以上授权书由团长提供，若存在对应疑问，请联系团长或平台客服解决</v>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var i = require('../../../@babel/runtime/w');
var t = require('../../$/a5');
var e = require('../../c');
var a = require('../../../c');
(0, t.p)({
    pageProperties: e.c,
    data: {
        collectionActivityNo: '',
        qualificationList: [],
        nickName: ''
    },
    onLoad() {
        var { collection_activity_no: i, nick_name: t } = this.$query;
        this.setData({
            collectionActivityNo: i,
            nickName: t
        });
        this.queryCaptainPromiseDoc();
    },
    queryCaptainPromiseDoc() {
        var { collectionActivityNo: t } = this;
        (0, a.i)();
        this.$baseRequest(
            i(
                i({}, e.q),
                {},
                {
                    data: {
                        activity_no: t
                    }
                }
            )
        )
            .then((i) => {
                (0, a.j)();
                var { qualificationList: t } = (i || {}).result;
                this.setData({
                    qualificationList: t
                });
            })
            .catch((i) => {
                (0, a.j)();
                this.$showToast({
                    title: i.errorMsg
                });
            });
    },
    previewAuthPicture(i) {
        var { url: t = [] } = (0, a.g)(i);
        var { qualificationList: e } = this;
        if (e.length > 0) {
            uni.previewImage({
                current: t,
                urls: e
            });
        }
    }
});
</script>
<style>
.fh5 {
    background-color: #fff;
    padding: 40rpx 32rpx;
}
.fh5 .alw {
    color: #151516;
    font-size: 36rpx;
}
.fh5 .fh6 {
    margin-top: 32rpx;
    width: 100%;
}
.fh5 .gr {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 32rpx;
}
</style>
