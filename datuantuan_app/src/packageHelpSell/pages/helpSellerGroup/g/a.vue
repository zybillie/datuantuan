<template>
    <view>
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
    </view>
</template>

<script>
import __wtu_imp_s from '../../../../e/b4/h/b';
import bw from '../../../../e/b4/f/c';
import on from '../c/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var a = require('../../../c');
class r extends t.B {
    constructor() {
        super({
            requestConfig: {
                url: '/api/ktt_gateway/follower_group/page_query_group_follower',
                $c: true,
                $s: true,
                data: {
                    groupId: -1
                }
            },
            pageNumberKey: 'pageNumber',
            pageSizeKey: 'pageSize',
            pageSize: 10,
            key: 'userNo',
            name: 'GroupFollowerModel'
        });
        this.total = 0;
    }
    formatList(a) {
        var r;
        this.total = a.total || 0;
        return (
            (null === (r = a.helpSellInfoVolist) || void 0 === r
                ? void 0
                : r.map((a) =>
                      e(
                          e({}, a),
                          {},
                          {
                              helpSellOrderAmtYuan: t.N.price(a.helpSellOrderAmt, 100)
                          }
                      )
                  )) || []
        );
    }
}
(0, t.p)({
    model: void 0,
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
            this.fo();
        }
    },
    m: {
        getModel() {
            this.model || (this.model = new r());
            return this.model;
        },
        reloadList() {
            this.getModel().reset();
            return this.fo();
        },
        changeSelectStatus(e) {
            var { index: t } = e.detail;
            var { listData: r, statusMap: l, curSelectMap: o } = this;
            var s = r[t] || {};
            var { groupId: i, userNo: u } = s;
            (((i && -1 !== i) || l[u]) && l[u] !== a.aS.DEL) ||
                (o[u]
                    ? delete o[u]
                    : (o[u] = Object.assign({}, s, {
                          selectStatus: i && -1 !== i ? a.aS.RECOVER : a.aS.ADD
                      })),
                this.t('onChange', {
                    curSelectMap: o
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
</style>
