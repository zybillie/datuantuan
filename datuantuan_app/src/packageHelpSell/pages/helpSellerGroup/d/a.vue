<template>
    <view>
        <oj @query="changeHelpData"></oj>
        <s @loadMore="fo" :hasMore="hasMore" :loading="isLoading" noMoreText="" :rootMargin="200" v-if="listData.length || hasMore">
            <v class="hs7" v-for="(item, index) in listData" :key="index">
                <on
                    showRadio
                    @changeStatus="changeSelectStatus"
                    :curSelected="!!curSelectMap[item.userNo]"
                    :hasSelected="((item.groupId && item.groupId !== -1) || statusMap[item.userNo]) && statusMap[item.userNo] !== STATUS.DEL"
                    :index="index"
                    :item="item"
                ></on>
            </v>
        </s>
        <v class="acr" v-else>
            <bw hintText="暂未找到该帮卖团长" type="search"></bw>
        </v>
    </view>
</template>

<script>
import oj from '../../../$/dc';
import s from '../../../../e/b4/h/b';
import bw from '../../../../e/b4/f/c';
import on from '../c/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../c');
var a = require('../../../c');
(0, e.p)({
    b: [a.aK],
    p: {
        statusMap: [3, {}],
        curSelectMap: [3, {}]
    },
    d: {
        STATUS: a.aS
    },
    lifetimes: {
        attached() {
            this.getModel()
                .reset()
                .updateRequestParams({
                    data: {
                        help_sell_order_type: a.aL.amountDown,
                        nickname_keyword: ''
                    }
                });
            this.fo();
        }
    },
    m: {
        changeHelpData(e) {
            var { setParams: a } = e.detail;
            this.getModel()
                .reset()
                .updateRequestParams({
                    data: {
                        help_sell_order_type: a.helpActiveTab,
                        nickname_keyword: a.searchValue
                    }
                });
            this.fo();
        },
        changeSelectStatus(e) {
            var { index: t } = e.detail;
            var { listData: s, statusMap: r, curSelectMap: l } = this;
            var c = s[t] || {};
            var { groupId: i, userNo: d } = c;
            (((i && -1 !== i) || r[d]) && r[d] !== a.aS.DEL) ||
                (l[d]
                    ? delete l[d]
                    : (l[d] = Object.assign({}, c, {
                          selectStatus: i && -1 !== i ? a.aS.RECOVER : a.aS.ADD
                      })),
                this.t('onChange', {
                    curSelectMap: l
                }));
        }
    }
});
</script>
<style>
.hs7 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.hs7:first-child {
    border: none;
}
.acr {
    height: 750rpx;
}
</style>
