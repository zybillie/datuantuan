<template>
    <view>
        <r style="display: contents">
            <el usePlace title="评价详情"></el>
            <v @touchend.native="$onPageViewTouchEnd" class="ah-">
                <nx showAllMessage @updateMessageList="updateMessageList" :isHelpSeller="isHelpSeller" :item="commentDetail"></nx>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../c');
var t = require('../../c');
(0, e.f_)({
    pageProperties: t.C,
    data: {
        commentDetail: {},
        isHelpSeller: false
    },
    methods: {
        onSign() {
            this.queryScoreDetail();
        },
        queryScoreDetail: (0, e._)(function () {
            var that = this;
            var { comment_content_no: r, is_help_seller: i } = that.$query;
            that.s({
                isHelpSeller: !!i
            });
            if (r) {
                return (0, e.f)(
                    that
                        .$baseRequest({
                            url: '/api/supplier/query_score_detail',
                            $c: true,
                            $s: true,
                            data: {
                                type: i ? 0 : 1,
                                contentNo: r
                            }
                        })
                        .catch(e.e),
                    function (e) {
                        var { result: r } = e || {};
                        that.s({
                            commentDetail: (0, t.g)(r || {})
                        });
                    }
                );
            }
        }),
        updateMessageList(t) {
            var { replyMessageList: s } = (0, e.g)(t);
            this.s({
                'commentDetail.replyMessageList': s
            });
        }
    }
});
</script>
<style>
.ah- {
    min-height: 100vh;
}
</style>
